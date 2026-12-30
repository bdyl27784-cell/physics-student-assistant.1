import { useMemo, useState } from 'react';
import { ArrowLeftRight, Calculator, Delete, RotateCcw } from 'lucide-react';
import { AngleMode, evaluateExpression } from './mathSolver';
import { UNIT_CATEGORIES, UnitCategory, convertUnitValue } from './unitConverter';

interface ToolsViewProps {
  initialTab?: 'calculator' | 'converter';
}

interface CalcHistoryItem {
  expression: string;
  result: string;
  mode: AngleMode;
}

const CALC_KEYS = [
  ['sin(', 'cos(', 'tan(', 'log(', 'ln('],
  ['(', ')', '√(', '^', 'π'],
  ['7', '8', '9', '÷', 'AC'],
  ['4', '5', '6', '×', '⌫'],
  ['1', '2', '3', '−', 'e'],
  ['0', '.', '^2', '+', '='],
];

export function ToolsView({ initialTab = 'calculator' }: ToolsViewProps) {
  const [tab, setTab] = useState<'calculator' | 'converter'>(initialTab);

  // Calculator state
  const [expression, setExpression] = useState('');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [calcResult, setCalcResult] = useState<string>('');
  const [calcError, setCalcError] = useState<string>('');
  const [history, setHistory] = useState<CalcHistoryItem[]>([]);

  // Converter state
  const [categoryId, setCategoryId] = useState<UnitCategory['id']>('length');
  const activeCategory = useMemo(
    () => UNIT_CATEGORIES.find((c) => c.id === categoryId) ?? UNIT_CATEGORIES[0],
    [categoryId]
  );
  const [fromUnitId, setFromUnitId] = useState<string>('km');
  const [toUnitId, setToUnitId] = useState<string>('m');
  const [convInput, setConvInput] = useState<string>('1');

  const handleCategoryChange = (nextId: UnitCategory['id']) => {
    setCategoryId(nextId);
    const cat = UNIT_CATEGORIES.find((c) => c.id === nextId);
    if (cat && cat.units.length >= 2) {
      setFromUnitId(cat.units[0].id);
      setToUnitId(cat.units[1].id);
    }
  };

  const handleSwapUnits = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  };

  const conversion = useMemo(() => {
    const raw = convInput.trim().replace(/،/g, '.');
    if (raw === '') return null;
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      return { error: 'يرجى إدخال قيمة رقمية صحيحة.' };
    }
    return convertUnitValue(categoryId, num, fromUnitId, toUnitId);
  }, [categoryId, convInput, fromUnitId, toUnitId]);

  const handleCalcPress = (key: string) => {
    setCalcError('');
    if (key === 'AC') {
      setExpression('');
      setCalcResult('');
      return;
    }
    if (key === '⌫') {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }
    if (key === '=') {
      const out = evaluateExpression(expression, angleMode);
      if (out.ok && out.value !== undefined) {
        setCalcResult(out.value);
        setHistory((prev) => [
          { expression, result: out.value!, mode: angleMode },
          ...prev.slice(0, 7),
        ]);
      } else {
        setCalcResult('');
        setCalcError(out.error ?? 'تعذر حساب العبارة.');
      }
      return;
    }
    setExpression((prev) => prev + key);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            الأدوات الفيزيائية
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            حاسبة علمية متكاملة ومحول وحدات يغطي 11 كمية فيزيائية مع عرض طريقة التحويل
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('calculator')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              tab === 'calculator'
                ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="h-4 w-4" />
            <span>الحاسبة العلمية</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('converter')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              tab === 'converter'
                ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4" />
            <span>محول الوحدات</span>
          </button>
        </div>
      </div>

      {/* Scientific Calculator */}
      {tab === 'calculator' && (
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                وضع الزوايا للدوال المثلثية
              </span>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                {(['DEG', 'RAD'] as AngleMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setAngleMode(m)}
                    className={`rounded-md px-3 py-1 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      angleMode === m
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {m === 'DEG' ? 'DEG (درجة)' : 'RAD (راديان)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Screen */}
            <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
              <input
                type="text"
                dir="ltr"
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCalcPress('=');
                }}
                placeholder="0"
                aria-label="شاشة الحاسبة العلمية"
                className="w-full bg-transparent text-left font-mono text-xl font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <div className="mt-2 min-h-[2rem] text-left font-mono text-2xl font-extrabold text-blue-700 tabular-nums dark:text-blue-400" dir="ltr">
                {calcResult || (calcError ? '' : ' ')}
              </div>
              {calcError && (
                <p className="mt-1 text-right text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {calcError}
                </p>
              )}
            </div>

            {/* Keypad */}
            <div className="grid gap-2">
              {CALC_KEYS.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-5 gap-2">
                  {row.map((key) => {
                    const isEq = key === '=';
                    const isClear = key === 'AC' || key === '⌫';
                    const isOp = ['÷', '×', '−', '+', '^', '^2'].includes(key);
                    const isFunc = ['sin(', 'cos(', 'tan(', 'log(', 'ln(', '√(', '(', ')', 'π', 'e'].includes(key);

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCalcPress(key)}
                        className={`flex h-12 items-center justify-center rounded-xl font-mono text-sm font-bold transition-colors cursor-pointer sm:text-base ${
                          isEq
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : isClear
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70'
                            : isOp
                            ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70'
                            : isFunc
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                            : 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800'
                        }`}
                      >
                        {key === '⌫' ? <Delete className="h-4 w-4" /> : key.replace('(', '')}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Calculation History */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                سجل العمليات
              </h2>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>مسح</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                اضغط «=» لحساب أي عملية وسيظهر سجلّها هنا لتسهيل الرجوع إليها.
              </p>
            ) : (
              <div className="space-y-2.5">
                {history.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setExpression(item.expression);
                      setCalcResult(item.result);
                      setAngleMode(item.mode);
                    }}
                    className="w-full rounded-xl border border-slate-100 bg-slate-50 p-3 text-left transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-800/50 cursor-pointer"
                  >
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400" dir="ltr">
                      {item.expression} ({item.mode})
                    </p>
                    <p className="mt-1 font-mono text-base font-bold text-blue-700 tabular-nums dark:text-blue-300" dir="ltr">
                      = {item.result}
                    </p>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              يمكنك استخدام لوحة المفاتيح أيضاً، مثل: <code className="font-mono" dir="ltr">sqrt(16) + 2^3</code> أو <code className="font-mono" dir="ltr">sin(30)</code>.
            </div>
          </aside>
        </div>
      )}

      {/* Unit Converter */}
      {tab === 'converter' && (
        <div className="space-y-6">
          {/* Quantity Selector */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
              اختر الكمية الفيزيائية (11 كمية مدعومة)
            </p>
            <div className="flex flex-wrap gap-2">
              {UNIT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                    cat.id === categoryId
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Conversion Controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>الكمية الحالية: <strong className="text-slate-800 dark:text-slate-200">{activeCategory.name}</strong></span>
              <span>الوحدة الدولية (SI): <strong className="text-blue-600 dark:text-blue-400">{activeCategory.siUnitLabel}</strong></span>
            </div>

            <div className="grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
              {/* From */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                  من الوحدة
                </label>
                <select
                  value={fromUnitId}
                  onChange={(e) => setFromUnitId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {activeCategory.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label} ({u.symbol})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  step="any"
                  dir="ltr"
                  value={convInput}
                  onChange={(e) => setConvInput(e.target.value)}
                  placeholder="أدخل القيمة"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left font-mono text-lg font-bold text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* Swap */}
              <button
                type="button"
                onClick={handleSwapUnits}
                aria-label="تبديل الوحدتين"
                title="تبديل الوحدتين"
                className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600 transition-colors hover:bg-blue-50 md:mb-1 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400 cursor-pointer"
              >
                <ArrowLeftRight className="h-5 w-5" />
              </button>

              {/* To */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                  إلى الوحدة
                </label>
                <select
                  value={toUnitId}
                  onChange={(e) => setToUnitId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {activeCategory.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label} ({u.symbol})
                    </option>
                  ))}
                </select>
                <div
                  dir="ltr"
                  className="flex min-h-[54px] w-full items-center justify-start rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 font-mono text-lg font-extrabold text-blue-700 tabular-nums dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300"
                >
                  {conversion && !('error' in conversion)
                    ? `${conversion.formatted} ${activeCategory.units.find((u) => u.id === toUnitId)?.symbol ?? ''}`
                    : '—'}
                </div>
              </div>
            </div>

            {/* Conversion Formula & Steps */}
            {conversion && 'error' in conversion && (
              <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                {conversion.error}
              </p>
            )}
            {conversion && !('error' in conversion) && (
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                  طريقة التحويل والقانون المستخدم
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {conversion.formulaText}
                </p>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-slate-600 dark:text-slate-300">
                  {conversion.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
