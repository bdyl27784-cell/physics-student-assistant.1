import { Lesson, PhysicsUnit } from './physics';
import { TEXTBOOK_META, PHYSICS_UNITS } from './units';
import { LESSONS_PART_1 } from './lessons-part1';
import { LESSONS_PART_2 } from './lessons-part2';
import { ALL_LAWS, getLawById, getLawsByUnit, getLawsByLesson, getImportantLaws, getSolverLaws } from './laws';
import { QUIZ_QUESTIONS, getQuestionsByUnit } from './quizzes';

export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getUnitById(unitId: string): PhysicsUnit | undefined {
  return PHYSICS_UNITS.find((u) => u.id === unitId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getLessonsByUnit(unitId: string): Lesson[] {
  return ALL_LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
}

export function getAdjacentLessons(lessonId: string): { prev?: Lesson; next?: Lesson } {
  const index = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_LESSONS[index - 1] : undefined,
    next: index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : undefined,
  };
}

export {
  TEXTBOOK_META,
  PHYSICS_UNITS,
  ALL_LAWS,
  QUIZ_QUESTIONS,
  getLawById,
  getLawsByUnit,
  getLawsByLesson,
  getImportantLaws,
  getSolverLaws,
  getQuestionsByUnit,
};
