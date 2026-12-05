import { supabase } from './supabase';
import type {
  DailyActivity,
  DisplayPreferences,
  FavoriteWord,
  ProgressState,
  UserProfile,
  WordReview,
} from '../types';

export interface CloudSnapshot {
  profile: UserProfile;
  display?: Partial<DisplayPreferences>;
  progress: Partial<ProgressState>;
}

/**
 * Fetches all cloud state for the signed-in user from Supabase.
 */
export async function fetchCloudSnapshot(userId: string, email?: string): Promise<CloudSnapshot | null> {
  if (!supabase) return null;

  const [profileRes, lessonsRes, reviewsRes, favoritesRes, activityRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('lesson_progress').select('*').eq('user_id', userId),
    supabase.from('word_reviews').select('*').eq('user_id', userId),
    supabase.from('favorites').select('*').eq('user_id', userId),
    supabase.from('study_activity').select('*').eq('user_id', userId),
  ]);

  const p = profileRes.data;

  const profile: UserProfile = {
    id: userId,
    email,
    displayName: p?.display_name || email?.split('@')[0] || 'Learner',
    avatarUrl: p?.avatar_url || null,
    role: (p?.role as UserProfile['role']) || 'learner',
  };

  const completedLessons: number[] = [];
  const lessonScores: Record<number, number> = {};
  for (const row of lessonsRes.data || []) {
    completedLessons.push(row.lesson_id);
    lessonScores[row.lesson_id] = row.best_score;
  }

  const wordReviews: Record<string, WordReview> = {};
  const wordsLearned: string[] = [];
  for (const row of reviewsRes.data || []) {
    wordsLearned.push(row.word_id);
    wordReviews[row.word_id] = {
      wordId: row.word_id,
      lastReviewed: row.last_reviewed_at,
      nextReview: row.next_review_at,
      easeFactor: row.ease_factor,
      interval: row.interval_days,
      repetitions: row.repetitions,
      correctCount: row.correct_count,
      incorrectCount: row.incorrect_count,
    };
  }

  const favorites: FavoriteWord[] = (favoritesRes.data || []).map((row) => ({
    wordId: row.word_id,
    addedAt: row.created_at,
  }));

  const activityLog: Record<string, DailyActivity> = {};
  for (const row of activityRes.data || []) {
    activityLog[row.activity_date] = {
      date: row.activity_date,
      xp: row.xp_earned,
      lessons: row.lessons_completed,
      reviews: row.reviews_completed,
      minutes: row.minutes_studied,
    };
  }

  const display: Partial<DisplayPreferences> | undefined = p
    ? {
        theme: p.theme,
        textScale: p.text_scale,
        showScript: p.show_script,
        audioEnabled: p.audio_enabled,
        fallbackTts: p.fallback_tts,
      }
    : undefined;

  const progress: Partial<ProgressState> = p
    ? {
        points: p.xp ?? 0,
        level: p.level ?? 1,
        currentStreak: p.current_streak ?? 0,
        longestStreak: p.longest_streak ?? 0,
        streakFreezeUsed: p.streak_freeze_used ?? false,
        lastStudyDate: p.last_study_date ?? null,
        dailyProgress: p.daily_progress ?? 0,
        totalStudyTime: p.total_study_minutes ?? 0,
        badges: Array.isArray(p.badges) && p.badges.length > 0 ? p.badges : undefined,
        masteredLetters: Array.isArray(p.mastered_letters) ? p.mastered_letters : [],
        completedLessons,
        lessonScores,
        wordReviews,
        wordsLearned,
        favorites,
        activityLog,
        preferences: {
          dailyGoal: p.daily_goal ?? 3,
          notificationsEnabled: false,
          learningGoal: 'conversation',
          dialectPref: p.dialect_pref ?? 'General',
        },
      }
    : {
        completedLessons,
        lessonScores,
        wordReviews,
        wordsLearned,
        favorites,
        activityLog,
      };

  return { profile, display, progress };
}

/**
 * Merges local guest progress and cloud progress without ever losing completed work.
 */
export function mergeProgressStates(
  local: ProgressState,
  cloud: Partial<ProgressState>
): ProgressState {
  const completedSet = new Set<number>([
    ...local.completedLessons,
    ...(cloud.completedLessons || []),
  ]);

  const lessonScores: Record<number, number> = { ...local.lessonScores };
  for (const [idStr, score] of Object.entries(cloud.lessonScores || {})) {
    const id = Number(idStr);
    lessonScores[id] = Math.max(lessonScores[id] ?? 0, score);
  }

  const wordReviews: Record<string, WordReview> = { ...local.wordReviews };
  for (const [wordId, cloudRev] of Object.entries(cloud.wordReviews || {})) {
    const localRev = wordReviews[wordId];
    if (!localRev || cloudRev.lastReviewed > localRev.lastReviewed) {
      wordReviews[wordId] = cloudRev;
    }
  }

  const wordsLearned = Array.from(
    new Set([
      ...local.wordsLearned,
      ...(cloud.wordsLearned || []),
      ...Object.keys(wordReviews),
    ])
  );

  const favMap = new Map<string, FavoriteWord>();
  for (const f of local.favorites) favMap.set(f.wordId, f);
  for (const f of cloud.favorites || []) {
    if (!favMap.has(f.wordId)) favMap.set(f.wordId, f);
  }

  const activityLog: Record<string, DailyActivity> = { ...local.activityLog };
  for (const [date, cloudAct] of Object.entries(cloud.activityLog || {})) {
    const localAct = activityLog[date];
    if (!localAct) {
      activityLog[date] = cloudAct;
    } else {
      activityLog[date] = {
        date,
        xp: Math.max(localAct.xp, cloudAct.xp),
        lessons: Math.max(localAct.lessons, cloudAct.lessons),
        reviews: Math.max(localAct.reviews, cloudAct.reviews),
        minutes: Math.max(localAct.minutes, cloudAct.minutes),
      };
    }
  }

  const badges = local.badges.map((badge) => {
    const cloudBadge = cloud.badges?.find((b) => b.id === badge.id);
    return {
      ...badge,
      earnedAt: badge.earnedAt || cloudBadge?.earnedAt || null,
    };
  });

  const points = Math.max(local.points, cloud.points ?? 0);
  const level = Math.floor(points / 500) + 1;
  const currentStreak = Math.max(local.currentStreak, cloud.currentStreak ?? 0);
  const longestStreak = Math.max(local.longestStreak, cloud.longestStreak ?? 0, currentStreak);

  const lastStudyDate =
    local.lastStudyDate && cloud.lastStudyDate
      ? local.lastStudyDate >= cloud.lastStudyDate
        ? local.lastStudyDate
        : cloud.lastStudyDate
      : local.lastStudyDate || cloud.lastStudyDate || null;

  return {
    ...local,
    points,
    level,
    completedLessons: Array.from(completedSet),
    lessonScores,
    currentStreak,
    longestStreak,
    streakFreezeUsed: local.streakFreezeUsed || Boolean(cloud.streakFreezeUsed),
    lastStudyDate,
    dailyProgress: Math.max(local.dailyProgress, cloud.dailyProgress ?? 0),
    wordsLearned,
    wordReviews,
    favorites: Array.from(favMap.values()),
    badges,
    masteredLetters: Array.from(
      new Set([...local.masteredLetters, ...(cloud.masteredLetters || [])])
    ),
    totalStudyTime: Math.max(local.totalStudyTime, cloud.totalStudyTime ?? 0),
    activityLog,
    preferences: {
      ...local.preferences,
      ...(cloud.preferences || {}),
    },
  };
}

/**
 * Persists the merged progress + display preferences to Supabase.
 */
export async function pushProgressToCloud(
  userId: string,
  state: ProgressState,
  display?: DisplayPreferences
): Promise<boolean> {
  if (!supabase) return false;

  try {
    const profilePayload: Record<string, unknown> = {
      xp: state.points,
      level: state.level,
      current_streak: state.currentStreak,
      longest_streak: state.longestStreak,
      streak_freeze_used: state.streakFreezeUsed,
      last_study_date: state.lastStudyDate,
      daily_progress: state.dailyProgress,
      total_study_minutes: state.totalStudyTime,
      badges: state.badges,
      mastered_letters: state.masteredLetters,
      daily_goal: state.preferences.dailyGoal,
      dialect_pref: state.preferences.dialectPref,
    };

    if (display) {
      profilePayload.theme = display.theme;
      profilePayload.text_scale = display.textScale;
      profilePayload.show_script = display.showScript;
      profilePayload.audio_enabled = display.audioEnabled;
      profilePayload.fallback_tts = display.fallbackTts;
    }

    await supabase.from('profiles').update(profilePayload).eq('id', userId);

    if (state.completedLessons.length > 0) {
      const lessonRows = state.completedLessons.map((lessonId) => ({
        user_id: userId,
        lesson_id: lessonId,
        best_score: state.lessonScores[lessonId] ?? 100,
      }));
      await supabase
        .from('lesson_progress')
        .upsert(lessonRows, { onConflict: 'user_id,lesson_id' });
    }

    const reviewRows = Object.values(state.wordReviews).map((r) => ({
      user_id: userId,
      word_id: r.wordId,
      ease_factor: r.easeFactor,
      interval_days: r.interval,
      repetitions: r.repetitions,
      correct_count: r.correctCount,
      incorrect_count: r.incorrectCount,
      last_reviewed_at: r.lastReviewed,
      next_review_at: r.nextReview,
    }));

    if (reviewRows.length > 0) {
      await supabase
        .from('word_reviews')
        .upsert(reviewRows, { onConflict: 'user_id,word_id' });
    }

    // Sync favorites cleanly (upsert current + prune removed)
    const favWordIds = state.favorites.map((f) => f.wordId);
    if (favWordIds.length > 0) {
      await supabase.from('favorites').upsert(
        state.favorites.map((f) => ({
          user_id: userId,
          word_id: f.wordId,
          created_at: f.addedAt,
        })),
        { onConflict: 'user_id,word_id' }
      );
    }

    const activityRows = Object.values(state.activityLog).map((a) => ({
      user_id: userId,
      activity_date: a.date,
      xp_earned: a.xp,
      lessons_completed: a.lessons,
      reviews_completed: a.reviews,
      minutes_studied: a.minutes,
    }));

    if (activityRows.length > 0) {
      await supabase
        .from('study_activity')
        .upsert(activityRows, { onConflict: 'user_id,activity_date' });
    }

    return true;
  } catch (err) {
    console.warn('Cloud sync deferred (will retry when online):', err);
    return false;
  }
}

export async function removeFavoriteFromCloud(userId: string, wordId: string): Promise<void> {
  if (!supabase) return;
  await supabase.from('favorites').delete().eq('user_id', userId).eq('word_id', wordId);
}
