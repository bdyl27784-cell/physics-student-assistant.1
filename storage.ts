import { QuizRecord, SavedNote, SavedProblem, StudentNotebookState } from './physics';

const NOTEBOOK_KEY = 'physics_assistant_ye_notebook_v1';
const THEME_KEY = 'physics_assistant_ye_theme_v1';

export type ThemeMode = 'light' | 'dark';

export const DEFAULT_NOTEBOOK_STATE: StudentNotebookState = {
  favoriteLawIds: [],
  reviewedLessonIds: [],
  recentLessonIds: [],
  notes: [],
  savedProblems: [],
  quizHistory: [],
};

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function loadNotebook(): StudentNotebookState {
  try {
    const raw = localStorage.getItem(NOTEBOOK_KEY);
    if (!raw) return DEFAULT_NOTEBOOK_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentNotebookState>;
    return {
      favoriteLawIds: Array.isArray(parsed.favoriteLawIds) ? parsed.favoriteLawIds : [],
      reviewedLessonIds: Array.isArray(parsed.reviewedLessonIds) ? parsed.reviewedLessonIds : [],
      recentLessonIds: Array.isArray(parsed.recentLessonIds) ? parsed.recentLessonIds : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      savedProblems: Array.isArray(parsed.savedProblems) ? parsed.savedProblems : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    };
  } catch {
    return DEFAULT_NOTEBOOK_STATE;
  }
}

export function saveNotebook(state: StudentNotebookState): void {
  try {
    localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors safely
  }
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function buildNote(
  title: string,
  content: string,
  unitId?: string,
  lessonId?: string
): SavedNote {
  const now = new Date().toISOString();
  return {
    id: createId('note'),
    title: title.trim(),
    content: content.trim(),
    unitId,
    lessonId,
    createdAt: now,
    updatedAt: now,
  };
}

export function buildSavedProblem(
  data: Omit<SavedProblem, 'id' | 'createdAt'>
): SavedProblem {
  return {
    ...data,
    id: createId('prob'),
    createdAt: new Date().toISOString(),
  };
}

export function buildQuizRecord(
  unitId: string | 'all',
  score: number,
  total: number
): QuizRecord {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  return {
    id: createId('quiz'),
    unitId,
    score,
    total,
    percentage,
    date: new Date().toISOString(),
  };
}

export function exportNotebookJson(state: StudentNotebookState): string {
  return JSON.stringify(
    {
      app: 'مساعد الطالب الفيزيائي',
      exportedAt: new Date().toISOString(),
      notebook: state,
    },
    null,
    2
  );
}
