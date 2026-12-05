import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Search,
  Users,
  User,
  Lightbulb,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import {
  runSmartTranslation,
  getPhraseVariant,
  type AddresseeMode,
  type TranslationDirection,
} from '../utils/translator';
import { everydayPhrases } from '../data/phrases';
import { useTheme } from '../context/ThemeContext';
import { formatSyllables } from '../utils/phonetics';
import AudioButton from '../components/AudioButton';
import type { PhraseEntry } from '../types';

const PHRASE_TABS: Array<{ id: 'all' | PhraseEntry['category']; label: string }> = [
  { id: 'all', label: 'All Phrases' },
  { id: 'greetings', label: 'Greetings' },
  { id: 'hospitality', label: 'Hospitality & Table' },
  { id: 'blessings', label: 'Blessings' },
  { id: 'feelings', label: 'Feelings' },
  { id: 'questions', label: 'Introductions' },
  { id: 'everyday', label: 'Everyday' },
];

export default function Translator() {
  const { showScript } = useTheme();
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<TranslationDirection>('en-to-syr');
  const [addressee, setAddressee] = useState<AddresseeMode>('toMale');
  const [phraseTab, setPhraseTab] = useState<'all' | PhraseEntry['category']>('all');

  const results = useMemo(
    () => runSmartTranslation(query, direction, addressee),
    [query, direction, addressee]
  );

  const hasResults =
    results.phraseMatches.length > 0 ||
    results.directWords.length > 0 ||
    results.wordBreakdown.length > 0;

  const filteredPhrases = useMemo(
    () =>
      phraseTab === 'all'
        ? everydayPhrases
        : everydayPhrases.filter((p) => p.category === phraseTab),
    [phraseTab]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Translator &amp; Everyday Phrasebook
        </h1>
        <p className="text-ink-500 dark:text-parchment-300 mt-1">
          100% free &amp; offline-ready lookup across verified Sureth phrases and 700+ dictionary words—with Male, Female, and Group forms built in.
        </p>
      </div>

      {/* Translator Input Card */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 sm:p-7 shadow-card space-y-5">
        {/* Controls Row: Direction + Addressee */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Direction Toggle */}
          <div className="inline-flex items-center gap-2 self-start">
            <span className="text-sm font-bold text-lapis-700 dark:text-gold-300">
              {direction === 'en-to-syr' ? 'English' : 'Chaldean (Sureth)'}
            </span>
            <button
              type="button"
              onClick={() => {
                setDirection((d) => (d === 'en-to-syr' ? 'syr-to-en' : 'en-to-syr'));
                setQuery('');
              }}
              aria-label="Swap translation direction"
              className="p-2 rounded-xl bg-parchment-100 dark:bg-lapis-800 hover:bg-lapis-100 dark:hover:bg-lapis-700 text-lapis-700 dark:text-gold-300 transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-lapis-700 dark:text-gold-300">
              {direction === 'en-to-syr' ? 'Chaldean (Sureth)' : 'English'}
            </span>
          </div>

          {/* Addressee (Gender) Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
              Speaking to:
            </span>
            <div className="inline-flex rounded-xl bg-parchment-100 dark:bg-lapis-950 p-1 border border-parchment-200 dark:border-lapis-800">
              {[
                { id: 'toMale' as const, label: 'Male (-okh)', icon: User },
                { id: 'toFemale' as const, label: 'Female (-akh)', icon: User },
                { id: 'toGroup' as const, label: 'Group (-okhon)', icon: Users },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={addressee === opt.id}
                    onClick={() => setAddressee(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                      addressee === opt.id
                        ? 'bg-lapis-600 text-white shadow-sm'
                        : 'text-ink-600 dark:text-parchment-200 hover:text-ink-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="relative">
          <Search
            className="w-5 h-5 text-ink-500 absolute left-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              direction === 'en-to-syr'
                ? 'Type an English phrase or word (e.g., "How are you", "Thank you", "water")...'
                : 'Type a spoken Chaldean word or Syriac script (e.g., "Shlamalokh", "Basima", "ܫܠܡܐ")...'
            }
            aria-label="Text to translate"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-parchment-50 dark:bg-lapis-950 border-2 border-parchment-200 dark:border-lapis-800 text-ink-900 dark:text-white text-base sm:text-lg focus:border-lapis-500 outline-none"
          />
        </div>

        {/* Quick Examples */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
            Try:
          </span>
          {(direction === 'en-to-syr'
            ? ['Hello', 'How are you', 'Thank you', 'God bless you', 'The food is delicious', 'I love you', 'Water please']
            : ['Shlamalokh', 'Dakhiwat', 'Basimta', 'Bshina', 'Lakhma', 'Mya']
          ).map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setQuery(sample)}
              className="px-3 py-1.5 rounded-full bg-parchment-100 dark:bg-lapis-800 hover:bg-lapis-100 dark:hover:bg-lapis-700 text-xs font-semibold text-ink-700 dark:text-parchment-100 transition-colors"
            >
              {sample}
            </button>
          ))}
        </div>
      </section>

      {/* Live Translation Results */}
      {query.trim() && (
        <section aria-live="polite" className="space-y-6">
          {!hasResults ? (
            <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-dashed border-parchment-300 dark:border-lapis-700 p-10 text-center">
              <p className="font-bold text-lg">No exact phrase or word match found yet</p>
              <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1">
                Try searching individual key words (like &ldquo;bread&rdquo;, &ldquo;mother&rdquo;, or &ldquo;morning&rdquo;) or browse the Everyday Phrasebook below.
              </p>
            </div>
          ) : (
            <>
              {/* Curated Phrasebook Matches */}
              {results.phraseMatches.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-tigris-700 dark:text-tigris-400 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Natural Spoken Chaldean Phrases
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {results.phraseMatches.map(({ phrase, activeVariant, variantLabel, variantKey }) => (
                      <div
                        key={phrase.id}
                        className="rounded-2xl bg-white dark:bg-lapis-900 border-2 border-tigris-500/40 p-5 shadow-card space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-400">
                            {variantLabel}
                          </span>
                          <span className="text-xs font-semibold text-ink-500 dark:text-parchment-300">
                            {phrase.english}
                          </span>
                        </div>

                        <div>
                          <p className="font-display text-2xl sm:text-3xl font-bold text-lapis-700 dark:text-white">
                            {activeVariant.word}
                          </p>
                          <p className="text-sm font-medium text-ink-500 dark:text-parchment-300 mt-0.5">
                            {formatSyllables(activeVariant.phonetic)}
                          </p>
                          {showScript && activeVariant.script && (
                            <p className="syriac-text text-2xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
                              {activeVariant.script}
                            </p>
                          )}
                        </div>

                        <AudioButton
                          wordId={`${phrase.id}-${variantKey}`}
                          wordText={activeVariant.word}
                          showSlow
                        />

                        {(phrase.literal || phrase.culturalNote) && (
                          <p className="text-xs text-ink-600 dark:text-parchment-200 bg-parchment-50 dark:bg-lapis-950/70 rounded-xl p-3 leading-relaxed">
                            <Lightbulb className="w-3.5 h-3.5 inline mr-1.5 text-gold-600 dark:text-gold-400 -mt-0.5" />
                            {phrase.literal ? <em>Lit. &ldquo;{phrase.literal}&rdquo;. </em> : null}
                            {phrase.culturalNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Dictionary Hits */}
              {results.directWords.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-lapis-700 dark:text-lapis-300">
                    Dictionary Matches
                  </h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {results.directWords.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card flex flex-col justify-between gap-3"
                      >
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-lapis-200">
                            {entry.category}
                          </span>
                          <p className="font-display text-2xl font-bold mt-2">{entry.word}</p>
                          <p className="text-sm text-ink-500 dark:text-parchment-300">
                            {formatSyllables(entry.phonetic)}
                          </p>
                          {showScript && entry.script && (
                            <p className="syriac-text text-2xl text-gold-700 dark:text-gold-300 mt-1" lang="syr">
                              {entry.script}
                            </p>
                          )}
                          <p className="text-base font-bold text-ink-800 dark:text-parchment-100 mt-3 pt-2 border-t border-parchment-100 dark:border-lapis-800">
                            {entry.translation}
                          </p>
                        </div>
                        <AudioButton wordId={entry.id} wordText={entry.word} compact />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Word-by-Word Breakdown */}
              {results.wordBreakdown.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-600 dark:text-parchment-300">
                    Word-by-Word Breakdown
                  </h2>
                  <div className="space-y-4">
                    {results.wordBreakdown.map((item) => (
                      <div
                        key={item.token}
                        className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-4 sm:p-5"
                      >
                        <p className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400 mb-3">
                          &ldquo;{item.token}&rdquo;
                        </p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          {item.matches.map((entry) => (
                            <div
                              key={entry.id}
                              className="rounded-xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-3.5 flex flex-col justify-between gap-2"
                            >
                              <div>
                                <p className="font-bold text-lg text-ink-900 dark:text-white">
                                  {entry.word}
                                </p>
                                <p className="text-xs text-ink-500 dark:text-parchment-300">
                                  {formatSyllables(entry.phonetic)}
                                </p>
                                {showScript && entry.script && (
                                  <p className="syriac-text text-xl text-gold-700 dark:text-gold-300 mt-1" lang="syr">
                                    {entry.script}
                                  </p>
                                )}
                                <p className="text-xs font-semibold text-ink-700 dark:text-parchment-200 mt-2">
                                  {entry.translation}
                                </p>
                              </div>
                              <AudioButton wordId={entry.id} wordText={entry.word} compact />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* Browseable Everyday Phrasebook */}
      <section aria-labelledby="phrasebook-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 id="phrasebook-heading" className="font-display text-2xl font-bold flex items-center gap-2">
              <BookMarked className="w-6 h-6 text-gold-600 dark:text-gold-400" />
              Everyday Chaldean Phrasebook
            </h2>
            <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5">
              Switch the &ldquo;Speaking to&rdquo; toggle above to instantly see Male, Female, and Group endings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {PHRASE_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setPhraseTab(t.id)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                phraseTab === t.id
                  ? 'bg-lapis-600 text-white'
                  : 'bg-white dark:bg-lapis-900 text-ink-600 dark:text-parchment-200 border border-parchment-200 dark:border-lapis-800 hover:border-lapis-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filteredPhrases.map((phrase) => {
            const { variant, label, key } = getPhraseVariant(phrase, addressee);
            return (
              <article
                key={phrase.id}
                className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-bold text-ink-700 dark:text-parchment-200">
                      {phrase.english}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 shrink-0">
                      {label}
                    </span>
                  </div>

                  <p className="font-display text-2xl font-bold text-lapis-700 dark:text-white">
                    {variant.word}
                  </p>
                  <p className="text-sm font-medium text-ink-500 dark:text-parchment-300 mt-0.5">
                    {formatSyllables(variant.phonetic)}
                  </p>
                  {showScript && variant.script && (
                    <p className="syriac-text text-2xl text-gold-700 dark:text-gold-300 mt-1.5" lang="syr">
                      {variant.script}
                    </p>
                  )}

                  <div className="mt-3">
                    <AudioButton
                      wordId={`${phrase.id}-${key}`}
                      wordText={variant.word}
                      compact
                      showSlow
                    />
                  </div>
                </div>

                {(phrase.literal || phrase.culturalNote) && (
                  <p className="text-xs text-ink-600 dark:text-parchment-200 pt-2.5 border-t border-parchment-100 dark:border-lapis-800 leading-relaxed">
                    {phrase.literal ? <em>Lit. &ldquo;{phrase.literal}&rdquo;. </em> : null}
                    {phrase.culturalNote}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
