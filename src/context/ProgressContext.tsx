import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import type {
  Badge,
  IncorrectAnswer,
  ProgressState,
  UserPreferences,
  WordReview,
} from '../types';
import { resolveWordByLegacyOrId } from '../data/dictionary';
import { learningUnits } from '../data/units';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';
import {
  fetchCloudSnapshot,
  mergeProgressStates,
  pushProgressToCloud,
  removeFavoriteFromCloud,
} from '../services/sync';
import { loadAudioCatalog } from '../services/audio';

const STORAGE_KEY_V2 = 'chaldean-v2-progress';
const STORAGE_KEY_V1 = 'chaldean-progress';

export type SyncState = 'guest' | 'syncing' | 'synced' | 'offline';

const defaultBadges: Badge[] = [
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first Chaldean lesson', icon: '🌱', earnedAt: null },
  { id: 'unit-one', name: 'Warm Welcome', description: 'Complete all of Unit 1: First Words & Warmth', icon: '🏛️', earnedAt: null },
  { id: 'week-streak', name: 'Week Warrior', description: 'Reach a 7-day learning streak', icon: '🔥', earnedAt: null },
  { id: 'month-streak', name: 'Monthly Keeper', description: 'Reach a 30-day learning streak', icon: '⭐', earnedAt: null },
  { id: 'fifty-words', name: 'Growing Voice', description: 'Learn 50 Sureth words', icon: '🗣️', earnedAt: null },
  { id: 'hundred-words', name: 'Vocabulary Builder', description: 'Learn 100 Sureth words', icon: '📚', earnedAt: null },
  { id: 'practice-champion', name: 'Practice Champion', description: 'Complete 10 practice games', icon: '🎯', earnedAt: null },
  { id: 'script-explorer', name: 'Script Explorer', description: 'Master 10 East Syriac letters', icon: '✒️', earnedAt: null },
];

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function daysBetween(isoA: string, isoB: string): number {
  const a = new Date(`${isoA}T00:00:00`);
  const b = new Date(`${isoB}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

const defaultState: ProgressState = {
  version: 2,
  points: 0,
  level: 1,
  completedLessons: [],
  lessonScores: {},
  currentStreak: 0,
  longestStreak: 0,
  streakFreezeUsed: false,
  lastStudyDate: null,
  dailyProgress: 0,
  wordsLearned: [],
  wordReviews: {},
  favorites: [],
  incorrectAnswers: [],
  badges: defaultBadges,
  masteredLetters: [],
  practiceSessionsCompleted: 0,
  totalStudyTime: 0,
  activityLog: {},
  preferences: {
    dailyGoal: 3,
    notificationsEnabled: false,
    learningGoal: 'conversation',
    dialectPref: 'General',
  },
};

function migrateLegacyProgress(raw: Record<string, unknown>): ProgressState {
  const migratedReviews: Record<string, WordReview> = {};
  const legacyReviews = (raw.wordReviews as Record<string, WordReview>) || {};
  for (const [key, rev] of Object.entries(legacyReviews)) {
    const resolved = resolveWordByLegacyOrId(key);
    const stableId = resolved ? resolved.id : key;
    migratedReviews[stableId] = { ...rev, wordId: stableId };
  }

  const migratedFavs = Array.isArray(raw.favorites)
    ? (raw.favorites as Array<{ wordId: string; addedAt: string }>).map((f) => {
        const resolved = resolveWordByLegacyOrId(f.wordId);
        return { wordId: resolved ? resolved.id : f.wordId, addedAt: f.addedAt };
      })
    : [];

  const migratedWords = Array.isArray(raw.wordsLearned)
    ? Array.from(
        new Set(
          (raw.wordsLearned as string[]).map((w) => {
            const resolved = resolveWordByLegacyOrId(w);
            return resolved ? resolved.id : w;
          })
        )
      )
    : Object.keys(migratedReviews);

  const points = typeof raw.points === 'number' ? raw.points : 0;

  return {
    ...defaultState,
    points,
    level: Math.floor(points / 500) + 1,
    completedLessons: Array.isArray(raw.completedLessons) ? (raw.completedLessons as number[]) : [],
    currentStreak: typeof raw.currentStreak === 'number' ? raw.currentStreak : 0,
    longestStreak: typeof raw.longestStreak === 'number' ? raw.longestStreak : 0,
    streakFreezeUsed: Boolean(raw.streakFreezeUsed),
    wordsLearned: migratedWords,
    wordReviews: migratedReviews,
    favorites: migratedFavs,
    incorrectAnswers: Array.isArray(raw.incorrectAnswers) ? (raw.incorrectAnswers as IncorrectAnswer[]) : [],
    totalStudyTime: typeof raw.totalStudyTime === 'number' ? raw.totalStudyTime : 0,
    preferences: {
      ...defaultState.preferences,
      dailyGoal:
        typeof (raw.preferences as { dailyGoal?: number } | undefined)?.dailyGoal === 'number'
          ? (raw.preferences as { dailyGoal: number }).dailyGoal
          : 3,
    },
  };
}

function loadInitialProgress(): ProgressState {
  try {
    const savedV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      const mergedBadges = defaultBadges.map((b) => {
        const existing = parsed.badges?.find((pb: Badge) => pb.id === b.id);
        return existing ? { ...b, earnedAt: existing.earnedAt } : b;
      });
      return {
        ...defaultState,
        ...parsed,
        badges: mergedBadges,
        preferences: { ...defaultState.preferences, ...(parsed.preferences || {}) },
      };
    }

    // Seamless upgrade from v1 localStorage if present
    const savedV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (savedV1) {
      return migrateLegacyProgress(JSON.parse(savedV1));
    }
  } catch (err) {
    console.warn('Could not read local progress:', err);
  }
  return defaultState;
}

function applyBadges(state: ProgressState): Badge[] {
  const now = new Date().toISOString();
  const unit1Lessons = learningUnits[0]?.lessonIds || [];
  const completedUnit1 =
    unit1Lessons.length > 0 && unit1Lessons.every((id) => state.completedLessons.includes(id));

  return state.badges.map((badge) => {
    if (badge.earnedAt) return badge;
    switch (badge.id) {
      case 'first-lesson':
        return state.completedLessons.length >= 1 ? { ...badge, earnedAt: now } : badge;
      case 'unit-one':
        return completedUnit1 ? { ...badge, earnedAt: now } : badge;
      case 'week-streak':
        return state.currentStreak >= 7 ? { ...badge, earnedAt: now } : badge;
      case 'month-streak':
        return state.currentStreak >= 30 ? { ...badge, earnedAt: now } : badge;
      case 'fifty-words':
        return state.wordsLearned.length >= 50 ? { ...badge, earnedAt: now } : badge;
      case 'hundred-words':
        return state.wordsLearned.length >= 100 ? { ...badge, earnedAt: now } : badge;
      case 'practice-champion':
        return state.practiceSessionsCompleted >= 10 ? { ...badge, earnedAt: now } : badge;
      case 'script-explorer':
        return state.masteredLetters.length >= 10 ? { ...badge, earnedAt: now } : badge;
      default:
        return badge;
    }
  });
}

function bumpStreakAndActivity(
  prev: ProgressState,
  delta: { xp?: number; lessons?: number; reviews?: number; minutes?: number }
): ProgressState {
  const today = todayIso();
  const prevDate = prev.lastStudyDate;

  let currentStreak = prev.currentStreak;
  let streakFreezeUsed = prev.streakFreezeUsed;
  let dailyProgress = prevDate === today ? prev.dailyProgress : 0;

  if (!prevDate) {
    currentStreak = 1;
  } else if (prevDate !== today) {
    const gap = daysBetween(prevDate, today);
    if (gap === 1) {
      currentStreak = prev.currentStreak + 1;
    } else if (gap === 2 && !prev.streakFreezeUsed) {
      currentStreak = prev.currentStreak + 1;
      streakFreezeUsed = true;
    } else if (gap > 1) {
      currentStreak = 1;
      streakFreezeUsed = false;
    }
  }

  dailyProgress += delta.lessons || 0;
  const longestStreak = Math.max(prev.longestStreak, currentStreak);

  const existingDay = prev.activityLog[today] || {
    date: today,
    xp: 0,
    lessons: 0,
    reviews: 0,
    minutes: 0,
  };

  const nextActivity = {
    ...prev.activityLog,
    [today]: {
      date: today,
      xp: existingDay.xp + (delta.xp || 0),
      lessons: existingDay.lessons + (delta.lessons || 0),
      reviews: existingDay.reviews + (delta.reviews || 0),
      minutes: existingDay.minutes + (delta.minutes || 0),
    },
  };

  const points = prev.points + (delta.xp || 0);
  const level = Math.floor(points / 500) + 1;

  return {
    ...prev,
    points,
    level,
    currentStreak,
    longestStreak,
    streakFreezeUsed,
    lastStudyDate: today,
    dailyProgress,
    totalStudyTime: prev.totalStudyTime + (delta.minutes || 0),
    activityLog: nextActivity,
  };
}

export function computeNextSm2(quality: number, review: WordReview): Partial<WordReview> {
  let { easeFactor, interval, repetitions } = review;

  if (quality >= 3) {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  } else {
    repetitions = 0;
    interval = 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    easeFactor,
    interval,
    repetitions,
    lastReviewed: new Date().toISOString(),
    nextReview: nextReview.toISOString(),
  };
}

interface ProgressContextType extends ProgressState {
  syncState: SyncState;
  lastSyncedAt: string | null;
  addPoints: (amount: number, source?: 'practice' | 'review' | 'script') => void;
  completeLesson: (lessonId: number, score?: number, xpReward?: number, minutes?: number) => void;
  addWordToReview: (wordId: string, dueImmediately?: boolean) => void;
  updateWordReview: (wordId: string, quality: number) => void;
  previewReviewInterval: (wordId: string, quality: number) => number;
  toggleFavorite: (wordId: string) => void;
  isFavorite: (wordId: string) => boolean;
  addIncorrectAnswer: (answer: IncorrectAnswer) => void;
  clearIncorrectAnswers: () => void;
  markLetterMastered: (letterId: string) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  getWordsToReview: () => string[];
  exportProgress: () => string;
  importProgress: (data: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
  triggerCloudSync: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user, setProfileState } = useAuth();
  const {
    theme,
    textScale,
    showScript,
    audioEnabled,
    fallbackTts,
    hydrateDisplay,
  } = useTheme();

  const [state, setState] = useState<ProgressState>(loadInitialProgress);
  const [syncState, setSyncState] = useState<SyncState>('guest');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const hydratedUserRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Load native audio catalog on app mount
  useEffect(() => {
    loadAudioCatalog();
  }, []);

  // Persist locally on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  // Reset dailyProgress cleanly if a new calendar day started
  useEffect(() => {
    const today = todayIso();
    if (state.lastStudyDate && state.lastStudyDate !== today && state.dailyProgress > 0) {
      setState((prev) => ({ ...prev, dailyProgress: 0 }));
    }
  }, [state.lastStudyDate, state.dailyProgress]);

  // Pull & merge cloud snapshot when user signs in
  useEffect(() => {
    if (!user) {
      hydratedUserRef.current = null;
      setSyncState('guest');
      return;
    }

    if (hydratedUserRef.current === user.id) return;
    hydratedUserRef.current = user.id;

    let cancelled = false;
    setSyncState('syncing');

    fetchCloudSnapshot(user.id, user.email)
      .then(async (snapshot) => {
        if (cancelled) return;
        if (snapshot) {
          setProfileState(snapshot.profile);
          if (snapshot.display) hydrateDisplay(snapshot.display);

          const merged = mergeProgressStates(stateRef.current, snapshot.progress);
          const withBadges = { ...merged, badges: applyBadges(merged) };
          setState(withBadges);

          const ok = await pushProgressToCloud(user.id, withBadges, {
            theme,
            textScale,
            showScript,
            audioEnabled,
            fallbackTts,
          });
          if (!cancelled) {
            setSyncState(ok ? 'synced' : 'offline');
            if (ok) setLastSyncedAt(new Date().toISOString());
          }
        } else {
          setSyncState('offline');
        }
      })
      .catch(() => {
        if (!cancelled) setSyncState('offline');
      });

    return () => {
      cancelled = true;
    };
  }, [user, setProfileState, hydrateDisplay, theme, textScale, showScript, audioEnabled, fallbackTts]);

  // Debounced cloud push whenever progress or display settings change while signed in
  useEffect(() => {
    if (!user || hydratedUserRef.current !== user.id) return;

    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(async () => {
      setSyncState('syncing');
      const ok = await pushProgressToCloud(user.id, stateRef.current, {
        theme,
        textScale,
        showScript,
        audioEnabled,
        fallbackTts,
      });
      setSyncState(ok ? 'synced' : 'offline');
      if (ok) setLastSyncedAt(new Date().toISOString());
    }, 1400);

    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [state, user, theme, textScale, showScript, audioEnabled, fallbackTts]);

  const triggerCloudSync = useCallback(async () => {
    if (!user) return;
    setSyncState('syncing');
    const ok = await pushProgressToCloud(user.id, stateRef.current, {
      theme,
      textScale,
      showScript,
      audioEnabled,
      fallbackTts,
    });
    setSyncState(ok ? 'synced' : 'offline');
    if (ok) setLastSyncedAt(new Date().toISOString());
  }, [user, theme, textScale, showScript, audioEnabled, fallbackTts]);

  const addPoints = useCallback((amount: number, source?: 'practice' | 'review' | 'script') => {
    setState((prev) => {
      const next = bumpStreakAndActivity(prev, {
        xp: amount,
        reviews: source === 'review' ? 1 : 0,
      });
      const updated: ProgressState = {
        ...next,
        practiceSessionsCompleted:
          source === 'practice'
            ? prev.practiceSessionsCompleted + 1
            : prev.practiceSessionsCompleted,
      };
      return { ...updated, badges: applyBadges(updated) };
    });
  }, []);

  const completeLesson = useCallback(
    (lessonId: number, score = 100, xpReward = 100, minutes = 2) => {
      setState((prev) => {
        const alreadyDone = prev.completedLessons.includes(lessonId);
        const earnedXp = alreadyDone ? Math.round(xpReward * 0.4) : xpReward;
        const bumped = bumpStreakAndActivity(prev, {
          xp: earnedXp,
          lessons: 1,
          minutes: Math.max(1, minutes),
        });
        const next: ProgressState = {
          ...bumped,
          completedLessons: alreadyDone
            ? prev.completedLessons
            : [...prev.completedLessons, lessonId],
          lessonScores: {
            ...prev.lessonScores,
            [lessonId]: Math.max(prev.lessonScores[lessonId] ?? 0, score),
          },
        };
        return { ...next, badges: applyBadges(next) };
      });
    },
    []
  );

  const addWordToReview = useCallback((wordId: string, dueImmediately = false) => {
    setState((prev) => {
      if (prev.wordReviews[wordId]) return prev;
      const now = Date.now();
      const nextReviewAt = dueImmediately
        ? new Date(now).toISOString()
        : new Date(now + 86400000).toISOString();

      const wordsLearned = prev.wordsLearned.includes(wordId)
        ? prev.wordsLearned
        : [...prev.wordsLearned, wordId];

      const next: ProgressState = {
        ...prev,
        wordsLearned,
        wordReviews: {
          ...prev.wordReviews,
          [wordId]: {
            wordId,
            lastReviewed: new Date(now).toISOString(),
            nextReview: nextReviewAt,
            easeFactor: 2.5,
            interval: 1,
            repetitions: 0,
            correctCount: 0,
            incorrectCount: 0,
          },
        },
      };
      return { ...next, badges: applyBadges(next) };
    });
  }, []);

  const updateWordReview = useCallback((wordId: string, quality: number) => {
    setState((prev) => {
      const review = prev.wordReviews[wordId];
      if (!review) return prev;

      const updates = computeNextSm2(quality, review);
      const bumped = bumpStreakAndActivity(prev, {
        xp: quality >= 3 ? 10 : 5,
        reviews: 1,
      });

      const next: ProgressState = {
        ...bumped,
        wordReviews: {
          ...prev.wordReviews,
          [wordId]: {
            ...review,
            ...updates,
            correctCount: quality >= 3 ? review.correctCount + 1 : review.correctCount,
            incorrectCount: quality < 3 ? review.incorrectCount + 1 : review.incorrectCount,
          },
        },
      };
      return { ...next, badges: applyBadges(next) };
    });
  }, []);

  const previewReviewInterval = useCallback(
    (wordId: string, quality: number) => {
      const review = state.wordReviews[wordId];
      if (!review) return 1;
      const res = computeNextSm2(quality, review);
      return res.interval ?? 1;
    },
    [state.wordReviews]
  );

  const toggleFavorite = useCallback(
    (wordId: string) => {
      setState((prev) => {
        const exists = prev.favorites.some((f) => f.wordId === wordId);
        if (exists) {
          if (user) removeFavoriteFromCloud(user.id, wordId);
          return {
            ...prev,
            favorites: prev.favorites.filter((f) => f.wordId !== wordId),
          };
        }
        return {
          ...prev,
          favorites: [...prev.favorites, { wordId, addedAt: new Date().toISOString() }],
        };
      });
    },
    [user]
  );

  const isFavorite = useCallback(
    (wordId: string) => state.favorites.some((f) => f.wordId === wordId),
    [state.favorites]
  );

  const addIncorrectAnswer = useCallback((answer: IncorrectAnswer) => {
    setState((prev) => ({
      ...prev,
      incorrectAnswers: [...prev.incorrectAnswers.slice(-99), answer],
    }));
  }, []);

  const clearIncorrectAnswers = useCallback(() => {
    setState((prev) => ({ ...prev, incorrectAnswers: [] }));
  }, []);

  const markLetterMastered = useCallback((letterId: string) => {
    setState((prev) => {
      if (prev.masteredLetters.includes(letterId)) return prev;
      const bumped = bumpStreakAndActivity(prev, { xp: 15 });
      const next: ProgressState = {
        ...bumped,
        masteredLetters: [...prev.masteredLetters, letterId],
      };
      return { ...next, badges: applyBadges(next) };
    });
  }, []);

  const updatePreferences = useCallback((prefs: Partial<UserPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs },
    }));
  }, []);

  const getWordsToReview = useCallback(() => {
    const now = new Date().toISOString();
    return Object.values(state.wordReviews)
      .filter((review) => review.nextReview <= now)
      .map((review) => review.wordId);
  }, [state.wordReviews]);

  const exportProgress = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importProgress = useCallback((data: string) => {
    try {
      const parsed = JSON.parse(data);
      const next: ProgressState =
        parsed.version === 2
          ? {
              ...defaultState,
              ...parsed,
              preferences: { ...defaultState.preferences, ...(parsed.preferences || {}) },
            }
          : migrateLegacyProgress(parsed);

      setState({ ...next, badges: applyBadges(next) });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Invalid backup JSON format.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      syncState,
      lastSyncedAt,
      addPoints,
      completeLesson,
      addWordToReview,
      updateWordReview,
      previewReviewInterval,
      toggleFavorite,
      isFavorite,
      addIncorrectAnswer,
      clearIncorrectAnswers,
      markLetterMastered,
      updatePreferences,
      getWordsToReview,
      exportProgress,
      importProgress,
      resetProgress,
      triggerCloudSync,
    }),
    [
      state,
      syncState,
      lastSyncedAt,
      addPoints,
      completeLesson,
      addWordToReview,
      updateWordReview,
      previewReviewInterval,
      toggleFavorite,
      isFavorite,
      addIncorrectAnswer,
      clearIncorrectAnswers,
      markLetterMastered,
      updatePreferences,
      getWordsToReview,
      exportProgress,
      importProgress,
      resetProgress,
      triggerCloudSync,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
