import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  Grid2x2,
  HelpCircle,
  Layers,
  Zap,
  Headphones,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { dictionaryData, resolveWordByLegacyOrId } from '../data/dictionary';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { formatSyllables } from '../utils/phonetics';
import { getAllPlayableWordIds } from '../services/audio';
import AudioButton from '../components/AudioButton';
import type { DictionaryWord } from '../types';

type GameMode = null | 'match' | 'quiz' | 'flashcard' | 'speed' | 'listening';
type WordPool = 'all' | 'learned';

interface MatchTile {
  id: string;
  pairId: string;
  kind: 'word' | 'translation';
  text: string;
  subtext?: string;
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: DictionaryWord, pool: DictionaryWord[]): string[] {
  const others = shuffle(
    pool.filter((w) => w.id !== correct.id && w.translation !== correct.translation)
  )
    .slice(0, 3)
    .map((w) => w.translation);
  return shuffle([correct.translation, ...others]);
}

export default function Practice() {
  const { addPoints, wordsLearned } = useProgress();
  const { showScript } = useTheme();

  const [poolMode, setPoolMode] = useState<WordPool>('all');
  const [mode, setMode] = useState<GameMode>(null);

  // Match Pairs state
  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchLocked, setMatchLocked] = useState(false);
  const [matchWon, setMatchWon] = useState(false);

  // Quiz & Listening state
  const [quizItems, setQuizItems] = useState<Array<{ word: DictionaryWord; options: string[] }>>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  // Flashcards state
  const [flashWords, setFlashWords] = useState<DictionaryWord[]>([]);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashRevealed, setFlashRevealed] = useState(false);
  const [flashDone, setFlashDone] = useState(false);

  // Speed Round state
  const [speedItems, setSpeedItems] = useState<Array<{ word: DictionaryWord; options: string[] }>>([]);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [speedScore, setSpeedScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [speedActive, setSpeedActive] = useState(false);

  const learnedPool = useMemo(() => {
    return wordsLearned
      .map((id) => resolveWordByLegacyOrId(id))
      .filter((w): w is DictionaryWord => Boolean(w));
  }, [wordsLearned]);

  const activePool = useMemo(() => {
    if (poolMode === 'learned' && learnedPool.length >= 8) {
      return learnedPool;
    }
    return dictionaryData;
  }, [poolMode, learnedPool]);

  // Speed Round Timer (clean, no infinite re-renders!)
  useEffect(() => {
    if (mode !== 'speed' || !speedActive) return;
    if (timeLeft <= 0) {
      setSpeedActive(false);
      if (speedScore > 0) addPoints(speedScore * 5, 'practice');
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [mode, speedActive, timeLeft, speedScore, addPoints]);

  const startMatch = useCallback(() => {
    const picked = shuffle(activePool).slice(0, 6);
    const created: MatchTile[] = [];
    picked.forEach((entry) => {
      created.push({
        id: `${entry.id}-w`,
        pairId: entry.id,
        kind: 'word',
        text: entry.word,
        subtext: showScript ? entry.script : formatSyllables(entry.phonetic),
        matched: false,
      });
      created.push({
        id: `${entry.id}-t`,
        pairId: entry.id,
        kind: 'translation',
        text: entry.translation,
        matched: false,
      });
    });
    setTiles(shuffle(created));
    setSelectedIds([]);
    setMoves(0);
    setMatchLocked(false);
    setMatchWon(false);
    setMode('match');
  }, [activePool, showScript]);

  const startQuiz = useCallback(
    (targetMode: 'quiz' | 'listening') => {
      let source = activePool;
      if (targetMode === 'listening') {
        const playableIds = new Set(getAllPlayableWordIds());
        const playableWords = dictionaryData.filter((w) => playableIds.has(w.id));
        if (playableWords.length >= 6) source = playableWords;
      }
      const picked = shuffle(source).slice(0, 10);
      setQuizItems(picked.map((w) => ({ word: w, options: buildOptions(w, dictionaryData) })));
      setQuizIdx(0);
      setQuizScore(0);
      setChosen(null);
      setQuizDone(false);
      setMode(targetMode);
    },
    [activePool]
  );

  const startFlashcards = useCallback(() => {
    setFlashWords(shuffle(activePool).slice(0, 15));
    setFlashIdx(0);
    setFlashRevealed(false);
    setFlashDone(false);
    setMode('flashcard');
  }, [activePool]);

  const startSpeed = useCallback(() => {
    const picked = shuffle(activePool).slice(0, 40);
    setSpeedItems(picked.map((w) => ({ word: w, options: buildOptions(w, dictionaryData) })));
    setSpeedIdx(0);
    setSpeedScore(0);
    setTimeLeft(60);
    setSpeedActive(true);
    setMode('speed');
  }, [activePool]);

  const handleTileClick = (tile: MatchTile) => {
    if (matchLocked || tile.matched || selectedIds.includes(tile.id)) return;
    const nextSelected = [...selectedIds, tile.id];
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setMatchLocked(true);
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextSelected;
      const first = tiles.find((t) => t.id === firstId)!;
      const second = tiles.find((t) => t.id === secondId)!;

      if (first.pairId === second.pairId && first.kind !== second.kind) {
        window.setTimeout(() => {
          setTiles((prev) => {
            const updated = prev.map((t) =>
              t.pairId === first.pairId ? { ...t, matched: true } : t
            );
            if (updated.every((t) => t.matched)) {
              setMatchWon(true);
              addPoints(50, 'practice');
            }
            return updated;
          });
          setSelectedIds([]);
          setMatchLocked(false);
        }, 250);
      } else {
        window.setTimeout(() => {
          setSelectedIds([]);
          setMatchLocked(false);
        }, 650);
      }
    }
  };

  // --- Hub Menu ---
  if (!mode) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">Practice Arena</h1>
            <p className="text-ink-500 dark:text-parchment-300 mt-1">
              Build fast recall and earn XP across 5 interactive games.
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-1 self-start">
            <button
              type="button"
              onClick={() => setPoolMode('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                poolMode === 'all'
                  ? 'bg-lapis-600 text-white'
                  : 'text-ink-600 dark:text-parchment-200'
              }`}
            >
              All Words ({dictionaryData.length})
            </button>
            <button
              type="button"
              disabled={learnedPool.length < 8}
              onClick={() => setPoolMode('learned')}
              title={
                learnedPool.length < 8
                  ? 'Complete 2 lessons (8+ words) to unlock Learned Words focus'
                  : 'Practice only words from your lessons'
              }
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors disabled:opacity-45 ${
                poolMode === 'learned'
                  ? 'bg-lapis-600 text-white'
                  : 'text-ink-600 dark:text-parchment-200'
              }`}
            >
              My Learned ({learnedPool.length})
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Match Pairs',
              desc: 'Pair 6 Chaldean words with their English translations in as few moves as possible.',
              xp: '+50 XP',
              icon: Grid2x2,
              tint: 'bg-lapis-50 text-lapis-700 dark:bg-lapis-800 dark:text-lapis-200',
              onClick: startMatch,
            },
            {
              title: 'Quick Quiz',
              desc: '10 multiple-choice rounds to sharpen instant vocabulary recognition.',
              xp: 'Up to +100 XP',
              icon: HelpCircle,
              tint: 'bg-tigris-50 text-tigris-700 dark:bg-tigris-600/20 dark:text-tigris-400',
              onClick: () => startQuiz('quiz'),
            },
            {
              title: 'Flashcard Sprint',
              desc: '15 crisp spoken-first flashcards with syllable guides and audio.',
              xp: '+40 XP',
              icon: Layers,
              tint: 'bg-gold-50 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300',
              onClick: startFlashcards,
            },
            {
              title: 'Speed Round',
              desc: 'Beat the 60-second clock and answer as many Sureth words as you can!',
              xp: '+5 XP / hit',
              icon: Zap,
              tint: 'bg-flame-50 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400',
              onClick: startSpeed,
            },
            {
              title: 'Sound & Syllable Quiz',
              desc: 'Listen to native recordings (or read pure syllable phonetics) and pick the meaning.',
              xp: 'Up to +100 XP',
              icon: Headphones,
              tint: 'bg-lapis-50 text-lapis-700 dark:bg-lapis-800 dark:text-gold-300',
              onClick: () => startQuiz('listening'),
            },
          ].map((game) => {
            const Icon = game.icon;
            return (
              <button
                key={game.title}
                type="button"
                onClick={game.onClick}
                className="text-left group rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 hover:border-lapis-500 dark:hover:border-gold-400 p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${game.tint}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-xl font-bold group-hover:text-lapis-600 dark:group-hover:text-gold-300">
                    {game.title}
                  </h2>
                  <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1.5 leading-relaxed">
                    {game.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs font-extrabold pt-3 border-t border-parchment-100 dark:border-lapis-800">
                  <span className="text-gold-600 dark:text-gold-400">{game.xp}</span>
                  <span className="text-lapis-600 dark:text-lapis-300">Play →</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- Match Pairs View ---
  if (mode === 'match') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMode(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-lapis-600"
          >
            <ArrowLeft className="w-4 h-4" /> Arena
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold px-3.5 py-1.5 rounded-full bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800">
              Moves: {moves}
            </span>
            <button
              type="button"
              onClick={startMatch}
              className="p-2 rounded-xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 hover:border-lapis-400"
              aria-label="Restart Match Pairs"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {matchWon ? (
          <div className="max-w-md mx-auto rounded-3xl bg-white dark:bg-lapis-900 border-2 border-tigris-500/50 p-8 text-center shadow-card space-y-4">
            <Sparkles className="w-12 h-12 text-gold-500 mx-auto" />
            <h2 className="font-display text-3xl font-bold">All Pairs Matched!</h2>
            <p className="text-ink-500 dark:text-parchment-300">
              Completed in <strong>{moves}</strong> moves · <strong className="text-gold-600 dark:text-gold-400">+50 XP</strong>
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={startMatch}
                className="flex-1 py-3.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={() => setMode(null)}
                className="flex-1 py-3.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold"
              >
                Menu
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {tiles.map((tile) => {
              const isSelected = selectedIds.includes(tile.id);
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={tile.matched}
                  onClick={() => handleTileClick(tile)}
                  className={`min-h-[104px] p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center ${
                    tile.matched
                      ? 'bg-tigris-50 dark:bg-tigris-600/20 border-tigris-500/40 text-tigris-700 dark:text-tigris-300 opacity-60 scale-95'
                      : isSelected
                        ? 'bg-lapis-50 dark:bg-lapis-800 border-lapis-600 dark:border-gold-400 shadow-md scale-[1.02]'
                        : 'bg-white dark:bg-lapis-900 border-parchment-200 dark:border-lapis-800 hover:border-lapis-400'
                  }`}
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-1">
                    {tile.kind === 'word' ? 'Chaldean' : 'English'}
                  </span>
                  <span className="font-bold text-base sm:text-lg leading-snug">{tile.text}</span>
                  {tile.subtext && (
                    <span className={`text-xs mt-1 text-ink-500 dark:text-parchment-300 ${showScript ? 'syriac-text text-base text-gold-700 dark:text-gold-300' : ''}`}>
                      {tile.subtext}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // --- Quick Quiz & Listening Quiz View ---
  if (mode === 'quiz' || mode === 'listening') {
    const item = quizItems[quizIdx];

    if (quizDone || !item) {
      return (
        <div className="max-w-md mx-auto px-4 py-12 animate-fade-in">
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-gold-300 dark:border-gold-500/40 p-8 text-center shadow-card space-y-5">
            <CheckCircle2 className="w-12 h-12 text-tigris-600 dark:text-tigris-400 mx-auto" />
            <h2 className="font-display text-3xl font-bold">Round Complete!</h2>
            <p className="text-lg">
              Score: <strong>{quizScore} / {quizItems.length}</strong> ·{' '}
              <strong className="text-gold-600 dark:text-gold-400">+{quizScore * 10} XP</strong>
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => startQuiz(mode)}
                className="flex-1 py-3.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={() => setMode(null)}
                className="flex-1 py-3.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold"
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      );
    }

    const handlePick = (opt: string) => {
      if (chosen) return;
      setChosen(opt);
      const isRight = opt === item.word.translation;
      const nextScore = isRight ? quizScore + 1 : quizScore;
      if (isRight) setQuizScore(nextScore);

      window.setTimeout(() => {
        if (quizIdx < quizItems.length - 1) {
          setQuizIdx((i) => i + 1);
          setChosen(null);
        } else {
          setQuizDone(true);
          if (nextScore > 0) addPoints(nextScore * 10, 'practice');
        }
      }, 900);
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300"
          >
            <ArrowLeft className="w-4 h-4" /> Arena
          </button>
          <span className="text-sm font-bold">
            {quizIdx + 1} / {quizItems.length} · Score {quizScore}
          </span>
        </div>

        <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-8 shadow-card text-center space-y-5">
          <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300">
            {mode === 'listening' ? 'Sound & Syllable Challenge' : 'What does this mean?'}
          </span>

          {mode === 'listening' ? (
            <div className="space-y-3">
              <p className="font-display text-3xl sm:text-4xl font-bold">
                {formatSyllables(item.word.phonetic)}
              </p>
              <div className="flex justify-center">
                <AudioButton wordId={item.word.id} wordText={item.word.word} showSlow />
              </div>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-4xl font-bold">{item.word.word}</h2>
              <p className="text-base text-ink-500 dark:text-parchment-300 mt-1">
                {formatSyllables(item.word.phonetic)}
              </p>
              {showScript && item.word.script && (
                <p className="syriac-text text-3xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
                  {item.word.script}
                </p>
              )}
              <div className="mt-3 flex justify-center">
                <AudioButton wordId={item.word.id} wordText={item.word.word} compact />
              </div>
            </div>
          )}

          <div className="grid gap-2.5 pt-2 text-left">
            {item.options.map((opt) => {
              const isCorrect = opt === item.word.translation;
              const isSelected = chosen === opt;
              let style =
                'border-parchment-200 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 hover:border-lapis-400';
              if (chosen) {
                if (isCorrect) style = 'border-tigris-500 bg-tigris-50 dark:bg-tigris-600/20';
                else if (isSelected) style = 'border-red-500 bg-red-50 dark:bg-red-950/50';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(chosen)}
                  onClick={() => handlePick(opt)}
                  className={`p-4 rounded-2xl border-2 font-bold transition-all ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- Flashcard Sprint ---
  if (mode === 'flashcard') {
    const card = flashWords[flashIdx];
    if (flashDone || !card) {
      return (
        <div className="max-w-md mx-auto px-4 py-12 animate-fade-in">
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-gold-300 p-8 text-center shadow-card space-y-4">
            <Sparkles className="w-12 h-12 text-gold-500 mx-auto" />
            <h2 className="font-display text-3xl font-bold">15 Cards Reviewed!</h2>
            <p className="text-ink-500 dark:text-parchment-300">
              Earned <strong className="text-gold-600 dark:text-gold-400">+40 XP</strong>
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={startFlashcards}
                className="flex-1 py-3.5 rounded-xl bg-lapis-600 text-white font-bold"
              >
                New Deck
              </button>
              <button
                type="button"
                onClick={() => setMode(null)}
                className="flex-1 py-3.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold"
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      );
    }

    const nextCard = () => {
      if (flashIdx < flashWords.length - 1) {
        setFlashIdx((i) => i + 1);
        setFlashRevealed(false);
      } else {
        setFlashDone(true);
        addPoints(40, 'practice');
      }
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300"
          >
            <ArrowLeft className="w-4 h-4" /> Arena
          </button>
          <span className="text-sm font-bold">
            Card {flashIdx + 1} / {flashWords.length}
          </span>
        </div>

        <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 p-8 shadow-card text-center space-y-5">
          <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
            {card.category}
          </span>
          <div>
            <h2 className="font-display text-4xl font-bold">{card.word}</h2>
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
            <AudioButton wordId={card.id} wordText={card.word} showSlow />
          </div>

          {flashRevealed ? (
            <div className="pt-5 border-t border-parchment-200 dark:border-lapis-800 space-y-5 animate-fade-in">
              <p className="font-display text-3xl font-bold text-lapis-700 dark:text-gold-300">
                {card.translation}
              </p>
              <button
                type="button"
                onClick={nextCard}
                className="w-full py-4 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
              >
                {flashIdx < flashWords.length - 1 ? 'Next Card →' : 'Finish Deck 🎉'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlashRevealed(true)}
              className="w-full py-4 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold"
            >
              Show Meaning
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- Speed Round ---
  const speedItem = speedItems[speedIdx % Math.max(1, speedItems.length)];
  return (
    <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            setSpeedActive(false);
            setMode(null);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300"
        >
          <ArrowLeft className="w-4 h-4" /> Arena
        </button>
        <div className="flex items-center gap-3 font-extrabold">
          <span className={`px-3 py-1 rounded-full text-sm ${timeLeft <= 10 ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300' : 'bg-flame-100 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400'}`}>
            ⏱ {timeLeft}s
          </span>
          <span className="px-3 py-1 rounded-full text-sm bg-gold-100 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300">
            Score: {speedScore}
          </span>
        </div>
      </div>

      {!speedActive ? (
        <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-flame-400 p-8 text-center shadow-card space-y-5">
          <Zap className="w-12 h-12 text-flame-500 mx-auto" />
          <h2 className="font-display text-3xl font-bold">Time&apos;s Up!</h2>
          <p className="text-lg">
            You got <strong>{speedScore}</strong> right ·{' '}
            <strong className="text-gold-600 dark:text-gold-400">+{speedScore * 5} XP</strong>
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={startSpeed}
              className="flex-1 py-3.5 rounded-xl bg-lapis-600 text-white font-bold"
            >
              Go Again
            </button>
            <button
              type="button"
              onClick={() => setMode(null)}
              className="flex-1 py-3.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 font-bold"
            >
              Menu
            </button>
          </div>
        </div>
      ) : speedItem ? (
        <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-8 shadow-card text-center space-y-5">
          <div>
            <h2 className="font-display text-4xl font-bold">{speedItem.word.word}</h2>
            <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1">
              {formatSyllables(speedItem.word.phonetic)}
            </p>
          </div>

          <div className="grid gap-2.5 text-left">
            {speedItem.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (opt === speedItem.word.translation) {
                    setSpeedScore((s) => s + 1);
                  }
                  setSpeedIdx((i) => i + 1);
                }}
                className="p-4 rounded-2xl border-2 border-parchment-200 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 hover:border-lapis-500 font-bold transition-all active:scale-[0.99]"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
