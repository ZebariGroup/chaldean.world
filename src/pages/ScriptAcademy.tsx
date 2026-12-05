import { useMemo, useState } from 'react';
import { CheckCircle2, Feather, Sparkles, ArrowLeft, HelpCircle } from 'lucide-react';
import { syriacAlphabet, syriacVowels } from '../data/syriacAlphabet';
import { useProgress } from '../context/ProgressContext';
import type { SyriacLetter } from '../types';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ScriptAcademy() {
  const { masteredLetters, markLetterMastered, addPoints } = useProgress();
  const [selected, setSelected] = useState<SyriacLetter>(syriacAlphabet[0]);
  const [quizActive, setQuizActive] = useState(false);
  const [quizLetters, setQuizLetters] = useState<SyriacLetter[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  const masteredSet = useMemo(() => new Set(masteredLetters), [masteredLetters]);

  const startDrill = () => {
    const picked = shuffle(syriacAlphabet).slice(0, 10);
    setQuizLetters(picked);
    setQuizIdx(0);
    setQuizScore(0);
    setChosen(null);
    setQuizDone(false);
    setQuizActive(true);
  };

  const currentQuizLetter = quizLetters[quizIdx];
  const quizOptions = useMemo(() => {
    if (!currentQuizLetter) return [];
    const others = shuffle(syriacAlphabet.filter((l) => l.id !== currentQuizLetter.id)).slice(0, 3);
    return shuffle([currentQuizLetter, ...others]);
  }, [currentQuizLetter]);

  if (quizActive) {
    if (quizDone || !currentQuizLetter) {
      return (
        <div className="max-w-lg mx-auto px-4 py-12 animate-fade-in">
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-gold-300 dark:border-gold-500/40 p-8 text-center shadow-card space-y-5">
            <Sparkles className="w-12 h-12 text-gold-500 mx-auto" />
            <h1 className="font-display text-3xl font-bold">Script Drill Complete!</h1>
            <p className="text-lg">
              You identified <strong>{quizScore} / {quizLetters.length}</strong> East Syriac letters!
            </p>
            <p className="text-sm text-ink-500 dark:text-parchment-300">
              Mastered letters: <strong>{masteredLetters.length} / {syriacAlphabet.length}</strong>
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={startDrill}
                className="flex-1 py-3.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
              >
                Drill Again
              </button>
              <button
                type="button"
                onClick={() => setQuizActive(false)}
                className="flex-1 py-3.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold"
              >
                Back to Alphabet
              </button>
            </div>
          </div>
        </div>
      );
    }

    const handleAnswer = (letter: SyriacLetter) => {
      if (chosen) return;
      setChosen(letter.id);
      const isRight = letter.id === currentQuizLetter.id;
      if (isRight) {
        setQuizScore((s) => s + 1);
        markLetterMastered(currentQuizLetter.id);
      }

      window.setTimeout(() => {
        if (quizIdx < quizLetters.length - 1) {
          setQuizIdx((i) => i + 1);
          setChosen(null);
        } else {
          setQuizDone(true);
          addPoints(30, 'script');
        }
      }, 850);
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setQuizActive(false)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300"
          >
            <ArrowLeft className="w-4 h-4" /> Alphabet
          </button>
          <span className="text-sm font-bold">
            Letter {quizIdx + 1} / {quizLetters.length} · Score {quizScore}
          </span>
        </div>

        <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-8 shadow-card text-center space-y-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400">
            Which East Syriac letter is this?
          </p>

          <div
            className="syriac-text text-7xl sm:text-8xl font-bold text-ink-900 dark:text-gold-300 py-2"
            lang="syr"
          >
            {currentQuizLetter.glyph}
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            {quizOptions.map((opt) => {
              const isCorrect = opt.id === currentQuizLetter.id;
              const isPicked = chosen === opt.id;
              let style =
                'border-parchment-200 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 hover:border-lapis-500';
              if (chosen) {
                if (isCorrect) style = 'border-tigris-500 bg-tigris-50 dark:bg-tigris-600/20';
                else if (isPicked) style = 'border-red-500 bg-red-50 dark:bg-red-950/50';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(chosen)}
                  onClick={() => handleAnswer(opt)}
                  className={`p-4 rounded-2xl border-2 transition-all ${style}`}
                >
                  <p className="font-bold text-base">{opt.name}</p>
                  <p className="text-xs text-ink-500 dark:text-parchment-300 mt-0.5">
                    Sound: {opt.transliteration}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gold-700 dark:text-gold-400 mb-1">
            <Feather className="w-3.5 h-3.5" /> Optional Reading Track
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            East Syriac (Madnhaya) Script Academy
          </h1>
          <p className="text-ink-500 dark:text-parchment-300 mt-1 max-w-2xl">
            Chaldean script flows <strong>right-to-left</strong> across 22 timeless Aramaic letters. Learn to read signs, prayers, and family keepsakes at your own pace.
          </p>
        </div>

        <button
          type="button"
          onClick={startDrill}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold shadow-md shrink-0"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Practice Letter Quiz</span>
        </button>
      </div>

      {/* Mastery Bar */}
      <div className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-bold">
          Alphabet Mastery: <strong className="text-lapis-700 dark:text-gold-400">{masteredLetters.length} / {syriacAlphabet.length}</strong> letters
        </span>
        <div className="flex-1 min-w-[180px] max-w-md h-2.5 rounded-full bg-parchment-100 dark:bg-lapis-950 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold-400 to-gold-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.round((masteredLetters.length / syriacAlphabet.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* Main Split: 22-Letter Grid + Detail Panel */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Alphabet Grid */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-3">
            Tap any letter (Olaph 1 → Taw 22)
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
            {syriacAlphabet.map((letter) => {
              const isSelected = selected.id === letter.id;
              const isMastered = masteredSet.has(letter.id);
              return (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => setSelected(letter)}
                  aria-pressed={isSelected}
                  className={`relative rounded-2xl border-2 p-3 text-center transition-all ${
                    isSelected
                      ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 shadow-sm'
                      : isMastered
                        ? 'border-tigris-500/40 bg-tigris-50/40 dark:bg-tigris-600/15 hover:border-tigris-500'
                        : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50/50 dark:bg-lapis-950/50 hover:border-lapis-400'
                  }`}
                >
                  {isMastered && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-tigris-600 dark:text-tigris-400 absolute top-1.5 right-1.5"
                      aria-label="Mastered"
                    />
                  )}
                  <span className="syriac-text block text-3xl font-bold text-ink-900 dark:text-gold-300" lang="syr">
                    {letter.glyph}
                  </span>
                  <span className="block text-[11px] font-bold text-ink-700 dark:text-parchment-200 mt-1 truncate">
                    {letter.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Letter Inspector */}
        <aside className="lg:col-span-5 rounded-3xl bg-white dark:bg-lapis-900 border-2 border-lapis-200 dark:border-lapis-700 p-6 shadow-card space-y-5 sticky top-24">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400">
                Letter #{selected.order} of 22
              </span>
              <h2 className="font-display text-3xl font-bold mt-0.5">{selected.name}</h2>
            </div>
            <div
              className="syriac-text w-16 h-16 rounded-2xl bg-gold-50 dark:bg-gold-500/15 border border-gold-200 dark:border-gold-500/30 flex items-center justify-center text-5xl text-gold-700 dark:text-gold-300"
              lang="syr"
            >
              {selected.glyph}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-parchment-50 dark:bg-lapis-950 p-3 border border-parchment-200 dark:border-lapis-800">
              <p className="text-[11px] font-bold uppercase text-ink-500 dark:text-parchment-300">
                Transliteration
              </p>
              <p className="font-extrabold text-base mt-0.5">{selected.transliteration}</p>
            </div>
            <div className="rounded-xl bg-parchment-50 dark:bg-lapis-950 p-3 border border-parchment-200 dark:border-lapis-800">
              <p className="text-[11px] font-bold uppercase text-ink-500 dark:text-parchment-300">
                Joining Rule
              </p>
              <p className="font-bold text-sm mt-0.5">
                {selected.joinsLeft ? 'Connects left & right' : 'Non-joining on left'}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
              Pronunciation
            </p>
            <p className="text-sm font-medium text-ink-800 dark:text-parchment-100">{selected.sound}</p>
          </div>

          <div className="rounded-2xl bg-lapis-50/70 dark:bg-lapis-950/70 border border-lapis-200/80 dark:border-lapis-800 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-lapis-700 dark:text-lapis-300">
                Example Sureth Word
              </p>
              <p className="font-bold text-lg mt-0.5">
                {selected.exampleWord}{' '}
                <span className="font-normal text-sm text-ink-500 dark:text-parchment-300">
                  ({selected.exampleMeaning})
                </span>
              </p>
            </div>
            <span className="syriac-text text-3xl text-gold-700 dark:text-gold-300" lang="syr">
              {selected.exampleScript}
            </span>
          </div>

          <p className="text-sm text-ink-600 dark:text-parchment-200 leading-relaxed">{selected.tip}</p>

          <button
            type="button"
            disabled={masteredSet.has(selected.id)}
            onClick={() => markLetterMastered(selected.id)}
            className="w-full py-3.5 px-5 rounded-xl bg-tigris-600 hover:bg-tigris-700 disabled:opacity-60 text-white font-bold inline-flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {masteredSet.has(selected.id) ? 'Letter Mastered!' : 'Mark Letter Practiced (+15 XP)'}
            </span>
          </button>
        </aside>
      </div>

      {/* East Syriac Vowel Marks (Zow'e) */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold">East Syriac Vowel Marks (Zow&apos;e)</h2>
          <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5">
            In traditional Chaldean printing, small dots placed above and below consonants indicate vowel sounds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {syriacVowels.map((v) => (
            <div
              key={v.name}
              className="rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-4 flex items-center gap-3.5"
            >
              <span
                className="syriac-text w-12 h-12 rounded-xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-700 flex items-center justify-center text-3xl text-gold-700 dark:text-gold-300 shrink-0"
                lang="syr"
              >
                {v.sampleWithBeth}
              </span>
              <div className="min-w-0">
                <p className="font-bold text-sm">{v.name}</p>
                <p className="text-xs text-ink-600 dark:text-parchment-200">{v.sound}</p>
                <p className="text-[11px] text-ink-500 dark:text-parchment-300 mt-0.5 truncate">
                  {v.example}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
