import type { LearningUnit, Lesson } from '../types';
import { lessonsData } from './lessons';
import { findDictionaryWord, dictionaryData } from './dictionary';

export const learningUnits: LearningUnit[] = [
  {
    id: 'unit-1-foundations',
    number: 1,
    title: 'First Words & Warmth',
    subtitle: 'Greetings, everyday courtesy, and counting from 1 to 100',
    level: 'Beginner',
    accent: 'lapis',
    culturalBlurb: 'In Chaldean homes, warmth starts at the doorway—greeting someone with Shlamalokh (to a man) or Shlamalakh (to a woman) immediately shows respect and care.',
    lessonIds: [1, 44, 35, 2, 41, 42, 14],
  },
  {
    id: 'unit-2-family-table',
    number: 2,
    title: 'Family & Hospitality',
    subtitle: 'Loved ones, shared meals, fruits, vegetables, and the kitchen',
    level: 'Beginner',
    accent: 'gold',
    culturalBlurb: 'Family and the dining table sit at the heart of Sureth culture—from Baba and Yima to sharing warm Lakhma (bread) and cardamom Chai.',
    lessonIds: [3, 5, 25, 26, 27, 37],
  },
  {
    id: 'unit-3-home-life',
    number: 3,
    title: 'Home, Colors & Everyday Life',
    subtitle: 'Colors, rooms of the house, clothing, and parts of the body',
    level: 'Beginner',
    accent: 'tigris',
    culturalBlurb: 'Build the vocabulary you hear around the house every single day so Chaldean naturally weaves back into family conversation.',
    lessonIds: [4, 11, 45, 12, 36, 10, 31],
  },
  {
    id: 'unit-4-time-nature',
    number: 4,
    title: 'Time, Seasons & Nature',
    subtitle: 'Days of the week, weather, seasons, and Mesopotamian landscapes',
    level: 'Intermediate',
    accent: 'lapis',
    culturalBlurb: 'From the Tigris river (Nahra) and bright sun (Shimsha) to counting the days of the week, express when and where life happens.',
    lessonIds: [23, 7, 53, 24, 9, 46, 33],
  },
  {
    id: 'unit-5-living-world',
    number: 5,
    title: 'Animals & Creation',
    subtitle: 'Animals, birds, and creatures great and small',
    level: 'Intermediate',
    accent: 'tigris',
    culturalBlurb: 'Great vocabulary for reading stories with younger kids and passing Sureth to the next generation.',
    lessonIds: [8, 28, 40, 39],
  },
  {
    id: 'unit-6-actions-feelings',
    number: 6,
    title: 'Actions, Descriptions & Heart',
    subtitle: 'Core verbs, vivid adjectives, and expressing how you feel',
    level: 'Intermediate',
    accent: 'flame',
    culturalBlurb: 'Move beyond naming objects into describing your day, sharing emotions, and telling stories in Sureth.',
    lessonIds: [6, 29, 43, 13, 18, 54],
  },
  {
    id: 'unit-7-community-world',
    number: 7,
    title: 'Community, Work & Travel',
    subtitle: 'School, neighborhood places, professions, and getting around',
    level: 'Intermediate',
    accent: 'gold',
    culturalBlurb: 'Talk about work, school, visiting relatives, and navigating places around your community.',
    lessonIds: [15, 16, 20, 17, 21, 19],
  },
  {
    id: 'unit-8-grammar-fluency',
    number: 8,
    title: 'Grammar & Real Sentences',
    subtitle: 'Pronouns, masculine & feminine forms, verb patterns, questions, and nuance',
    level: 'Advanced',
    accent: 'lapis',
    culturalBlurb: 'Unlock the structure behind spoken Chaldean—masculine vs. feminine agreements, possessives, questions, and expressive fluency.',
    lessonIds: [30, 32, 47, 48, 49, 50, 51, 52, 22, 34, 38],
  },
];

export const lessonsById: Record<number, Lesson> = Object.fromEntries(
  lessonsData.map((lesson) => [lesson.id, lesson])
);

export const orderedLessonIds: number[] = learningUnits.flatMap((u) => u.lessonIds);

export function getLessonById(id: number): Lesson | undefined {
  return lessonsById[id];
}

export function getUnitForLesson(lessonId: number): LearningUnit | undefined {
  return learningUnits.find((u) => u.lessonIds.includes(lessonId));
}

export function getNextLessonId(currentLessonId: number): number | null {
  const index = orderedLessonIds.indexOf(currentLessonId);
  if (index === -1 || index >= orderedLessonIds.length - 1) return null;
  return orderedLessonIds[index + 1];
}

export function getNextRecommendedLesson(completedLessons: number[]): Lesson {
  const completedSet = new Set(completedLessons);
  for (const id of orderedLessonIds) {
    if (!completedSet.has(id) && lessonsById[id]) {
      return lessonsById[id];
    }
  }
  return lessonsById[orderedLessonIds[0]] || lessonsData[0];
}

/**
 * Returns dictionary words sorted by learning priority (Unit 1 Lesson 1 words first)
 * so the Voice Recording Studio records the most impactful learner words first.
 */
export function getPriorityRecordingWordIds(): string[] {
  const orderedIds: string[] = [];
  const seen = new Set<string>();

  for (const lessonId of orderedLessonIds) {
    const lesson = lessonsById[lessonId];
    if (!lesson) continue;
    for (const vocab of lesson.vocabulary) {
      const match = findDictionaryWord(vocab.word);
      if (match && !seen.has(match.id)) {
        seen.add(match.id);
        orderedIds.push(match.id);
      }
    }
  }

  for (const entry of dictionaryData) {
    if (!seen.has(entry.id)) {
      seen.add(entry.id);
      orderedIds.push(entry.id);
    }
  }

  return orderedIds;
}
