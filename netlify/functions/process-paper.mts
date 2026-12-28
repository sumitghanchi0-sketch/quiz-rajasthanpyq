import type { Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';
import { verifyNetlifyAdmin } from './lib/auth';

const MAX_COMBINED_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-helium';

export interface ExtractedQuestionPayload {
  questionText: string;
  options: string[];
  correctIndex: number;
  isDeleted?: boolean;
  subject?: string;
  explanation?: string;
  matchTable?: {
    leftHeader?: string;
    rightHeader?: string;
    rows: Array<{ left: string; right: string }>;
  };
}

function redactSecrets(message: string): string {
  return message
    .replace(/AIza[0-9A-Za-z\-_]{20,}/g, '[REDACTED_KEY]')
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [REDACTED]')
    .replace(/key=[A-Za-z0-9\-_]+/gi, 'key=[REDACTED]');
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (!origin) return true; // Same-origin non-CORS or server-side call

  try {
    const originUrl = new URL(origin);
    if (host && originUrl.host === host) return true;

    const allowedHosts = [
      process.env.URL,
      process.env.DEPLOY_URL,
      process.env.DEPLOY_PRIME_URL,
    ]
      .filter((v): v is string => Boolean(v))
      .map((v) => {
        try {
          return new URL(v).host;
        } catch {
          return '';
        }
      })
      .filter(Boolean);

    if (allowedHosts.includes(originUrl.host)) return true;
    if (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') return true;
  } catch {
    return false;
  }
  return false;
}

/**
 * Balanced-object recovery for truncated large JSON arrays returned by LLMs.
 */
export function recoverBalancedJsonObjects(rawText: string): ExtractedQuestionPayload[] {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  // Fast path: valid JSON array or { questions: [...] }
  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.questions)) return parsed.questions;
  } catch {
    // Fall through to balanced-object recovery
  }

  const arrayStart = cleaned.indexOf('[');
  if (arrayStart === -1) return [];

  const recovered: ExtractedQuestionPayload[] = [];
  let inString = false;
  let escapeNext = false;
  let depth = 0;
  let objectStart = -1;

  for (let i = arrayStart; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (escapeNext) {
      escapeNext = false;
      continue;
    }
    if (ch === '\\' && inString) {
      escapeNext = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;

    if (ch === '{') {
      if (depth === 0) objectStart = i;
      depth++;
    } else if (ch === '}') {
      if (depth > 0) {
        depth--;
        if (depth === 0 && objectStart !== -1) {
          const slice = cleaned.slice(objectStart, i + 1);
          try {
            const obj = JSON.parse(slice) as ExtractedQuestionPayload;
            if (obj && typeof obj.questionText === 'string' && Array.isArray(obj.options)) {
              recovered.push(obj);
            }
          } catch {
            // Skip malformed partial object
          }
          objectStart = -1;
        }
      }
    }
  }

  return recovered;
}

function buildExtractionPrompt(examTitle: string): string {
  return `You are an expert RPSC / RSSB Rajasthan competitive exam paper digitizer.
Extract all multiple-choice questions from the attached Question Paper PDF${examTitle ? ` ("${examTitle}")` : ''} and align every question with its official answer from the attached Answer Key image (if provided).

Return ONLY a valid JSON array of objects (no markdown fences, no commentary). Each object must follow this exact schema:
{
  "questionText": "Full bilingual or Hindi question stem. Preserve <b>, <u>, <i> emphasis tags if present.",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctIndex": 0,
  "isDeleted": false,
  "subject": "Rajasthan GK / History / Polity / Geography / Reasoning / Maths / Hindi / English / Science / Current Affairs",
  "explanation": "Brief explanation in Hindi or English if helpful, otherwise empty string",
  "matchTable": {
    "leftHeader": "सूची-I",
    "rightHeader": "सूची-II",
    "rows": [{ "left": "...", "right": "..." }]
  }
}

Rules:
1. For Match-the-Following (सुमेलित कीजिए) questions, populate "matchTable" with structured rows and keep the main question prompt in "questionText". Omit "matchTable" for regular questions.
2. If the paper includes a 5th option (E: अनुत्तरित प्रश्न / Question Not Attempted), include only the 4 substantive options A–D in "options" unless the 5th option is distinct content, OR if 5 options are present keep A–D in "options".
3. If the official answer key marks a question as deleted or starred ("*", "DEL", "Deleted", "X", "Cancelled"), set "isDeleted": true and "correctIndex": -1.
4. Otherwise "correctIndex" must be 0 for A/1, 1 for B/2, 2 for C/3, 3 for D/4.
5. Preserve Hindi Devanagari Unicode accurately.`;
}

async function callGeminiWithFallback(
  apiKey: string,
  parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }>
): Promise<{ text: string; modelUsed: string }> {
  const ai = new GoogleGenAI({ apiKey });
  const models = [PRIMARY_MODEL, FALLBACK_MODEL, 'gemini-2.5-flash'];
  let lastErr: unknown;

  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts }],
        config: {
          temperature: 0.1,
          responseMimeType: 'application/json',
          maxOutputTokens: 65536,
        },
      });
      if (response.text && response.text.trim().length > 0) {
        return { text: response.text, modelUsed: model };
      }
    } catch (err) {
      lastErr = err;
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('All Gemini models failed to respond.');
}

export default async function handler(req: Request, context: Context): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!isAllowedOrigin(req)) {
    return new Response(JSON.stringify({ error: 'Forbidden origin' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const auth = await verifyNetlifyAdmin(req, context);
  if (!auth.ok) {
    return new Response(JSON.stringify({ error: auth.error }), {
      status: auth.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const headerApiKey = (req.headers.get('x-gemini-api-key') || '')
    .trim()
    .replace(/^["']|["']$/g, '');
  const envApiKey = (process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '')
    .trim()
    .replace(/^["']|["']$/g, '');
  const apiKey = headerApiKey || envApiKey;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          'Gemini API key is not configured. Add VITE_GEMINI_API_KEY on Netlify or enter your key in the Admin upload form.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const formData = await req.formData();
    const examTitle = String(formData.get('examTitle') ?? '').trim();
    const questionPaper = formData.get('questionPaper');
    const answerKey = formData.get('answerKey');

    if (!(questionPaper instanceof File)) {
      return new Response(JSON.stringify({ error: 'Missing questionPaper PDF file.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (questionPaper.type && questionPaper.type !== 'application/pdf') {
      return new Response(JSON.stringify({ error: 'questionPaper must be a PDF file.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    let combinedSize = questionPaper.size;
    if (answerKey instanceof File && answerKey.size > 0) {
      if (!ALLOWED_IMAGE_TYPES.has(answerKey.type)) {
        return new Response(
          JSON.stringify({ error: 'answerKey must be a JPG, PNG, or WebP image.' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      combinedSize += answerKey.size;
    }

    if (combinedSize > MAX_COMBINED_BYTES) {
      return new Response(
        JSON.stringify({ error: 'Combined upload size exceeds the 4 MB limit.' }),
        { status: 413, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const pdfBytes = Buffer.from(await questionPaper.arrayBuffer()).toString('base64');
    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
      { text: buildExtractionPrompt(examTitle) },
      { inlineData: { mimeType: 'application/pdf', data: pdfBytes } },
    ];

    if (answerKey instanceof File && answerKey.size > 0) {
      const keyBytes = Buffer.from(await answerKey.arrayBuffer()).toString('base64');
      parts.push({ inlineData: { mimeType: answerKey.type, data: keyBytes } });
    }

    const { text, modelUsed } = await callGeminiWithFallback(apiKey, parts);
    const questions = recoverBalancedJsonObjects(text);

    if (questions.length === 0) {
      return new Response(
        JSON.stringify({
          error: 'Could not extract valid MCQs from the uploaded files. Please verify PDF clarity or try Bulk JSON/CSV import.',
        }),
        { status: 422, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        questions,
        count: questions.length,
        modelUsed,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Unexpected server error';
    const redacted = redactSecrets(rawMsg);
    const isGemini401 = redacted.includes('"code":401') || redacted.includes('Unauthorized');
    const friendlyError = isGemini401
      ? 'Gemini API returned 401 Unauthorized. Please verify your VITE_GEMINI_API_KEY in Netlify Environment Variables (create a valid key at aistudio.google.com/apikey) and trigger a new deploy.'
      : redacted;
    return new Response(
      JSON.stringify({ error: friendlyError }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
