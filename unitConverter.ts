import { LawVariable, SolverVariableOption } from './physics';
import { formatPhysicsNumber } from './mathSolver';

export interface UnitDefinition {
  id: string;
  label: string;
  symbol: string;
  toSI?: number; // multiplier to convert to SI base unit (non-temp)
}

export interface UnitCategory {
  id:
    | 'length'
    | 'mass'
    | 'time'
    | 'area'
    | 'volume'
    | 'velocity'
    | 'acceleration'
    | 'force'
    | 'pressure'
    | 'energy'
    | 'temperature';
  name: string;
  siUnitLabel: string;
  units: UnitDefinition[];
}

export const UNIT_CATEGORIES: UnitCategory[] = [
  {
    id: 'length',
    name: 'الطول / المسافة',
    siUnitLabel: 'متر (m)',
    units: [
      { id: 'km', label: 'كيلومتر', symbol: 'km', toSI: 1000 },
      { id: 'm', label: 'متر', symbol: 'm', toSI: 1 },
      { id: 'cm', label: 'سنتيمتر', symbol: 'cm', toSI: 0.01 },
      { id: 'mm', label: 'مليمتر', symbol: 'mm', toSI: 0.001 },
      { id: 'um', label: 'ميكرومتر', symbol: 'µm', toSI: 1e-6 },
      { id: 'nm', label: 'نانومتر', symbol: 'nm', toSI: 1e-9 },
      { id: 'mi', label: 'ميل', symbol: 'mi', toSI: 1609.344 },
      { id: 'ft', label: 'قدم', symbol: 'ft', toSI: 0.3048 },
      { id: 'in', label: 'بوصة', symbol: 'in', toSI: 0.0254 },
    ],
  },
  {
    id: 'mass',
    name: 'الكتلة',
    siUnitLabel: 'كيلوجرام (kg)',
    units: [
      { id: 't', label: 'طن متري', symbol: 't', toSI: 1000 },
      { id: 'kg', label: 'كيلوجرام', symbol: 'kg', toSI: 1 },
      { id: 'g', label: 'جرام', symbol: 'g', toSI: 0.001 },
      { id: 'mg', label: 'مليجرام', symbol: 'mg', toSI: 1e-6 },
      { id: 'lb', label: 'رطل (باوند)', symbol: 'lb', toSI: 0.45359237 },
    ],
  },
  {
    id: 'time',
    name: 'الزمن',
    siUnitLabel: 'ثانية (s)',
    units: [
      { id: 'd', label: 'يوم', symbol: 'd', toSI: 86400 },
      { id: 'h', label: 'ساعة', symbol: 'h', toSI: 3600 },
      { id: 'min', label: 'دقيقة', symbol: 'min', toSI: 60 },
      { id: 's', label: 'ثانية', symbol: 's', toSI: 1 },
      { id: 'ms', label: 'ملي ثانية', symbol: 'ms', toSI: 0.001 },
      { id: 'us', label: 'ميكرو ثانية', symbol: 'µs', toSI: 1e-6 },
    ],
  },
  {
    id: 'area',
    name: 'المساحة',
    siUnitLabel: 'متر مربع (m²)',
    units: [
      { id: 'km2', label: 'كيلومتر مربع', symbol: 'km²', toSI: 1e6 },
      { id: 'm2', label: 'متر مربع', symbol: 'm²', toSI: 1 },
      { id: 'cm2', label: 'سنتيمتر مربع', symbol: 'cm²', toSI: 1e-4 },
      { id: 'mm2', label: 'مليمتر مربع', symbol: 'mm²', toSI: 1e-6 },
      { id: 'ha', label: 'هكتار', symbol: 'ha', toSI: 10000 },
    ],
  },
  {
    id: 'volume',
    name: 'الحجم',
    siUnitLabel: 'متر مكعب (m³)',
    units: [
      { id: 'm3', label: 'متر مكعب', symbol: 'm³', toSI: 1 },
      { id: 'L', label: 'لتر (ديسيمتر³)', symbol: 'L', toSI: 0.001 },
      { id: 'mL', label: 'مليلتر (سم³)', symbol: 'mL', toSI: 1e-6 },
      { id: 'cm3', label: 'سنتيمتر مكعب', symbol: 'cm³', toSI: 1e-6 },
      { id: 'mm3', label: 'مليمتر مكعب', symbol: 'mm³', toSI: 1e-9 },
    ],
  },
  {
    id: 'velocity',
    name: 'السرعة',
    siUnitLabel: 'متر/ثانية (m/s)',
    units: [
      { id: 'ms', label: 'متر/ثانية', symbol: 'm/s', toSI: 1 },
      { id: 'kmh', label: 'كيلومتر/ساعة', symbol: 'km/h', toSI: 1000 / 3600 },
      { id: 'cms', label: 'سنتيمتر/ثانية', symbol: 'cm/s', toSI: 0.01 },
      { id: 'kms', label: 'كيلومتر/ثانية', symbol: 'km/s', toSI: 1000 },
    ],
  },
  {
    id: 'acceleration',
    name: 'التسارع (العجلة)',
    siUnitLabel: 'متر/ثانية² (m/s²)',
    units: [
      { id: 'ms2', label: 'متر/ثانية²', symbol: 'm/s²', toSI: 1 },
      { id: 'cms2', label: 'سنتيمتر/ثانية²', symbol: 'cm/s²', toSI: 0.01 },
      { id: 'g', label: 'تسارع الجاذبية (g)', symbol: 'g', toSI: 9.8 },
    ],
  },
  {
    id: 'force',
    name: 'القوة',
    siUnitLabel: 'نيوتن (N)',
    units: [
      { id: 'kN', label: 'كيلو نيوتن', symbol: 'kN', toSI: 1000 },
      { id: 'N', label: 'نيوتن', symbol: 'N', toSI: 1 },
      { id: 'mN', label: 'ملي نيوتن', symbol: 'mN', toSI: 0.001 },
      { id: 'dyn', label: 'داين', symbol: 'dyn', toSI: 1e-5 },
      { id: 'kgf', label: 'ثقل كيلوجرام', symbol: 'kgf', toSI: 9.8 },
    ],
  },
  {
    id: 'pressure',
    name: 'الضغط',
    siUnitLabel: 'باسكال (Pa = N/m²)',
    units: [
      { id: 'Pa', label: 'باسكال (نيوتن/م²)', symbol: 'Pa', toSI: 1 },
      { id: 'kPa', label: 'كيلو باسكال', symbol: 'kPa', toSI: 1000 },
      { id: 'MPa', label: 'ميجا باسكال', symbol: 'MPa', toSI: 1e6 },
      { id: 'bar', label: 'بار', symbol: 'bar', toSI: 1e5 },
      { id: 'atm', label: 'ضغط جوي قياسي', symbol: 'atm', toSI: 101325 },
      { id: 'mmHg', label: 'مليمتر زئبق (تور)', symbol: 'mmHg', toSI: 133.322 },
      { id: 'cmHg', label: 'سنتيمتر زئبق', symbol: 'cmHg', toSI: 1333.22 },
    ],
  },
  {
    id: 'energy',
    name: 'الطاقة / الشغل / الحرارة',
    siUnitLabel: 'جول (J)',
    units: [
      { id: 'J', label: 'جول', symbol: 'J', toSI: 1 },
      { id: 'kJ', label: 'كيلو جول', symbol: 'kJ', toSI: 1000 },
      { id: 'MJ', label: 'ميجا جول', symbol: 'MJ', toSI: 1e6 },
      { id: 'cal', label: 'سعر حراري (كالوري)', symbol: 'cal', toSI: 4.186 },
      { id: 'kcal', label: 'كيلو سعر حراري', symbol: 'kcal', toSI: 4186 },
      { id: 'Wh', label: 'واط·ساعة', symbol: 'Wh', toSI: 3600 },
      { id: 'kWh', label: 'كيلو واط·ساعة', symbol: 'kWh', toSI: 3.6e6 },
      { id: 'erg', label: 'إرج', symbol: 'erg', toSI: 1e-7 },
      { id: 'eV', label: 'إلكترون فولت', symbol: 'eV', toSI: 1.602176634e-19 },
    ],
  },
  {
    id: 'temperature',
    name: 'درجة الحرارة',
    siUnitLabel: 'كلفن (K)',
    units: [
      { id: 'C', label: 'درجة مئوية (سيليزيوس)', symbol: '°C' },
      { id: 'K', label: 'كلفن (مطلق)', symbol: 'K' },
      { id: 'F', label: 'فهرنهايت', symbol: '°F' },
    ],
  },
];

export interface ConversionOutput {
  value: number;
  formatted: string;
  formulaText: string;
  steps: string[];
}

export function convertUnitValue(
  categoryId: UnitCategory['id'],
  value: number,
  fromId: string,
  toId: string
): ConversionOutput | { error: string } {
  const category = UNIT_CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return { error: 'نوع الكمية الفيزيائية غير مدعوم.' };
  const fromUnit = category.units.find((u) => u.id === fromId);
  const toUnit = category.units.find((u) => u.id === toId);
  if (!fromUnit || !toUnit) return { error: 'الوحدة المختارة غير متوفرة.' };

  if (fromId === toId) {
    return {
      value,
      formatted: formatPhysicsNumber(value),
      formulaText: `نفس الوحدة (${fromUnit.symbol}) — لا يلزم تحويل`,
      steps: [`القيمة تبقى كما هي: ${formatPhysicsNumber(value)} ${toUnit.symbol}`],
    };
  }

  if (categoryId === 'temperature') {
    let kelvin = value;
    const steps: string[] = [];
    let formulaText = '';

    if (fromId === 'C' && toId === 'K') {
      const result = value + 273;
      return {
        value: result,
        formatted: formatPhysicsNumber(result),
        formulaText: 'K = °C + 273 (تقريب الكتاب المدرسي)',
        steps: [
          `نستخدم علاقة الكتاب: كلفن = المئوي + 273`,
          `${formatPhysicsNumber(value)} + 273 = ${formatPhysicsNumber(result)} K`,
        ],
      };
    }
    if (fromId === 'K' && toId === 'C') {
      const result = value - 273;
      return {
        value: result,
        formatted: formatPhysicsNumber(result),
        formulaText: '°C = K − 273 (تقريب الكتاب المدرسي)',
        steps: [
          `نستخدم علاقة الكتاب: المئوي = كلفن − 273`,
          `${formatPhysicsNumber(value)} − 273 = ${formatPhysicsNumber(result)} °C`,
        ],
      };
    }
    if (fromId === 'C' && toId === 'F') {
      const result = (9 / 5) * value + 32;
      return {
        value: result,
        formatted: formatPhysicsNumber(result),
        formulaText: '°F = (9/5) × °C + 32',
        steps: [
          `نضرب في 9/5 (أي 1.8): ${formatPhysicsNumber(value)} × 1.8 = ${formatPhysicsNumber(value * 1.8)}`,
          `نضيف 32: ${formatPhysicsNumber(value * 1.8)} + 32 = ${formatPhysicsNumber(result)} °F`,
        ],
      };
    }
    if (fromId === 'F' && toId === 'C') {
      const result = (5 / 9) * (value - 32);
      return {
        value: result,
        formatted: formatPhysicsNumber(result),
        formulaText: '°C = (5/9) × (°F − 32)',
        steps: [
          `نطرح 32 أولاً: ${formatPhysicsNumber(value)} − 32 = ${formatPhysicsNumber(value - 32)}`,
          `نضرب في 5/9: ${formatPhysicsNumber(value - 32)} × 5 ÷ 9 = ${formatPhysicsNumber(result)} °C`,
        ],
      };
    }
    if (fromId === 'F' && toId === 'K') {
      const c = (5 / 9) * (value - 32);
      kelvin = c + 273;
      formulaText = 'K = (5/9) × (°F − 32) + 273';
      steps.push(`نحوّل من فهرنهايت إلى مئوي: (${formatPhysicsNumber(value)} − 32) × 5/9 = ${formatPhysicsNumber(c)} °C`);
      steps.push(`نحوّل من مئوي إلى كلفن: ${formatPhysicsNumber(c)} + 273 = ${formatPhysicsNumber(kelvin)} K`);
      return { value: kelvin, formatted: formatPhysicsNumber(kelvin), formulaText, steps };
    }
    if (fromId === 'K' && toId === 'F') {
      const c = value - 273;
      const f = (9 / 5) * c + 32;
      formulaText = '°F = (9/5) × (K − 273) + 32';
      steps.push(`نحوّل من كلفن إلى مئوي: ${formatPhysicsNumber(value)} − 273 = ${formatPhysicsNumber(c)} °C`);
      steps.push(`نحوّل من مئوي إلى فهرنهايت: (${formatPhysicsNumber(c)} × 9/5) + 32 = ${formatPhysicsNumber(f)} °F`);
      return { value: f, formatted: formatPhysicsNumber(f), formulaText, steps };
    }
  }

  const fromFactor = fromUnit.toSI ?? 1;
  const toFactor = toUnit.toSI ?? 1;
  const combinedFactor = fromFactor / toFactor;
  const siValue = value * fromFactor;
  const result = siValue / toFactor;

  const steps: string[] = [];
  if (fromFactor !== 1 && toFactor !== 1) {
    steps.push(
      `الخطوة 1 (تحويل إلى الوحدة الدولية ${category.siUnitLabel}): ${formatPhysicsNumber(value)} × ${formatPhysicsNumber(fromFactor)} = ${formatPhysicsNumber(siValue)}`
    );
    steps.push(
      `الخطوة 2 (تحويل إلى ${toUnit.symbol}): ${formatPhysicsNumber(siValue)} ÷ ${formatPhysicsNumber(toFactor)} = ${formatPhysicsNumber(result)} ${toUnit.symbol}`
    );
  } else if (fromFactor !== 1) {
    steps.push(
      `نضرب في معامل التحويل (${formatPhysicsNumber(fromFactor)}): ${formatPhysicsNumber(value)} × ${formatPhysicsNumber(fromFactor)} = ${formatPhysicsNumber(result)} ${toUnit.symbol}`
    );
  } else {
    steps.push(
      `نقسم على معامل التحويل (${formatPhysicsNumber(toFactor)}): ${formatPhysicsNumber(value)} ÷ ${formatPhysicsNumber(toFactor)} = ${formatPhysicsNumber(result)} ${toUnit.symbol}`
    );
  }

  return {
    value: result,
    formatted: formatPhysicsNumber(result),
    formulaText: `القيمة بـ ${toUnit.symbol} = القيمة بـ ${fromUnit.symbol} × ${formatPhysicsNumber(combinedFactor)}`,
    steps,
  };
}

export function getSolverUnitOptions(unitType: LawVariable['unitType']): SolverVariableOption[] {
  switch (unitType) {
    case 'length':
      return [
        { value: 'm', label: 'متر (m)', toBaseFactor: 1 },
        { value: 'cm', label: 'سم (cm)', toBaseFactor: 0.01 },
        { value: 'mm', label: 'مم (mm)', toBaseFactor: 0.001 },
        { value: 'km', label: 'كم (km)', toBaseFactor: 1000 },
      ];
    case 'time':
      return [
        { value: 's', label: 'ثانية (s)', toBaseFactor: 1 },
        { value: 'min', label: 'دقيقة (min)', toBaseFactor: 60 },
        { value: 'h', label: 'ساعة (h)', toBaseFactor: 3600 },
      ];
    case 'velocity':
      return [
        { value: 'm/s', label: 'م/ث (m/s)', toBaseFactor: 1 },
        { value: 'km/h', label: 'كم/س (km/h)', toBaseFactor: 1000 / 3600 },
        { value: 'cm/s', label: 'سم/ث (cm/s)', toBaseFactor: 0.01 },
      ];
    case 'acceleration':
      return [
        { value: 'm/s2', label: 'م/ث²', toBaseFactor: 1 },
        { value: 'cm/s2', label: 'سم/ث²', toBaseFactor: 0.01 },
      ];
    case 'mass':
      return [
        { value: 'kg', label: 'كجم (kg)', toBaseFactor: 1 },
        { value: 'g', label: 'جم (g)', toBaseFactor: 0.001 },
        { value: 't', label: 'طن', toBaseFactor: 1000 },
      ];
    case 'force':
      return [
        { value: 'N', label: 'نيوتن (N)', toBaseFactor: 1 },
        { value: 'kN', label: 'كيلو نيوتن (kN)', toBaseFactor: 1000 },
        { value: 'dyn', label: 'داين', toBaseFactor: 1e-5 },
      ];
    case 'area':
      return [
        { value: 'm2', label: 'م²', toBaseFactor: 1 },
        { value: 'cm2', label: 'سم²', toBaseFactor: 1e-4 },
        { value: 'mm2', label: 'مم²', toBaseFactor: 1e-6 },
      ];
    case 'volume':
      return [
        { value: 'm3', label: 'م³', toBaseFactor: 1 },
        { value: 'L', label: 'لتر (L)', toBaseFactor: 0.001 },
        { value: 'cm3', label: 'سم³ (mL)', toBaseFactor: 1e-6 },
      ];
    case 'density':
      return [
        { value: 'kg/m3', label: 'كجم/م³', toBaseFactor: 1 },
        { value: 'g/cm3', label: 'جم/سم³', toBaseFactor: 1000 },
      ];
    case 'pressure':
      return [
        { value: 'Pa', label: 'باسكال (Pa)', toBaseFactor: 1 },
        { value: 'kPa', label: 'كيلو باسكال (kPa)', toBaseFactor: 1000 },
        { value: 'atm', label: 'ضغط جوي (atm)', toBaseFactor: 101325 },
        { value: 'bar', label: 'بار', toBaseFactor: 1e5 },
        { value: 'mmHg', label: 'مم زئبق', toBaseFactor: 133.322 },
      ];
    case 'energy':
      return [
        { value: 'J', label: 'جول (J)', toBaseFactor: 1 },
        { value: 'kJ', label: 'كيلو جول (kJ)', toBaseFactor: 1000 },
        { value: 'cal', label: 'سعر (cal)', toBaseFactor: 4.186 },
        { value: 'kcal', label: 'كيلو سعر', toBaseFactor: 4186 },
      ];
    case 'power':
      return [
        { value: 'W', label: 'واط (W)', toBaseFactor: 1 },
        { value: 'kW', label: 'كيلو واط (kW)', toBaseFactor: 1000 },
        { value: 'hp', label: 'حصان (hp)', toBaseFactor: 746 },
      ];
    case 'momentum':
      return [{ value: 'kg.m/s', label: 'كجم·م/ث', toBaseFactor: 1 }];
    case 'charge':
      return [
        { value: 'C', label: 'كولوم (C)', toBaseFactor: 1 },
        { value: 'mC', label: 'ملي كولوم (mC)', toBaseFactor: 1e-3 },
        { value: 'uC', label: 'ميكرو كولوم (µC)', toBaseFactor: 1e-6 },
        { value: 'nC', label: 'نانو كولوم (nC)', toBaseFactor: 1e-9 },
      ];
    case 'voltage':
      return [
        { value: 'V', label: 'فولت (V)', toBaseFactor: 1 },
        { value: 'mV', label: 'ملي فولت (mV)', toBaseFactor: 1e-3 },
        { value: 'kV', label: 'كيلو فولت (kV)', toBaseFactor: 1000 },
      ];
    case 'electricField':
      return [{ value: 'N/C', label: 'نيوتن/كولوم (N/C)', toBaseFactor: 1 }];
    case 'capacitance':
      return [
        { value: 'F', label: 'فاراد (F)', toBaseFactor: 1 },
        { value: 'mF', label: 'ملي فاراد (mF)', toBaseFactor: 1e-3 },
        { value: 'uF', label: 'ميكرو فاراد (µF)', toBaseFactor: 1e-6 },
        { value: 'nF', label: 'نانو فاراد (nF)', toBaseFactor: 1e-9 },
        { value: 'pF', label: 'بيكو فاراد (pF)', toBaseFactor: 1e-12 },
      ];
    case 'current':
      return [
        { value: 'A', label: 'أمبير (A)', toBaseFactor: 1 },
        { value: 'mA', label: 'ملي أمبير (mA)', toBaseFactor: 1e-3 },
      ];
    case 'resistance':
      return [
        { value: 'ohm', label: 'أوم (Ω)', toBaseFactor: 1 },
        { value: 'kohm', label: 'كيلو أوم (kΩ)', toBaseFactor: 1000 },
      ];
    case 'temperature':
      return [
        { value: 'K', label: 'كلفن (K)', toBaseFactor: 1, isTempK: true },
        { value: 'C', label: 'مئوي (°C)', toBaseFactor: 1, isTempC: true },
        { value: 'F', label: 'فهرنهايت (°F)', toBaseFactor: 1, isTempF: true },
      ];
    case 'deltaT':
      return [
        { value: 'C', label: 'درجة مئوية (°C)', toBaseFactor: 1 },
        { value: 'K', label: 'كلفن (K)', toBaseFactor: 1 },
      ];
    case 'specificHeat':
      return [{ value: 'J/kg.C', label: 'جول/كجم·°م', toBaseFactor: 1 }];
    case 'heatCapacity':
      return [{ value: 'J/C', label: 'جول/°م', toBaseFactor: 1 }];
    case 'springConstant':
      return [{ value: 'N/m', label: 'نيوتن/م', toBaseFactor: 1 }];
    case 'thermalCoeff':
      return [{ value: '1/C', label: '1/°م', toBaseFactor: 1 }];
    case 'angle':
      return [{ value: 'deg', label: 'درجة (°)', toBaseFactor: 1 }];
    default:
      return [{ value: 'unit', label: 'وحدة قياسية', toBaseFactor: 1 }];
  }
}

export function convertSolverInputToSI(value: number, option: SolverVariableOption): { siValue: number; note?: string } {
  if (option.isTempC) {
    const k = value + 273;
    return {
      siValue: k,
      note: `تم تحويل درجة الحرارة من المئوي إلى المطلق (كلفن): ${formatPhysicsNumber(value)} + 273 = ${formatPhysicsNumber(k)} K`,
    };
  }
  if (option.isTempF) {
    const c = (5 / 9) * (value - 32);
    const k = c + 273;
    return {
      siValue: k,
      note: `تم تحويل درجة الحرارة من فهرنهايت إلى كلفن: ${formatPhysicsNumber(k)} K`,
    };
  }
  if (option.toBaseFactor === 1) {
    return { siValue: value };
  }
  const siValue = value * option.toBaseFactor;
  return {
    siValue,
    note: `تم التحويل من (${option.label}) إلى الوحدة الدولية: ${formatPhysicsNumber(value)} × ${formatPhysicsNumber(option.toBaseFactor)} = ${formatPhysicsNumber(siValue)}`,
  };
}
