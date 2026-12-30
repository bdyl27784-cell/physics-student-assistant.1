import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PHYSICS_UNITS, QUIZ_QUESTIONS, getQuestionsByUnit, getUnitById } from './dataIndex';
import { QuizQuestion, QuizRecord } from './physics';

interface QuizViewProps {
  quizHistory: QuizRecord[];
  onRecordQuiz: (unitId: string | 'all', score: number, total: number) => void;
}

type Stage = 'setup' | 'running' | 'result';

function isAnswerCorrect(q: QuizQuestion, rawAnswer: string | undefined): boolean {
  if (!rawAnswer || rawAnswer.trim() === '') return false;
  if (q.type === 'numerical') {
    const cleaned = rawAnswer.trim().replace(/،/g, '.');
    const studentVal = Number(cleaned);
    const targetVal = Number(q.correctAnswer);
    if (!Number.isFinite(studentVal) || !Number.isFinite(targetVal)) return false;
    const tol = q.tolerance ?? 0.05;
    return Math.abs(studentVal - targetVal) <= tol;
  }
  return rawAnswer.trim() === q.correctAnswer.trim();
}

function getTypeLabel(type: QuizQuestion['type']): string {
  switch (type) {
    case 'mcq':
      return 'اختيار من متعدد';
    case 'truefalse':
      return 'صح أم خطأ';
    case 'numerical':
      return 'مسألة حسابية';
    case 'definition':
      return 'تعريف / مصطلح';
  }
}

export function QuizView({ quizHistory, onRecordQuiz }: QuizViewProps) {
  const [stage, setStage] = useState<Stage>('setup');
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const availablePool = useMemo(() => getQuestionsByUnit(selectedUnit), [selectedUnit]);

  const startQuiz = () => {
    const pool = [...availablePool];
    // Deterministic-friendly shuffle for varied practice
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const count = Math.min(questionCount, pool.length);
    setActiveQuestions(pool.slice(0, count));
    setAnswers({});
    setCurrentIndex(0);
    setStage('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishQuiz = () => {
    const score = activeQuestions.reduce(
      (acc, q) => acc + (isAnswerCorrect(q, answers[q.id]) ? 1 : 0),
      0
    );
    onRecordQuiz(selectedUnit, score, activeQuestions.length);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const score = useMemo(
    () =>
      activeQuestions.reduce(
        (acc, q) => acc + (isAnswerCorrect(q, answers[q.id]) ? 1 : 0),
        0
      ),
    [activeQuestions, answers]
  );

  const percentage =
    activeQuestions.length > 0 ? Math.round((score / activeQuestions.length) * 100) : 0;

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            اختبر نفسك
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            بنك أسئلة موثق بأرقام صفحات الكتاب ({QUIZ_QUESTIONS.length} سؤالاً) يشمل الاختيار من متعدد، صح أم خطأ، التعريفات، والمسائل الحسابية. لا تظهر الإجابات الصحيحة إلا بعد إنهاء الاختبار.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="quiz-unit-select"
                className="block text-sm font-bold text-slate-900 dark:text-white"
              >
                نطاق الاختبار
              </label>
              <select
                id="quiz-unit-select"
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="all">اختبار شامل لكل الوحدات ({QUIZ_QUESTIONS.length} سؤالاً)</option>
                {PHYSICS_UNITS.map((u) => {
                  const cnt = QUIZ_QUESTIONS.filter((q) => q.unitId === u.id).length;
                  return (
                    <option key={u.id} value={u.id}>
                      الوحدة {u.number}: {u.title} ({cnt} أسئلة)
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-900 dark:text-white">
                عدد الأسئلة
              </label>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    disabled={num > availablePool.length && num !== 5}
                    className={`rounded-lg border px-4 py-2 font-mono text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      questionCount === num
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                المتاح في هذا النطاق: {availablePool.length} سؤالاً
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer"
          >
            <Play className="h-4 w-4" />
            <span>بدء الاختبار الآن</span>
          </button>
        </div>

        {/* Recent Quiz History */}
        {quizHistory.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900 dark:text-white">
              آخر محاولاتك
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {quizHistory.slice(0, 5).map((rec) => {
                const label =
                  rec.unitId === 'all'
                    ? 'اختبار شامل'
                    : getUnitById(rec.unitId)?.title ?? 'وحدة دراسية';
                return (
                  <div key={rec.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(rec.date).toLocaleDateString('ar-YE')}
                      </p>
                    </div>
                    <div className="text-left font-mono font-bold tabular-nums">
                      <span
                        className={
                          rec.percentage >= 70
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-blue-600 dark:text-blue-400'
                        }
                      >
                        {rec.percentage}%
                      </span>
                      <span className="mr-2 text-xs text-slate-500">
                        ({rec.score}/{rec.total})
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (stage === 'running') {
    const q = activeQuestions[currentIndex];
    const answeredCount = activeQuestions.filter((item) => (answers[item.id] ?? '').trim() !== '').length;
    const isLast = currentIndex === activeQuestions.length - 1;
    const unit = getUnitById(q.unitId);

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="tabular-nums">
              السؤال {currentIndex + 1} من {activeQuestions.length}
            </span>
            <span className="tabular-nums text-blue-600 dark:text-blue-400">
              تمت الإجابة على {answeredCount}/{activeQuestions.length}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card (No answers revealed here!) */}
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{getTypeLabel(q.type)}</span>
            <span aria-hidden="true">·</span>
            <span>{q.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>{unit ? `الوحدة ${unit.number}` : ''}</span>
          </div>

          <h2 className="font-display text-xl font-bold leading-relaxed text-slate-900 dark:text-white">
            {q.question}
          </h2>

          {q.type === 'numerical' ? (
            <div className="space-y-2">
              <label
                htmlFor="numeric-answer"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                اكتب الإجابة الرقمية {q.unit ? `(الوحدة: ${q.unit})` : ''}
              </label>
              <input
                id="numeric-answer"
                type="number"
                step="any"
                dir="ltr"
                value={answers[q.id] ?? ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                placeholder="أدخل الرقم فقط"
                className="w-full max-w-xs rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left font-mono text-lg font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          ) : (
            <div className="grid gap-3">
              {q.options?.map((opt) => {
                const chosen = answers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                    className={`rounded-xl border px-4 py-3.5 text-right text-sm font-semibold transition-colors cursor-pointer sm:text-base ${
                      chosen
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:border-blue-700'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* Question Nav Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer disabled:cursor-not-allowed"
            >
              السابق
            </button>

            <div className="flex items-center gap-2">
              {!isLast ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
                >
                  السؤال التالي
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  <span>إنهاء الاختبار والتصحيح</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Jump Dots */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {activeQuestions.map((item, idx) => {
            const answered = (answers[item.id] ?? '').trim() !== '';
            const current = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                  current
                    ? 'bg-blue-600 text-white'
                    : answered
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Result & Full Review Stage
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-bold text-blue-600 dark:text-blue-400">نتيجة الاختبار</p>
        <p className="mt-2 font-display text-5xl font-extrabold text-slate-900 tabular-nums dark:text-white">
          {percentage}%
        </p>
        <p className="mt-2 text-base font-semibold text-slate-600 dark:text-slate-300">
          أجبت بشكل صحيح على{' '}
          <span className="font-bold text-slate-900 tabular-nums dark:text-white">{score}</span> من{' '}
          <span className="font-bold text-slate-900 tabular-nums dark:text-white">
            {activeQuestions.length}
          </span>{' '}
          سؤالاً
        </p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {percentage >= 85
            ? 'أداء ممتاز! فهمك لقوانين الوحدة ومفاهيمها متميز.'
            : percentage >= 65
            ? 'نتيجة جيدة جداً. راجع الأسئلة الخاطئة أدناه لتثبيت المعلومة.'
            : 'تحتاج إلى مراجعة إضافية للدروس والقوانين المرتبطة بالأسئلة الخاطئة.'}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>اختبار جديد بنفس النطاق</span>
          </button>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            تغيير الوحدة أو عدد الأسئلة
          </button>
        </div>
      </div>

      {/* Detailed Corrections */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          التصحيح والشرح مع أرقام الصفحات
        </h2>

        {activeQuestions.map((q, idx) => {
          const userAns = answers[q.id];
          const correct = isAnswerCorrect(q, userAns);
          return (
            <article
              key={q.id}
              className={`rounded-2xl border p-5 sm:p-6 ${
                correct
                  ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/15'
                  : 'border-rose-200 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/15'
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  {correct ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        السؤال {idx + 1}: إجابة صحيحة
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                      <span className="text-rose-700 dark:text-rose-300">
                        السؤال {idx + 1}: إجابة غير صحيحة
                      </span>
                    </>
                  )}
                </span>
                <span className="font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  مرجع الكتاب: ص {q.page}
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {q.question}
              </h3>

              <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <p className="text-slate-700 dark:text-slate-300">
                  <span className="font-bold">إجابتك: </span>
                  {userAns ? `${userAns}${q.unit ? ` ${q.unit}` : ''}` : 'لم تتم الإجابة'}
                </p>
                <p className="text-emerald-800 dark:text-emerald-300">
                  <span className="font-bold">الإجابة الصحيحة: </span>
                  {q.correctAnswer} {q.unit ?? ''}
                </p>
              </div>

              <p className="mt-3 border-t border-slate-200/70 pt-3 text-sm leading-relaxed text-slate-700 dark:border-slate-700/60 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white">التوضيح: </span>
                {q.explanation}
              </p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
