import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { PhysicsLaw } from './physics';
import { getLessonById, getUnitById } from './dataIndex';
import { MathDisplay } from './MathDisplay';

interface LawCardProps {
  law: PhysicsLaw;
  isFavorite: boolean;
  onToggleFavorite: (lawId: string) => void;
  onOpenSolver: (lawId: string) => void;
  onOpenLesson?: (lessonId: string) => void;
  defaultExpanded?: boolean;
  compact?: boolean;
}

export function LawCard({
  law,
  isFavorite,
  onToggleFavorite,
  onOpenSolver,
  onOpenLesson,
  defaultExpanded = false,
  compact = false,
}: LawCardProps) {
  const [formulaMode, setFormulaMode] = useState<'book' | 'easy'>('book');
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);
  const [selectedVarKey, setSelectedVarKey] = useState<string>(law.variables[0]?.key ?? '');
  const [explainMode, setExplainMode] = useState<'simple' | 'detailed'>('simple');

  const unit = getUnitById(law.unitId);
  const lesson = getLessonById(law.lessonId);
  const selectedVar = law.variables.find((v) => v.key === selectedVarKey) ?? law.variables[0];

  return (
    <article
      id={`law-${law.id}`}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800/80">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{unit ? `الوحدة ${unit.number}: ${unit.title}` : ''}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">ص {law.page}</span>
            {law.important && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">قانون مهم</span>
              </>
            )}
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
            {law.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(law.id)}
            aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
            title={isFavorite ? 'محفوظ في المفضلة' : 'حفظ في المفضلة'}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isFavorite
                ? 'border-blue-300 bg-blue-50 text-blue-600 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-slate-200 bg-white text-slate-500 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-300'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          {law.solver && (
            <button
              type="button"
              onClick={() => onOpenSolver(law.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>حل مسألة</span>
            </button>
          )}
        </div>
      </div>

      {/* Signature Feature: Book Formula vs Easy Formula Toggle */}
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="التبديل بين قانون الكتاب والقانون السهل"
            className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={formulaMode === 'book'}
              onClick={() => setFormulaMode('book')}
              className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-all cursor-pointer ${
                formulaMode === 'book'
                  ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              قانون الكتاب
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={formulaMode === 'easy'}
              onClick={() => setFormulaMode('easy')}
              className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-all cursor-pointer ${
                formulaMode === 'easy'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              القانون السهل
            </button>
          </div>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {formulaMode === 'book'
              ? 'الصيغة الأصلية كما وردت في المنهج اليمني'
              : 'صيغة مبسّطة ومكافئة رياضياً لتسهيل الحل'}
          </span>
        </div>

        {/* Formula Display Panel */}
        <div
          className={`rounded-xl border px-5 py-6 text-center transition-colors ${
            formulaMode === 'book'
              ? 'border-slate-200 bg-slate-50/80 dark:border-slate-700/80 dark:bg-slate-800/40'
              : 'border-blue-200 bg-blue-50/70 dark:border-blue-900/70 dark:bg-blue-950/30'
          }`}
        >
          <MathDisplay
            latex={formulaMode === 'book' ? law.bookFormulaLatex : law.easyFormulaLatex}
            block
            className="text-slate-900 dark:text-white"
          />
          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {formulaMode === 'book' ? law.bookFormulaText : law.easyFormulaText}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {formulaMode === 'book' ? law.bookFormulaNote : law.whenEasyFormUsed}
          </p>
        </div>

        {/* 2. Verbal Statement (Always Visible) */}
        <div className="space-y-1">
          <p className="text-xs font-bold text-blue-700 dark:text-blue-400">القانون بالكلام العربي</p>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {law.verbalStatement}
          </p>
        </div>

        {/* Easy Derivation Comparison Note when Easy Mode is active */}
        {formulaMode === 'easy' && (
          <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-800 dark:text-blue-300">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <span>كيف ننتقل من صيغة الكتاب إلى الصيغة السهلة؟</span>
            </div>
            <ol className="list-inside list-decimal space-y-1 text-sm text-slate-700 dark:text-slate-300">
              {law.howToSimplify.map((step, idx) => (
                <li key={idx} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">متى نستخدم صيغة الكتاب؟ </span>
              {law.whenBookFormUsed}
            </p>
          </div>
        )}

        {/* Textbook Review Flag (if any) */}
        {law.reviewFlag && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-bold">ملاحظة مراجعة (ص {law.reviewFlag.page}): </span>
              <span>{law.reviewFlag.reason}</span>
            </div>
          </div>
        )}

        {/* Expand/Collapse button for full 9 elements */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            <span>
              {expanded
                ? 'إخفاء الشرح الكامل'
                : compact
                ? 'عرض الرموز، استخراج المجاهيل، المثال والأخطاء الشائعة'
                : 'عرض العناصر التسعة الكاملة للقانون'}
            </span>
          </button>

          {onOpenLesson && lesson && (
            <button
              type="button"
              onClick={() => onOpenLesson(lesson.id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>درس: {lesson.title}</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Full 9 Elements Drawer */}
        {expanded && (
          <div className="space-y-6 border-t border-slate-100 pt-6 dark:border-slate-800">
            {/* 3 & 4: Symbols and Units Table */}
            <section className="space-y-2.5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                معاني الرموز ووحدات القياس
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-right text-sm">
                  <thead className="bg-slate-50 text-xs font-bold text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-2.5">رمز الكتاب</th>
                      <th className="px-4 py-2.5">الرمز الدولي</th>
                      <th className="px-4 py-2.5">الكمية الفيزيائية</th>
                      <th className="px-4 py-2.5">وحدة القياس</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {law.variables.map((v) => (
                      <tr key={v.key} className="bg-white dark:bg-slate-900">
                        <td className="px-4 py-2.5 font-bold text-blue-700 dark:text-blue-400">
                          {v.symbol}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300" dir="ltr">
                          {v.latinSymbol}
                        </td>
                        <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">{v.name}</td>
                        <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{v.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 5: When to use */}
            <section className="space-y-2">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                متى نستخدم هذا القانون؟
              </h4>
              <ul className="list-inside list-disc space-y-1 text-sm text-slate-700 dark:text-slate-300">
                {law.whenToUse.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* 6: Interactive Unknown Variable Isolator */}
            {law.variables.length > 0 && (
              <section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
                <div className="space-y-1">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    كيفية استخراج كل مجهول من القانون
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    اختر الكمية المطلوب حسابها لمشاهدة الصيغة المعاد ترتيبها وخطوات العزل الجبري:
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {law.variables.map((v) => {
                    const active = selectedVar?.key === v.key;
                    return (
                      <button
                        key={v.key}
                        type="button"
                        onClick={() => setSelectedVarKey(v.key)}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-600'
                        }`}
                      >
                        {v.name} ({v.symbol})
                      </button>
                    );
                  })}
                </div>

                {selectedVar && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                    <div className="mb-3 text-center">
                      <MathDisplay
                        latex={selectedVar.rearrangedLatex}
                        block
                        className="text-blue-700 dark:text-blue-300"
                      />
                      <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {selectedVar.rearrangedWords}
                      </p>
                    </div>
                    <ol className="list-inside list-decimal space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {selectedVar.rearrangeSteps.map((step, i) => (
                        <li key={i} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            )}

            {/* 7 & 8: Worked Example + Teaching Assistant (Simple vs Detailed) */}
            <section className="space-y-3 rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    مثال تطبيقي محلول
                  </h4>
                  {law.example.page && (
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      مرجع الكتاب: ص {law.example.page}
                    </span>
                  )}
                </div>

                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setExplainMode('simple')}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                      explainMode === 'simple'
                        ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    الشرح المبسط
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplainMode('detailed')}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                      explainMode === 'detailed'
                        ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    الشرح المفصل
                  </button>
                </div>
              </div>

              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                {law.example.problem}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                  <p className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">المعطيات</p>
                  <ul className="space-y-0.5 text-sm text-slate-700 dark:text-slate-200">
                    {law.example.given.map((g, i) => (
                      <li key={i}>• {g}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                  <p className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">المطلوب</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {law.example.required}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                  {explainMode === 'simple'
                    ? 'الحل بالشرح المبسط (كأن المعلم يشرح لمبتدئ)'
                    : 'الحل بالشرح المفصل خطوة بخطوة'}
                </p>
                <ol className="list-inside list-decimal space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {(explainMode === 'simple'
                    ? law.example.simpleSteps
                    : law.example.detailedSteps
                  ).map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
                <span>الناتج النهائي:</span>
                <span>{law.example.result}</span>
              </div>
            </section>

            {/* 9: Common Mistakes */}
            <section className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>أخطاء شائعة يجب تجنبها</span>
              </div>
              <ul className="list-inside list-disc space-y-1 text-sm text-rose-900/90 dark:text-rose-200/90">
                {law.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {mistake}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </article>
  );
}
