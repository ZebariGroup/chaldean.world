import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Lightbulb,
  BookOpen,
  Cloud,
} from 'lucide-react';
import { getLessonById, getNextLessonId, getUnitForLesson } from '../data/units';
import { findDictionaryWord } from '../data/dictionary';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { checkChaldeanAnswer, formatSyllables } from '../utils/phonetics';
import AudioButton from '../components/AudioButton';
import type { LessonQuestion } from '../types';

type LessonPhase = 'intro' | 'learning' | 'quiz' | 'completed';

export default function LessonRunner() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const {
    completeLesson,
    addWordToReview,
    addIncorrectAnswer,
    currentStreak,
  } = useProgress();
  const { showScript } = useTheme();
  const { user, openAuthModal } = useAuth();

  const numericId = Number(lessonId);
  const lesson = getLessonById(numericId);
  const unit = getUnitForLesson(numericId);
  const nextLessonId = getNextLessonId(numericId);

  const [phase, setPhase] = useState<LessonPhase>('intro');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state (supports mistake retry loop!)
  const [questionQueue, setQuestionQueue] = useState<LessonQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [useWordBank, setUseWordBank] = useState(false);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    note?: string;
    expected: string;
  } | null>(null);
  const [firstPassCorrect, setFirstPassCorrect] = useState(0);
  const [isRetryRound, setIsRetryRound] = useState(false);
  const [missedIds, setMissedIds] = useState<number[]>([]);
  const [startTime, setStartTime] = useState(() => Date.now());
  const [finalScore, setFinalScore] = useState(100);

  // Reset cleanly whenever lessonId changes
  useEffect(() => {
    setPhase('intro');
    setCardIndex(0);
    setFlipped(false);
    setQuestionQueue(lesson ? [...lesson.content] : []);
    setQIndex(0);
    setSelectedOption('');
    setUseWordBank(false);
    setFeedback(null);
    setFirstPassCorrect(0);
    setIsRetryRound(false);
    setMissedIds([]);
    setStartTime(Date.now());
  }, [numericId, lesson]);

  // Register lesson vocabulary into SM-2 spaced repetition using stable dictionary IDs
  useEffect(() => {
    if (phase === 'learning' && lesson) {
      lesson.vocabulary.forEach((v) => {
        const match = findDictionaryWord(v.word);
        if (match) {
          addWordToReview(match.id);
        }
      });
    }
  }, [phase, lesson, addWordToReview]);

  const currentQuestion = questionQueue[qIndex];

  // Build helpful word-bank tiles for translation questions so mobile learners aren't forced to type
  const wordBankChoices = useMemo(() => {
    if (!lesson || !currentQuestion || currentQuestion.type !== 'translation') return [];
    const correct = currentQuestion.correctAnswer;
    const distractors = lesson.vocabulary
      .map((v) => v.word)
      .filter((w) => w.toLowerCase() !== correct.toLowerCase())
      .slice(0, 5);
    return Array.from(new Set([correct, ...distractors])).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [lesson, currentQuestion]);

  const handleCheck = useCallback(() => {
    if (!lesson || !currentQuestion || !selectedOption.trim() || feedback) return;

    const result =
      currentQuestion.type === 'multiple-choice'
        ? {
            isCorrect:
              selectedOption.trim().toLowerCase() ===
              currentQuestion.correctAnswer.trim().toLowerCase(),
            isExact: true,
          }
        : checkChaldeanAnswer(
            selectedOption,
            currentQuestion.correctAnswer,
            currentQuestion.acceptedAnswers
          );

    setFeedback({
      correct: result.isCorrect,
      note: result.note,
      expected: currentQuestion.correctAnswer,
    });

    if (result.isCorrect) {
      if (!isRetryRound) {
        setFirstPassCorrect((c) => c + 1);
      }
    } else {
      if (!isRetryRound) {
        setMissedIds((prev) =>
          prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
        );
      }
      addIncorrectAnswer({
        lessonId: lesson.id,
        questionId: currentQuestion.id,
        timestamp: new Date().toISOString(),
        question: currentQuestion.question,
        userAnswer: selectedOption,
        correctAnswer: currentQuestion.correctAnswer,
      });
    }
  }, [lesson, currentQuestion, selectedOption, feedback, isRetryRound, addIncorrectAnswer]);

  const handleContinue = useCallback(() => {
    if (!lesson) return;

    if (qIndex < questionQueue.length - 1) {
      setQIndex((i) => i + 1);
      setSelectedOption('');
      setFeedback(null);
      return;
    }

    // If first pass had mistakes, run a short mastery retry round!
    if (!isRetryRound && missedIds.length > 0) {
      const retryQuestions = lesson.content.filter((q) => missedIds.includes(q.id));
      setQuestionQueue(retryQuestions);
      setQIndex(0);
      setIsRetryRound(true);
      setSelectedOption('');
      setFeedback(null);
      return;
    }

    const totalBase = Math.max(1, lesson.content.length);
    const pct = Math.round((firstPassCorrect / totalBase) * 100);
    setFinalScore(pct);
    const minutes = Math.max(1, Math.round((Date.now() - startTime) / 60000));
    completeLesson(lesson.id, pct, lesson.xpReward, minutes);
    setPhase('completed');
  }, [
    lesson,
    qIndex,
    questionQueue.length,
    isRetryRound,
    missedIds,
    firstPassCorrect,
    startTime,
    completeLesson,
  ]);

  // Keyboard shortcuts for accessibility (1-4 for options, Enter to check/continue)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === 'learning') {
        if (e.key === ' ' && (e.target as HTMLElement)?.tagName !== 'BUTTON') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      } else if (phase === 'quiz' && currentQuestion) {
        if (
          currentQuestion.type === 'multiple-choice' &&
          currentQuestion.options &&
          !feedback &&
          ['1', '2', '3', '4'].includes(e.key)
        ) {
          const idx = Number(e.key) - 1;
          if (currentQuestion.options[idx]) {
            setSelectedOption(currentQuestion.options[idx]);
          }
        }
        if (e.key === 'Enter') {
          if (feedback) {
            e.preventDefault();
            handleContinue();
          } else if (selectedOption.trim()) {
            e.preventDefault();
            handleCheck();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentQuestion, feedback, selectedOption, handleCheck, handleContinue]);

  if (!lesson) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Lesson not found</h1>
        <Link
          to="/lessons"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-lapis-600 text-white font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Guided Path
        </Link>
      </div>
    );
  }

  // --- Phase 1: Intro ---
  if (phase === 'intro') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
        <Link
          to="/lessons"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-lapis-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Guided Path
        </Link>

        <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-10 shadow-card text-center">
          <div className="w-16 h-16 rounded-3xl bg-lapis-50 dark:bg-lapis-800 border border-lapis-200 dark:border-lapis-700 mx-auto mb-5 flex items-center justify-center text-4xl">
            {lesson.icon || '📚'}
          </div>

          {unit && (
            <p className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400 mb-2">
              Unit {unit.number} · {unit.title}
            </p>
          )}

          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">{lesson.title}</h1>
          <p className="text-ink-600 dark:text-parchment-200 text-base sm:text-lg mb-6">
            {lesson.description}
          </p>

          {/* Vocab Preview Chips */}
          <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-4 sm:p-5 mb-7 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Words in this lesson ({lesson.vocabulary.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {lesson.vocabulary.map((v, i) => (
                <span
                  key={`${v.word}-${i}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-700 text-sm"
                >
                  <strong className="text-lapis-700 dark:text-gold-300">{v.word}</strong>
                  <span className="text-ink-500 dark:text-parchment-300">— {v.translation}</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPhase('learning')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-10 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-lg shadow-md transition-all active:scale-[0.99]"
          >
            <span>Start Lesson</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // --- Phase 2: Vocabulary Flashcards ---
  if (phase === 'learning') {
    const card = lesson.vocabulary[cardIndex];
    const dictMatch = findDictionaryWord(card.word);
    const pct = Math.round(((cardIndex + 1) / lesson.vocabulary.length) * 100);

    const handleNextCard = () => {
      setFlipped(false);
      if (cardIndex < lesson.vocabulary.length - 1) {
        setCardIndex((i) => i + 1);
      } else {
        setPhase('quiz');
      }
    };

    const handlePrevCard = () => {
      if (cardIndex > 0) {
        setFlipped(false);
        setCardIndex((i) => i - 1);
      }
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-6 sm:py-10 animate-fade-in">
        {/* Progress Header */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <button
            type="button"
            onClick={() => navigate('/lessons')}
            className="text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-lapis-600 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Exit
          </button>
          <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-100 dark:bg-lapis-800 text-lapis-700 dark:text-lapis-200">
            Word {cardIndex + 1} of {lesson.vocabulary.length}
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-parchment-200 dark:bg-lapis-800 mb-6 overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-lapis-500 to-lapis-600 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Interactive Flip Card */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={flipped ? `English meaning: ${card.translation}. Press to flip back.` : `Chaldean word: ${card.word}. Press to reveal English meaning.`}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          className="relative min-h-[340px] sm:min-h-[380px] w-full cursor-pointer perspective-1000"
        >
          <div
            className={`w-full min-h-[340px] sm:min-h-[380px] transition-transform duration-500 preserve-3d relative ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front — Spoken First */}
            <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-700 hover:border-lapis-400 shadow-card p-6 sm:p-8 flex flex-col items-center justify-center text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300 mb-4">
                Spoken Chaldean (Sureth)
              </span>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 dark:text-white break-words">
                {card.word}
              </h2>

              <p className="text-lg sm:text-xl font-medium text-ink-500 dark:text-parchment-300 mt-2">
                {formatSyllables(card.phonetic)}
              </p>

              {showScript && card.script && (
                <p className="syriac-text text-3xl sm:text-4xl text-gold-700 dark:text-gold-300 mt-3" lang="syr">
                  {card.script}
                </p>
              )}

              <div className="mt-5" onClick={(e) => e.stopPropagation()}>
                <AudioButton
                  wordId={dictMatch?.id}
                  wordText={card.word}
                  phonetic={card.phonetic}
                  showSlow
                />
              </div>

              <p className="mt-auto pt-4 text-xs font-semibold text-ink-500 dark:text-parchment-300">
                Tap card (or press Space) to see meaning
              </p>
            </div>

            {/* Back — Meaning & Cultural Note */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-lapis-50 to-white dark:from-lapis-800 dark:to-lapis-900 border-2 border-lapis-500 dark:border-gold-400/70 shadow-card p-6 sm:p-8 flex flex-col items-center justify-center text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 mb-4">
                English Meaning
              </span>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-lapis-700 dark:text-white">
                {card.translation}
              </h3>

              <p className="text-base font-semibold text-ink-600 dark:text-parchment-200 mt-3">
                {card.word} · <span className="italic">{formatSyllables(card.phonetic)}</span>
              </p>

              {(card.culturalNote || dictMatch?.culturalNote) && (
                <div className="mt-5 rounded-2xl bg-white/80 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-700 p-3.5 text-xs sm:text-sm text-ink-700 dark:text-parchment-200 max-w-md leading-relaxed">
                  <Lightbulb className="w-4 h-4 inline mr-1.5 text-gold-600 dark:text-gold-400 -mt-0.5" />
                  {card.culturalNote || dictMatch?.culturalNote}
                </div>
              )}

              <p className="mt-auto pt-4 text-xs font-semibold text-ink-500 dark:text-parchment-300">
                Tap to flip back
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={cardIndex === 0}
            onClick={handlePrevCard}
            className="px-5 py-3.5 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-white dark:bg-lapis-900 font-bold text-sm disabled:opacity-40"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={handleNextCard}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold shadow-md transition-all active:scale-[0.99]"
          >
            <span>
              {cardIndex < lesson.vocabulary.length - 1 ? 'Next Word' : 'Start Quiz'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // --- Phase 3: Interactive Quiz ---
  if (phase === 'quiz' && currentQuestion) {
    const pct = Math.round(((qIndex + 1) / questionQueue.length) * 100);

    return (
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 animate-fade-in">
        <div className="flex items-center justify-between gap-3 mb-3">
          <button
            type="button"
            onClick={() => navigate('/lessons')}
            className="text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-lapis-600 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Exit
          </button>
          <span
            className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
              isRetryRound
                ? 'bg-flame-100 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400'
                : 'bg-tigris-100 text-tigris-700 dark:bg-tigris-600/20 dark:text-tigris-400'
            }`}
          >
            {isRetryRound
              ? `Mastery Retry ${qIndex + 1} of ${questionQueue.length}`
              : `Question ${qIndex + 1} of ${questionQueue.length}`}
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-parchment-200 dark:bg-lapis-800 mb-6 overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isRetryRound
                ? 'bg-gradient-to-r from-flame-400 to-flame-500'
                : 'bg-gradient-to-r from-tigris-500 to-tigris-600'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-8 shadow-card">
          {isRetryRound && (
            <p className="text-xs font-bold text-flame-600 dark:text-flame-400 mb-2">
              Let&apos;s reinforce this one before finishing!
            </p>
          )}

          <h2 className="font-display text-xl sm:text-2xl font-bold mb-6 leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Multiple Choice */}
          {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
            <div className="grid gap-3" role="radiogroup" aria-label="Answer choices">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isAnswer =
                  option.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();

                let cardStyle =
                  'border-parchment-200 dark:border-lapis-700 bg-parchment-50/50 dark:bg-lapis-950/60 hover:border-lapis-400';
                if (feedback) {
                  if (isAnswer) {
                    cardStyle =
                      'border-tigris-500 bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-100';
                  } else if (isSelected && !feedback.correct) {
                    cardStyle =
                      'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-200';
                  }
                } else if (isSelected) {
                  cardStyle =
                    'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 shadow-sm';
                }

                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={Boolean(feedback)}
                    onClick={() => setSelectedOption(option)}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-semibold transition-all flex items-center gap-3 ${cardStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-white dark:bg-lapis-900 border border-parchment-300 dark:border-lapis-700 text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-base">{option}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Translation: Type Phonetics OR Tap Word Bank */}
          {currentQuestion.type === 'translation' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink-500 dark:text-parchment-300">
                  {useWordBank
                    ? 'Tap the matching Chaldean word:'
                    : 'Type phonetically (close Sureth spellings accepted!):'}
                </span>
                <button
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => {
                    setUseWordBank((w) => !w);
                    setSelectedOption('');
                  }}
                  className="text-xs font-bold text-lapis-600 dark:text-gold-400 hover:underline disabled:opacity-50"
                >
                  {useWordBank ? 'Switch to typing' : 'Use word tiles instead'}
                </button>
              </div>

              {useWordBank ? (
                <div className="flex flex-wrap gap-2.5">
                  {wordBankChoices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setSelectedOption(choice)}
                      className={`px-4 py-3 rounded-xl border-2 font-bold text-base transition-all ${
                        selectedOption === choice
                          ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-white'
                          : 'border-parchment-200 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 hover:border-lapis-400'
                      }`}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  autoFocus
                  value={selectedOption}
                  disabled={Boolean(feedback)}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  placeholder="Type your answer in Chaldean..."
                  aria-label="Type your Chaldean translation"
                  className="w-full p-4 rounded-2xl border-2 border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-ink-900 dark:text-white text-lg font-medium focus:border-lapis-500 outline-none"
                />
              )}
            </div>
          )}

          {/* Feedback & Action Area */}
          <div className="mt-6 pt-6 border-t border-parchment-200 dark:border-lapis-800" aria-live="polite">
            {!feedback ? (
              <button
                type="button"
                disabled={!selectedOption.trim()}
                onClick={handleCheck}
                className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-base shadow-md transition-all"
              >
                Check Answer
              </button>
            ) : (
              <div className="space-y-4">
                <div
                  className={`rounded-2xl p-4 border-2 flex items-start gap-3 ${
                    feedback.correct
                      ? 'bg-tigris-50 dark:bg-tigris-600/20 border-tigris-500/50 text-tigris-700 dark:text-tigris-100'
                      : 'bg-red-50 dark:bg-red-950/60 border-red-400/60 text-red-700 dark:text-red-200'
                  }`}
                >
                  {feedback.correct ? (
                    <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold text-base">
                      {feedback.correct
                        ? 'Spay raba! Correct!'
                        : `Correct answer: ${feedback.expected}`}
                    </p>
                    {feedback.note && <p className="text-sm mt-0.5 opacity-90">{feedback.note}</p>}
                    {!feedback.correct && (
                      <p className="text-xs mt-1 opacity-80">
                        We&apos;ll bring this question back at the end of the quiz so it sticks.
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-white shadow-md transition-all ${
                    feedback.correct
                      ? 'bg-tigris-600 hover:bg-tigris-700'
                      : 'bg-flame-500 hover:bg-flame-600'
                  }`}
                >
                  {qIndex < questionQueue.length - 1
                    ? 'Continue →'
                    : !isRetryRound && missedIds.length > 0
                      ? 'Review Missed Questions →'
                      : 'Finish Lesson 🎉'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- Phase 4: Celebration ---
  return (
    <div className="max-w-lg mx-auto px-4 py-10 sm:py-16 animate-fade-in">
      <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-gold-300 dark:border-gold-500/40 p-8 shadow-card text-center">
        <div className="w-20 h-20 rounded-full bg-gold-100 dark:bg-gold-500/20 mx-auto mb-5 flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-gold-600 dark:text-gold-400" />
        </div>

        <h1 className="font-display text-3xl font-bold mb-2">Basima! Lesson Complete!</h1>
        <p className="text-ink-600 dark:text-parchment-200 mb-6">
          You completed <strong>{lesson.title}</strong> and added {lesson.vocabulary.length} words to your review deck.
        </p>

        <div className="grid grid-cols-3 gap-3 mb-7">
          <div className="rounded-2xl bg-gold-50 dark:bg-gold-500/15 p-3.5 border border-gold-200 dark:border-gold-500/30">
            <p className="text-xs font-bold uppercase text-gold-700 dark:text-gold-300">XP</p>
            <p className="text-xl font-extrabold text-gold-700 dark:text-gold-300 mt-0.5">
              +{lesson.xpReward}
            </p>
          </div>
          <div className="rounded-2xl bg-tigris-50 dark:bg-tigris-600/20 p-3.5 border border-tigris-500/30">
            <p className="text-xs font-bold uppercase text-tigris-700 dark:text-tigris-400">Accuracy</p>
            <p className="text-xl font-extrabold text-tigris-700 dark:text-tigris-400 mt-0.5">
              {finalScore}%
            </p>
          </div>
          <div className="rounded-2xl bg-flame-50 dark:bg-flame-500/15 p-3.5 border border-flame-400/30">
            <p className="text-xs font-bold uppercase text-flame-600 dark:text-flame-400">Streak</p>
            <p className="text-xl font-extrabold text-flame-600 dark:text-flame-400 mt-0.5">
              {currentStreak}d 🔥
            </p>
          </div>
        </div>

        {!user && (
          <div className="mb-6 rounded-2xl bg-lapis-50 dark:bg-lapis-800/70 border border-lapis-200 dark:border-lapis-700 p-4 text-left flex items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Cloud className="w-5 h-5 text-lapis-600 dark:text-gold-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-ink-700 dark:text-parchment-200">
                <strong>Don&apos;t lose your streak!</strong> Sign in free to save this lesson to your cloud account.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuthModal('Create a free account to keep your lesson progress synced forever.')}
              className="shrink-0 px-3 py-2 rounded-xl bg-lapis-600 text-white text-xs font-bold"
            >
              Save
            </button>
          </div>
        )}

        <div className="space-y-3">
          {nextLessonId ? (
            <button
              type="button"
              onClick={() => navigate(`/lessons/${nextLessonId}`)}
              className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => navigate('/lessons')}
            className="w-full py-3.5 px-6 rounded-2xl bg-parchment-100 dark:bg-lapis-800 hover:bg-parchment-200 dark:hover:bg-lapis-700 font-bold"
          >
            Back to Guided Path
          </button>

          <button
            type="button"
            onClick={() => {
              setPhase('learning');
              setCardIndex(0);
              setFlipped(false);
              setQuestionQueue([...lesson.content]);
              setQIndex(0);
              setSelectedOption('');
              setFeedback(null);
              setFirstPassCorrect(0);
              setIsRetryRound(false);
              setMissedIds([]);
            }}
            className="w-full py-3 px-6 rounded-2xl text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-ink-900 dark:hover:text-white inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Practice Lesson Again
          </button>
        </div>
      </div>
    </div>
  );
}
