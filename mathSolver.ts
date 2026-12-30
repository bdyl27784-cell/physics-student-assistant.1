import { create, all } from 'mathjs';

const math = create(all, {});

export type AngleMode = 'DEG' | 'RAD';

export interface CalcResult {
  ok: boolean;
  value?: string;
  numericValue?: number;
  error?: string;
}

export function formatPhysicsNumber(num: number): string {
  if (!Number.isFinite(num)) return 'غير معرّف';
  if (Math.abs(num) === 0) return '0';
  const abs = Math.abs(num);
  if (abs >= 1e7 || (abs > 0 && abs < 1e-4)) {
    const exp = num.toExponential(4).replace(/\.?0+e/, 'e');
    return exp;
  }
  return Number(num.toPrecision(7)).toString();
}

export function evaluateExpression(rawInput: string, angleMode: AngleMode): CalcResult {
  const cleaned = rawInput
    .trim()
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/،/g, '.')
    .replace(/\blog\(/g, 'log10(')
    .replace(/\bln\(/g, 'log(')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');

  if (!cleaned) {
    return { ok: false, error: 'أدخل عملية حسابية أولاً.' };
  }

  // Allow safe scientific math characters only
  if (/[^0-9a-zA-Z+\-*/^().,!\s_%]/.test(cleaned)) {
    return { ok: false, error: 'تحتوي العبارة على رمز غير مدعوم.' };
  }

  try {
    const toRad = (x: number) => (angleMode === 'DEG' ? (x * Math.PI) / 180 : x);
    const fromRad = (x: number) => (angleMode === 'DEG' ? (x * 180) / Math.PI : x);

    const scope: Record<string, unknown> = {
      sin: (x: number) => Math.sin(toRad(x)),
      cos: (x: number) => Math.cos(toRad(x)),
      tan: (x: number) => {
        if (angleMode === 'DEG' && Math.abs(((x % 180) + 180) % 180 - 90) < 1e-10) {
          throw new Error('TAN_UNDEFINED');
        }
        return Math.tan(toRad(x));
      },
      asin: (x: number) => fromRad(Math.asin(x)),
      acos: (x: number) => fromRad(Math.acos(x)),
      atan: (x: number) => fromRad(Math.atan(x)),
      log10: (x: number) => Math.log10(x),
      log: (x: number) => Math.log(x),
      sqrt: (x: number) => Math.sqrt(x),
      abs: (x: number) => Math.abs(x),
      pi: Math.PI,
      e: Math.E,
    };

    const evaluated = math.evaluate(cleaned, scope);
    if (typeof evaluated !== 'number' || !Number.isFinite(evaluated)) {
      return { ok: false, error: 'النتيجة غير معرّفة رياضياً (تحقق من القسمة على صفر أو نطاق الدالة).' };
    }

    // Clamp tiny floating-point trig noise like sin(180°) = 1.22e-16
    const normalized = Math.abs(evaluated) < 1e-12 ? 0 : evaluated;

    return {
      ok: true,
      numericValue: normalized,
      value: formatPhysicsNumber(normalized),
    };
  } catch (err) {
    if (err instanceof Error && err.message === 'TAN_UNDEFINED') {
      return { ok: false, error: 'ظل الزاوية (tan) غير معرّف عند 90° ومضاعفاتها الفردية.' };
    }
    return { ok: false, error: 'صيغة المعادلة غير مكتملة أو غير صحيحة. تحقق من الأقواس والعمليات.' };
  }
}
