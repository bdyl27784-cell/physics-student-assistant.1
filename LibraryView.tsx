import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Info,
  NotebookPen,
} from 'lucide-react';
import {
  PHYSICS_UNITS,
  getAdjacentLessons,
  getLawsByLesson,
  getLessonById,
  getLessonsByUnit,
  getUnitById,
} from './dataIndex';
import { LawCard } from './LawCard';

interface LibraryViewProps {
  selectedUnitId: string;
  selectedLessonId: string;
  reviewedLessonIds: string[];
  favoriteLawIds: string[];
  onSelectUnit: (unitId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleReviewed: (lessonId: string) => void;
  onToggleFavorite: (lawId: string) => void;
  onOpenSolver: (lawId: string) => void;
  onAddLessonNote: (lessonTitle: string, unitId: string, lessonId: string) => void;
}

export function LibraryView({
  selectedUnitId,
  selectedLessonId,
  reviewedLessonIds,
  favoriteLawIds,
  onSelectUnit,
  onSelectLesson,
  onToggleReviewed,
  onToggleFavorite,
  onOpenSolver,
  onAddLessonNote,
}: LibraryViewProps) {
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);

  const activeLesson = getLessonById(selectedLessonId) ?? getLessonsByUnit(selectedUnitId)[0];
  const activeUnit = activeLesson ? getUnitById(activeLesson.unitId) : getUnitById(selectedUnitId);
  const linkedLaws = activeLesson ? getLawsByLesson(activeLesson.id) : [];
  const { prev, next } = activeLesson ? getAdjacentLessons(activeLesson.id) : {};
  const isReviewed = activeLesson ? reviewedLessonIds.includes(activeLesson.id) : false;

  const handleLessonPick = (lessonId: string) => {
    onSelectLesson(lessonId);
    setSidebarOpenMobile(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            مكتبة الفيزياء
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            وحدات ودروس كتاب الفيزياء للصف الأول الثانوي مرتبة كما وردت في المنهج اليمني
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSidebarOpenMobile((p) => !p)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
        >
          <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>فهرس الوحدات والدروس</span>
          {sidebarOpenMobile ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        {/* Units & Lessons Navigation Sidebar */}
        <aside
          className={`${
            sidebarOpenMobile ? 'block' : 'hidden'
          } space-y-2.5 lg:block lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pl-1`}
        >
          {PHYSICS_UNITS.map((unit) => {
            const lessons = getLessonsByUnit(unit.id);
            const isOpen = (activeUnit?.id ?? selectedUnitId) === unit.id;
            const unitDone = lessons.filter((l) => reviewedLessonIds.includes(l.id)).length;

            return (
              <div
                key={unit.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => onSelectUnit(unit.id)}
                  className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-right transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/50 dark:text-blue-200'
                      : 'text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold text-blue-600 tabular-nums dark:text-blue-400">
                      الوحدة {unit.number} · ص {unit.startPage}–{unit.endPage}
                    </span>
                    <span className="block truncate font-display text-sm font-bold">
                      {unit.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    <span>
                      {unitDone}/{lessons.length}
                    </span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                    {lessons.map((lesson) => {
                      const active = activeLesson?.id === lesson.id;
                      const done = reviewedLessonIds.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => handleLessonPick(lesson.id)}
                          className={`flex w-full items-start gap-2.5 px-4 py-2.5 text-right text-sm transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-600 font-bold text-white'
                              : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? 'text-blue-200' : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                          )}
                          <span className="flex-1 leading-snug">
                            <span className="block">{lesson.title}</span>
                            <span
                              className={`text-[11px] tabular-nums ${
                                active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              ص {lesson.startPage}–{lesson.endPage}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        {/* Independent Lesson Content */}
        {activeLesson && activeUnit ? (
          <main className="min-w-0 space-y-8">
            {/* Lesson Header Card */}
            <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                <span>
                  الوحدة {activeUnit.number}: {activeUnit.title}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  صفحات الكتاب {activeLesson.startPage}–{activeLesson.endPage}
                </span>
              </div>

              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                {activeLesson.title}
              </h2>
              {activeLesson.englishTitle && (
                <p className="mt-1 font-mono text-xs text-slate-400" dir="ltr">
                  {activeLesson.englishTitle}
                </p>
              )}

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {activeLesson.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(activeLesson.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                    isReviewed
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isReviewed ? 'تمت مراجعة الدرس' : 'تحديد كمراجَع'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onAddLessonNote(activeLesson.title, activeUnit.id, activeLesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-700 cursor-pointer"
                >
                  <NotebookPen className="h-4 w-4" />
                  <span>إضافة ملاحظة لدفتري</span>
                </button>
              </div>
            </header>

            {/* Review Flags if any */}
            {activeLesson.reviewFlags && activeLesson.reviewFlags.length > 0 && (
              <section className="space-y-2 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/25">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-amber-900 dark:text-amber-300">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>تنبيهات مراجعة من طبعة الكتاب المرفق</span>
                </div>
                <ul className="space-y-1.5 text-sm text-amber-900/90 dark:text-amber-200/90">
                  {activeLesson.reviewFlags.map((rf, i) => (
                    <li key={i}>
                      <span className="font-bold tabular-nums">(ص {rf.page}):</span> {rf.reason}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Lesson Explanation */}
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                شرح الدرس
              </h3>
              <div className="space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {activeLesson.explanation.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Definitions */}
            {activeLesson.definitions.length > 0 && (
              <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  التعريفات والمصطلحات المهمة
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {activeLesson.definitions.map((def, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div className="mb-1 flex items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-blue-700 dark:text-blue-300">
                          {def.term}
                        </h4>
                        <span className="shrink-0 text-xs text-slate-400 tabular-nums">
                          ص {def.page}
                        </span>
                      </div>
                      {def.english && (
                        <p className="mb-1.5 font-mono text-[11px] text-slate-400" dir="ltr">
                          {def.english}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {def.definition}
                      </p>
                      {def.note && (
                        <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                          ملاحظة: {def.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Symbols & Units Table */}
            {activeLesson.symbols.length > 0 && (
              <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  الرموز ووحدات القياس
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-slate-50 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <tr>
                        <th className="px-4 py-3">الرمز العربي</th>
                        <th className="px-4 py-3">الرمز الدولي</th>
                        <th className="px-4 py-3">الكمية الفيزيائية</th>
                        <th className="px-4 py-3">الوحدة</th>
                        <th className="px-4 py-3">النوع</th>
                        <th className="px-4 py-3">الصفحة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeLesson.symbols.map((sym, i) => (
                        <tr key={i} className="bg-white dark:bg-slate-900">
                          <td className="px-4 py-2.5 font-bold text-blue-700 dark:text-blue-400">
                            {sym.arabicSymbol}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300" dir="ltr">
                            {sym.latinSymbol}
                          </td>
                          <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                            {sym.name}
                          </td>
                          <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                            {sym.unit} ({sym.unitSymbol})
                          </td>
                          <td className="px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                            {sym.isVector ? 'متجهة' : 'قياسية'}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                            ص {sym.page}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Linked Laws (Full LawCards!) */}
            {linkedLaws.length > 0 && (
              <section className="space-y-4">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  القوانين المرتبطة بهذا الدرس ({linkedLaws.length})
                </h3>
                <div className="space-y-5">
                  {linkedLaws.map((law) => (
                    <LawCard
                      key={law.id}
                      law={law}
                      isFavorite={favoriteLawIds.includes(law.id)}
                      onToggleFavorite={onToggleFavorite}
                      onOpenSolver={onOpenSolver}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Worked Textbook Examples */}
            {activeLesson.examples.length > 0 && (
              <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  أمثلة الكتاب المحلولة
                </h3>
                <div className="space-y-5">
                  {activeLesson.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-800/30"
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {ex.title}
                        </h4>
                        <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                          ص {ex.page}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        {ex.problem}
                      </p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg bg-white p-3 dark:bg-slate-900">
                          <p className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">المعطيات</p>
                          <ul className="space-y-0.5 text-sm text-slate-700 dark:text-slate-200">
                            {ex.given.map((g, gi) => (
                              <li key={gi}>• {g}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg bg-white p-3 dark:bg-slate-900">
                          <p className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">المطلوب</p>
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            {ex.required}
                          </p>
                        </div>
                      </div>
                      <ol className="mt-4 list-inside list-decimal space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {ex.steps.map((s, si) => (
                          <li key={si} className="leading-relaxed">
                            {s}
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
                        الناتج: {ex.result}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Notes & Warnings */}
            {activeLesson.notes.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span>ملاحظات وتنبيهات مهمة</span>
                </div>
                <ul className="list-inside list-disc space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {activeLesson.notes.map((n, ni) => (
                    <li key={ni} className="leading-relaxed">
                      {n}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Previous / Next Lesson Navigation */}
            <nav className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
              {prev ? (
                <button
                  type="button"
                  onClick={() => handleLessonPick(prev.id)}
                  className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 text-right transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                >
                  <ArrowRight className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                  <span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">الدرس السابق</span>
                    <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                      {prev.title}
                    </span>
                  </span>
                </button>
              ) : (
                <div />
              )}

              {next && (
                <button
                  type="button"
                  onClick={() => handleLessonPick(next.id)}
                  className="inline-flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 text-left transition-colors hover:border-blue-300 sm:justify-end dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                >
                  <span className="text-right">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">الدرس التالي</span>
                    <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                      {next.title}
                    </span>
                  </span>
                  <ArrowLeft className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                </button>
              )}
            </nav>
          </main>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-slate-600 dark:text-slate-300">اختر درساً من الفهرس للبدء.</p>
          </div>
        )}
      </div>
    </div>
  );
}
