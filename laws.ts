import { PhysicsLaw } from './physics';
import { LAWS_PART_1 } from './laws-part1';
import { LAWS_PART_2 } from './laws-part2';

export const ALL_LAWS: PhysicsLaw[] = [...LAWS_PART_1, ...LAWS_PART_2];

export function getLawById(id: string): PhysicsLaw | undefined {
  return ALL_LAWS.find((law) => law.id === id);
}

export function getLawsByUnit(unitId: string): PhysicsLaw[] {
  return ALL_LAWS.filter((law) => law.unitId === unitId);
}

export function getLawsByLesson(lessonId: string): PhysicsLaw[] {
  return ALL_LAWS.filter((law) => law.lessonId === lessonId);
}

export function getImportantLaws(): PhysicsLaw[] {
  return ALL_LAWS.filter((law) => law.important);
}

export function getSolverLaws(): PhysicsLaw[] {
  return ALL_LAWS.filter((law) => Boolean(law.solver));
}
