export type LanguageMode = 'both' | 'hi' | 'en';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const LATIN_RE = /[A-Za-z]/;

/**
 * Extracts Hindi-only, English-only, or Both from a bilingual string formatted with
 * newline-separated blocks or "Hindi / English" slash-separated options.
 */
export function formatBilingualText(text: string, mode: LanguageMode): string {
  if (!text || mode === 'both') return text;

  // 1. Handle newline-separated bilingual blocks (common in question stems)
  if (text.includes('\n')) {
    const lines = text.split('\n');
    const filtered = lines.filter((line) => {
      const hasHi = DEVANAGARI_RE.test(line);
      const hasEn = LATIN_RE.test(line);
      if (mode === 'hi') {
        return hasHi || !hasEn;
      }
      // mode === 'en'
      return hasEn && !hasHi ? true : !hasHi && !hasEn;
    });
    if (filtered.length > 0) {
      return filtered.join('\n').trim();
    }
  }

  // 2. Handle "Hindi / English" inline separator (common in options)
  if (text.includes(' / ')) {
    const parts = text.split(' / ').map((p) => p.trim());
    if (parts.length === 2) {
      const [first, second] = parts;
      const firstHasHi = DEVANAGARI_RE.test(first);
      const secondHasHi = DEVANAGARI_RE.test(second);
      if (firstHasHi && !secondHasHi) {
        return mode === 'hi' ? first : second;
      }
      if (!firstHasHi && secondHasHi) {
        return mode === 'hi' ? second : first;
      }
    }
  }

  return text;
}
