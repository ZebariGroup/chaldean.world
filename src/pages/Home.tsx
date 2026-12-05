import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Flame,
  Star,
  RotateCcw,
  Search,
  Languages,
  Gamepad2,
  Feather,
  Mic,
  Sparkles,
  CheckCircle2,
  Cloud,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { dictionaryData } from '../data/dictionary';
import { getNextRecommendedLesson, getUnitForLesson, orderedLessonIds } from '../data/units';
import { formatSyllables } from '../utils/phonetics';
import AudioButton from '../components/AudioButton';

export default function Home() {
  const {
    points,
    level,
    currentStreak,
    wordsLearned,
    completedLessons,
    dailyProgress,
    preferences,
    getWordsToReview,
    toggleFavorite,
    isFavorite,
  } = useProgress();
  const { showScript } = useTheme();
  const { user, profile, openAuthModal } = useAuth();

  const dueCount = getWordsToReview().length;
  const nextLesson = useMemo(
    () => getNextRecommendedLesson(completedLessons),
    [completedLessons]
  );
  const nextUnit = getUnitForLesson(nextLesson.id);

  const wordOfTheDay = useMemo(() => {
    const today = new Date();
    const seed =
      today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return dictionaryData[seed % dictionaryData.length];
  }, []);

  const dailyPct = Math.min(100, Math.round((dailyProgress / preferences.dailyGoal) * 100));
  const xpIntoLevel = points % 500;
  const levelPct = Math.round((xpIntoLevel / 500) * 100);
  const favWotd = isFavorite(wordOfTheDay.id);

  const greetingName = user && profile?.displayName ? `, ${profile.displayName}` : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-fade-in">
      {/* Hero + Continue Learning */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-lapis-700 via-lapis-600 to-lapis-800 text-white p-6 sm:p-8 lg:p-10 shadow-card heritage-pattern">
        <div className="relative z-10 grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs sm:text-sm font-semibold text-gold-200">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Keep Sureth alive — one conversation at a time</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Shlama{greetingName}!
            </h1>

            <p className="text-lapis-100 text-base sm:text-lg max-w-2xl leading-relaxed">
              Learn everyday spoken Chaldean (Sureth) through guided lessons, spaced repetition, native pronunciation recordings, and optional East Syriac script.
            </p>

            {/* Quick Stat Chips */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/15 text-sm font-bold">
                <Flame className="w-4 h-4 text-gold-300 fill-current" aria-hidden="true" />
                <span>{currentStreak} day streak</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/15 text-sm font-bold">
                <Star className="w-4 h-4 text-gold-300 fill-current" aria-hidden="true" />
                <span>Level {level} · {points} XP</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/15 text-sm font-bold">
                <BookOpen className="w-4 h-4 text-lapis-200" aria-hidden="true" />
                <span>{wordsLearned.length} words learned</span>
              </div>
            </div>
          </div>

          {/* Continue Learning Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 p-5 sm:p-6 shadow-xl border border-white/20">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400">
                  {completedLessons.length === 0 ? 'Start Your Journey' : 'Up Next on Your Path'}
                </span>
                {nextUnit && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-parchment-100 dark:bg-lapis-800 text-ink-600 dark:text-parchment-200">
                    Unit {nextUnit.number}
                  </span>
                )}
              </div>

              <div className="flex items-start gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-lapis-50 dark:bg-lapis-900 border border-lapis-200/70 dark:border-lapis-700 flex items-center justify-center text-2xl shrink-0">
                  {nextLesson.icon || '📚'}
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-bold leading-snug">
                    {nextLesson.title}
                  </h2>
                  <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5 line-clamp-2">
                    {nextLesson.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-ink-500 dark:text-parchment-300 mb-4">
                <span>{nextLesson.vocabulary.length} words · {nextLesson.level}</span>
                <span className="text-gold-600 dark:text-gold-400">+{nextLesson.xpReward} XP</span>
              </div>

              <Link
                to={`/lessons/${nextLesson.id}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold shadow-md transition-all active:scale-[0.99]"
              >
                <span>{completedLessons.length === 0 ? 'Start First Lesson' : 'Continue Learning'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Due Review Alert */}
      {dueCount > 0 && (
        <Link
          to="/review"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-flame-50 dark:bg-flame-500/15 border-2 border-flame-400/50 p-4 sm:p-5 hover:border-flame-500 transition-all group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-flame-500 text-white flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-ink-900 dark:text-white">
                {dueCount} {dueCount === 1 ? 'word is' : 'words are'} ready for review
              </h2>
              <p className="text-sm text-ink-600 dark:text-parchment-200">
                A 2-minute spaced repetition session locks vocabulary into long-term memory.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 font-bold text-sm text-flame-600 dark:text-flame-400 group-hover:translate-x-0.5 transition-transform">
            Review Now <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      )}

      {/* Middle Grid: Daily Goal + Word of the Day */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Daily Goal & Path Progress */}
        <section className="lg:col-span-5 rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Today&apos;s Goal</h2>
              {dailyProgress >= preferences.dailyGoal ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-tigris-100 dark:bg-tigris-600/25 text-tigris-700 dark:text-tigris-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Goal met!
                </span>
              ) : (
                <span className="text-sm font-bold text-lapis-600 dark:text-lapis-300">
                  {dailyProgress} / {preferences.dailyGoal} lessons
                </span>
              )}
            </div>

            <div
              className="w-full h-3.5 rounded-full bg-parchment-100 dark:bg-lapis-950 overflow-hidden"
              role="progressbar"
              aria-valuenow={dailyPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Daily lesson goal progress"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-tigris-500 to-tigris-600 transition-all duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  Lessons Done
                </p>
                <p className="text-2xl font-extrabold mt-1 text-ink-900 dark:text-white">
                  {completedLessons.length}
                  <span className="text-sm font-semibold text-ink-500 dark:text-parchment-300">
                    {' '}/ {orderedLessonIds.length}
                  </span>
                </p>
              </div>
              <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  Next Level
                </p>
                <p className="text-2xl font-extrabold mt-1 text-gold-600 dark:text-gold-400">
                  {500 - xpIntoLevel}
                  <span className="text-sm font-semibold text-ink-500 dark:text-parchment-300"> XP</span>
                </p>
                <div className="w-full h-1.5 rounded-full bg-parchment-200 dark:bg-lapis-800 mt-2 overflow-hidden">
                  <div
                    className="h-full bg-gold-400 rounded-full"
                    style={{ width: `${levelPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {!user && (
            <div className="rounded-2xl bg-lapis-50 dark:bg-lapis-800/60 border border-lapis-200 dark:border-lapis-700 p-4 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Cloud className="w-5 h-5 text-lapis-600 dark:text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-ink-900 dark:text-white">
                    Track your progress anywhere
                  </p>
                  <p className="text-xs text-ink-600 dark:text-parchment-200">
                    Sign in free with Google or Email to sync across phone &amp; desktop.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white text-xs font-bold transition-colors"
              >
                Sign In
              </button>
            </div>
          )}
        </section>

        {/* Word of the Day */}
        <section className="lg:col-span-7 rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-7 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 text-xs font-extrabold uppercase tracking-wider">
                Word of the Day
              </span>
              <span className="text-xs font-semibold capitalize px-2.5 py-1 rounded-full bg-parchment-100 dark:bg-lapis-800 text-ink-600 dark:text-parchment-200">
                {wordOfTheDay.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleFavorite(wordOfTheDay.id)}
              aria-label={favWotd ? 'Remove Word of the Day from favorites' : 'Save Word of the Day to favorites'}
              aria-pressed={favWotd}
              className={`p-2 rounded-full transition-colors ${
                favWotd
                  ? 'text-gold-500 bg-gold-50 dark:bg-gold-500/15'
                  : 'text-ink-500 hover:bg-parchment-100 dark:hover:bg-lapis-800'
              }`}
            >
              <Star className={`w-5 h-5 ${favWotd ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="py-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-lapis-700 dark:text-white">
              {wordOfTheDay.word}
            </h2>
            <p className="text-base sm:text-lg font-medium text-ink-500 dark:text-parchment-300 mt-1">
              {formatSyllables(wordOfTheDay.phonetic)}
            </p>
            {showScript && wordOfTheDay.script && (
              <p className="syriac-text text-3xl sm:text-4xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
                {wordOfTheDay.script}
              </p>
            )}
            <div className="h-px w-16 bg-parchment-200 dark:bg-lapis-700 my-4" />
            <p className="text-xl sm:text-2xl font-bold text-ink-900 dark:text-parchment-50">
              {wordOfTheDay.translation}
            </p>
            {wordOfTheDay.culturalNote && (
              <p className="text-sm text-ink-600 dark:text-parchment-200 mt-2 leading-relaxed">
                {wordOfTheDay.culturalNote}
              </p>
            )}
          </div>

          <div className="pt-4 mt-2 border-t border-parchment-100 dark:border-lapis-800 flex flex-wrap items-center justify-between gap-3">
            <AudioButton
              wordId={wordOfTheDay.id}
              wordText={wordOfTheDay.word}
              phonetic={wordOfTheDay.phonetic}
              showSlow
            />
            <Link
              to="/dictionary"
              className="text-sm font-bold text-lapis-600 dark:text-lapis-300 hover:underline inline-flex items-center gap-1"
            >
              Explore {dictionaryData.length} words <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Feature Hub */}
      <section aria-labelledby="explore-heading">
        <div className="flex items-center justify-between mb-4">
          <h2 id="explore-heading" className="font-display text-2xl font-bold">
            Explore Chaldean World
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              to: '/lessons',
              title: 'Guided Path',
              desc: '8 structured units & 54 lessons from First Greetings to real sentences.',
              icon: BookOpen,
              tint: 'bg-lapis-50 text-lapis-700 dark:bg-lapis-800 dark:text-lapis-300',
            },
            {
              to: '/translator',
              title: 'Translator & Phrasebook',
              desc: '100% free bidirectional lookup with Male, Female & Group forms.',
              icon: Languages,
              tint: 'bg-tigris-50 text-tigris-700 dark:bg-tigris-600/20 dark:text-tigris-400',
            },
            {
              to: '/dictionary',
              title: 'Living Dictionary',
              desc: `${dictionaryData.length} cleaned Sureth entries with phonetics, categories & favorites.`,
              icon: Search,
              tint: 'bg-gold-50 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300',
            },
            {
              to: '/practice',
              title: 'Practice Arena',
              desc: '5 interactive games: Match Pairs, Quick Quiz, Flashcards, Listening & Speed Round.',
              icon: Gamepad2,
              tint: 'bg-flame-50 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400',
            },
            {
              to: '/script',
              title: 'East Syriac Script Academy',
              desc: 'Learn the 22 Madnhaya letters & vowel marks at your own pace.',
              icon: Feather,
              tint: 'bg-lapis-50 text-lapis-700 dark:bg-lapis-800 dark:text-lapis-300',
            },
            {
              to: '/studio',
              title: 'Native Voice Studio',
              desc: 'Record authentic Chaldean pronunciations with family & elders.',
              icon: Mic,
              tint: 'bg-gold-50 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 hover:border-lapis-400 dark:hover:border-gold-400/60 p-5 shadow-card hover:shadow-card-hover transition-all flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.tint}`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base text-ink-900 dark:text-white group-hover:text-lapis-600 dark:group-hover:text-gold-400 transition-colors flex items-center gap-1.5">
                    <span>{item.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
