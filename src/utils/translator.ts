import { dictionaryData } from '../data/dictionary';
import { everydayPhrases } from '../data/phrases';
import type { DictionaryWord, PhraseEntry, PhraseVariant } from '../types';
import { normalizeChaldean } from './phonetics';

export type AddresseeMode = 'toMale' | 'toFemale' | 'toGroup';
export type TranslationDirection = 'en-to-syr' | 'syr-to-en';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'is', 'am', 'are', 'was', 'were', 'be', 'do', 'does',
  'did', 'would', 'could', 'should', 'can', 'will', 'please', 'very', 'just',
  'my', 'your', 'this', 'that', 'it', 'me',
]);

const SYNONYMS: Record<string, string[]> = {
  hi: ['hello', 'peace'],
  hey: ['hello', 'peace'],
  thanks: ['thank you'],
  mom: ['mother'],
  mama: ['mother'],
  dad: ['father'],
  papa: ['father'],
  grandpa: ['grandfather'],
  grandma: ['grandmother'],
  bro: ['brother'],
  sis: ['sister'],
  kid: ['child', 'boy', 'girl'],
  house: ['home'],
  car: ['vehicle'],
  shut: ['close', 'closed'],
  big: ['large', 'great', 'much'],
  small: ['little', 'tiny'],
  good: ['well', 'fine', 'nice'],
  pretty: ['beautiful'],
  glad: ['happy'],
  ill: ['sick'],
  tea: ['chai'],
  bye: ['goodbye'],
};

export interface SmartTranslationOutput {
  direction: TranslationDirection;
  phraseMatches: Array<{
    phrase: PhraseEntry;
    activeVariant: PhraseVariant;
    variantLabel: string;
    variantKey: 'neutral' | 'toMale' | 'toFemale' | 'toGroup';
  }>;
  directWords: DictionaryWord[];
  wordBreakdown: Array<{
    token: string;
    matches: DictionaryWord[];
  }>;
}

export function getPhraseVariant(
  phrase: PhraseEntry,
  addressee: AddresseeMode
): { variant: PhraseVariant; label: string; key: 'neutral' | 'toMale' | 'toFemale' | 'toGroup' } {
  if (addressee === 'toMale' && phrase.toMale) {
    return { variant: phrase.toMale, label: 'To a male', key: 'toMale' };
  }
  if (addressee === 'toFemale' && phrase.toFemale) {
    return { variant: phrase.toFemale, label: 'To a female', key: 'toFemale' };
  }
  if (addressee === 'toGroup' && phrase.toGroup) {
    return { variant: phrase.toGroup, label: 'To a group', key: 'toGroup' };
  }
  if (phrase.neutral) return { variant: phrase.neutral, label: 'Universal', key: 'neutral' };
  if (phrase.toMale) return { variant: phrase.toMale, label: 'To a male', key: 'toMale' };
  if (phrase.toFemale) return { variant: phrase.toFemale, label: 'To a female', key: 'toFemale' };
  return { variant: phrase.toGroup!, label: 'To a group', key: 'toGroup' };
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesEnglishWord(translation: string, queryWord: string): boolean {
  const lower = translation.toLowerCase();
  const q = queryWord.toLowerCase();
  if (lower === q) return true;
  if (lower.split('/').some((p) => p.trim() === q)) return true;
  return new RegExp(`\\b${escapeRegExp(q)}\\b`, 'i').test(lower);
}

export function runSmartTranslation(
  rawInput: string,
  direction: TranslationDirection,
  addressee: AddresseeMode
): SmartTranslationOutput {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { direction, phraseMatches: [], directWords: [], wordBreakdown: [] };
  }

  const lower = trimmed.toLowerCase();
  const norm = normalizeChaldean(trimmed);

  // 1. Search Phrasebook
  const phraseMatches: SmartTranslationOutput['phraseMatches'] = [];
  for (const phrase of everydayPhrases) {
    let matched = false;
    if (direction === 'en-to-syr') {
      matched =
        phrase.english.toLowerCase().includes(lower) ||
        phrase.keywords.some((kw) => lower.includes(kw) || kw.includes(lower));
    } else {
      const variants = [phrase.neutral, phrase.toMale, phrase.toFemale, phrase.toGroup].filter(
        Boolean
      ) as PhraseVariant[];
      matched = variants.some(
        (v) =>
          normalizeChaldean(v.word).includes(norm) ||
          normalizeChaldean(v.phonetic).includes(norm) ||
          (v.script && v.script.includes(trimmed))
      );
    }
    if (matched) {
      const { variant, label, key } = getPhraseVariant(phrase, addressee);
      phraseMatches.push({ phrase, activeVariant: variant, variantLabel: label, variantKey: key });
    }
  }

  // 2. Direct Dictionary Matches
  const directWords: DictionaryWord[] = [];
  if (direction === 'en-to-syr') {
    for (const entry of dictionaryData) {
      const t = entry.translation.toLowerCase();
      if (t === lower || t.split('/').some((part) => part.trim() === lower)) {
        directWords.push(entry);
      }
    }
  } else {
    for (const entry of dictionaryData) {
      if (
        normalizeChaldean(entry.word).includes(norm) ||
        normalizeChaldean(entry.phonetic).includes(norm) ||
        (entry.script && entry.script.includes(trimmed))
      ) {
        directWords.push(entry);
      }
    }
  }

  // 3. Multi-word breakdown (especially helpful for English -> Chaldean sentences)
  const wordBreakdown: SmartTranslationOutput['wordBreakdown'] = [];
  if (direction === 'en-to-syr') {
    const tokens = lower
      .replace(/[?!.,'"]/g, '')
      .split(/\s+/)
      .filter((t) => t.length > 0 && !STOP_WORDS.has(t));

    const seenTokens = new Set<string>();
    for (const token of tokens) {
      if (seenTokens.has(token)) continue;
      seenTokens.add(token);

      const searchTerms = [token, ...(SYNONYMS[token] || [])];
      const matchesMap = new Map<string, DictionaryWord>();
      for (const term of searchTerms) {
        for (const entry of dictionaryData) {
          if (matchesEnglishWord(entry.translation, term)) {
            matchesMap.set(entry.id, entry);
          }
        }
      }

      if (matchesMap.size > 0) {
        // Prioritize gender match for addressee
        const sorted = Array.from(matchesMap.values()).sort((a, b) => {
          const desired = addressee === 'toMale' ? 'to-male' : addressee === 'toFemale' ? 'to-female' : undefined;
          const aBoost = desired && a.gender === desired ? 1 : 0;
          const bBoost = desired && b.gender === desired ? 1 : 0;
          return bBoost - aBoost;
        });
        wordBreakdown.push({ token, matches: sorted.slice(0, 4) });
      }
    }
  }

  return {
    direction,
    phraseMatches: phraseMatches.slice(0, 6),
    directWords: directWords.slice(0, 12),
    wordBreakdown,
  };
}
