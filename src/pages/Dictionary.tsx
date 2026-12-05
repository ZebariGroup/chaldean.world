import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Star,
  PlusCircle,
  CheckCircle2,
  Mic,
  X,
  Lightbulb,
  Volume2,
} from 'lucide-react';
import { dictionaryData } from '../data/dictionary';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { formatSyllables, normalizeChaldean } from '../utils/phonetics';
import { getAllPlayableWordIds, subscribeAudioCatalog } from '../services/audio';
import AudioButton from '../components/AudioButton';
import type { DictionaryWord } from '../types';

const GENDER_LABELS: Record<string, string> = {
  'to-male': 'To a male',
  'to-female': 'To a female',
  masculine: 'Masculine',
  feminine: 'Feminine',
  plural: 'Plural',
};

export default function Dictionary() {
  const {
    toggleFavorite,
    isFavorite,
    addWordToReview,
    wordReviews,
  } = useProgress();
  const { showScript } = useTheme();

  const [searchTerm, setSearchTerm] = useState('');
  const [debounced, setDebounced] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [audioOnly, setAudioOnly] = useState(false);
  const [selectedWord, setSelectedWord] = useState<DictionaryWord | null>(null);
  const [audioTick, setAudioTick] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(searchTerm), 180);
    return () => window.clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    return subscribeAudioCatalog(() => setAudioTick((v) => v + 1));
  }, []);

  useEffect(() => {
    if (!selectedWord) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWord(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedWord]);

  const recordedSet = useMemo(() => new Set(getAllPlayableWordIds()), [audioTick]);
  const dictionaryAudioCount = useMemo(
    () => dictionaryData.filter((w) => recordedSet.has(w.id)).length,
    [recordedSet]
  );

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(dictionaryData.map((d) => d.category))).sort()],
    []
  );

  const filteredWords = useMemo(() => {
    let list = dictionaryData;
    if (favoritesOnly) {
      list = list.filter((w) => isFavorite(w.id));
    }
    if (audioOnly) {
      list = list.filter((w) => recordedSet.has(w.id));
    }
    if (selectedCategory !== 'all') {
      list = list.filter((w) => w.category === selectedCategory);
    }

    const q = debounced.trim();
    if (!q) return list;

    const qLower = q.toLowerCase();
    const qNorm = normalizeChaldean(q);

    return list
      .map((entry) => {
        let score = 0;
        const wLower = entry.word.toLowerCase();
        const wNorm = normalizeChaldean(entry.word);
        const tLower = entry.translation.toLowerCase();
        const pNorm = normalizeChaldean(entry.phonetic);

        if (wLower === qLower || wNorm === qNorm) score += 120;
        if (tLower === qLower) score += 120;
        if (entry.script === q) score += 120;

        if (wLower.startsWith(qLower) || wNorm.startsWith(qNorm)) score += 60;
        if (tLower.startsWith(qLower)) score += 60;
        if (pNorm.startsWith(qNorm)) score += 45;

        if (wNorm.includes(qNorm)) score += 30;
        if (tLower.includes(qLower)) score += 30;
        if (pNorm.includes(qNorm)) score += 20;
        if (entry.script.includes(q)) score += 25;

        return { entry, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.entry.word.localeCompare(b.entry.word)))
      .map((x) => x.entry);
  }, [debounced, selectedCategory, favoritesOnly, audioOnly, isFavorite, recordedSet]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Living Dictionary</h1>
          <p className="text-ink-500 dark:text-parchment-300 mt-1">
            {filteredWords.length} of {dictionaryData.length} verified Chaldean (Sureth) words
          </p>
        </div>
        <Link
          to="/studio"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-300 dark:border-gold-500/30 font-bold text-sm hover:bg-gold-200/70 transition-colors self-start sm:self-auto"
        >
          <Mic className="w-4 h-4" />
          <span>Contribute Pronunciations</span>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-4 sm:p-5 shadow-card space-y-3">
        <div className="relative">
          <Search
            className="w-5 h-5 text-ink-500 absolute left-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search English, spoken Chaldean (Shlama), phonetics, or Syriac script..."
            aria-label="Search Chaldean dictionary"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-parchment-50 dark:bg-lapis-950 border-2 border-parchment-200 dark:border-lapis-800 text-ink-900 dark:text-white text-base focus:border-lapis-500 outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
            className="px-4 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-semibold capitalize outline-none focus:border-lapis-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((f) => !f)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
              favoritesOnly
                ? 'bg-gold-500 text-ink-900 border-gold-500'
                : 'bg-parchment-50 dark:bg-lapis-950 text-ink-600 dark:text-parchment-200 border-parchment-300 dark:border-lapis-700 hover:border-gold-400'
            }`}
          >
            <Star className={`w-4 h-4 ${favoritesOnly ? 'fill-current' : ''}`} />
            <span>Favorites</span>
          </button>

          <button
            type="button"
            aria-pressed={audioOnly}
            onClick={() => setAudioOnly((a) => !a)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
              audioOnly
                ? 'bg-lapis-600 text-white border-lapis-600'
                : 'bg-parchment-50 dark:bg-lapis-950 text-ink-600 dark:text-parchment-200 border-parchment-300 dark:border-lapis-700 hover:border-lapis-400'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>Has Audio ({dictionaryAudioCount})</span>
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filteredWords.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWords.map((entry) => {
            const fav = isFavorite(entry.id);
            const inReview = Boolean(wordReviews[entry.id]);

            return (
              <article
                key={entry.id}
                onClick={() => setSelectedWord(entry)}
                className="group cursor-pointer rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 hover:border-lapis-400 dark:hover:border-gold-400/60 p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-lapis-200">
                        {entry.category}
                      </span>
                      {entry.gender && GENDER_LABELS[entry.gender] && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
                          {GENDER_LABELS[entry.gender]}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(entry.id);
                      }}
                      aria-label={fav ? `Remove ${entry.word} from favorites` : `Favorite ${entry.word}`}
                      aria-pressed={fav}
                      className={`p-1.5 rounded-full transition-colors ${
                        fav
                          ? 'text-gold-500 bg-gold-50 dark:bg-gold-500/15'
                          : 'text-ink-500 hover:bg-parchment-100 dark:hover:bg-lapis-800'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Spoken Hero First */}
                  <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white group-hover:text-lapis-600 dark:group-hover:text-gold-300 transition-colors">
                    {entry.word}
                  </h2>
                  <p className="text-sm font-medium text-ink-500 dark:text-parchment-300 mt-0.5">
                    {formatSyllables(entry.phonetic)}
                  </p>

                  {showScript && entry.script && (
                    <p className="syriac-text text-2xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
                      {entry.script}
                    </p>
                  )}

                  <p className="text-base font-bold text-ink-800 dark:text-parchment-100 mt-3 pt-3 border-t border-parchment-100 dark:border-lapis-800">
                    {entry.translation}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between gap-2 pt-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AudioButton
                    wordId={entry.id}
                    wordText={entry.word}
                    phonetic={entry.phonetic}
                    compact
                  />

                  <button
                    type="button"
                    onClick={() => addWordToReview(entry.id, true)}
                    disabled={inReview}
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full transition-colors ${
                      inReview
                        ? 'text-tigris-700 dark:text-tigris-400 bg-tigris-50 dark:bg-tigris-600/20'
                        : 'text-lapis-600 dark:text-lapis-300 hover:bg-lapis-50 dark:hover:bg-lapis-800'
                    }`}
                  >
                    {inReview ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> In Review
                      </>
                    ) : (
                      <>
                        <PlusCircle className="w-3.5 h-3.5" /> Study Word
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 rounded-3xl bg-white dark:bg-lapis-900 border border-dashed border-parchment-300 dark:border-lapis-700">
          <p className="font-bold text-lg">No matching words found</p>
          <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1">
            Try clearing your filters or searching a simpler spelling.
          </p>
        </div>
      )}

      {/* Word Detail Modal */}
      {selectedWord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/65 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="word-detail-title"
          onClick={() => setSelectedWord(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-lapis-200">
                    {selectedWord.category}
                  </span>
                  {selectedWord.gender && GENDER_LABELS[selectedWord.gender] && (
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
                      {GENDER_LABELS[selectedWord.gender]}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  aria-label="Close word details"
                  className="p-2 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <h2 id="word-detail-title" className="font-display text-4xl font-bold text-ink-900 dark:text-white">
                  {selectedWord.word}
                </h2>
                <p className="text-lg font-medium text-ink-500 dark:text-parchment-300 mt-1">
                  {formatSyllables(selectedWord.phonetic)}
                </p>
                {selectedWord.script && (
                  <p className="syriac-text text-4xl text-gold-700 dark:text-gold-300 mt-3" lang="syr">
                    {selectedWord.script}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-parchment-200 dark:border-lapis-800">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  English Meaning
                </p>
                <p className="text-2xl font-bold text-lapis-700 dark:text-white mt-1">
                  {selectedWord.translation}
                </p>
              </div>

              {selectedWord.culturalNote && (
                <div className="rounded-2xl bg-gold-50 dark:bg-gold-500/10 border border-gold-200 dark:border-gold-500/30 p-4 text-sm text-ink-800 dark:text-parchment-100 leading-relaxed flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0 mt-0.5" />
                  <span>{selectedWord.culturalNote}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <AudioButton
                  wordId={selectedWord.id}
                  wordText={selectedWord.word}
                  phonetic={selectedWord.phonetic}
                  showSlow
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addWordToReview(selectedWord.id, true)}
                    disabled={Boolean(wordReviews[selectedWord.id])}
                    className="px-4 py-2 rounded-xl bg-lapis-600 hover:bg-lapis-700 disabled:bg-tigris-600 text-white text-sm font-bold"
                  >
                    {wordReviews[selectedWord.id] ? 'In Your Review Deck' : '+ Add to Review'}
                  </button>
                  <Link
                    to={`/studio?word=${encodeURIComponent(selectedWord.id)}`}
                    className="p-2.5 rounded-xl border border-parchment-300 dark:border-lapis-700 hover:border-gold-400 text-ink-700 dark:text-parchment-200"
                    title="Record native pronunciation in Voice Studio"
                    aria-label="Record native pronunciation in Voice Studio"
                  >
                    <Mic className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
