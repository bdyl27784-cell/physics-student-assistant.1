/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Atom, Download } from 'lucide-react';
import { ALL_LESSONS, TEXTBOOK_META, getLessonsByUnit } from './dataIndex';
import { SavedProblem, StudentNotebookState, ViewMode } from './physics';
import {
  DEFAULT_NOTEBOOK_STATE,
  ThemeMode,
  buildNote,
  buildQuizRecord,
  buildSavedProblem,
  loadNotebook,
  loadTheme,
  saveNotebook,
  saveTheme,
} from './storage';
import { Navbar } from './Navbar';
import { HomeView } from './HomeView';
import { LibraryView } from './LibraryView';
import { LawsView } from './LawsView';
import { SolverView } from './SolverView';
import { ToolsView } from './ToolsView';
import { QuizView } from './QuizView';
import { NotebookView } from './NotebookView';
import { SearchView } from './SearchView';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [activeView, setActiveView] = useState<ViewMode>('home');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('unit-1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(ALL_LESSONS[0]?.id ?? 'u1-l1');
  const [highlightedLawId, setHighlightedLawId] = useState<string | null>(null);
  const [solverLawId, setSolverLawId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notebook, setNotebook] = useState<StudentNotebookState>(() => loadNotebook());
  const [toast, setToast] = useState<string | null>(null);
  const [hasZipArchive, setHasZipArchive] = useState<boolean>(false);
  const [downloadingZip, setDownloadingZip] = useState<boolean>(false);

  // Check if the downloadable project ZIP archive is available on this host
  useEffect(() => {
    let active = true;
    fetch('/physics-assistant-flat.zip', { method: 'HEAD' })
      .then((res) => {
        const type = (res.headers.get('content-type') ?? '').toLowerCase();
        if (active && res.ok && !type.includes('text/html')) {
          setHasZipArchive(true);
        }
      })
      .catch(() => {
        // Ignore when archive is not hosted (e.g. deployed copy without zip)
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadProjectZip = async () => {
    if (downloadingZip) return;
    setDownloadingZip(true);
    try {
      const res = await fetch('/physics-assistant-flat.zip', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error('HTTP_ERROR');
      }
      const buffer = await res.arrayBuffer();
      const header = new Uint8Array(buffer.slice(0, 4));
      // Verify genuine ZIP file signature ("PK\x03\x04") so we never save an HTML error page
      const isRealZip =
        header.length >= 2 && header[0] === 0x50 && header[1] === 0x4b;
      if (!isRealZip) {
        throw new Error('NOT_ZIP');
      }
      const blob = new Blob([buffer], { type: 'application/zip' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'physics-assistant-flat.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      showToast('تم بدء تحميل physics-assistant-flat.zip (بدون مجلدات)');
    } catch {
      showToast('تعذر تحميل الملف المضغوط من داخل المعاينة. جرّب تحديث الصفحة أو استخدام زر GitHub.');
    } finally {
      setDownloadingZip(false);
    }
  };

  // Sync light/dark theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist notebook to localStorage
  useEffect(() => {
    saveNotebook(notebook);
  }, [notebook]);

  // Auto-hide toast notice
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const navigateTo = (view: ViewMode) => {
    setActiveView(view);
    if (view !== 'laws') setHighlightedLawId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    const firstLesson = getLessonsByUnit(unitId)[0];
    if (firstLesson) {
      handleOpenLesson(firstLesson.id);
    } else {
      navigateTo('library');
    }
  };

  const handleOpenLesson = (lessonId: string) => {
    const lesson = ALL_LESSONS.find((l) => l.id === lessonId);
    if (lesson) {
      setSelectedUnitId(lesson.unitId);
      setSelectedLessonId(lesson.id);
      setNotebook((prev) => ({
        ...prev,
        recentLessonIds: [lesson.id, ...prev.recentLessonIds.filter((id) => id !== lesson.id)].slice(
          0,
          8
        ),
      }));
    }
    setActiveView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLaw = (lawId: string) => {
    setHighlightedLawId(lawId);
    setActiveView('laws');
  };

  const handleOpenSolver = (lawId: string) => {
    setSolverLawId(lawId);
    setActiveView('solver');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveView('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (lawId: string) => {
    setNotebook((prev) => {
      const exists = prev.favoriteLawIds.includes(lawId);
      showToast(exists ? 'تمت إزالة القانون من المفضلة' : 'تم حفظ القانون في المفضلة');
      return {
        ...prev,
        favoriteLawIds: exists
          ? prev.favoriteLawIds.filter((id) => id !== lawId)
          : [lawId, ...prev.favoriteLawIds],
      };
    });
  };

  const handleToggleReviewed = (lessonId: string) => {
    setNotebook((prev) => {
      const exists = prev.reviewedLessonIds.includes(lessonId);
      showToast(exists ? 'تم إلغاء علامة المراجعة' : 'أحسنت! تم تحديد الدرس كمراجَع');
      return {
        ...prev,
        reviewedLessonIds: exists
          ? prev.reviewedLessonIds.filter((id) => id !== lessonId)
          : [...prev.reviewedLessonIds, lessonId],
      };
    });
  };

  const handleAddNote = (title: string, content: string, unitId?: string, lessonId?: string) => {
    const newNote = buildNote(title, content, unitId, lessonId);
    setNotebook((prev) => ({ ...prev, notes: [newNote, ...prev.notes] }));
    showToast('تم حفظ الملاحظة في دفتر الطالب');
  };

  const handleAddLessonNote = (lessonTitle: string, unitId: string, lessonId: string) => {
    handleAddNote(
      `ملاحظة: ${lessonTitle}`,
      'أضف ملخصك أو النقاط التي تريد تذكّرها من هذا الدرس هنا.',
      unitId,
      lessonId
    );
  };

  const handleUpdateNote = (id: string, title: string, content: string) => {
    setNotebook((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === id
          ? { ...n, title: title.trim(), content: content.trim(), updatedAt: new Date().toISOString() }
          : n
      ),
    }));
    showToast('تم تحديث الملاحظة');
  };

  const handleDeleteNote = (id: string) => {
    setNotebook((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
    showToast('تم حذف الملاحظة');
  };

  const handleSaveProblem = (data: Omit<SavedProblem, 'id' | 'createdAt'>) => {
    const record = buildSavedProblem(data);
    setNotebook((prev) => ({
      ...prev,
      savedProblems: [record, ...prev.savedProblems],
    }));
    showToast('تم حفظ المسألة المحلولة في دفتر الطالب');
  };

  const handleDeleteProblem = (id: string) => {
    setNotebook((prev) => ({
      ...prev,
      savedProblems: prev.savedProblems.filter((p) => p.id !== id),
    }));
  };

  const handleRecordQuiz = (unitId: string | 'all', score: number, total: number) => {
    const rec = buildQuizRecord(unitId, score, total);
    setNotebook((prev) => ({
      ...prev,
      quizHistory: [rec, ...prev.quizHistory].slice(0, 30),
    }));
  };

  const handleClearNotebook = () => {
    setNotebook(DEFAULT_NOTEBOOK_STATE);
    showToast('تم مسح جميع بيانات دفتر الطالب');
  };

  const notebookCount =
    notebook.favoriteLawIds.length + notebook.notes.length + notebook.savedProblems.length;

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-slate-50/70 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100"
    >
      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        notebookCount={notebookCount}
      />

      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            notebook={notebook}
            onNavigate={navigateTo}
            onOpenUnit={handleOpenUnit}
            onOpenLesson={handleOpenLesson}
            onOpenLaw={handleOpenLaw}
            onSearch={handleSearch}
          />
        )}

        {activeView === 'library' && (
          <LibraryView
            selectedUnitId={selectedUnitId}
            selectedLessonId={selectedLessonId}
            reviewedLessonIds={notebook.reviewedLessonIds}
            favoriteLawIds={notebook.favoriteLawIds}
            onSelectUnit={(unitId) => setSelectedUnitId(unitId)}
            onSelectLesson={handleOpenLesson}
            onToggleReviewed={handleToggleReviewed}
            onToggleFavorite={handleToggleFavorite}
            onOpenSolver={handleOpenSolver}
            onAddLessonNote={handleAddLessonNote}
          />
        )}

        {activeView === 'laws' && (
          <LawsView
            favoriteLawIds={notebook.favoriteLawIds}
            onToggleFavorite={handleToggleFavorite}
            onOpenSolver={handleOpenSolver}
            onOpenLesson={handleOpenLesson}
            highlightedLawId={highlightedLawId}
          />
        )}

        {activeView === 'solver' && (
          <SolverView initialLawId={solverLawId} onSaveProblem={handleSaveProblem} />
        )}

        {activeView === 'tools' && <ToolsView />}

        {activeView === 'quiz' && (
          <QuizView quizHistory={notebook.quizHistory} onRecordQuiz={handleRecordQuiz} />
        )}

        {activeView === 'notebook' && (
          <NotebookView
            notebook={notebook}
            onToggleFavorite={handleToggleFavorite}
            onOpenLaw={handleOpenLaw}
            onOpenLesson={handleOpenLesson}
            onOpenSolver={handleOpenSolver}
            onAddNote={(title, content) => handleAddNote(title, content)}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
            onDeleteProblem={handleDeleteProblem}
            onClearNotebook={handleClearNotebook}
          />
        )}

        {activeView === 'search' && (
          <SearchView
            initialQuery={searchQuery}
            onQueryChange={setSearchQuery}
            onOpenLaw={handleOpenLaw}
            onOpenLesson={handleOpenLesson}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Atom className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white">
                مساعد الطالب الفيزيائي
              </p>
              <p className="text-xs">افهم القانون، سهّل الحل، وأتقن الفيزياء.</p>
            </div>
          </div>

          <div className="space-y-1 text-xs sm:text-left">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              المرجع الأساسي: {TEXTBOOK_META.title} ({TEXTBOOK_META.edition})
            </p>
            <p>{TEXTBOOK_META.publisher}</p>
            {hasZipArchive && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleDownloadProjectZip}
                  disabled={downloadingZip}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-100 disabled:opacity-60 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {downloadingZip
                      ? 'جاري تجهيز الملف...'
                      : 'تحميل ملفات المشروع بدون مجلدات (ZIP — 128 KB)'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg dark:bg-blue-600"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
