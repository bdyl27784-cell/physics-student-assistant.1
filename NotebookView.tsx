import { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Download,
  NotebookPen,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { getLawById, getLessonById, getUnitById } from './dataIndex';
import { StudentNotebookState } from './physics';
import { exportNotebookJson } from './storage';
import { MathDisplay } from './MathDisplay';

interface NotebookViewProps {
  notebook: StudentNotebookState;
  onToggleFavorite: (lawId: string) => void;
  onOpenLaw: (lawId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenSolver: (lawId: string) => void;
  onAddNote: (title: string, content: string) => void;
  onUpdateNote: (id: string, title: string, content: string) => void;
  onDeleteNote: (id: string) => void;
  onDeleteProblem: (id: string) => void;
  onClearNotebook: () => void;
}

type NotebookTab = 'favorites' | 'notes' | 'problems' | 'progress';

export function NotebookView({
  notebook,
  onToggleFavorite,
  onOpenLaw,
  onOpenLesson,
  onOpenSolver,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onDeleteProblem,
  onClearNotebook,
}: NotebookViewProps) {
  const [tab, setTab] = useState<NotebookTab>('favorites');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleNoteSubmit = () => {
    if (!noteTitle.trim() || !noteContent.trim()) return;
    if (editingId) {
      onUpdateNote(editingId, noteTitle, noteContent);
      setEditingId(null);
    } else {
      onAddNote(noteTitle, noteContent);
    }
    setNoteTitle('');
    setNoteContent('');
  };

  const handleExport = () => {
    const json = exportNotebookJson(notebook);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `physics-notebook-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const favLaws = notebook.favoriteLawIds
    .map((id) => getLawById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const reviewedLessons = notebook.reviewedLessonIds
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            دفتر الطالب
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            تُحفظ جميع بياناتك محلياً في متصفحك تلقائياً دون الحاجة لإنشاء حساب.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>تصدير نسخة احتياطية</span>
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-900/60 dark:bg-slate-900 dark:text-rose-300 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>مسح الدفتر</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClearNotebook();
                  setConfirmClear(false);
                }}
                className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white cursor-pointer"
              >
                تأكيد المسح
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'favorites', label: `القوانين المفضلة (${favLaws.length})`, icon: Bookmark },
            { id: 'notes', label: `الملاحظات (${notebook.notes.length})`, icon: NotebookPen },
            { id: 'problems', label: `المسائل المحفوظة (${notebook.savedProblems.length})`, icon: Sparkles },
            { id: 'progress', label: `المراجعة والاختبارات (${reviewedLessons.length + notebook.quizHistory.length})`, icon: ClipboardCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Favorite Laws */}
      {tab === 'favorites' && (
        <div className="space-y-4">
          {favLaws.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="font-display text-lg font-bold text-slate-800 dark:text-slate-100">
                لا توجد قوانين مفضلة بعد
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                اضغط على أيقونة الحفظ بجانب أي قانون في المكتبة أو قسم القوانين ليظهر هنا.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {favLaws.map((law) => (
                <article
                  key={law.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        ص {law.page} · {getUnitById(law.unitId)?.title}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {law.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(law.id)}
                      aria-label="إزالة من المفضلة"
                      className="text-blue-600 hover:text-rose-600 dark:text-blue-400 cursor-pointer"
                    >
                      <Bookmark className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                  <div className="my-3 rounded-xl bg-slate-50 px-3 py-3 text-center dark:bg-slate-800/50">
                    <MathDisplay
                      latex={law.easyFormulaLatex}
                      block
                      className="text-blue-700 dark:text-blue-300"
                    />
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenLaw(law.id)}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      عرض الشرح الكامل
                    </button>
                    {law.solver && (
                      <button
                        type="button"
                        onClick={() => onOpenSolver(law.id)}
                        className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                      >
                        حل مسألة
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Personal Notes */}
      {tab === 'notes' && (
        <div className="space-y-6">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {editingId ? 'تعديل الملاحظة' : 'إضافة ملاحظة جديدة'}
            </h2>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="عنوان الملاحظة (مثال: الفرق بين السرعة والعجلة)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <textarea
              rows={3}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="اكتب ملاحظتك أو ملخصك الخاص هنا..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleNoteSubmit}
                disabled={!noteTitle.trim() || !noteContent.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{editingId ? 'حفظ التعديل' : 'حفظ الملاحظة'}</span>
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setNoteTitle('');
                    setNoteContent('');
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  إلغاء
                </button>
              )}
            </div>
          </div>

          {notebook.notes.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              لم تضف أي ملاحظات شخصية حتى الآن.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {notebook.notes.map((note) => (
                <article
                  key={note.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {note.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="تعديل"
                        onClick={() => {
                          setEditingId(note.id);
                          setNoteTitle(note.title);
                          setNoteContent(note.content);
                        }}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="حذف"
                        onClick={() => onDeleteNote(note.id)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 flex-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {note.content}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-slate-800">
                    <span>{new Date(note.updatedAt).toLocaleDateString('ar-YE')}</span>
                    {note.lessonId && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(note.lessonId!)}
                        className="font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
                      >
                        الانتقال للدرس
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Saved Problems */}
      {tab === 'problems' && (
        <div className="space-y-4">
          {notebook.savedProblems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="font-display text-lg font-bold text-slate-800 dark:text-slate-100">
                لا توجد مسائل محفوظة بعد
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                عند حل أي مسألة في قسم «حل المسائل» اضغط «حفظ المسألة في دفتري».
              </p>
            </div>
          ) : (
            notebook.savedProblems.map((prob) => (
              <article
                key={prob.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(prob.createdAt).toLocaleDateString('ar-YE')} · المطلوب: {prob.targetLabel}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {prob.lawTitle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="حذف المسألة"
                    onClick={() => onDeleteProblem(prob.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="font-bold">المعطيات: </span>
                  {prob.inputsSummary}
                </p>
                <p className="mt-1 text-sm font-bold text-blue-700 dark:text-blue-300">
                  النتيجة: {prob.result}
                </p>
                <ol className="mt-3 list-inside list-decimal space-y-1 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                  {prob.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </article>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Reviewed Lessons & Quiz History */}
      {tab === 'progress' && (
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 font-display text-base font-bold text-slate-900 dark:text-white">
              الدروس التي تمت مراجعتها ({reviewedLessons.length})
            </h2>
            {reviewedLessons.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                اضغط «تحديد كمراجَع» داخل أي درس في المكتبة لتتبع تقدمك.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {reviewedLessons.map((lesson) => (
                  <li key={lesson.id} className="py-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="flex w-full items-center gap-2 text-right text-sm font-semibold text-slate-800 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400 cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="flex-1">{lesson.title}</span>
                      <span className="text-xs text-slate-400 tabular-nums">ص {lesson.startPage}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 font-display text-base font-bold text-slate-900 dark:text-white">
              سجل الاختبارات ({notebook.quizHistory.length})
            </h2>
            {notebook.quizHistory.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                لم تنجز أي اختبار بعد. جرّب قسم «الاختبارات» لقياس مستواك.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {notebook.quizHistory.map((rec) => {
                  const title =
                    rec.unitId === 'all'
                      ? 'اختبار شامل'
                      : getUnitById(rec.unitId)?.title ?? 'وحدة';
                  return (
                    <li key={rec.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{title}</p>
                        <p className="text-xs text-slate-400">
                          {new Date(rec.date).toLocaleDateString('ar-YE')}
                        </p>
                      </div>
                      <span className="font-mono font-bold text-blue-700 tabular-nums dark:text-blue-300">
                        {rec.percentage}% ({rec.score}/{rec.total})
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
