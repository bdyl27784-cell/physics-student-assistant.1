import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  NotebookPen,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ALL_LAWS,
  ALL_LESSONS,
  PHYSICS_UNITS,
  TEXTBOOK_META,
  getImportantLaws,
  getLessonById,
  getUnitById,
} from './dataIndex';
import { StudentNotebookState, ViewMode } from './physics';
import { MathDisplay } from './MathDisplay';

interface HomeViewProps {
  notebook: StudentNotebookState;
  onNavigate: (view: ViewMode) => void;
  onOpenUnit: (unitId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenLaw: (lawId: string) => void;
  onSearch: (query: string) => void;
}

export function HomeView({
  notebook,
  onNavigate,
  onOpenUnit,
  onOpenLesson,
  onOpenLaw,
  onSearch,
}: HomeViewProps) {
  const [searchInput, setSearchInput] = useState('');

  const importantLaws = getImportantLaws().slice(0, 6);
  const recentLessons = notebook.recentLessonIds
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
    .slice(0, 4);

  const reviewedCount = notebook.reviewedLessonIds.length;
  const totalLessons = ALL_LESSONS.length;
  const progressPercent = totalLessons > 0 ? Math.round((reviewedCount / totalLessons) * 100) : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/90 via-white to-white dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
              {TEXTBOOK_META.title} · المنهج اليمني الرسمي ({TEXTBOOK_META.edition})
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              مساعد الطالب الفيزيائي
            </h1>
            <p className="font-display text-lg font-bold text-blue-700 sm:text-xl dark:text-blue-400">
              افهم القانون، سهّل الحل، وأتقن الفيزياء.
            </p>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              أهلاً بك في منصتك الدراسية التفاعلية لمادة الفيزياء. تصفّح الدروس بترتيب الكتاب المدرسي، قارن بين قانون الكتاب والقانون السهل، وحل المسائل خطوة بخطوة بثقة تامة.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-2xl items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900">
              <Search className="mr-2 h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="ابحث عن درس، قانون، رمز (مثل: ع، ق، م) أو تعريف..."
                className="w-full bg-transparent px-1 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base dark:text-white"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer"
              >
                بحث
              </button>
            </form>

            {/* Quick Section Shortcuts */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('laws')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer"
              >
                <Scale className="h-4 w-4" />
                <span>قانون الكتاب والقانون السهل</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('solver')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>حل المسائل</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300 cursor-pointer"
              >
                <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>الحاسبة ومحول الوحدات</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>اختبر نفسك</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('notebook')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300 cursor-pointer"
              >
                <NotebookPen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>دفتر الطالب</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Progress Bar Summary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                تقدمك الدراسي
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                تمت مراجعة <span className="font-bold text-slate-900 tabular-nums dark:text-white">{reviewedCount}</span> من أصل{' '}
                <span className="font-bold text-slate-900 tabular-nums dark:text-white">{totalLessons}</span> درساً
                {' · '}
                <span className="tabular-nums">{notebook.favoriteLawIds.length}</span> قوانين مفضلة
                {' · '}
                <span className="tabular-nums">{notebook.quizHistory.length}</span> اختبارات منجزة
              </p>
            </div>

            <span className="font-display text-2xl font-extrabold text-blue-600 tabular-nums dark:text-blue-400">
              {progressPercent}%
            </span>
          </div>

          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${Math.max(progressPercent, reviewedCount > 0 ? 4 : 0)}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">الوحدات الدراسية</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {PHYSICS_UNITS.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">الدروس المستخرجة</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {totalLessons}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">القوانين الموثقة</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {ALL_LAWS.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">المسائل المحفوظة</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {notebook.savedProblems.length}
              </p>
            </div>
          </div>
        </section>

        {/* Units Grid */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                الوحدات الدراسية الثماني
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                مرتبة بنفس تسلسل كتاب الفيزياء للصف الأول الثانوي
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
            >
              <span>المكتبة الكاملة</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PHYSICS_UNITS.map((unit) => {
              const unitLessons = ALL_LESSONS.filter((l) => l.unitId === unit.id);
              const unitDone = unitLessons.filter((l) => notebook.reviewedLessonIds.includes(l.id)).length;
              const unitLawsCount = ALL_LAWS.filter((l) => l.unitId === unit.id).length;

              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => onOpenUnit(unit.id)}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-right transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-blue-600 tabular-nums dark:text-blue-400">
                      الوحدة {unit.number}
                    </span>
                    <span className="text-xs text-slate-400 tabular-nums">
                      ص {unit.startPage}–{unit.endPage}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                    {unit.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {unit.overview}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span className="tabular-nums">
                      {unitLessons.length} دروس · {unitLawsCount} قوانين
                    </span>
                    {unitDone > 0 && (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span className="tabular-nums">
                          {unitDone}/{unitLessons.length}
                        </span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recently Viewed Lessons */}
        {recentLessons.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                آخر الدروس التي شاهدتها
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {recentLessons.map((lesson) => {
                const unit = getUnitById(lesson.unitId);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                  >
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {unit ? `الوحدة ${unit.number}` : ''} · ص {lesson.startPage}
                    </span>
                    <span className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {lesson.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Important Laws Showcase */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                أهم القوانين الفيزيائية
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                اضغط على أي قانون للمقارنة بين صيغة الكتاب والصيغة السهلة
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('laws')}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
            >
              <span>كل القوانين ({ALL_LAWS.length})</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {importantLaws.map((law) => {
              const unit = getUnitById(law.unitId);
              return (
                <button
                  key={law.id}
                  type="button"
                  onClick={() => onOpenLaw(law.id)}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-right transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                >
                  <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{unit ? `الوحدة ${unit.number}` : ''}</span>
                    <span className="tabular-nums">ص {law.page}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {law.title}
                  </h3>
                  <div className="my-4 rounded-xl bg-slate-50 px-3 py-3 text-center dark:bg-slate-800/50">
                    <MathDisplay
                      latex={law.easyFormulaLatex}
                      block
                      className="text-blue-700 dark:text-blue-300"
                    />
                  </div>
                  <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {law.verbalStatement}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>افتح المقارنة والشرح الكامل</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
