/**
 * Forgiving phonetic & transliteration matching for spoken Chaldean (Sureth).
 * Because Chaldean is transliterated into English in multiple natural ways
 * (e.g., Shlama / Shlomo, Kh / Ch, apostrophes, hyphens), learners shouldn't
 * be marked wrong for harmless spelling variations.
 */

export function formatSyllables(phonetic: string): string {
  return phonetic.replace(/-/g, ' · ').replace(/\s+/g, ' ').trim();
}

export function normalizeChaldean(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics (ṭ -> t, š -> s, ḥ -> h)
    .replace(/['’`\-_.,!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function phoneticCanonical(input: string): string {
  return normalizeChaldean(input)
    .replace(/ch/g, 'kh')
    .replace(/th/g, 't')
    .replace(/oo/g, 'u')
    .replace(/ee/g, 'i')
    .replace(/v/g, 'w')
    .replace(/q/g, 'k')
    .replace(/\s+/g, '');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

export interface AnswerCheckResult {
  isCorrect: boolean;
  isExact: boolean;
  note?: string;
}

export function checkChaldeanAnswer(
  userInput: string,
  expected: string,
  acceptedAnswers: string[] = []
): AnswerCheckResult {
  const candidates = [expected, ...acceptedAnswers];
  const normInput = normalizeChaldean(userInput);

  if (!normInput) return { isCorrect: false, isExact: false };

  for (const candidate of candidates) {
    if (normInput === normalizeChaldean(candidate)) {
      return { isCorrect: true, isExact: true };
    }
  }

  const canonInput = phoneticCanonical(userInput);
  for (const candidate of candidates) {
    const canonCandidate = phoneticCanonical(candidate);
    if (canonInput === canonCandidate) {
      return {
        isCorrect: true,
        isExact: false,
        note: `Accepted phonetic spelling! Standard form: "${expected}"`,
      };
    }
    // Allow 1 typo on longer words (>= 5 letters)
    if (canonCandidate.length >= 5 && levenshtein(canonInput, canonCandidate) <= 1) {
      return {
        isCorrect: true,
        isExact: false,
        note: `Close enough! Standard spelling: "${expected}"`,
      };
    }
  }

  return { isCorrect: false, isExact: false };
}
