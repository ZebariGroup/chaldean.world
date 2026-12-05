export type WordCategory =
  | 'greeting'
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'phrase'
  | 'number'
  | 'food'
  | 'family'
  | 'color'
  | 'time'
  | 'place'
  | 'animal'
  | 'nature'
  | 'body'
  | 'home'
  | 'profession'
  | 'clothing'
  | 'emotion'
  | 'travel'
  | 'question'
  | 'preposition'
  | 'conjunction';

export type GenderForm = 'neutral' | 'masculine' | 'feminine' | 'to-male' | 'to-female' | 'plural';

export interface DictionaryWord {
  id: string;
  word: string;
  translation: string;
  phonetic: string;
  script: string;
  category: WordCategory;
  gender?: GenderForm;
  culturalNote?: string;
  dialect?: string;
  image?: string;
}

export interface LessonQuestion {
  id: number;
  type: 'multiple-choice' | 'translation' | 'word-bank';
  question: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  hint?: string;
}

export interface LessonVocabulary {
  word: string;
  wordId?: string;
  translation: string;
  phonetic: string;
  script?: string;
  gender?: GenderForm;
  culturalNote?: string;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  xpReward: number;
  icon?: string;
  vocabulary: LessonVocabulary[];
  content: LessonQuestion[];
}

export interface LearningUnit {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  accent: 'lapis' | 'gold' | 'tigris' | 'flame';
  culturalBlurb: string;
  lessonIds: number[];
}

export interface PhraseVariant {
  word: string;
  phonetic: string;
  script: string;
}

export interface PhraseEntry {
  id: string;
  english: string;
  category: 'greetings' | 'hospitality' | 'blessings' | 'feelings' | 'questions' | 'everyday';
  neutral?: PhraseVariant;
  toMale?: PhraseVariant;
  toFemale?: PhraseVariant;
  toGroup?: PhraseVariant;
  literal?: string;
  culturalNote?: string;
  keywords: string[];
}

export interface SyriacLetter {
  id: string;
  order: number;
  name: string;
  glyph: string;
  sound: string;
  transliteration: string;
  joinsLeft: boolean;
  exampleWord: string;
  exampleScript: string;
  exampleMeaning: string;
  tip: string;
}

export interface SyriacVowel {
  name: string;
  symbol: string;
  sampleWithBeth: string;
  sound: string;
  example: string;
}

// Progress & SRS Types
export interface WordReview {
  wordId: string;
  lastReviewed: string;
  nextReview: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  correctCount: number;
  incorrectCount: number;
}

export interface FavoriteWord {
  wordId: string;
  addedAt: string;
}

export interface IncorrectAnswer {
  lessonId: number;
  questionId: number;
  timestamp: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string | null;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  xp: number;
  lessons: number;
  reviews: number;
  minutes: number;
}

export type ThemeMode = 'system' | 'light' | 'dark';
export type TextScale = 'normal' | 'large' | 'xl';
export type UserRole = 'learner' | 'contributor' | 'admin';

export interface DisplayPreferences {
  theme: ThemeMode;
  textScale: TextScale;
  showScript: boolean;
  audioEnabled: boolean;
  fallbackTts: boolean;
}

export interface UserPreferences {
  dailyGoal: number;
  notificationsEnabled: boolean;
  learningGoal: 'conversation' | 'family' | 'reading' | 'heritage';
  dialectPref: string;
}

export interface UserProfile {
  id: string;
  email?: string;
  displayName: string;
  avatarUrl?: string | null;
  role: UserRole;
}

export interface AudioRecording {
  id: string;
  wordId: string;
  speakerName: string;
  dialect: string;
  gender: 'male' | 'female' | 'unspecified';
  storagePath: string;
  publicUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  recordedBy?: string | null;
  createdAt: string;
}

export interface ProgressState {
  version: number;
  points: number;
  level: number;
  completedLessons: number[];
  lessonScores: Record<number, number>;
  currentStreak: number;
  longestStreak: number;
  streakFreezeUsed: boolean;
  lastStudyDate: string | null; // YYYY-MM-DD
  dailyProgress: number;
  wordsLearned: string[];
  wordReviews: Record<string, WordReview>;
  favorites: FavoriteWord[];
  incorrectAnswers: IncorrectAnswer[];
  badges: Badge[];
  masteredLetters: string[];
  practiceSessionsCompleted: number;
  totalStudyTime: number; // minutes
  activityLog: Record<string, DailyActivity>;
  preferences: UserPreferences;
}
