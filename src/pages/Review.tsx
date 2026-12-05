import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { dictionaryData, resolveWordByLegacyOrId } from '../data/dictionary';
import { formatSyllables } from '../utils/phonetics';
import AudioButton from '../components/AudioButton';
import type { DictionaryWord } from '../types';

export default function Review() {
  const {
    getWordsToReview,
    updateWordReview,
    previewReviewInterval,
    incorrectAnswers,
    clearIncorrectAnswers,
    wordReviews,
  } = useProgress();
  const { showScript } = useTheme();

  const [mode, setMode] = useState<'srs' | 'mistakes' | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  const dueWordIds = getWordsToReview();

  const deck = useMemo<DictionaryWord[]>(() => {
    if (mode === 'srs') {
      return dueWordIds
        .map((id) => resolveWordByLegacyOrId(id))
        .filter((w): w is DictionaryWord => Boolean(w));
    }
    if (mode === 'mistakes') {
      const unique = new Map<string, DictionaryWord>();
      for (const item of incorrectAnswers) {
        const match = dictionaryData.find(
          (w) =>
            w.word.toLowerCase() === item.correctAnswer.toLowerCase() ||
            w.translation.toLowerCase() === item.correctAnswer.toLowerCase() ||
            item.question.toLowerCase().includes(w.word.toLowerCase())
        );
        if (match) unique.set(match.id, match);
      }
      return Array.from(unique.values());
    }
    return [];
  }, [mode, dueWordIds, incorrectAnswers]);

  const totalTrackedWords = Object.keys(wordReviews).length;
  const mistakeCount = useMemo(
    () => new Set(incorrectAnswers.map((a) => `${a.lessonId}-${a.questionId}`)).size,
    [incorrectAnswers]
  );

  const resetToMenu = () => {
    setMode(null);
    setIndex(0);
    setRevealed(false);
    setDone(false);
  };

  if (!mode) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 animate-fade-in">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Spaced Repetition Review</h1>
          <p className="text-ink-500 dark:text-parchment-300 mt-2">
            Words from your lessons automatically schedule themselves right before you&apos;d forget them using the SM-2 memory algorithm.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* SM-2 Due Review */}
          <button
            type="button"
            disabled={dueWordIds.length === 0}
            onClick={() => {
              setMode('srs');
              setIndex(0);
              setRevealed(false);
              setDone(false);
            }}
            className={`text-left rounded-3xl border-2 p-7 transition-all shadow-card ${
              dueWordIds.length > 0
                ? 'bg-white dark:bg-lapis-900 border-lapis-500 hover:shadow-card-hover active:scale-[0.99]'
                : 'bg-white/60 dark:bg-lapis-900/50 border-parchment-200 dark:border-lapis-800 opacity-70 cursor-not-allowed'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-lapis-50 dark:bg-lapis-800 text-lapis-600 dark:text-gold-400 flex items-center justify-center mb-4">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold">Smart Review</h2>
            <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1 mb-5">
              Rate how easily you remembered each word to tune future intervals.
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-lapis-700 dark:text-gold-400">
                {dueWordIds.length}
              </span>
              <span className="text-sm font-semibold text-ink-500 dark:text-parchment-300">
                {dueWordIds.length === 1 ? 'word due now' : 'words due now'}
              </span>
            </div>
            <p className="text-xs text-ink-500 dark:text-parchment-300 mt-2">
              {totalTrackedWords} total words tracked in your memory deck
            </p>
          </button>

          {/* Mistake Review */}
          <button
            type="button"
            disabled={mistakeCount === 0}
            onClick={() => {
              setMode('mistakes');
              setIndex(0);
              setRevealed(false);
              setDone(false);
            }}
            className={`text-left rounded-3xl border-2 p-7 transition-all shadow-card ${
              mistakeCount > 0
                ? 'bg-white dark:bg-lapis-900 border-flame-400 hover:shadow-card-hover active:scale-[0.99]'
                : 'bg-white/60 dark:bg-lapis-900/50 border-parchment-200 dark:border-lapis-800 opacity-70 cursor-not-allowed'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-flame-50 dark:bg-flame-500/20 text-flame-600 dark:text-flame-400 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold">Mistake Clinic</h2>
            <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1 mb-5">
              Turn recent quiz misses into your strongest Chaldean words.
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-flame-600 dark:text-flame-400">
                {mistakeCount}
              </span>
              <span className="text-sm font-semibold text-ink-500 dark:text-parchment-300">
                {mistakeCount === 1 ? 'missed item' : 'missed items'}
              </span>
            </div>
          </button>
        </div>

        {dueWordIds.length === 0 && mistakeCount === 0 && (
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-tigris-600 dark:text-tigris-400 mx-auto" />
            <div>
              <h2 className="font-display text-2xl font-bold">You&apos;re all caught up!</h2>
              <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1 max-w-md mx-auto">
                Complete a new lesson or click &ldquo;Study Word&rdquo; on any entry in the Dictionary to add words to your spaced repetition deck.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                to="/lessons"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-sm"
              >
                <BookOpen className="w-4 h-4" /> Go to Lessons
              </Link>
              <Link
                to="/dictionary"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold text-sm"
              >
                Browse Dictionary
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (done || deck.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 animate-fade-in">
        <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-tigris-500/40 p-8 text-center shadow-card space-y-5">
          <div className="w-16 h-16 rounded-full bg-tigris-50 dark:bg-tigris-600/20 mx-auto flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-tigris-600 dark:text-tigris-400" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold">Review Session Complete!</h1>
            <p className="text-ink-500 dark:text-parchment-300 mt-2">
              Great consistency—your memory intervals have been updated.
            </p>
          </div>
          <div className="space-y-2.5 pt-2">
            {mode === 'mistakes' && (
              <button
                type="button"
                onClick={() => {
                  clearIncorrectAnswers();
                  resetToMenu();
                }}
                className="w-full py-3.5 px-5 rounded-xl bg-tigris-600 hover:bg-tigris-700 text-white font-bold inline-flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Mark Mistakes Cleared
              </button>
            )}
            <button
              type="button"
              onClick={resetToMenu}
              className="w-full py-3.5 px-5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
            >
              Back to Review Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const card = deck[Math.min(index, deck.length - 1)];
  const pct = Math.round(((index + 1) / deck.length) * 100);

  const advance = (quality?: number) => {
    if (mode === 'srs' && typeof quality === 'number') {
      updateWordReview(card.id, quality);
    }
    if (index < deck.length - 1) {
      setIndex((i) => i + 1);
      setRevealed(false);
    } else {
      setDone(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={resetToMenu}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-lapis-600"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-100 dark:bg-lapis-800 text-lapis-700 dark:text-lapis-200">
          Card {index + 1} of {deck.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-parchment-200 dark:bg-lapis-800 mb-6 overflow-hidden">
        <div
          className="h-full rounded-full bg-lapis-600 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 p-7 sm:p-9 shadow-card text-center space-y-5">
        <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-parchment-100 dark:bg-lapis-800 text-ink-600 dark:text-parchment-200">
          {card.category}
        </span>

        <div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 dark:text-white">
            {card.word}
          </h2>
          <p className="text-lg text-ink-500 dark:text-parchment-300 mt-1">
            {formatSyllables(card.phonetic)}
          </p>
          {showScript && card.script && (
            <p className="syriac-text text-3xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
              {card.script}
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <AudioButton wordId={card.id} wordText={card.word} phonetic={card.phonetic} showSlow />
        </div>

        {revealed ? (
          <div className="pt-5 border-t border-parchment-200 dark:border-lapis-800 space-y-5 animate-fade-in">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                Meaning
              </p>
              <p className="font-display text-3xl font-bold text-lapis-700 dark:text-gold-300 mt-1">
                {card.translation}
              </p>
            </div>

            {mode === 'srs' ? (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-ink-500 dark:text-parchment-300">
                  How well did you remember this?
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { q: 1, label: 'Again', color: 'bg-red-600 hover:bg-red-700 text-white' },
                    { q: 3, label: 'Hard', color: 'bg-flame-500 hover:bg-flame-600 text-white' },
                    { q: 4, label: 'Good', color: 'bg-lapis-600 hover:bg-lapis-700 text-white' },
                    { q: 5, label: 'Easy', color: 'bg-tigris-600 hover:bg-tigris-700 text-white' },
                  ].map((btn) => {
                    const days = previewReviewInterval(card.id, btn.q);
                    return (
                      <button
                        key={btn.q}
                        type="button"
                        onClick={() => advance(btn.q)}
                        className={`py-3 px-2 rounded-xl font-bold text-xs sm:text-sm transition-transform active:scale-95 ${btn.color}`}
                      >
                        <span className="block">{btn.label}</span>
                        <span className="block text-[11px] opacity-85 font-semibold mt-0.5">
                          {days}d
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => advance()}
                className="w-full py-3.5 px-6 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
              >
                Next Mistake →
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-base shadow-md"
          >
            Reveal Meaning
          </button>
        )}
      </div>
    </div>
  );
}
