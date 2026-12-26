import type { MatchTable, Question } from '../types/exam';

export interface ParsedBulkResult {
  questions: Question[];
  detectedOptionE: boolean;
  warnings: string[];
}

/**
 * Recovers complete JSON question objects even if an LLM JSON array response was truncated.
 */
export function recoverBalancedJsonObjects<T = Record<string, unknown>>(rawText: string): T[] {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed as T[];
    if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { questions?: unknown[] }).questions)) {
      return (parsed as { questions: T[] }).questions;
    }
  } catch {
    // Fall back to balanced-object scanning
  }

  const arrayStart = cleaned.indexOf('[');
  if (arrayStart === -1) return [];

  const recovered: T[] = [];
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
            const obj = JSON.parse(slice) as T;
            if (obj && typeof obj === 'object') {
              recovered.push(obj);
            }
          } catch {
            // Skip malformed object
          }
          objectStart = -1;
        }
      }
    }
  }

  return recovered;
}

export function normalizeAnswerIndex(raw: unknown): { correctIndex: number; isDeleted: boolean } {
  if (raw === null || raw === undefined) {
    return { correctIndex: 0, isDeleted: false };
  }
  if (typeof raw === 'number') {
    if (raw === -1) return { correctIndex: -1, isDeleted: true };
    if (raw >= 0 && raw <= 3) return { correctIndex: raw, isDeleted: false };
    if (raw >= 1 && raw <= 4) return { correctIndex: raw - 1, isDeleted: false };
  }
  const str = String(raw).trim().toUpperCase();
  if (str === '*' || str === 'DEL' || str === 'DELETED' || str === 'CANCELLED' || str === 'X' || str === '-1') {
    return { correctIndex: -1, isDeleted: true };
  }
  if (str === 'A' || str === '1' || str === '0') return { correctIndex: 0, isDeleted: false };
  if (str === 'B' || str === '2') return { correctIndex: 1, isDeleted: false };
  if (str === 'C' || str === '3') return { correctIndex: 2, isDeleted: false };
  if (str === 'D' || str === '4') return { correctIndex: 3, isDeleted: false };
  return { correctIndex: 0, isDeleted: false };
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentField.trim());
      if (currentRow.some((c) => c.length > 0)) rows.push(currentRow);
      currentRow = [];
      currentField = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentField.trim());
      if (currentRow.some((c) => c.length > 0)) rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  currentRow.push(currentField.trim());
  if (currentRow.some((c) => c.length > 0)) rows.push(currentRow);
  return rows;
}

function normalizeQuestionRecord(
  rec: Record<string, unknown>,
  index: number
): { question: Question | null; hasOptionE: boolean } {
  const qText = String(rec.questionText ?? rec.question ?? rec.stem ?? '').trim();
  if (!qText) return { question: null, hasOptionE: false };

  let options: string[] = [];
  let hasOptionE = false;

  if (Array.isArray(rec.options)) {
    const rawOpts = rec.options.map((o) => String(o ?? '').trim());
    if (rawOpts.length >= 5) {
      hasOptionE = true;
      options = rawOpts.slice(0, 4);
    } else {
      options = rawOpts.slice(0, 4);
    }
  } else {
    options = [
      String(rec.optionA ?? rec.a ?? '').trim(),
      String(rec.optionB ?? rec.b ?? '').trim(),
      String(rec.optionC ?? rec.c ?? '').trim(),
      String(rec.optionD ?? rec.d ?? '').trim(),
    ];
    if (rec.optionE && String(rec.optionE).trim().length > 0) {
      hasOptionE = true;
    }
  }

  while (options.length < 4) options.push('');

  const explicitDeleted = Boolean(rec.isDeleted);
  const ansInfo = normalizeAnswerIndex(
    rec.correctIndex ?? rec.correctAnswer ?? rec.answer ?? rec.key
  );
  const isDeleted = explicitDeleted || ansInfo.isDeleted;
  const correctIndex = isDeleted ? -1 : ansInfo.correctIndex;

  let matchTable: MatchTable | undefined;
  if (rec.matchTable && typeof rec.matchTable === 'object') {
    const mt = rec.matchTable as Record<string, unknown>;
    if (Array.isArray(mt.rows) && mt.rows.length > 0) {
      matchTable = {
        leftHeader: mt.leftHeader ? String(mt.leftHeader) : 'सूची-I',
        rightHeader: mt.rightHeader ? String(mt.rightHeader) : 'सूची-II',
        rows: mt.rows.map((r) => {
          const row = r as Record<string, unknown>;
          return {
            left: String(row.left ?? ''),
            right: String(row.right ?? ''),
          };
        }),
      };
    }
  } else if (typeof rec.matchTable === 'string' && rec.matchTable.trim().startsWith('{')) {
    try {
      const parsedMt = JSON.parse(rec.matchTable) as MatchTable;
      if (Array.isArray(parsedMt.rows) && parsedMt.rows.length > 0) {
        matchTable = parsedMt;
      }
    } catch {
      // Ignore invalid matchTable JSON string
    }
  }

  return {
    question: {
      id: String(rec.id ?? `q-${index + 1}`),
      questionText: qText,
      options,
      correctIndex,
      isDeleted,
      subject: rec.subject ? String(rec.subject).trim() : undefined,
      explanation: rec.explanation ? String(rec.explanation).trim() : undefined,
      matchTable,
    },
    hasOptionE,
  };
}

export function parseBulkQuestionsInput(input: string): ParsedBulkResult {
  const trimmed = input.trim();
  const warnings: string[] = [];
  let detectedOptionE = false;

  if (!trimmed) {
    return { questions: [], detectedOptionE: false, warnings: ['Input is empty.'] };
  }

  // Auto-detect JSON
  if (trimmed.startsWith('[') || trimmed.startsWith('{') || trimmed.startsWith('```')) {
    const rawObjects = recoverBalancedJsonObjects<Record<string, unknown>>(trimmed);
    const questions: Question[] = [];
    rawObjects.forEach((obj, idx) => {
      const res = normalizeQuestionRecord(obj, idx);
      if (res.hasOptionE) detectedOptionE = true;
      if (res.question) questions.push(res.question);
    });
    if (questions.length === 0) {
      warnings.push('No valid question objects found in JSON input.');
    }
    return { questions, detectedOptionE, warnings };
  }

  // Otherwise parse as CSV
  const rows = parseCsvRows(trimmed);
  if (rows.length === 0) {
    return { questions: [], detectedOptionE: false, warnings: ['No rows found in CSV input.'] };
  }

  const headerRow = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const hasHeader =
    headerRow.includes('questiontext') ||
    headerRow.includes('question') ||
    headerRow.includes('optiona');

  const dataRows = hasHeader ? rows.slice(1) : rows;
  const questions: Question[] = [];

  dataRows.forEach((cols, idx) => {
    let rec: Record<string, unknown>;
    if (hasHeader) {
      rec = {};
      headerRow.forEach((key, colIdx) => {
        const val = cols[colIdx] ?? '';
        if (key === 'questiontext' || key === 'question' || key === 'stem') rec.questionText = val;
        else if (key === 'optiona' || key === 'a') rec.optionA = val;
        else if (key === 'optionb' || key === 'b') rec.optionB = val;
        else if (key === 'optionc' || key === 'c') rec.optionC = val;
        else if (key === 'optiond' || key === 'd') rec.optionD = val;
        else if (key === 'optione' || key === 'e') rec.optionE = val;
        else if (key === 'correctanswer' || key === 'answer' || key === 'correctindex' || key === 'key') {
          rec.correctAnswer = val;
        } else if (key === 'subject') rec.subject = val;
        else if (key === 'explanation') rec.explanation = val;
        else if (key === 'matchtable') rec.matchTable = val;
      });
    } else {
      // Positional CSV: questionText, A, B, C, D, [E if >=8 cols or detected], answer, subject, explanation
      const hasECol = cols.length >= 8;
      rec = {
        questionText: cols[0] ?? '',
        optionA: cols[1] ?? '',
        optionB: cols[2] ?? '',
        optionC: cols[3] ?? '',
        optionD: cols[4] ?? '',
        optionE: hasECol ? cols[5] : undefined,
        correctAnswer: hasECol ? cols[6] : cols[5],
        subject: hasECol ? cols[7] : cols[6],
        explanation: hasECol ? cols[8] : cols[7],
      };
    }

    const res = normalizeQuestionRecord(rec, idx);
    if (res.hasOptionE) detectedOptionE = true;
    if (res.question) {
      questions.push(res.question);
    } else {
      warnings.push(`Row ${idx + (hasHeader ? 2 : 1)} skipped (missing question text).`);
    }
  });

  return { questions, detectedOptionE, warnings };
}
