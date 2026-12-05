import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Play, RotateCcw, Search, Sparkles, Star } from 'lucide-react';
import {
  learningUnits,
  lessonsById,
  getNextRecommendedLesson,
  orderedLessonIds,
} from '../data/units';
import { useProgress } from '../context/ProgressContext';

const accentStyles = {
  lapis: {
    header: 'from-lapis-700 to-lapis-600',
    badge: 'bg-lapis-100 text-lapis-700 dark:bg-lapis-800 dark:text-lapis-200',
  },
  gold: {
    header: 'from-gold-600 to-gold-500',
    badge: 'bg-gold-100 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300',
  },
  tigris: {
    header: 'from-tigris-700 to-tigris-600',
    badge: 'bg-tigris-100 text-tigris-700 dark:bg-tigris-600/20 dark:text-tigris-400',
  },
  flame: {
    header: 'from-flame-600 to-flame-500',
    badge: 'bg-flame-100 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400',
  },
};

export default function Lessons() {
  const { completedLessons, lessonScores } = useProgress();
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [query, setQuery] = useState('');

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const nextRecommended = useMemo(
    () => getNextRecommendedLesson(completedLessons),
    [completedLessons]
  );

  const overallPct = Math.round((completedLessons.length / orderedLessonIds.length) * 100);

  const filteredUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return learningUnits
      .map((unit) => {
        const lessons = unit.lessonIds
          .map((id) => lessonsById[id])
          .filter(Boolean)
          .filter((lesson) => {
            if (levelFilter !== 'All' && lesson.level !== levelFilter) return false;
            if (!q) return true;
            return (
              lesson.title.toLowerCase().includes(q) ||
              lesson.description.toLowerCase().includes(q) ||
              lesson.vocabulary.some(
                (v) =>
                  v.word.toLowerCase().includes(q) ||
                  v.translation.toLowerCase().includes(q)
              )
            );
          });
        return { unit, lessons };
      })
      .filter((group) => group.lessons.length > 0);
  }, [levelFilter, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-fade-in">
      {/* Header & Overall Path Progress */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Guided Learning Path</h1>
          <p className="text-ink-500 dark:text-parchment-300 mt-1">
            Follow the path step-by-step, or jump directly to any topic you want to practice.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 px-4 py-3 flex items-center gap-4 shadow-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
              Path Mastery
            </p>
            <p className="text-lg font-extrabold text-lapis-700 dark:text-gold-400">
              {completedLessons.length} / {orderedLessonIds.length} lessons ({overallPct}%)
            </p>
          </div>
          <Link
            to={`/lessons/${nextRecommended.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white text-sm font-bold shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            Next
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a lesson or word (e.g., family, numbers, grammar)..."
            aria-label="Filter lessons"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 text-ink-900 dark:text-white focus:border-lapis-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0" role="group" aria-label="Filter by difficulty">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                levelFilter === lvl
                  ? 'bg-lapis-600 text-white shadow-sm'
                  : 'bg-white dark:bg-lapis-900 text-ink-600 dark:text-parchment-200 border border-parchment-200 dark:border-lapis-800 hover:border-lapis-400'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Units */}
      <div className="space-y-8">
        {filteredUnits.map(({ unit, lessons }) => {
          const totalInUnit = unit.lessonIds.length;
          const doneInUnit = unit.lessonIds.filter((id) => completedSet.has(id)).length;
          const unitPct = Math.round((doneInUnit / totalInUnit) * 100);
          const style = accentStyles[unit.accent];

          return (
            <section
              key={unit.id}
              aria-labelledby={`unit-heading-${unit.number}`}
              className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 overflow-hidden shadow-card"
            >
              {/* Unit Banner */}
              <div className={`bg-gradient-to-r ${style.header} text-white p-5 sm:p-6 heritage-pattern`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white/85 mb-1">
                      <span>Unit {unit.number}</span>
                      <span>·</span>
                      <span>{unit.level}</span>
                    </div>
                    <h2 id={`unit-heading-${unit.number}`} className="font-display text-2xl font-bold">
                      {unit.title}
                    </h2>
                    <p className="text-sm text-white/90 mt-1">{unit.subtitle}</p>
                  </div>

                  <div className="rounded-2xl bg-black/20 backdrop-blur-sm px-4 py-2 text-right">
                    <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                      Unit Progress
                    </p>
                    <p className="text-base font-extrabold">
                      {doneInUnit} / {totalInUnit} ({unitPct}%)
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-white/85 bg-black/15 rounded-xl px-3.5 py-2.5 leading-relaxed">
                  <Sparkles className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5 text-gold-300" aria-hidden="true" />
                  {unit.culturalBlurb}
                </p>
              </div>

              {/* Lesson Cards */}
              <div className="p-4 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {lessons.map((lesson) => {
                  const isDone = completedSet.has(lesson.id);
                  const isNext = lesson.id === nextRecommended.id;
                  const bestScore = lessonScores[lesson.id];

                  return (
                    <Link
                      key={lesson.id}
                      to={`/lessons/${lesson.id}`}
                      className={`group relative rounded-2xl border-2 p-4 sm:p-5 transition-all flex flex-col justify-between ${
                        isNext
                          ? 'border-lapis-500 dark:border-gold-400 bg-lapis-50/50 dark:bg-lapis-800/70 shadow-card-hover'
                          : isDone
                            ? 'border-tigris-500/40 bg-tigris-50/40 dark:bg-tigris-600/10 hover:border-tigris-500'
                            : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50/40 dark:bg-lapis-950/40 hover:border-lapis-400 dark:hover:border-lapis-600'
                      }`}
                    >
                      {isNext && (
                        <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full bg-lapis-600 dark:bg-gold-400 text-white dark:text-ink-900 text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                          Up Next
                        </span>
                      )}

                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <span className="w-11 h-11 rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-700 flex items-center justify-center text-2xl shadow-sm">
                            {lesson.icon || '📚'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                              {lesson.level}
                            </span>
                            {isDone && (
                              <CheckCircle2
                                className="w-5 h-5 text-tigris-600 dark:text-tigris-400"
                                aria-label="Completed"
                              />
                            )}
                          </div>
                        </div>

                        <h3 className="font-bold text-base sm:text-lg text-ink-900 dark:text-white group-hover:text-lapis-600 dark:group-hover:text-gold-400 transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-ink-500 dark:text-parchment-300 mt-1 line-clamp-2">
                          {lesson.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-parchment-200/70 dark:border-lapis-800 flex items-center justify-between text-xs font-bold">
                        <span className="inline-flex items-center gap-1 text-gold-600 dark:text-gold-400">
                          <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          {lesson.xpReward} XP · {lesson.vocabulary.length} words
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 ${
                            isDone
                              ? 'text-tigris-700 dark:text-tigris-400'
                              : 'text-lapis-600 dark:text-lapis-300'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <RotateCcw className="w-3.5 h-3.5" />
                              {bestScore ? `${bestScore}%` : 'Review'}
                            </>
                          ) : (
                            'Start →'
                          )}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filteredUnits.length === 0 && (
          <div className="text-center py-16 rounded-3xl bg-white dark:bg-lapis-900 border border-dashed border-parchment-300 dark:border-lapis-700">
            <p className="font-bold text-lg">No lessons match &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1">
              Try clearing your filter or searching for a different topic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
