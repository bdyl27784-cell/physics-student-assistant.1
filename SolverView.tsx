import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ALL_LAWS, PHYSICS_UNITS, getLawById, getSolverLaws } from './dataIndex';
import { SavedProblem } from './physics';
import { formatPhysicsNumber } from './mathSolver';
import { convertSolverInputToSI, getSolverUnitOptions } from './unitConverter';
import { MathDisplay } from './MathDisplay';

interface SolverViewProps {
  initialLawId?: string | null;
  onSaveProblem: (data: Omit<SavedProblem, 'id' | 'createdAt'>) => void;
}

export function SolverView({ initialLawId, onSaveProblem }: SolverViewProps) {
  const solverLaws = useMemo(() => getSolverLaws(), []);
  const [selectedLawId, setSelectedLawId] = useState<string>(() => {
    if (initialLawId && getLawById(initialLawId)?.solver) return initialLawId;
    return solverLaws[0]?.id ?? '';
  });
  const [targetKey, setTargetKey] = useState<string>('');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [selectedUnits, setSelectedUnits] = useState<Record<string, string>>({});
  const [assistantMode, setAssistantMode] = useState<'simple' | 'detailed'>('simple');
  const [savedNotice, setSavedNotice] = useState(false);

  const selectedLaw = getLawById(selectedLawId) ?? solverLaws[0];

  // Reset target & default units when law changes
  useEffect(() => {
    if (!selectedLaw?.solver) return;
    const defaultTarget = selectedLaw.solver.solveFor[0] ?? '';
    setTargetKey(defaultTarget);
    setInputs({});
    const defaults: Record<string, string> = {};
    for (const v of selectedLaw.variables) {
      const opts = getSolverUnitOptions(v.unitType);
      defaults[v.key] = opts[0]?.value ?? '';
    }
    setSelectedUnits(defaults);
    setSavedNotice(false);
  }, [selectedLawId, selectedLaw]);

  useEffect(() => {
    if (initialLawId && getLawById(initialLawId)?.solver) {
      setSelectedLawId(initialLawId);
    }
  }, [initialLawId]);

  const solvableVars = useMemo(() => {
    if (!selectedLaw?.solver) return [];
    return selectedLaw.solver.solveFor
      .map((k) => selectedLaw.variables.find((v) => v.key === k))
      .filter((v): v is NonNullable<typeof v> => Boolean(v));
  }, [selectedLaw]);

  const inputVars = useMemo(() => {
    if (!selectedLaw?.solver) return [];
    return selectedLaw.variables.filter((v) => v.key !== targetKey);
  }, [selectedLaw, targetKey]);

  const targetVar = selectedLaw?.variables.find((v) => v.key === targetKey);

  // Compute result live when user presses Solve
  const [solution, setSolution] = useState<{
    value: number;
    formatted: string;
    unit: string;
    formulaLatex: string;
    substitutionText: string;
    conversionNotes: string[];
    simpleExplanation: string[];
    detailedExplanation: string[];
    inputsSummary: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleReset = () => {
    setInputs({});
    setSolution(null);
    setErrorMsg('');
    setSavedNotice(false);
  };

  const handleSolve = () => {
    setErrorMsg('');
    setSolution(null);
    setSavedNotice(false);

    if (!selectedLaw?.solver || !targetKey) {
      setErrorMsg('اختر القانون والكمية المطلوبة أولاً.');
      return;
    }

    const siValues: Record<string, number> = {};
    const conversionNotes: string[] = [];
    const summaryParts: string[] = [];

    for (const v of inputVars) {
      const raw = (inputs[v.key] ?? '').trim().replace(/،/g, '.');
      if (raw === '') {
        setErrorMsg(`يرجى إدخال قيمة «${v.name} (${v.symbol})» قبل الحساب.`);
        return;
      }
      const num = Number(raw);
      if (!Number.isFinite(num)) {
        setErrorMsg(`القيمة المدخلة لـ «${v.name}» غير صالحة. أدخل رقماً صحيحاً أو عشرياً.`);
        return;
      }
      const opts = getSolverUnitOptions(v.unitType);
      const chosenOpt = opts.find((o) => o.value === selectedUnits[v.key]) ?? opts[0];
      const { siValue, note } = convertSolverInputToSI(num, chosenOpt);
      siValues[v.key] = siValue;
      summaryParts.push(`${v.symbol} = ${num} ${chosenOpt.label}`);
      if (note) conversionNotes.push(`(${v.name}): ${note}`);
    }

    const outcome = selectedLaw.solver.compute(targetKey, siValues);
    if ('error' in outcome) {
      setErrorMsg(outcome.error);
      return;
    }

    setSolution({
      value: outcome.value,
      formatted: formatPhysicsNumber(outcome.value),
      unit: outcome.unit,
      formulaLatex: outcome.formulaLatex,
      substitutionText: outcome.substitutionText,
      conversionNotes,
      simpleExplanation: outcome.simpleExplanation,
      detailedExplanation: outcome.detailedExplanation,
      inputsSummary: summaryParts.join(' · '),
    });
  };

  const handleSave = () => {
    if (!solution || !selectedLaw || !targetVar) return;
    onSaveProblem({
      lawId: selectedLaw.id,
      lawTitle: selectedLaw.title,
      targetLabel: `${targetVar.name} (${targetVar.symbol})`,
      inputsSummary: solution.inputsSummary,
      result: `${solution.formatted} ${solution.unit}`,
      steps:
        assistantMode === 'simple'
          ? [...solution.conversionNotes, ...solution.simpleExplanation]
          : [...solution.conversionNotes, ...solution.detailedExplanation],
    });
    setSavedNotice(true);
  };

  // Group laws by unit for dropdown
  const lawsByUnit = useMemo(
    () =>
      PHYSICS_UNITS.map((unit) => ({
        unit,
        laws: solverLaws.filter((l) => l.unitId === unit.id),
      })).filter((g) => g.laws.length > 0),
    [solverLaws]
  );

  const nonSolverCount = ALL_LAWS.length - solverLaws.length;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          قسم حل المسائل التفاعلي
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          اختر القانون والمطلوب وأدخل المعطيات بوحداتها؛ يتحقق الحلّال تلقائياً من توافق الوحدات ويحوّلها إلى النظام الدولي ويعرض لك خطوات الحل بأسلوبين: المبسط والمفصل.
        </p>
      </div>

      {/* Step 1 & 2: Law & Unknown selection */}
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="solver-law-select"
              className="block text-sm font-bold text-slate-900 dark:text-white"
            >
              1. اختر القانون المناسب
            </label>
            <select
              id="solver-law-select"
              value={selectedLawId}
              onChange={(e) => {
                setSelectedLawId(e.target.value);
                setSolution(null);
                setErrorMsg('');
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {lawsByUnit.map(({ unit, laws }) => (
                <optgroup key={unit.id} label={`الوحدة ${unit.number}: ${unit.title}`}>
                  {laws.map((law) => (
                    <option key={law.id} value={law.id}>
                      {law.title} (ص {law.page})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {nonSolverCount > 0 && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                يدعم الحلّال {solverLaws.length} قانوناً حسابياً مباشراً، ويمكن تصفح بقية القوانين ({nonSolverCount}) في قسم القوانين.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-900 dark:text-white">
              2. ما الكمية المطلوبة (المجهول)؟
            </label>
            <div className="flex flex-wrap gap-2">
              {solvableVars.map((v) => {
                const active = v.key === targetKey;
                return (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => {
                      setTargetKey(v.key);
                      setSolution(null);
                      setErrorMsg('');
                      setSavedNotice(false);
                    }}
                    className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {v.name} ({v.symbol})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Formula Preview: Book vs Easy vs Isolated */}
        {selectedLaw && (
          <div className="grid gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 md:grid-cols-3 dark:border-slate-800 dark:bg-slate-800/30">
            <div className="text-center">
              <p className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">قانون الكتاب</p>
              <MathDisplay
                latex={selectedLaw.bookFormulaLatex}
                block
                className="text-slate-800 dark:text-slate-100"
              />
            </div>
            <div className="text-center">
              <p className="mb-1 text-xs font-bold text-blue-600 dark:text-blue-400">القانون السهل</p>
              <MathDisplay
                latex={selectedLaw.easyFormulaLatex}
                block
                className="text-blue-700 dark:text-blue-300"
              />
            </div>
            <div className="text-center">
              <p className="mb-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                الصيغة المختارة للمطلوب
              </p>
              <MathDisplay
                latex={targetVar?.rearrangedLatex ?? selectedLaw.easyFormulaLatex}
                block
                className="text-emerald-700 dark:text-emerald-300"
              />
            </div>
          </div>
        )}

        {/* Step 3: Inputs + Unit selectors */}
        {inputVars.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              3. أدخل المعطيات مع وحداتها
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {inputVars.map((v) => {
                const options = getSolverUnitOptions(v.unitType);
                return (
                  <div
                    key={v.key}
                    className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-950/40"
                  >
                    <label
                      htmlFor={`input-${v.key}`}
                      className="flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <span>
                        {v.name} <span className="text-blue-600 dark:text-blue-400">({v.symbol})</span>
                      </span>
                      <span className="font-mono text-xs text-slate-400" dir="ltr">
                        {v.latinSymbol}
                      </span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id={`input-${v.key}`}
                        type="number"
                        step="any"
                        value={inputs[v.key] ?? ''}
                        onChange={(e) => {
                          setInputs((prev) => ({ ...prev, [v.key]: e.target.value }));
                          setSavedNotice(false);
                        }}
                        placeholder="أدخل القيمة"
                        dir="ltr"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left font-mono text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                      <select
                        aria-label={`وحدة ${v.name}`}
                        value={selectedUnits[v.key] ?? options[0]?.value ?? ''}
                        onChange={(e) =>
                          setSelectedUnits((prev) => ({ ...prev, [v.key]: e.target.value }))
                        }
                        className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSolve}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>احسب واشرح الحل</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>مسح الحقول</span>
          </button>
        </div>

        {/* Validation Error */}
        {errorMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-sm font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Solution & Teaching Assistant Panel */}
      {solution && selectedLaw && targetVar && (
        <section className="space-y-6 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm sm:p-8 dark:border-blue-900/60 dark:bg-slate-900">
          {/* Result Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-blue-50 p-5 dark:bg-blue-950/40">
            <div>
              <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                النتيجة النهائية ({targetVar.name})
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                {solution.formatted}{' '}
                <span className="text-lg font-bold text-blue-700 dark:text-blue-300">
                  {solution.unit}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleSave}
              disabled={savedNotice}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                savedNotice
                  ? 'bg-emerald-600 text-white'
                  : 'border border-blue-300 bg-white text-blue-700 hover:bg-blue-100 dark:border-blue-700 dark:bg-slate-900 dark:text-blue-300'
              }`}
            >
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>تم الحفظ في دفتر الطالب</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" />
                  <span>حفظ المسألة في دفتري</span>
                </>
              )}
            </button>
          </div>

          {/* Unit Conversion Check Notes */}
          {solution.conversionNotes.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
              <p className="mb-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
                التحقق من توافق الوحدات والتحويل للنظام الدولي (SI)
              </p>
              <ul className="space-y-1 text-sm text-amber-900/90 dark:text-amber-200/90">
                {solution.conversionNotes.map((n, i) => (
                  <li key={i}>• {n}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Formula + Substitution */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 text-center dark:border-slate-800">
              <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                الصيغة المستخدمة
              </p>
              <MathDisplay
                latex={solution.formulaLatex}
                block
                className="text-slate-900 dark:text-white"
              />
            </div>
            <div className="rounded-xl border border-slate-200 p-4 text-center dark:border-slate-800">
              <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                التعويض بالأرقام
              </p>
              <p className="py-2 font-mono text-sm font-semibold text-blue-700 dark:text-blue-300" dir="ltr">
                {solution.substitutionText}
              </p>
            </div>
          </div>

          {/* Teaching Assistant Mode Toggle */}
          <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                المساعد التعليمي
              </h3>

              <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setAssistantMode('simple')}
                  className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                    assistantMode === 'simple'
                      ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  الشرح المبسط
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantMode('detailed')}
                  className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                    assistantMode === 'detailed'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  الشرح المفصل
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {assistantMode === 'simple'
                ? 'شرح سهل ومباشر بلغة بسيطة كأن المعلم يشرح المسألة لطالب مبتدئ.'
                : 'شرح أكاديمي مفصل يعرض خطوات الاستخراج والتعويض والحساب والوحدة النهائية.'}
            </p>

            <ol className="list-inside list-decimal space-y-2 rounded-xl bg-slate-50 p-5 text-sm text-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
              {(assistantMode === 'simple'
                ? solution.simpleExplanation
                : solution.detailedExplanation
              ).map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </div>
  );
}
