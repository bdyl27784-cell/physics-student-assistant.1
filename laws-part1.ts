import { PhysicsLaw } from './physics';

const fmt = (n: number) => {
  if (!Number.isFinite(n)) return 'غير معرف';
  if (Math.abs(n) !== 0 && (Math.abs(n) < 0.001 || Math.abs(n) >= 1e6)) {
    return n.toExponential(3);
  }
  return Number(n.toFixed(4)).toString();
};

export const LAWS_PART_1: PhysicsLaw[] = [
  // ============ UNIT 1 ============
  {
    id: 'density-basic',
    unitId: 'unit-1',
    lessonId: 'u1-l5',
    title: 'قانون الكثافة',
    page: 20,
    important: true,
    bookFormulaLatex: '\\rho = \\frac{m}{V}',
    bookFormulaText: 'الكثافة = الكتلة ÷ الحجم',
    bookFormulaNote: 'ورد في الكتاب (ص 20) برموز عربية: ث = ك ÷ ح',
    easyFormulaLatex: 'm = \\rho \\cdot V \\quad , \\quad V = \\frac{m}{\\rho}',
    easyFormulaText: 'الكتلة = الكثافة × الحجم ، أو الحجم = الكتلة ÷ الكثافة',
    howToSimplify: [
      'اكتب قانون الكتاب على شكل مثلث: الكتلة (ك) في الأعلى، والكثافة (ث) والحجم (ح) في الأسفل.',
      'لإيجاد الكثافة: غطِّ (ث) فتبقى ك ÷ ح.',
      'لإيجاد الكتلة: غطِّ (ك) فتبقى ث × ح.',
      'لإيجاد الحجم: غطِّ (ح) فتبقى ك ÷ ث.',
    ],
    whenBookFormUsed: 'عندما تُعطى الكتلة والحجم ويُطلب حساب الكثافة مباشرة.',
    whenEasyFormUsed: 'عندما يُطلب حساب الكتلة أو الحجم مباشرة دون خطوات نقل طويلة.',
    verbalStatement: 'كثافة المادة تساوي كتلة وحدة الحجوم منها، أي حاصل قسمة كتلة الجسم على حجمه.',
    variables: [
      {
        key: 'rho',
        symbol: 'ث',
        latinSymbol: 'ρ',
        name: 'الكثافة',
        unit: 'كجم/م³',
        unitType: 'density',
        rearrangedLatex: '\\rho = \\frac{m}{V}',
        rearrangedWords: 'الكثافة = الكتلة ÷ الحجم',
        rearrangeSteps: ['القانون جاهز كما هو في الكتاب.'],
      },
      {
        key: 'm',
        symbol: 'ك',
        latinSymbol: 'm',
        name: 'الكتلة',
        unit: 'كجم',
        unitType: 'mass',
        rearrangedLatex: 'm = \\rho \\cdot V',
        rearrangedWords: 'الكتلة = الكثافة × الحجم',
        rearrangeSteps: ['اضرب طرفي المعادلة (ث = ك / ح) في الحجم (ح) فتنتج: ك = ث × ح.'],
      },
      {
        key: 'V',
        symbol: 'ح',
        latinSymbol: 'V',
        name: 'الحجم',
        unit: 'م³',
        unitType: 'volume',
        rearrangedLatex: 'V = \\frac{m}{\\rho}',
        rearrangedWords: 'الحجم = الكتلة ÷ الكثافة',
        rearrangeSteps: ['بدّل بين موضعي (ث) و(ح) في قانون الكتاب فتنتج: ح = ك ÷ ث.'],
      },
    ],
    whenToUse: [
      'عند معرفة كتلة جسم وحجمه وتريد معرفة نوع مادته أو كثافتها.',
      'في مسائل الضغط في السوائل وقاعدة أرشميدس لتحويل الكتلة إلى حجم أو العكس.',
    ],
    example: {
      problem: 'قطعة من الحديد حجمها 0.002 م³ وكتلتها 15.6 كجم. احسب كثافة الحديد.',
      given: ['ك = 15.6 كجم', 'ح = 0.002 م³'],
      required: 'الكثافة ث',
      simpleSteps: ['ببساطة نقسم الكتلة على الحجم: 15.6 ÷ 0.002 = 7800 كجم/م³.'],
      detailedSteps: [
        'نكتب المعطيات بالوحدات الدولية: ك = 15.6 كجم، ح = 0.002 م³.',
        'نطبق قانون الكتاب: ث = ك ÷ ح.',
        'نعوّض: ث = 15.6 ÷ 0.002 = 7800 كجم/م³.',
      ],
      result: '7800 كجم/م³',
      page: 20,
    },
    commonMistakes: [
      'الخلط بين (جم/سم³) و(كجم/م³)؛ للتحويل من جم/سم³ إلى كجم/م³ اضرب في 1000.',
      'قلب الكسر وكتابة الحجم ÷ الكتلة.',
    ],
    solver: {
      solveFor: ['rho', 'm', 'V'],
      compute: (target, v) => {
        if (target === 'rho') {
          if (v.V === 0) return { error: 'لا يمكن القسمة على حجم يساوي صفراً.' };
          const val = v.m / v.V;
          return {
            value: val,
            unit: 'كجم/م³',
            formulaLatex: '\\rho = \\frac{m}{V}',
            substitutionText: `ث = ${fmt(v.m)} ÷ ${fmt(v.V)} = ${fmt(val)} كجم/م³`,
            simpleExplanation: ['نقسم الكتلة مباشرة على الحجم لنحصل على الكثافة.'],
            detailedExplanation: [`نطبق قانون الكثافة: ث = ك ÷ ح = ${fmt(v.m)} ÷ ${fmt(v.V)} = ${fmt(val)} كجم/م³.`],
          };
        }
        if (target === 'm') {
          const val = v.rho * v.V;
          return {
            value: val,
            unit: 'كجم',
            formulaLatex: 'm = \\rho \\cdot V',
            substitutionText: `ك = ${fmt(v.rho)} × ${fmt(v.V)} = ${fmt(val)} كجم`,
            simpleExplanation: ['نضرب الكثافة في الحجم لنحصل على الكتلة فوراً.'],
            detailedExplanation: [`نعيد ترتيب القانون إلى: ك = ث × ح = ${fmt(v.rho)} × ${fmt(v.V)} = ${fmt(val)} كجم.`],
          };
        }
        if (v.rho === 0) return { error: 'لا يمكن القسمة على كثافة تساوي صفراً.' };
        const val = v.m / v.rho;
        return {
          value: val,
          unit: 'م³',
          formulaLatex: 'V = \\frac{m}{\\rho}',
          substitutionText: `ح = ${fmt(v.m)} ÷ ${fmt(v.rho)} = ${fmt(val)} م³`,
          simpleExplanation: ['نقسم الكتلة على الكثافة لنعرف الحجم.'],
          detailedExplanation: [`نعيد ترتيب القانون إلى: ح = ك ÷ ث = ${fmt(v.m)} ÷ ${fmt(v.rho)} = ${fmt(val)} م³.`],
        };
      },
    },
  },
  {
    id: 'vector-components',
    unitId: 'unit-1',
    lessonId: 'u1-l6',
    title: 'تحليل القوة إلى مركبتين متعامدتين',
    page: 29,
    important: true,
    bookFormulaLatex: 'F_x = F \\cos\\theta \\quad , \\quad F_y = F \\sin\\theta',
    bookFormulaText: 'ق_س = ق جتا هـ  ،  ق_ص = ق جا هـ',
    bookFormulaNote: 'من ص 29: الزاوية (هـ) تُقاس مع الاتجاه الموجب للمحور السيني.',
    easyFormulaLatex: 'F_x = F \\cdot \\cos(\\theta^\\circ) \\quad , \\quad F_y = F \\cdot \\sin(\\theta^\\circ)',
    easyFormulaText: 'الأفقية تاخذ جتا الزاوية (القريبة)، والرأسية تاخذ جا الزاوية (البعيدة)',
    howToSimplify: [
      'ارسم المثلث القائم بحيث تمثل القوة (ق) الوتر.',
      'المركبة الملاصقة/المجاورة للزاوية (هـ) تأخذ (جتا هـ).',
      'المركبة المقابلة/البعيدة عن الزاوية (هـ) تأخذ (جا هـ).',
    ],
    whenBookFormUsed: 'عندما تُقاس الزاوية مع المحور السيني الموجب (الأفقي).',
    whenEasyFormUsed: 'قاعدة "القريب جتا والبعيد جا" لتسهيل الحفظ وتفادي الخلط.',
    verbalStatement: 'المركبة السينية للقوة تساوي مقدار القوة في جيب تمام الزاوية، والصادية تساوي مقدار القوة في جيب الزاوية.',
    variables: [
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'مقدار القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\sqrt{F_x^2 + F_y^2}', rearrangedWords: 'ق = جذر(ق_س² + ق_ص²)', rearrangeSteps: ['بتربيع المركبتين وجمعهما وأخذ الجذر التربيعي.'] },
      { key: 'theta', symbol: 'هـ', latinSymbol: 'θ', name: 'الزاوية مع الأفقي', unit: 'درجة', unitType: 'angle', rearrangedLatex: '\\theta = \\tan^{-1}\\left(\\frac{F_y}{F_x}\\right)', rearrangedWords: 'هـ = معكوس الظل (ق_ص ÷ ق_س)', rearrangeSteps: ['بقسمة ق_ص على ق_س نحصل على ظا هـ.'] },
      { key: 'Fx', symbol: 'ق_س', latinSymbol: 'Fₓ', name: 'المركبة السينية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_x = F \\cos\\theta', rearrangedWords: 'ق_س = ق × جتا هـ', rearrangeSteps: ['جتا هـ = المجاور ÷ الوتر = ق_س ÷ ق.'] },
      { key: 'Fy', symbol: 'ق_ص', latinSymbol: 'Fᵧ', name: 'المركبة الصادية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_y = F \\sin\\theta', rearrangedWords: 'ق_ص = ق × جا هـ', rearrangeSteps: ['جا هـ = المقابل ÷ الوتر = ق_ص ÷ ق.'] },
    ],
    whenToUse: ['عند تأثير قوة مائلة بزاوية وتحتاج لحساب تأثيرها الأفقي أو الرأسي.'],
    example: {
      problem: 'احسب المركبتين السينية والصادية لقوة مقدارها 40 نيوتن تميل بزاوية 30° مع المحور السيني.',
      given: ['ق = 40 نيوتن', 'هـ = 30°'],
      required: 'ق_س و ق_ص',
      simpleSteps: ['القريبة من الزاوية (ق_س) = 40 × جتا 30° ≈ 34.6 نيوتن.', 'البعيدة (ق_ص) = 40 × جا 30° = 20 نيوتن.'],
      detailedSteps: ['ق_س = ق جتا 30° = 40 × (√3/2) ≈ 34.64 نيوتن (في الكتاب قرب √3 = 1.7 فنتجت 34 نيوتن).', 'ق_ص = ق جا 30° = 40 × 0.5 = 20 نيوتن.'],
      result: 'ق_س = 34 نيوتن (بتقريب الكتاب) ، ق_ص = 20 نيوتن',
      page: 31,
    },
    commonMistakes: ['عكس الجا والجتا عندما تُعطى الزاوية مع المحور الصادي وليس السيني.', 'استخدام وضع الراديان بدلاً من الدرجات في الآلة الحاسبة.'],
    solver: {
      solveFor: ['Fx', 'Fy'],
      compute: (target, v) => {
        const rad = (v.theta * Math.PI) / 180;
        if (target === 'Fx') {
          const val = v.F * Math.cos(rad);
          return {
            value: val,
            unit: 'نيوتن',
            formulaLatex: 'F_x = F \\cos\\theta',
            substitutionText: `ق_س = ${fmt(v.F)} × cos(${fmt(v.theta)}°) = ${fmt(val)} نيوتن`,
            simpleExplanation: ['نضرب القوة في جتا الزاوية لأن المحور السيني مجاور للزاوية.'],
            detailedExplanation: [`cos(${fmt(v.theta)}°) = ${fmt(Math.cos(rad))}`, `ق_س = ${fmt(v.F)} × ${fmt(Math.cos(rad))} = ${fmt(val)} نيوتن.`],
          };
        }
        const val = v.F * Math.sin(rad);
        return {
          value: val,
          unit: 'نيوتن',
          formulaLatex: 'F_y = F \\sin\\theta',
          substitutionText: `ق_ص = ${fmt(v.F)} × sin(${fmt(v.theta)}°) = ${fmt(val)} نيوتن`,
          simpleExplanation: ['نضرب القوة في جا الزاوية لأن المحور الصادي مقابل للزاوية.'],
          detailedExplanation: [`sin(${fmt(v.theta)}°) = ${fmt(Math.sin(rad))}`, `ق_ص = ${fmt(v.F)} × ${fmt(Math.sin(rad))} = ${fmt(val)} نيوتن.`],
        };
      },
    },
  },
  {
    id: 'vector-resultant',
    unitId: 'unit-1',
    lessonId: 'u1-l6',
    title: 'محصلة متجهين متعامدين (المقدار والاتجاه)',
    page: 29,
    bookFormulaLatex: 'F = \\sqrt{F_x^2 + F_y^2} \\quad , \\quad \\tan\\theta = \\frac{F_y}{F_x}',
    bookFormulaText: 'ق = √(ق_س² + ق_ص²)  ،  ظا هـ = ق_ص ÷ ق_س',
    bookFormulaNote: 'من ص 27 وص 29: نظرية فيثاغورس لإيجاد مقدار المحصلة من مركبتيها المتعامدتين.',
    easyFormulaLatex: 'R = \\sqrt{x^2 + y^2} \\quad , \\quad \\theta = \\tan^{-1}(y / x)',
    easyFormulaText: 'المقدار = الجذر التربيعي لـ (مربع الأول + مربع الثاني)',
    howToSimplify: ['ربّع المركبة الأولى والثانية، اجمعهما، ثم خذ الجذر التربيعي للناتج.'],
    whenBookFormUsed: 'عند جمع قوتين أو إزاحتين متعامدتين (الزاوية بينهما 90°).',
    whenEasyFormUsed: 'عند الحساب السريع بالآلة الحاسبة.',
    verbalStatement: 'مقدار محصلة متجهين متعامدين يساوي الجذر التربيعي لمجموع مربعي مقداري المتجهين، واتجاهها يتحدد بظل الزاوية.',
    variables: [
      { key: 'Fx', symbol: 'ق_س', latinSymbol: 'Fₓ', name: 'المركبة الأفقية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_x = \\sqrt{F^2 - F_y^2}', rearrangedWords: 'ق_س = √(ق² − ق_ص²)', rearrangeSteps: ['ربّع الطرفين واطرح ق_ص² ثم خذ الجذر.'] },
      { key: 'Fy', symbol: 'ق_ص', latinSymbol: 'Fᵧ', name: 'المركبة الرأسية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_y = \\sqrt{F^2 - F_x^2}', rearrangedWords: 'ق_ص = √(ق² − ق_س²)', rearrangeSteps: ['ربّع الطرفين واطرح ق_س² ثم خذ الجذر.'] },
      { key: 'R', symbol: 'ق', latinSymbol: 'R', name: 'المحصلة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'R = \\sqrt{F_x^2 + F_y^2}', rearrangedWords: 'ق = √(ق_س² + ق_ص²)', rearrangeSteps: ['القانون مباشر.'] },
    ],
    whenToUse: ['فقط عندما يكون المتجهان متعامدين (زاوية 90° بينهما).'],
    example: {
      problem: 'متجه س = 8 م شرقاً ومتجه ص = 6 م شمالاً. احسب مقدار المحصلة واتجاهها.',
      given: ['س = 8 م', 'ص = 6 م'],
      required: 'ح وهـ',
      simpleSteps: ['نربع: 64 + 36 = 100. نأخذ الجذر = 10 م.'],
      detailedSteps: ['ح = √(8² + 6²) = √(64 + 36) = √100 = 10 م.', 'ظا هـ = 6 ÷ 8 = 0.75 ← هـ ≈ 36.87° (≈ 37°).'],
      result: '10 م بزاوية 37° شمال الشرق',
      page: 27,
    },
    commonMistakes: ['جمع المتجهين جمعاً عددياً (8 + 6 = 14) وهذا خاطئ عند وجود زاوية.', 'توزيع الجذر على الجمع √(x²+y²) ≠ x+y.'],
    solver: {
      solveFor: ['R'],
      compute: (_target, v) => {
        const val = Math.sqrt(v.Fx * v.Fx + v.Fy * v.Fy);
        const angle = v.Fx === 0 ? 90 : (Math.atan2(v.Fy, v.Fx) * 180) / Math.PI;
        return {
          value: val,
          unit: 'نيوتن',
          formulaLatex: 'R = \\sqrt{F_x^2 + F_y^2}',
          substitutionText: `ح = √(${fmt(v.Fx)}² + ${fmt(v.Fy)}²) = ${fmt(val)} نيوتن (زاوية ${fmt(angle)}°)`,
          simpleExplanation: ['نربع القيمتين ونجمعهما ثم نأخذ الجذر التربيعي.'],
          detailedExplanation: [`${fmt(v.Fx)}² + ${fmt(v.Fy)}² = ${fmt(v.Fx ** 2 + v.Fy ** 2)}`, `الجذر = ${fmt(val)} نيوتن`, `الزاوية = tan⁻¹(${fmt(v.Fy)} ÷ ${fmt(v.Fx)}) = ${fmt(angle)}°.`],
        };
      },
    },
  },

  // ============ UNIT 2 ============
  {
    id: 'velocity-basic',
    unitId: 'unit-2',
    lessonId: 'u2-l2',
    title: 'قانون السرعة والسرعة المتوسطة',
    page: 36,
    important: true,
    bookFormulaLatex: 'v = \\frac{d}{t}',
    bookFormulaText: 'ع = ف ÷ ز',
    bookFormulaNote: 'من ص 36 وص 37: الإزاحة ÷ الزمن للسرعة المتجهة، أو المسافة الكلية ÷ الزمن الكلي للسرعة المتوسطة.',
    easyFormulaLatex: 'd = v \\cdot t \\quad , \\quad t = \\frac{d}{v}',
    easyFormulaText: 'المسافة = السرعة × الزمن ، الزمن = المسافة ÷ السرعة',
    howToSimplify: [
      'مثلث السرعة الشهير: المسافة (ف) في الأعلى، السرعة (ع) والزمن (ز) في الأسفل.',
      'تريد ف؟ اضرب ع × ز.',
      'تريد ز؟ اقسم ف ÷ ع.',
    ],
    whenBookFormUsed: 'عند معرفة المسافة والزمن لإيجاد السرعة.',
    whenEasyFormUsed: 'عند حساب المسافة أو الزمن بسرعة.',
    verbalStatement: 'السرعة هي الإزاحة المقطوعة في كل وحدة زمن.',
    variables: [
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = \\frac{d}{t}', rearrangedWords: 'ع = ف ÷ ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'الإزاحة / المسافة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = v \\cdot t', rearrangedWords: 'ف = ع × ز', rearrangeSteps: ['بضرب الطرفين في ز.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{d}{v}', rearrangedWords: 'ز = ف ÷ ع', rearrangeSteps: ['بتبديل موضعي ع و ز.'] },
    ],
    whenToUse: ['عندما يتحرك الجسم بسرعة منتظمة أو لحساب السرعة المتوسطة لرحلة كاملة.'],
    example: {
      problem: 'قطعت سيارة المسافة بين صنعاء والحديدة (224 كم) في 4 ساعات. احسب سرعتها المتوسطة.',
      given: ['ف = 224 كم', 'ز = 4 ساعات'],
      required: 'ع_م',
      simpleSteps: ['اقسم المسافة على الزمن: 224 ÷ 4 = 56 كم/س.'],
      detailedSteps: ['نطبق ع_م = ف ÷ ز = 224 ÷ 4 = 56 كم/ساعة.'],
      result: '56 كم/ساعة',
      page: 37,
    },
    commonMistakes: ['قسمة مسافة بالكيلومتر على زمن بالثانية دون توحيد الوحدات.'],
    solver: {
      solveFor: ['v', 'd', 't'],
      compute: (target, v) => {
        if (target === 'v') {
          if (v.t === 0) return { error: 'الزمن لا يمكن أن يساوي صفراً.' };
          const val = v.d / v.t;
          return { value: val, unit: 'م/ث', formulaLatex: 'v = \\frac{d}{t}', substitutionText: `ع = ${fmt(v.d)} ÷ ${fmt(v.t)} = ${fmt(val)} م/ث`, simpleExplanation: ['نقسم المسافة على الزمن.'], detailedExplanation: [`ع = ف ÷ ز = ${fmt(v.d)} ÷ ${fmt(v.t)} = ${fmt(val)} م/ث.`] };
        }
        if (target === 'd') {
          const val = v.v * v.t;
          return { value: val, unit: 'م', formulaLatex: 'd = v \\cdot t', substitutionText: `ف = ${fmt(v.v)} × ${fmt(v.t)} = ${fmt(val)} م`, simpleExplanation: ['نضرب السرعة في الزمن.'], detailedExplanation: [`ف = ع × ز = ${fmt(v.v)} × ${fmt(v.t)} = ${fmt(val)} م.`] };
        }
        if (v.v === 0) return { error: 'السرعة لا يمكن أن تساوي صفراً عند حساب الزمن.' };
        const val = v.d / v.v;
        return { value: val, unit: 'ث', formulaLatex: 't = \\frac{d}{v}', substitutionText: `ز = ${fmt(v.d)} ÷ ${fmt(v.v)} = ${fmt(val)} ث`, simpleExplanation: ['نقسم المسافة على السرعة.'], detailedExplanation: [`ز = ف ÷ ع = ${fmt(v.d)} ÷ ${fmt(v.v)} = ${fmt(val)} ث.`] };
      },
    },
  },
  {
    id: 'average-velocity-uniform',
    unitId: 'unit-2',
    lessonId: 'u2-l2',
    title: 'السرعة المتوسطة في الحركة بعجلة منتظمة',
    page: 41,
    bookFormulaLatex: '\\bar{v} = \\frac{v_0 + v}{2}',
    bookFormulaText: 'ع_م = (ع₀ + ع) ÷ 2',
    bookFormulaNote: 'من ص 41: وتستخدم فقط عندما تكون العجلة منتظمة (ثابتة).',
    easyFormulaLatex: 'd = \\left(\\frac{v_0 + v}{2}\\right) \\cdot t',
    easyFormulaText: 'المسافة = متوسط السرعتين × الزمن',
    howToSimplify: ['احسب متوسط السرعتين الابتدائية والنهائية (اجمعهما واقسم على 2) ثم اضربه في الزمن لإيجاد المسافة.'],
    whenBookFormUsed: 'لإيجاد متوسط السرعة بين لحظتين أثناء تسارع منتظم.',
    whenEasyFormUsed: 'لإيجاد المسافة بسرعة دون الحاجة لحساب العجلة أولاً.',
    verbalStatement: 'عندما يتحرك جسم بعجلة منتظمة فإن سرعته المتوسطة تساوي نصف مجموع سرعتيه الابتدائية والنهائية.',
    variables: [
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = 2\\bar{v} - v', rearrangedWords: 'ع₀ = 2×ع_م − ع', rearrangeSteps: ['اضرب في 2 ثم اطرح ع.'] },
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة النهائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = 2\\bar{v} - v_0', rearrangedWords: 'ع = 2×ع_م − ع₀', rearrangeSteps: ['اضرب في 2 ثم اطرح ع₀.'] },
      { key: 'vavg', symbol: 'ع_م', latinSymbol: 'v̄', name: 'السرعة المتوسطة', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: '\\bar{v} = \\frac{v_0 + v}{2}', rearrangedWords: 'ع_م = (ع₀ + ع) ÷ 2', rearrangeSteps: ['الصيغة الأصلية.'] },
    ],
    whenToUse: ['فقط عند ثبوت العجلة (الحركة بعجلة منتظمة).'],
    example: {
      problem: 'تتغير سرعة جسم بعجلة منتظمة من 10 م/ث إلى 30 م/ث خلال 6 ثوان. احسب سرعته المتوسطة والمسافة المقطوعة.',
      given: ['ع₀ = 10 م/ث', 'ع = 30 م/ث', 'ز = 6 ث'],
      required: 'ع_م و ف',
      simpleSteps: ['المتوسط بين 10 و30 هو 20 م/ث. المسافة = 20 × 6 = 120 م.'],
      detailedSteps: ['ع_م = (10 + 30) ÷ 2 = 20 م/ث.', 'ف = ع_م × ز = 20 × 6 = 120 م.'],
      result: 'ع_م = 20 م/ث ، ف = 120 م',
      page: 42,
    },
    commonMistakes: ['استخدام هذه الصيغة لحركة غير منتظمة العجلة.'],
    solver: {
      solveFor: ['vavg'],
      compute: (_t, v) => {
        const val = (v.v0 + v.v) / 2;
        return { value: val, unit: 'م/ث', formulaLatex: '\\bar{v} = \\frac{v_0 + v}{2}', substitutionText: `ع_م = (${fmt(v.v0)} + ${fmt(v.v)}) ÷ 2 = ${fmt(val)} م/ث`, simpleExplanation: ['نجمع السرعتين ونقسم المجموع على 2.'], detailedExplanation: [`ع_م = (${fmt(v.v0)} + ${fmt(v.v)}) ÷ 2 = ${fmt(val)} م/ث.`] };
      },
    },
  },
  {
    id: 'acceleration-basic',
    unitId: 'unit-2',
    lessonId: 'u2-l2',
    title: 'قانون العجلة المنتظمة (التسارع)',
    page: 40,
    important: true,
    bookFormulaLatex: 'a = \\frac{v - v_0}{t}',
    bookFormulaText: 'جـ = (ع − ع₀) ÷ ز',
    bookFormulaNote: 'من ص 40: المعادلة (4) في الوحدة الثانية.',
    easyFormulaLatex: 'v = v_0 + a \\cdot t \\quad , \\quad t = \\frac{v - v_0}{a}',
    easyFormulaText: 'السرعة النهائية = الابتدائية + (العجلة × الزمن)',
    howToSimplify: [
      'اضرب الطرفين في (ز): جـ × ز = ع − ع₀.',
      'انقل (ع₀) للطرف الآخر بإشارة موجبة فتصبح: ع = ع₀ + جـ × ز (وهي نفسها المعادلة الأولى للحركة!).',
    ],
    whenBookFormUsed: 'لإيجاد العجلة مباشرة عند معرفة السرعتين والزمن.',
    whenEasyFormUsed: 'لإيجاد السرعة النهائية أو الزمن بسهولة.',
    verbalStatement: 'العجلة تساوي مقدار التغير في السرعة (السرعة النهائية ناقص الابتدائية) مقسوماً على الزمن الذي حدث فيه التغير.',
    variables: [
      { key: 'a', symbol: 'جـ', latinSymbol: 'a', name: 'العجلة', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'a = \\frac{v - v_0}{t}', rearrangedWords: 'جـ = (ع − ع₀) ÷ ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة النهائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = v_0 + a t', rearrangedWords: 'ع = ع₀ + جـ × ز', rearrangeSteps: ['اضرب في ز ثم اجمع ع₀.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = v - a t', rearrangedWords: 'ع₀ = ع − جـ × ز', rearrangeSteps: ['اضرب في ز ثم انقل جـ×ز بعكس الإشارة.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{v - v_0}{a}', rearrangedWords: 'ز = (ع − ع₀) ÷ جـ', rearrangeSteps: ['بدّل بين موضعي جـ و ز.'] },
    ],
    whenToUse: ['عند تغير سرعة جسم بانتظام خلال فترة زمنية محددة.'],
    example: {
      problem: 'يتحرك قطار بسرعة 108 كم/س (30 م/ث) وتوقف بعد 15 ثانية. احسب عجلته.',
      given: ['ع₀ = 30 م/ث', 'ع = 0 م/ث', 'ز = 15 ث'],
      required: 'جـ',
      simpleSteps: ['السرعة هبطت من 30 إلى 0 في 15 ث ← تفقد 2 م/ث كل ثانية ← جـ = −2 م/ث².'],
      detailedSteps: ['نحول: 108 ÷ 3.6 = 30 م/ث.', 'جـ = (0 − 30) ÷ 15 = −2 م/ث² (عجلة تباطؤية سالبة).'],
      result: '−2 م/ث²',
      page: 41,
    },
    commonMistakes: ['عكس الطرح وكتابة (ع₀ − ع) فتظهر إشارة العجلة خاطئة.', 'نسيان تحويل كم/س إلى م/ث.'],
    solver: {
      solveFor: ['a', 'v', 'v0', 't'],
      compute: (target, v) => {
        if (target === 'a') {
          if (v.t === 0) return { error: 'الزمن لا يمكن أن يساوي صفراً.' };
          const val = (v.v - v.v0) / v.t;
          return { value: val, unit: 'م/ث²', formulaLatex: 'a = \\frac{v - v_0}{t}', substitutionText: `جـ = (${fmt(v.v)} − ${fmt(v.v0)}) ÷ ${fmt(v.t)} = ${fmt(val)} م/ث²`, simpleExplanation: ['نطرح السرعة الابتدائية من النهائية ثم نقسم على الزمن.'], detailedExplanation: [`التغير في السرعة = ${fmt(v.v - v.v0)} م/ث`, `جـ = ${fmt(v.v - v.v0)} ÷ ${fmt(v.t)} = ${fmt(val)} م/ث²`] };
        }
        if (target === 'v') {
          const val = v.v0 + v.a * v.t;
          return { value: val, unit: 'م/ث', formulaLatex: 'v = v_0 + a t', substitutionText: `ع = ${fmt(v.v0)} + (${fmt(v.a)} × ${fmt(v.t)}) = ${fmt(val)} م/ث`, simpleExplanation: ['السرعة الجديدة = السرعة القديمة + التغير الناتج من العجلة.'], detailedExplanation: [`جـ × ز = ${fmt(v.a * v.t)}`, `ع = ${fmt(v.v0)} + ${fmt(v.a * v.t)} = ${fmt(val)} م/ث.`] };
        }
        if (target === 'v0') {
          const val = v.v - v.a * v.t;
          return { value: val, unit: 'م/ث', formulaLatex: 'v_0 = v - a t', substitutionText: `ع₀ = ${fmt(v.v)} − (${fmt(v.a)} × ${fmt(v.t)}) = ${fmt(val)} م/ث`, simpleExplanation: ['نطرح (جـ×ز) من السرعة النهائية.'], detailedExplanation: [`ع₀ = ${fmt(v.v)} − ${fmt(v.a * v.t)} = ${fmt(val)} م/ث.`] };
        }
        if (v.a === 0) return { error: 'العجلة لا يمكن أن تساوي صفراً عند حساب الزمن.' };
        const val = (v.v - v.v0) / v.a;
        return { value: val, unit: 'ث', formulaLatex: 't = \\frac{v - v_0}{a}', substitutionText: `ز = (${fmt(v.v)} − ${fmt(v.v0)}) ÷ ${fmt(v.a)} = ${fmt(val)} ث`, simpleExplanation: ['نقسم فرق السرعتين على العجلة.'], detailedExplanation: [`ز = ${fmt(v.v - v.v0)} ÷ ${fmt(v.a)} = ${fmt(val)} ث.`] };
      },
    },
  },
  {
    id: 'kinematics-1',
    unitId: 'unit-2',
    lessonId: 'u2-l3',
    title: 'المعادلة الأولى للحركة بعجلة منتظمة',
    page: 43,
    important: true,
    bookFormulaLatex: 'v = v_0 + a t',
    bookFormulaText: 'ع = ع₀ + جـ ز',
    bookFormulaNote: 'من ص 43: المعادلة (6) — تخلو من المسافة (ف).',
    easyFormulaLatex: 'a = \\frac{v - v_0}{t} \\quad , \\quad t = \\frac{v - v_0}{a}',
    easyFormulaText: 'لإيجاد الزمن: اطرح السرعتين واقسم على العجلة',
    howToSimplify: ['انقل (ع₀) للطرف الآخر ثم اقسم على المجهول المرافق (ز أو جـ).'],
    whenBookFormUsed: 'لإيجاد السرعة النهائية (ع) مباشرة.',
    whenEasyFormUsed: 'لإيجاد العجلة (جـ) أو الزمن (ز) بدون تعقيد.',
    verbalStatement: 'السرعة النهائية تساوي السرعة الابتدائية مضافاً إليها حاصل ضرب العجلة المنتظمة في الزمن.',
    variables: [
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة النهائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = v_0 + a t', rearrangedWords: 'ع = ع₀ + جـ ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = v - a t', rearrangedWords: 'ع₀ = ع − جـ ز', rearrangeSteps: ['نطرح جـ ز من الطرفين.'] },
      { key: 'a', symbol: 'جـ', latinSymbol: 'a', name: 'العجلة', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'a = \\frac{v - v_0}{t}', rearrangedWords: 'جـ = (ع − ع₀) ÷ ز', rearrangeSteps: ['نطرح ع₀ ثم نقسم على ز.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{v - v_0}{a}', rearrangedWords: 'ز = (ع − ع₀) ÷ جـ', rearrangeSteps: ['نطرح ع₀ ثم نقسم على جـ.'] },
    ],
    whenToUse: ['عندما لا توجد مسافة (ف) في المعطيات ولا في المطلوب.'],
    example: {
      problem: 'جسم بدأ من السكون بعجلة منتظمة 2 م/ث² لمدة 10 ثوان. ما سرعته النهائية؟',
      given: ['ع₀ = 0', 'جـ = 2 م/ث²', 'ز = 10 ث'],
      required: 'ع',
      simpleSteps: ['تزداد سرعته 2 م/ث كل ثانية، وبعد 10 ث تصبح 20 م/ث.'],
      detailedSteps: ['ع = ع₀ + جـ ز = 0 + 2 × 10 = 20 م/ث.'],
      result: '20 م/ث',
      page: 42,
    },
    commonMistakes: ['نسيان إشارة السالب للعجلة عند التباطؤ.'],
    solver: {
      solveFor: ['v', 'v0', 'a', 't'],
      compute: (target, v) => {
        if (target === 'v') {
          const val = v.v0 + v.a * v.t;
          return { value: val, unit: 'م/ث', formulaLatex: 'v = v_0 + at', substitutionText: `ع = ${fmt(v.v0)} + ${fmt(v.a)} × ${fmt(v.t)} = ${fmt(val)} م/ث`, simpleExplanation: ['نحسب الزيادة (جـ×ز) ثم نضيفها للسرعة الابتدائية.'], detailedExplanation: [`ع = ${fmt(v.v0)} + (${fmt(v.a)} × ${fmt(v.t)}) = ${fmt(val)} م/ث.`] };
        }
        if (target === 'v0') {
          const val = v.v - v.a * v.t;
          return { value: val, unit: 'م/ث', formulaLatex: 'v_0 = v - at', substitutionText: `ع₀ = ${fmt(v.v)} − ${fmt(v.a)} × ${fmt(v.t)} = ${fmt(val)} م/ث`, simpleExplanation: ['نطرح جـ×ز من ع.'], detailedExplanation: [`ع₀ = ${fmt(v.v)} − ${fmt(v.a * v.t)} = ${fmt(val)} م/ث.`] };
        }
        if (target === 'a') {
          if (v.t === 0) return { error: 'الزمن لا يساوي صفراً.' };
          const val = (v.v - v.v0) / v.t;
          return { value: val, unit: 'م/ث²', formulaLatex: 'a = \\frac{v-v_0}{t}', substitutionText: `جـ = (${fmt(v.v)} − ${fmt(v.v0)}) ÷ ${fmt(v.t)} = ${fmt(val)} م/ث²`, simpleExplanation: ['فرق السرعتين مقسوم على الزمن.'], detailedExplanation: [`جـ = ${fmt(v.v - v.v0)} ÷ ${fmt(v.t)} = ${fmt(val)} م/ث².`] };
        }
        if (v.a === 0) return { error: 'العجلة لا تساوي صفراً.' };
        const val = (v.v - v.v0) / v.a;
        return { value: val, unit: 'ث', formulaLatex: 't = \\frac{v-v_0}{a}', substitutionText: `ز = (${fmt(v.v)} − ${fmt(v.v0)}) ÷ ${fmt(v.a)} = ${fmt(val)} ث`, simpleExplanation: ['فرق السرعتين مقسوم على العجلة.'], detailedExplanation: [`ز = ${fmt(v.v - v.v0)} ÷ ${fmt(v.a)} = ${fmt(val)} ث.`] };
      },
    },
  },
  {
    id: 'kinematics-2',
    unitId: 'unit-2',
    lessonId: 'u2-l3',
    title: 'المعادلة الثانية للحركة بعجلة منتظمة',
    page: 43,
    important: true,
    bookFormulaLatex: 'd = v_0 t + \\frac{1}{2} a t^2',
    bookFormulaText: 'ف = ع₀ ز + ½ جـ ز²',
    bookFormulaNote: 'من ص 43: المعادلة (7) — تخلو من السرعة النهائية (ع).',
    easyFormulaLatex: 'd = \\frac{1}{2} a t^2 \\quad (\\text{عند البدء من السكون } v_0 = 0)',
    easyFormulaText: 'عند البدء من السكون: المسافة = نصف × العجلة × مربع الزمن',
    howToSimplify: ['إذا قال السؤال "بدأ من السكون" فضع ع₀ = 0 فيختفي الحد الأول تماماً وتصبح ف = ½ جـ ز².'],
    whenBookFormUsed: 'لإيجاد المسافة المقطوعة عندما يكون للجسم سرعة ابتدائية (ع₀ ≠ 0).',
    whenEasyFormUsed: 'عندما يبدأ الجسم من السكون (ع₀ = 0)؛ وتسهل استخراج الزمن والعجلة.',
    verbalStatement: 'المسافة المقطوعة تساوي حاصل ضرب السرعة الابتدائية في الزمن مضافاً إليه نصف حاصل ضرب العجلة في مربع الزمن.',
    variables: [
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة المقطوعة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = v_0 t + \\frac{1}{2} a t^2', rearrangedWords: 'ف = ع₀ ز + ½ جـ ز²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = \\frac{d - \\frac{1}{2}at^2}{t}', rearrangedWords: 'ع₀ = (ف − ½ جـ ز²) ÷ ز', rearrangeSteps: ['اطرح ½ جـ ز² من الطرفين ثم اقسم على ز.'] },
      { key: 'a', symbol: 'جـ', latinSymbol: 'a', name: 'العجلة', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'a = \\frac{2(d - v_0 t)}{t^2}', rearrangedWords: 'جـ = 2(ف − ع₀ ز) ÷ ز²', rearrangeSteps: ['اطرح ع₀ ز، ثم اضرب في 2، ثم اقسم على ز².'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن (عند ع₀=0)', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\sqrt{\\frac{2d}{a}}', rearrangedWords: 'ز = √(2ف ÷ جـ) عند السكون', rearrangeSteps: ['عند ع₀ = 0: اضرب في 2 واقسم على جـ ثم خذ الجذر.'] },
    ],
    whenToUse: ['عند معرفة الزمن والسرعة الابتدائية والعجلة ولا توجد سرعة نهائية (ع).'],
    example: {
      problem: 'سيارة سرعتها الابتدائية 5 م/ث وعجلتها 5 م/ث². احسب المسافة المقطوعة خلال 5 ثوان.',
      given: ['ع₀ = 5 م/ث', 'جـ = 5 م/ث²', 'ز = 5 ث'],
      required: 'ف',
      simpleSteps: ['الجزء الأول: 5 × 5 = 25. الجزء الثاني: 0.5 × 5 × 25 = 62.5. المجموع = 87.5 م.'],
      detailedSteps: ['ف = ع₀ ز + ½ جـ ز² = (5)(5) + ½(5)(5²) = 25 + 62.5 = 87.5 متر.'],
      result: '87.5 م',
      page: 44,
    },
    commonMistakes: ['تربيع (جـ × ز) بدلاً من تربيع (ز) فقط.', 'نسيان النصف (½).'],
    solver: {
      solveFor: ['d', 'a', 'v0'],
      compute: (target, v) => {
        if (target === 'd') {
          const p1 = v.v0 * v.t;
          const p2 = 0.5 * v.a * v.t * v.t;
          const val = p1 + p2;
          return { value: val, unit: 'م', formulaLatex: 'd = v_0 t + \\frac{1}{2}at^2', substitutionText: `ف = (${fmt(v.v0)}×${fmt(v.t)}) + 0.5×${fmt(v.a)}×${fmt(v.t)}² = ${fmt(val)} م`, simpleExplanation: ['نحسب المسافة من السرعة الابتدائية ثم نضيف مسافة التسارع.'], detailedExplanation: [`ع₀ × ز = ${fmt(p1)} م`, `½ × جـ × ز² = ${fmt(p2)} م`, `المجموع ف = ${fmt(val)} م.`] };
        }
        if (target === 'a') {
          if (v.t === 0) return { error: 'الزمن لا يساوي صفراً.' };
          const val = (2 * (v.d - v.v0 * v.t)) / (v.t * v.t);
          return { value: val, unit: 'م/ث²', formulaLatex: 'a = \\frac{2(d-v_0 t)}{t^2}', substitutionText: `جـ = 2×(${fmt(v.d)} − ${fmt(v.v0 * v.t)}) ÷ ${fmt(v.t * v.t)} = ${fmt(val)} م/ث²`, simpleExplanation: ['نطرح ع₀ز من ف ونضرب في 2 ثم نقسم على مربع الزمن.'], detailedExplanation: [`جـ = ${fmt(val)} م/ث².`] };
        }
        if (v.t === 0) return { error: 'الزمن لا يساوي صفراً.' };
        const val = (v.d - 0.5 * v.a * v.t * v.t) / v.t;
        return { value: val, unit: 'م/ث', formulaLatex: 'v_0 = \\frac{d - 0.5at^2}{t}', substitutionText: `ع₀ = ${fmt(val)} م/ث`, simpleExplanation: ['نطرح ½جـ ز² من ف ثم نقسم على الزمن.'], detailedExplanation: [`ع₀ = ${fmt(val)} م/ث.`] };
      },
    },
  },
  {
    id: 'kinematics-3',
    unitId: 'unit-2',
    lessonId: 'u2-l3',
    title: 'المعادلة الثالثة للحركة بعجلة منتظمة',
    page: 44,
    important: true,
    bookFormulaLatex: 'v^2 = v_0^2 + 2 a d',
    bookFormulaText: 'ع² = ع₀² + 2 جـ ف',
    bookFormulaNote: 'من ص 44: المعادلة (8) — تخلو من الزمن (ز).',
    easyFormulaLatex: 'd = \\frac{v^2 - v_0^2}{2 a} \\quad , \\quad v = \\sqrt{v_0^2 + 2 a d}',
    easyFormulaText: 'المسافة = (مربع النهائية − مربع الابتدائية) ÷ (2 × العجلة)',
    howToSimplify: ['انقل (ع₀²) للطرف الآخر ثم اقسم على (2جـ) لإيجاد المسافة، أو على (2ف) لإيجاد العجلة.'],
    whenBookFormUsed: 'عند معرفة السرعة الابتدائية والعجلة والمسافة وتريد مربع السرعة النهائية.',
    whenEasyFormUsed: 'عندما يُطلب (ف) أو (جـ) أو (ع) مباشرة بدون خطوات إضافية.',
    verbalStatement: 'مربع السرعة النهائية يساوي مربع السرعة الابتدائية مضافاً إليه ضعف حاصل ضرب العجلة في المسافة.',
    variables: [
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة النهائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = \\sqrt{v_0^2 + 2ad}', rearrangedWords: 'ع = √(ع₀² + 2 جـ ف)', rearrangeSteps: ['خذ الجذر التربيعي لطرفي المعادلة.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = \\sqrt{v^2 - 2ad}', rearrangedWords: 'ع₀ = √(ع² − 2 جـ ف)', rearrangeSteps: ['انقل 2جـ ف بعكس الإشارة ثم خذ الجذر.'] },
      { key: 'a', symbol: 'جـ', latinSymbol: 'a', name: 'العجلة', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'a = \\frac{v^2 - v_0^2}{2d}', rearrangedWords: 'جـ = (ع² − ع₀²) ÷ (2 ف)', rearrangeSteps: ['اطرح ع₀² ثم اقسم على 2ف.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\frac{v^2 - v_0^2}{2a}', rearrangedWords: 'ف = (ع² − ع₀²) ÷ (2 جـ)', rearrangeSteps: ['اطرح ع₀² ثم اقسم على 2جـ.'] },
    ],
    whenToUse: ['عندما لا يُعطى الزمن (ز) ولا يُطلب في المسألة!'],
    example: {
      problem: 'قطار يسير بسرعة 25 م/ث وتباطأ بعجلة −2 م/ث² حتى توقف. احسب مسافة التوقف.',
      given: ['ع₀ = 25 م/ث', 'ع = 0', 'جـ = −2 م/ث²'],
      required: 'ف',
      simpleSteps: ['(0 − 625) ÷ (−4) = 156.25 متر.'],
      detailedSteps: ['ف = (ع² − ع₀²) ÷ (2جـ) = (0 − 25²) ÷ (2 × −2) = −625 ÷ −4 = 156.25 متر.'],
      result: '156.25 م',
      page: 45,
    },
    commonMistakes: ['نسيان أخذ الجذر التربيعي عند حساب السرعة (ع).', 'نسيان الإشارة السالبة للتباطؤ فتنتج مسافة سالبة!'],
    solver: {
      solveFor: ['v', 'd', 'a'],
      compute: (target, v) => {
        if (target === 'v') {
          const inner = v.v0 * v.v0 + 2 * v.a * v.d;
          if (inner < 0) return { error: 'القيمة تحت الجذر سالبة؛ تحقق من إشارة العجلة أو المسافة.' };
          const val = Math.sqrt(inner);
          return { value: val, unit: 'م/ث', formulaLatex: 'v = \\sqrt{v_0^2 + 2ad}', substitutionText: `ع = √(${fmt(v.v0)}² + 2×${fmt(v.a)}×${fmt(v.d)}) = ${fmt(val)} م/ث`, simpleExplanation: ['نحسب داخل الجذر ثم نأخذ الجذر التربيعي.'], detailedExplanation: [`داخل الجذر = ${fmt(inner)}`, `ع = √${fmt(inner)} = ${fmt(val)} م/ث.`] };
        }
        if (target === 'd') {
          if (v.a === 0) return { error: 'العجلة لا تساوي صفراً.' };
          const val = (v.v * v.v - v.v0 * v.v0) / (2 * v.a);
          return { value: val, unit: 'م', formulaLatex: 'd = \\frac{v^2-v_0^2}{2a}', substitutionText: `ف = (${fmt(v.v)}² − ${fmt(v.v0)}²) ÷ (2×${fmt(v.a)}) = ${fmt(val)} م`, simpleExplanation: ['فرق مربعي السرعتين مقسوم على ضعف العجلة.'], detailedExplanation: [`ف = (${fmt(v.v ** 2)} − ${fmt(v.v0 ** 2)}) ÷ ${fmt(2 * v.a)} = ${fmt(val)} م.`] };
        }
        if (v.d === 0) return { error: 'المسافة لا تساوي صفراً.' };
        const val = (v.v * v.v - v.v0 * v.v0) / (2 * v.d);
        return { value: val, unit: 'م/ث²', formulaLatex: 'a = \\frac{v^2-v_0^2}{2d}', substitutionText: `جـ = (${fmt(v.v)}² − ${fmt(v.v0)}²) ÷ (2×${fmt(v.d)}) = ${fmt(val)} م/ث²`, simpleExplanation: ['فرق مربعي السرعتين مقسوم على ضعف المسافة.'], detailedExplanation: [`جـ = ${fmt(val)} م/ث².`] };
      },
    },
  },
  {
    id: 'free-fall-1',
    unitId: 'unit-2',
    lessonId: 'u2-l4',
    title: 'معادلة السرعة في السقوط الحر',
    page: 46,
    bookFormulaLatex: 'v = v_0 + g t',
    bookFormulaText: 'ع = ع₀ + د ز',
    bookFormulaNote: 'من ص 46: استبدال العجلة (جـ) بعجلة الجاذبية (د = 9.8 م/ث²).',
    easyFormulaLatex: 'v = g t \\quad (\\text{هبوط من السكون}) \\quad , \\quad t_{\\text{top}} = \\frac{v_0}{g}',
    easyFormulaText: 'عند السقوط من السكون: ع = 9.8 × ز  ،  زمن أقصى ارتفاع = ع₀ ÷ 9.8',
    howToSimplify: ['في الهبوط الحر ضع ع₀ = 0 و د = +9.8. وفي الصعود لأعلى ضع ع = 0 عند القمة و د = −9.8.'],
    whenBookFormUsed: 'عند وجود سرعة ابتدائية (قذف لأعلى أو لأسفل).',
    whenEasyFormUsed: 'للسقوط المباشر من السكون أو حساب زمن الوصول للقمة.',
    verbalStatement: 'السرعة في السقوط الحر تساوي السرعة الابتدائية مضافاً إليها حاصل ضرب عجلة الجاذبية في الزمن.',
    variables: [
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة النهائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = v_0 + g t', rearrangedWords: 'ع = ع₀ + د ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'السرعة الابتدائية', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = v - g t', rearrangedWords: 'ع₀ = ع − د ز', rearrangeSteps: ['اطرح د ز من الطرفين.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{v - v_0}{g}', rearrangedWords: 'ز = (ع − ع₀) ÷ د', rearrangeSteps: ['اطرح ع₀ ثم اقسم على د.'] },
      { key: 'g', symbol: 'د', latinSymbol: 'g', name: 'عجلة الجاذبية', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'g = 9.8 \\text{ m/s}^2', rearrangedWords: 'د = 9.8 م/ث² (ثابت)', rearrangeSteps: ['قيمة موجبة للأسفل وسالبة للأعلى.'] },
    ],
    whenToUse: ['في حركة الأجسام رأسياً تحت تأثير الجاذبية الأرضية فقط.'],
    example: {
      problem: 'سقطت كرة من قمة برج فوصلت للأرض بعد 3 ثوان. احسب سرعتها لحظة الارتطام.',
      given: ['ع₀ = 0', 'ز = 3 ث', 'د = 9.8 م/ث²'],
      required: 'ع',
      simpleSteps: ['تزداد سرعتها 9.8 م/ث كل ثانية ← 3 × 9.8 = 29.4 م/ث.'],
      detailedSteps: ['ع = 0 + 9.8 × 3 = 29.4 م/ث.'],
      result: '29.4 م/ث',
      page: 47,
    },
    commonMistakes: ['جعل عجلة الجاذبية موجبة عند القذف الرأسي لأعلى!'],
  },
  {
    id: 'free-fall-2',
    unitId: 'unit-2',
    lessonId: 'u2-l4',
    title: 'معادلة الارتفاع (المسافة) في السقوط الحر',
    page: 46,
    bookFormulaLatex: 'd = v_0 t + \\frac{1}{2} g t^2',
    bookFormulaText: 'ف = ع₀ ز + ½ د ز²',
    bookFormulaNote: 'من ص 46: المعادلة (7) في السقوط الحر.',
    easyFormulaLatex: 'h = \\frac{1}{2} g t^2 = 4.9\\, t^2 \\quad (\\text{عند } v_0 = 0)',
    easyFormulaText: 'الارتفاع عند السقوط من السكون = 4.9 × مربع الزمن',
    howToSimplify: ['بما أن ع₀ = 0 و ½ × 9.8 = 4.9 تصبح الصيغة السريعة: الارتفاع = 4.9 × ز².'],
    whenBookFormUsed: 'عند قذف الجسم بسرعة ابتدائية ع₀ ≠ 0.',
    whenEasyFormUsed: 'عند سقوط الجسم من السكون (بدون دفع ابتدائي).',
    verbalStatement: 'الإزاحة الرأسية تساوي ع₀ز زائد نصف عجلة الجاذبية في مربع الزمن.',
    variables: [
      { key: 'd', symbol: 'ف', latinSymbol: 'h', name: 'الارتفاع / الإزاحة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = v_0 t + \\frac{1}{2} g t^2', rearrangedWords: 'ف = ع₀ ز + ½ د ز²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن (من السكون)', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\sqrt{\\frac{2d}{g}}', rearrangedWords: 'ز = √(2ف ÷ د)', rearrangeSteps: ['عند ع₀ = 0 خذ جذر (2ف ÷ د).'] },
    ],
    whenToUse: ['لحساب ارتفاع برج أو عمق بئر بمعلومية زمن السقوط.'],
    example: {
      problem: 'سقطت كرة من السكون من قمة برج فوصلت للأرض بعد 3 ثوان. احسب ارتفاع البرج.',
      given: ['ع₀ = 0', 'ز = 3 ث', 'د = 9.8 م/ث²'],
      required: 'ف',
      simpleSteps: ['الارتفاع = 4.9 × 9 = 44.1 متر.'],
      detailedSteps: ['ف = 0 + ½ × 9.8 × 3² = 4.9 × 9 = 44.1 م.'],
      result: '44.1 م',
      page: 47,
    },
    commonMistakes: ['نسيان تربيع الزمن.'],
  },
  {
    id: 'free-fall-3',
    unitId: 'unit-2',
    lessonId: 'u2-l4',
    title: 'معادلة السرعة والارتفاع في السقوط الحر',
    page: 46,
    bookFormulaLatex: 'v^2 = v_0^2 + 2 g d',
    bookFormulaText: 'ع² = ع₀² + 2 د ف',
    bookFormulaNote: 'من ص 46: المعادلة (8) في السقوط الحر — بدون زمن.',
    easyFormulaLatex: 'h_{\\max} = \\frac{v_0^2}{2 g} \\quad , \\quad v = \\sqrt{2 g h}',
    easyFormulaText: 'أقصى ارتفاع = مربع سرعة القذف ÷ (2 × 9.8)',
    howToSimplify: ['عند أقصى ارتفاع ع = 0 و د = −9.8 فينتج: 0 = ع₀² − 2 د ف ← ف = ع₀² ÷ (2د).'],
    whenBookFormUsed: 'للحساب في أي نقطة أثناء الصعود أو الهبوط.',
    whenEasyFormUsed: 'لحساب أقصى ارتفاع أو سرعة الارتطام بالأرض مباشرة.',
    verbalStatement: 'مربع السرعة الرأسية يساوي مربع السرعة الابتدائية زائد ضعف حاصل ضرب عجلة الجاذبية في الارتفاع.',
    variables: [
      { key: 'd', symbol: 'ف', latinSymbol: 'h', name: 'أقصى ارتفاع', unit: 'م', unitType: 'length', rearrangedLatex: 'h_{\\max} = \\frac{v_0^2}{2g}', rearrangedWords: 'ف = ع₀² ÷ (2د)', rearrangeSteps: ['ضع ع = 0 و د سالبة.'] },
      { key: 'v0', symbol: 'ع₀', latinSymbol: 'v₀', name: 'سرعة القذف', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_0 = \\sqrt{2 g h_{\\max}}', rearrangedWords: 'ع₀ = √(2 د ف)', rearrangeSteps: ['اضرب 2×د×ف ثم خذ الجذر.'] },
    ],
    whenToUse: ['عند قذف جسم لأعلى أو سقوطه بدون معرفة الزمن.'],
    example: {
      problem: 'قُذف جسم رأسياً لأعلى فوصل لأقصى ارتفاع 10 م. احسب سرعته الابتدائية.',
      given: ['ف = 10 م', 'ع = 0', 'د = −9.8 م/ث²'],
      required: 'ع₀',
      simpleSteps: ['ع₀ = √(2 × 9.8 × 10) = √196 = 14 م/ث.'],
      detailedSteps: ['0 = ع₀² + 2(−9.8)(10) ← ع₀² = 196 ← ع₀ = 14 م/ث.'],
      result: '14 م/ث',
      page: 47,
    },
    commonMistakes: ['نسيان وضع إشارة سالبة لعجلة الجاذبية أثناء القذف لأعلى.'],
  },
  {
    id: 'newton-second',
    unitId: 'unit-2',
    lessonId: 'u2-l5',
    title: 'القانون الثاني لنيوتن',
    page: 52,
    important: true,
    bookFormulaLatex: 'F_{\\text{net}} = m \\cdot a',
    bookFormulaText: 'ق_ح = ك × جـ',
    bookFormulaNote: 'من ص 51–52: العلاقة (9) و(10) — القوة المحصلة = الكتلة × العجلة.',
    easyFormulaLatex: 'a = \\frac{F}{m} \\quad , \\quad m = \\frac{F}{a}',
    easyFormulaText: 'العجلة = القوة ÷ الكتلة ، الكتلة = القوة ÷ العجلة',
    howToSimplify: ['مثلث نيوتن: القوة (ق) بالأعلى، والكتلة (ك) والعجلة (جـ) بالأسفل.'],
    whenBookFormUsed: 'لحساب القوة المحصلة المؤثرة على جسم.',
    whenEasyFormUsed: 'لحساب العجلة الناتجة أو كتلة الجسم مباشرة.',
    verbalStatement: 'إذا أثرت عدة قوى على جسم أكسبته عجلة يتناسب مقدارها طردياً مع القوة المحصلة وفي اتجاهها.',
    variables: [
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة المحصلة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = m \\cdot a', rearrangedWords: 'ق = ك × جـ', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{F}{a}', rearrangedWords: 'ك = ق ÷ جـ', rearrangeSteps: ['اقسم الطرفين على جـ.'] },
      { key: 'a', symbol: 'جـ', latinSymbol: 'a', name: 'العجلة', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'a = \\frac{F}{m}', rearrangedWords: 'جـ = ق ÷ ك', rearrangeSteps: ['اقسم الطرفين على ك.'] },
    ],
    whenToUse: ['في جميع مسائل ربط القوى بالكتلة والعجلة.'],
    example: {
      problem: 'تؤثر قوة على جسم كتلته 5 كجم فتزيد سرعته من 3 إلى 7 م/ث خلال ثانيتين. أوجد القوة.',
      given: ['ك = 5 كجم', 'ع₀ = 3 م/ث', 'ع = 7 م/ث', 'ز = 2 ث'],
      required: 'ق',
      simpleSteps: ['أولاً العجلة: (7−3)÷2 = 2 م/ث². ثم القوة: 5×2 = 10 نيوتن.'],
      detailedSteps: ['جـ = (7−3)/2 = 2 م/ث².', 'ق = ك × جـ = 5 × 2 = 10 نيوتن.'],
      result: '10 نيوتن',
      page: 55,
    },
    commonMistakes: ['تعويض قوة واحدة فقط بدلاً من القوة المحصلة (القوة الدافعة − قوة الاحتكاك).'],
    solver: {
      solveFor: ['F', 'm', 'a'],
      compute: (target, v) => {
        if (target === 'F') {
          const val = v.m * v.a;
          return { value: val, unit: 'نيوتن', formulaLatex: 'F = m \\cdot a', substitutionText: `ق = ${fmt(v.m)} × ${fmt(v.a)} = ${fmt(val)} نيوتن`, simpleExplanation: ['نضرب الكتلة في العجلة.'], detailedExplanation: [`ق = ك × جـ = ${fmt(v.m)} × ${fmt(v.a)} = ${fmt(val)} نيوتن.`] };
        }
        if (target === 'm') {
          if (v.a === 0) return { error: 'العجلة لا تساوي صفراً.' };
          const val = v.F / v.a;
          return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{F}{a}', substitutionText: `ك = ${fmt(v.F)} ÷ ${fmt(v.a)} = ${fmt(val)} كجم`, simpleExplanation: ['نقسم القوة على العجلة.'], detailedExplanation: [`ك = ق ÷ جـ = ${fmt(v.F)} ÷ ${fmt(v.a)} = ${fmt(val)} كجم.`] };
        }
        if (v.m === 0) return { error: 'الكتلة لا تساوي صفراً.' };
        const val = v.F / v.m;
        return { value: val, unit: 'م/ث²', formulaLatex: 'a = \\frac{F}{m}', substitutionText: `جـ = ${fmt(v.F)} ÷ ${fmt(v.m)} = ${fmt(val)} م/ث²`, simpleExplanation: ['نقسم القوة على الكتلة.'], detailedExplanation: [`جـ = ق ÷ ك = ${fmt(v.F)} ÷ ${fmt(v.m)} = ${fmt(val)} م/ث².`] };
      },
    },
  },
  {
    id: 'weight-law',
    unitId: 'unit-2',
    lessonId: 'u2-l5',
    title: 'قانون الوزن',
    page: 54,
    important: true,
    bookFormulaLatex: 'W = m \\cdot g',
    bookFormulaText: 'و = ك × د',
    bookFormulaNote: 'من ص 54: الوزن كمية متجهة تتجه نحو مركز الأرض دائماً.',
    easyFormulaLatex: 'm = \\frac{W}{g} \\quad (g \\approx 9.8 \\text{ m/s}^2)',
    easyFormulaText: 'الكتلة = الوزن ÷ 9.8',
    howToSimplify: ['لتحويل كتلة (كجم) إلى وزن (نيوتن) اضرب في 9.8، وللعكس اقسم على 9.8.'],
    whenBookFormUsed: 'لحساب وزن الجسم بمعلومية كتلته.',
    whenEasyFormUsed: 'لاستخراج الكتلة من الوزن.',
    verbalStatement: 'وزن الجسم يساوي حاصل ضرب كتلته في عجلة الجاذبية الأرضية.',
    variables: [
      { key: 'W', symbol: 'و', latinSymbol: 'W', name: 'الوزن', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'W = m \\cdot g', rearrangedWords: 'و = ك × د', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{W}{g}', rearrangedWords: 'ك = و ÷ د', rearrangeSteps: ['اقسم الطرفين على د.'] },
      { key: 'g', symbol: 'د', latinSymbol: 'g', name: 'عجلة الجاذبية', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'g = \\frac{W}{m}', rearrangedWords: 'د = و ÷ ك', rearrangeSteps: ['اقسم الطرفين على ك.'] },
    ],
    whenToUse: ['عندما يطلب وزن جسم بالنيوتن أو يذكر كتلته في قوة الاحتكاك أو الضغط.'],
    example: {
      problem: 'احسب وزن جسم كتلته 3 كجم حيث د = 9.8 م/ث².',
      given: ['ك = 3 كجم', 'د = 9.8 م/ث²'],
      required: 'و',
      simpleSteps: ['3 × 9.8 = 29.4 نيوتن.'],
      detailedSteps: ['و = ك × د = 3 × 9.8 = 29.4 نيوتن.'],
      result: '29.4 نيوتن',
      page: 54,
    },
    commonMistakes: ['الخلط بين الكتلة (بالكيلوجرام) والوزن (بالنيوتن).'],
    solver: {
      solveFor: ['W', 'm'],
      compute: (target, v) => {
        if (target === 'W') {
          const val = v.m * v.g;
          return { value: val, unit: 'نيوتن', formulaLatex: 'W = m \\cdot g', substitutionText: `و = ${fmt(v.m)} × ${fmt(v.g)} = ${fmt(val)} نيوتن`, simpleExplanation: ['نضرب الكتلة في عجلة الجاذبية.'], detailedExplanation: [`و = ${fmt(v.m)} × ${fmt(v.g)} = ${fmt(val)} نيوتن.`] };
        }
        if (v.g === 0) return { error: 'عجلة الجاذبية لا تساوي صفراً.' };
        const val = v.W / v.g;
        return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{W}{g}', substitutionText: `ك = ${fmt(v.W)} ÷ ${fmt(v.g)} = ${fmt(val)} كجم`, simpleExplanation: ['نقسم الوزن على عجلة الجاذبية.'], detailedExplanation: [`ك = ${fmt(v.W)} ÷ ${fmt(v.g)} = ${fmt(val)} كجم.`] };
      },
    },
  },
  {
    id: 'friction-law',
    unitId: 'unit-2',
    lessonId: 'u2-l5',
    title: 'قانون قوة الاحتكاك ومعامل الاحتكاك',
    page: 56,
    important: true,
    bookFormulaLatex: '\\mu_k = \\frac{F_f}{N} \\quad \\Rightarrow \\quad F_f = \\mu_k \\cdot N',
    bookFormulaText: 'م_ح = ق_ح ÷ ق_ر  ←  ق_ح = م_ح × ق_ر',
    bookFormulaNote: 'من ص 56: العلاقة (11) — معامل الاحتكاك بدون وحدة قياس.',
    easyFormulaLatex: 'F_f = \\mu_k \\cdot m \\cdot g \\quad (\\text{على سطح أفقي})',
    easyFormulaText: 'على سطح أفقي: قوة الاحتكاك = معامل الاحتكاك × الكتلة × 9.8',
    howToSimplify: ['على السطح الأفقي تتساوى القوة العمودية مع الوزن (ق_ر = و = ك×د)، فنعوضها مباشرة في قانون الاحتكاك.'],
    whenBookFormUsed: 'عند وجود القوة العمودية (ق_ر) مباشرة أو على سطح مائل.',
    whenEasyFormUsed: 'على سطح أفقي عندما تُعطى الكتلة (ك) ومعامل الاحتكاك (م_ح).',
    verbalStatement: 'معامل الاحتكاك يساوي النسبة بين قوة الاحتكاك والقوة العمودية بين السطحين المحتكين.',
    variables: [
      { key: 'Ff', symbol: 'ق_ح', latinSymbol: 'F_f', name: 'قوة الاحتكاك', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_f = \\mu_k \\cdot N', rearrangedWords: 'ق_ح = م_ح × ق_ر', rearrangeSteps: ['اضرب الطرفين في ق_ر.'] },
      { key: 'mu', symbol: 'م_ح', latinSymbol: 'μₖ', name: 'معامل الاحتكاك الحركي', unit: 'بدون وحدة', unitType: 'unitless', rearrangedLatex: '\\mu_k = \\frac{F_f}{N}', rearrangedWords: 'م_ح = ق_ح ÷ ق_ر', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'N', symbol: 'ق_ر', latinSymbol: 'N', name: 'القوة العمودية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'N = \\frac{F_f}{\\mu_k}', rearrangedWords: 'ق_ر = ق_ح ÷ م_ح', rearrangeSteps: ['اقسم الطرفين على م_ح.'] },
    ],
    whenToUse: ['عند حركة جسم على سطح خشن بوجود احتكاك.'],
    example: {
      problem: 'جسم كتلته 40 كجم على أرض أفقية خشنة (م_ح = 0.25). احسب قوة الاحتكاك.',
      given: ['ك = 40 كجم', 'م_ح = 0.25', 'د = 9.8 م/ث²'],
      required: 'ق_ح',
      simpleSteps: ['الوزن = 40×9.8 = 392 نيوتن. الاحتكاك = ربع الوزن = 98 نيوتن.'],
      detailedSteps: ['ق_ر = 40 × 9.8 = 392 نيوتن.', 'ق_ح = 0.25 × 392 = 98 نيوتن.'],
      result: '98 نيوتن',
      page: 57,
    },
    commonMistakes: ['كتابة وحدة قياس لمعامل الاحتكاك (ليس له وحدة!).', 'إهمال ضرب الكتلة في عجلة الجاذبية 9.8.'],
    solver: {
      solveFor: ['Ff', 'mu', 'N'],
      compute: (target, v) => {
        if (target === 'Ff') {
          const val = v.mu * v.N;
          return { value: val, unit: 'نيوتن', formulaLatex: 'F_f = \\mu_k N', substitutionText: `ق_ح = ${fmt(v.mu)} × ${fmt(v.N)} = ${fmt(val)} نيوتن`, simpleExplanation: ['نضرب معامل الاحتكاك في القوة العمودية.'], detailedExplanation: [`ق_ح = ${fmt(v.mu)} × ${fmt(v.N)} = ${fmt(val)} نيوتن.`] };
        }
        if (target === 'mu') {
          if (v.N === 0) return { error: 'القوة العمودية لا تساوي صفراً.' };
          const val = v.Ff / v.N;
          return { value: val, unit: 'بدون وحدة', formulaLatex: '\\mu_k = \\frac{F_f}{N}', substitutionText: `م_ح = ${fmt(v.Ff)} ÷ ${fmt(v.N)} = ${fmt(val)}`, simpleExplanation: ['نقسم قوة الاحتكاك على القوة العمودية.'], detailedExplanation: [`م_ح = ${fmt(val)} (بدون وحدة).`] };
        }
        if (v.mu === 0) return { error: 'معامل الاحتكاك لا يساوي صفراً.' };
        const val = v.Ff / v.mu;
        return { value: val, unit: 'نيوتن', formulaLatex: 'N = \\frac{F_f}{\\mu_k}', substitutionText: `ق_ر = ${fmt(v.Ff)} ÷ ${fmt(v.mu)} = ${fmt(val)} نيوتن`, simpleExplanation: ['نقسم قوة الاحتكاك على معامل الاحتكاك.'], detailedExplanation: [`ق_ر = ${fmt(val)} نيوتن.`] };
      },
    },
  },

  // ============ UNIT 3 ============
  {
    id: 'hookes-law',
    unitId: 'unit-3',
    lessonId: 'u3-l2',
    title: 'قانون هوك للمرونة',
    page: 68,
    important: true,
    bookFormulaLatex: 'F = k \\cdot \\Delta L',
    bookFormulaText: 'ق = هـ × Δل',
    bookFormulaNote: 'من ص 68: ينطبق فقط في حدود مرونة النابض.',
    easyFormulaLatex: '\\Delta L = \\frac{F}{k} \\quad , \\quad k = \\frac{F}{\\Delta L}',
    easyFormulaText: 'الاستطالة = القوة ÷ ثابت هوك ، ثابت هوك = القوة ÷ الاستطالة',
    howToSimplify: ['مثلث هوك: القوة (ق) بالأعلى، ثابت هوك (هـ) والاستطالة (Δل) بالأسفل.'],
    whenBookFormUsed: 'لحساب قوة الشد المؤثرة على زنبرك.',
    whenEasyFormUsed: 'لحساب مقدار الاستطالة أو ثابت الزنبرك مباشرة.',
    verbalStatement: 'يتناسب مقدار الاستطالة في طول زنبرك تناسباً طردياً مع قوة الشد المؤثرة عليه في حدود مرونته.',
    variables: [
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'قوة الشد', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = k \\Delta L', rearrangedWords: 'ق = هـ × Δل', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'k', symbol: 'هـ', latinSymbol: 'k', name: 'ثابت هوك', unit: 'نيوتن/م', unitType: 'springConstant', rearrangedLatex: 'k = \\frac{F}{\\Delta L}', rearrangedWords: 'هـ = ق ÷ Δل', rearrangeSteps: ['اقسم الطرفين على Δل.'] },
      { key: 'dL', symbol: 'Δل', latinSymbol: 'ΔL', name: 'مقدار الاستطالة', unit: 'م', unitType: 'length', rearrangedLatex: '\\Delta L = \\frac{F}{k}', rearrangedWords: 'Δل = ق ÷ هـ', rearrangeSteps: ['اقسم الطرفين على هـ.'] },
    ],
    whenToUse: ['في مسائل الزنبرك/النابض قبل تجاوز حد المرونة.'],
    example: {
      problem: 'احسب الاستطالة في زنبرك ثابت هوك له 2000 نيوتن/م عند شدّه بقوة 4 نيوتن.',
      given: ['ق = 4 نيوتن', 'هـ = 2000 نيوتن/م'],
      required: 'Δل',
      simpleSteps: ['Δل = 4 ÷ 2000 = 0.002 متر (2 مم).'],
      detailedSteps: ['من قانون هوك: 4 = 2000 × Δل ← Δل = 4 ÷ 2000 = 0.002 م.'],
      result: '0.002 م',
      page: 68,
    },
    commonMistakes: ['تعويض الطول الكلي للنابض بدلاً من مقدار الاستطالة (Δل = ل₂ − ل₁).'],
    solver: {
      solveFor: ['F', 'k', 'dL'],
      compute: (target, v) => {
        if (target === 'F') {
          const val = v.k * v.dL;
          return { value: val, unit: 'نيوتن', formulaLatex: 'F = k \\Delta L', substitutionText: `ق = ${fmt(v.k)} × ${fmt(v.dL)} = ${fmt(val)} نيوتن`, simpleExplanation: ['نضرب ثابت هوك في الاستطالة.'], detailedExplanation: [`ق = ${fmt(val)} نيوتن.`] };
        }
        if (target === 'dL') {
          if (v.k === 0) return { error: 'ثابت هوك لا يساوي صفراً.' };
          const val = v.F / v.k;
          return { value: val, unit: 'م', formulaLatex: '\\Delta L = \\frac{F}{k}', substitutionText: `Δل = ${fmt(v.F)} ÷ ${fmt(v.k)} = ${fmt(val)} م`, simpleExplanation: ['نقسم القوة على ثابت هوك.'], detailedExplanation: [`Δل = ${fmt(val)} م.`] };
        }
        if (v.dL === 0) return { error: 'الاستطالة لا تساوي صفراً.' };
        const val = v.F / v.dL;
        return { value: val, unit: 'نيوتن/م', formulaLatex: 'k = \\frac{F}{\\Delta L}', substitutionText: `هـ = ${fmt(v.F)} ÷ ${fmt(v.dL)} = ${fmt(val)} نيوتن/م`, simpleExplanation: ['نقسم القوة على الاستطالة.'], detailedExplanation: [`هـ = ${fmt(val)} نيوتن/م.`] };
      },
    },
  },
  {
    id: 'stress-law',
    unitId: 'unit-3',
    lessonId: 'u3-l2',
    title: 'الإجهاد الطولي (والضغط)',
    page: 70,
    bookFormulaLatex: '\\text{Stress} = \\frac{F}{A}',
    bookFormulaText: 'الإجهاد = ق ÷ س',
    bookFormulaNote: 'من ص 70: يقاس بوحدة نيوتن/م² وتسمى الباسكال.',
    easyFormulaLatex: 'F = \\text{Stress} \\cdot A \\quad , \\quad A = \\frac{F}{\\text{Stress}}',
    easyFormulaText: 'القوة = الإجهاد × مساحة المقطع',
    howToSimplify: ['بنفس فكرة المثلث: القوة بالأعلى، الإجهاد والمساحة بالأسفل.'],
    whenBookFormUsed: 'لحساب إجهاد الشد أو الانضغاط على سلك أو عمود.',
    whenEasyFormUsed: 'لحساب أقصى قوة أو مساحة مقطع مطلوبة.',
    verbalStatement: 'الإجهاد يساوي حاصل قسمة القوة المؤثرة على مساحة مقطع الجسم.',
    variables: [
      { key: 'stress', symbol: 'الإجهاد', latinSymbol: 'σ', name: 'الإجهاد', unit: 'باسكال', unitType: 'pressure', rearrangedLatex: '\\sigma = \\frac{F}{A}', rearrangedWords: 'الإجهاد = ق ÷ س', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\sigma \\cdot A', rearrangedWords: 'ق = الإجهاد × س', rearrangeSteps: ['اضرب في س.'] },
      { key: 'A', symbol: 'س', latinSymbol: 'A', name: 'مساحة المقطع', unit: 'م²', unitType: 'area', rearrangedLatex: 'A = \\frac{F}{\\sigma}', rearrangedWords: 'س = ق ÷ الإجهاد', rearrangeSteps: ['اقسم ق على الإجهاد.'] },
    ],
    whenToUse: ['في مسائل شد الأسلاك وأحمال الأعمدة.'],
    example: {
      problem: 'خزان كتلته 200 كجم على عمود مساحة مقطعه 2 م² (د = 10 م/ث²). احسب إجهاد الانضغاط.',
      given: ['ك = 200 كجم', 'س = 2 م²', 'د = 10 م/ث²'],
      required: 'الإجهاد',
      simpleSteps: ['الوزن = 2000 نيوتن. نقسم على 2 م² ← 1000 باسكال.'],
      detailedSteps: ['الإجهاد = (ك × د) ÷ س = (200 × 10) ÷ 2 = 10³ باسكال.'],
      result: '1000 باسكال',
      page: 71,
    },
    commonMistakes: ['نسيان تحويل سم² إلى م² بالضرب في 10⁻⁴.'],
  },
  {
    id: 'strain-law',
    unitId: 'unit-3',
    lessonId: 'u3-l2',
    title: 'الانفعال الطولي',
    page: 72,
    bookFormulaLatex: '\\text{Strain} = \\frac{\\Delta L}{L}',
    bookFormulaText: 'الانفعال = Δل ÷ ل',
    bookFormulaNote: 'من ص 72: ليس له وحدة قياس لأنه نسبة بين طولين.',
    easyFormulaLatex: '\\Delta L = \\text{Strain} \\cdot L',
    easyFormulaText: 'الاستطالة = الانفعال × الطول الأصلي',
    howToSimplify: ['اضرب الطرفين في الطول الأصلي (ل) لإيجاد مقدار الاستطالة.'],
    whenBookFormUsed: 'لحساب الانفعال من الاستطالة والطول الأصلي.',
    whenEasyFormUsed: 'لحساب مقدار الزيادة في الطول من الانفعال.',
    verbalStatement: 'الانفعال الطولي يساوي مقدار الاستطالة في الجسم مقسوماً على طوله الأصلي.',
    variables: [
      { key: 'strain', symbol: 'الانفعال', latinSymbol: 'ε', name: 'الانفعال', unit: 'بدون وحدة', unitType: 'unitless', rearrangedLatex: '\\varepsilon = \\frac{\\Delta L}{L}', rearrangedWords: 'الانفعال = Δل ÷ ل', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'dL', symbol: 'Δل', latinSymbol: 'ΔL', name: 'الاستطالة', unit: 'م', unitType: 'length', rearrangedLatex: '\\Delta L = \\varepsilon \\cdot L', rearrangedWords: 'Δل = الانفعال × ل', rearrangeSteps: ['اضرب في ل.'] },
      { key: 'L', symbol: 'ل', latinSymbol: 'L', name: 'الطول الأصلي', unit: 'م', unitType: 'length', rearrangedLatex: 'L = \\frac{\\Delta L}{\\varepsilon}', rearrangedWords: 'ل = Δل ÷ الانفعال', rearrangeSteps: ['اقسم Δل على الانفعال.'] },
    ],
    whenToUse: ['لحساب التغير النسبي في طول سلك أو قضيب مشدود.'],
    example: {
      problem: 'سلك طوله 120 سم زاد بمقدار 0.6 سم. احسب الانفعال.',
      given: ['ل = 120 سم', 'Δل = 0.6 سم'],
      required: 'الانفعال',
      simpleSteps: ['0.6 ÷ 120 = 0.005 (بدون وحدة).'],
      detailedSteps: ['الانفعال = Δل ÷ ل = 0.6 ÷ 120 = 5×10⁻³.'],
      result: '5×10⁻³ (بدون وحدة)',
      page: 72,
    },
    commonMistakes: ['إضافة وحدة قياس (متر) للانفعال.'],
  },
  {
    id: 'young-modulus',
    unitId: 'unit-3',
    lessonId: 'u3-l2',
    title: 'معامل يونج للمرونة',
    page: 73,
    important: true,
    bookFormulaLatex: 'Y = \\frac{\\text{Stress}}{\\text{Strain}} = \\frac{F \\cdot L}{A \\cdot \\Delta L}',
    bookFormulaText: 'ي = الإجهاد ÷ الانفعال = (ق × ل) ÷ (س × Δل)',
    bookFormulaNote: 'من ص 72–73: يُقاس بوحدة الباسكال (نيوتن/م²).',
    easyFormulaLatex: '\\Delta L = \\frac{F \\cdot L}{A \\cdot Y} \\quad , \\quad F = \\frac{Y \\cdot A \\cdot \\Delta L}{L}',
    easyFormulaText: 'الاستطالة = (ق × ل) ÷ (س × ي) ، القوة = (ي × س × Δل) ÷ ل',
    howToSimplify: ['بتطبيق الضرب التبادلي على (ي = ق×ل ÷ س×Δل): بدل بين المجهول المطلوب ومكانه في الكسر!'],
    whenBookFormUsed: 'لحساب معامل يونج لمادة سلك.',
    whenEasyFormUsed: 'لحساب قوة الشد أو مقدار الاستطالة مباشرة.',
    verbalStatement: 'معامل يونج هو النسبة بين الإجهاد المؤثر على الجسم والانفعال الناتج عنه في مرحلة المرونة التامة.',
    variables: [
      { key: 'Y', symbol: 'ي', latinSymbol: 'Y', name: 'معامل يونج', unit: 'باسكال', unitType: 'pressure', rearrangedLatex: 'Y = \\frac{F \\cdot L}{A \\cdot \\Delta L}', rearrangedWords: 'ي = (ق × ل) ÷ (س × Δل)', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'قوة الشد', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\frac{Y \\cdot A \\cdot \\Delta L}{L}', rearrangedWords: 'ق = (ي × س × Δل) ÷ ل', rearrangeSteps: ['اضرب في س×Δل واقسم على ل.'] },
      { key: 'dL', symbol: 'Δل', latinSymbol: 'ΔL', name: 'الاستطالة', unit: 'م', unitType: 'length', rearrangedLatex: '\\Delta L = \\frac{F \\cdot L}{A \\cdot Y}', rearrangedWords: 'Δل = (ق × ل) ÷ (س × ي)', rearrangeSteps: ['بدل بين ي و Δل.'] },
    ],
    whenToUse: ['في مسائل مرونة الأسلاك المعدنية التي تذكر معامل يونج.'],
    example: {
      problem: 'سلك مساحته 0.2 سم² وطوله 60 سم وزاد 0.5 سم، معامل يونج = 1.2×10¹⁰ نيوتن/م². احسب قوة الشد.',
      given: ['س = 2×10⁻⁵ م²', 'ل = 0.6 م', 'Δل = 0.005 م', 'ي = 1.2×10¹⁰ باسكال'],
      required: 'ق',
      simpleSteps: ['ق = (ي × س × Δل) ÷ ل = (1.2×10¹⁰ × 2×10⁻⁵ × 0.005) ÷ 0.6 = 2000 نيوتن.'],
      detailedSteps: ['ق = (1.2×10¹⁰ × 2×10⁻⁵ × 5×10⁻³) ÷ 0.6 = 1200 ÷ 0.6 = 2000 نيوتن.'],
      result: '2000 نيوتن',
      page: 84,
    },
    commonMistakes: ['عدم توحيد وحدات المساحة (سم² → م²) والطول (سم → م).'],
  },
  {
    id: 'surface-tension',
    unitId: 'unit-3',
    lessonId: 'u3-l3',
    title: 'معامل التوتر السطحي (الأنابيب الشعرية)',
    page: 76,
    bookFormulaLatex: '\\gamma = \\frac{h \\cdot r \\cdot \\rho \\cdot g}{2 \\cos\\theta}',
    bookFormulaText: 'γ = (ل × نق × ث × د) ÷ (2 × جتا θ)',
    bookFormulaNote: 'من ص 76: الوحدة في الكتاب كجم/ث² (= نيوتن/م).',
    easyFormulaLatex: 'h = \\frac{2 \\gamma \\cos\\theta}{r \\cdot \\rho \\cdot g}',
    easyFormulaText: 'ارتفاع السائل = (2 × γ × جتا θ) ÷ (نق × ث × د)',
    howToSimplify: ['عندما تكون زاوية الالتصاق θ = 0° (كالماء النقي والزجاج) فإن جتا 0° = 1 وتختفي من المعادلة.'],
    whenBookFormUsed: 'لحساب معامل التوتر السطحي للسائل.',
    whenEasyFormUsed: 'لحساب ارتفاع السائل في الأنبوبة الشعرية.',
    verbalStatement: 'معامل التوتر السطحي يتناسب طردياً مع ارتفاع السائل ونصف قطر الأنبوبة وكثافته وعجلة الجاذبية مقسوماً على ضعف جيب تمام زاوية الالتصاق.',
    variables: [
      { key: 'gamma', symbol: 'γ', latinSymbol: 'γ', name: 'معامل التوتر السطحي', unit: 'كجم/ث²', unitType: 'surfaceTension', rearrangedLatex: '\\gamma = \\frac{h r \\rho g}{2\\cos\\theta}', rearrangedWords: 'γ = (ل×نق×ث×د) ÷ (2 جتا θ)', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'h', symbol: 'ل', latinSymbol: 'h', name: 'ارتفاع السائل', unit: 'م', unitType: 'length', rearrangedLatex: 'h = \\frac{2\\gamma\\cos\\theta}{r\\rho g}', rearrangedWords: 'ل = (2γ جتا θ) ÷ (نق×ث×د)', rearrangeSteps: ['اضرب في 2 جتا θ واقسم على نق×ث×د.'] },
    ],
    whenToUse: ['في مسائل ارتفاع السوائل داخل الأنابيب الشعرية الدقيقة.'],
    example: {
      problem: 'يرتفع الماء 20 سم في أنبوبة نصف قطرها 0.01 سم (ث=1000، د=10، θ=0°). احسب γ.',
      given: ['ل = 0.2 م', 'نق = 10⁻⁴ م', 'ث = 1000', 'د = 10'],
      required: 'γ',
      simpleSteps: ['(0.2 × 0.0001 × 1000 × 10) ÷ 2 = 0.1 كجم/ث².'],
      detailedSteps: ['γ = (0.2 × 10⁻⁴ × 10³ × 10) ÷ (2 × 1) = 0.1 نيوتن/م.'],
      result: '0.1 كجم/ث² (نيوتن/م)',
      page: 76,
    },
    commonMistakes: ['تعويض القطر بدلاً من نصف القطر (نق).'],
  },
  {
    id: 'liquid-pressure',
    unitId: 'unit-3',
    lessonId: 'u3-l4',
    title: 'قانون الضغط في السوائل',
    page: 77,
    important: true,
    bookFormulaLatex: 'P = h \\cdot \\rho \\cdot g',
    bookFormulaText: 'ض = ل × ث × د',
    bookFormulaNote: 'من ص 77: ضغط السائل يزداد بزيادة العمق (ل).',
    easyFormulaLatex: 'h = \\frac{P}{\\rho \\cdot g} \\quad , \\quad \\rho = \\frac{P}{h \\cdot g}',
    easyFormulaText: 'العمق = الضغط ÷ (الكثافة × الجاذبية)',
    howToSimplify: ['اضغط/اقسم الضغط دائماً على حاصل ضرب الكميتين الأخريين!'],
    whenBookFormUsed: 'لحساب ضغط السائل عند عمق معلوم.',
    whenEasyFormUsed: 'لحساب العمق أو كثافة السائل من الضغط.',
    verbalStatement: 'ضغط السائل عند نقطة في باطنه يساوي حاصل ضرب عمق النقطة في كثافة السائل في عجلة الجاذبية الأرضية.',
    variables: [
      { key: 'P', symbol: 'ض', latinSymbol: 'P', name: 'ضغط السائل', unit: 'باسكال', unitType: 'pressure', rearrangedLatex: 'P = h \\rho g', rearrangedWords: 'ض = ل × ث × د', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'h', symbol: 'ل', latinSymbol: 'h', name: 'العمق', unit: 'م', unitType: 'length', rearrangedLatex: 'h = \\frac{P}{\\rho g}', rearrangedWords: 'ل = ض ÷ (ث × د)', rearrangeSteps: ['اقسم الطرفين على (ث × د).'] },
      { key: 'rho', symbol: 'ث', latinSymbol: 'ρ', name: 'كثافة السائل', unit: 'كجم/م³', unitType: 'density', rearrangedLatex: '\\rho = \\frac{P}{h g}', rearrangedWords: 'ث = ض ÷ (ل × د)', rearrangeSteps: ['اقسم الطرفين على (ل × د).'] },
      { key: 'g', symbol: 'د', latinSymbol: 'g', name: 'عجلة الجاذبية', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'g = 9.8 \\text{ m/s}^2', rearrangedWords: 'د = 9.8 أو 10 م/ث²', rearrangeSteps: ['ثابت الجاذبية.'] },
    ],
    whenToUse: ['لحساب ضغط الماء أو أي سائل على جسم مغمور على عمق معين.'],
    example: {
      problem: 'سباح على عمق 3 م تحت ماء البحر (ث = 1200 كجم/م³ ، د = 10 م/ث²). احسب ضغط الماء عليه.',
      given: ['ل = 3 م', 'ث = 1200 كجم/م³', 'د = 10 م/ث²'],
      required: 'ض',
      simpleSteps: ['اضرب الأرقام الثلاثة: 3 × 1200 × 10 = 36000 باسكال.'],
      detailedSteps: ['ض = ل × ث × د = 3 × 1200 × 10 = 36000 باسكال.'],
      result: '36000 باسكال',
      page: 78,
    },
    commonMistakes: ['استخدام الارتفاع من القاع بدلاً من العمق من سطح السائل.'],
    solver: {
      solveFor: ['P', 'h', 'rho'],
      compute: (target, v) => {
        if (target === 'P') {
          const val = v.h * v.rho * v.g;
          return { value: val, unit: 'باسكال', formulaLatex: 'P = h\\rho g', substitutionText: `ض = ${fmt(v.h)} × ${fmt(v.rho)} × ${fmt(v.g)} = ${fmt(val)} باسكال`, simpleExplanation: ['نضرب العمق في الكثافة في الجاذبية.'], detailedExplanation: [`ض = ${fmt(val)} باسكال.`] };
        }
        if (target === 'h') {
          if (v.rho * v.g === 0) return { error: 'الكثافة والجاذبية لا تساويان صفراً.' };
          const val = v.P / (v.rho * v.g);
          return { value: val, unit: 'م', formulaLatex: 'h = \\frac{P}{\\rho g}', substitutionText: `ل = ${fmt(v.P)} ÷ (${fmt(v.rho)}×${fmt(v.g)}) = ${fmt(val)} م`, simpleExplanation: ['نقسم الضغط على (الكثافة × الجاذبية).'], detailedExplanation: [`ل = ${fmt(val)} م.`] };
        }
        if (v.h * v.g === 0) return { error: 'العمق والجاذبية لا يساويان صفراً.' };
        const val = v.P / (v.h * v.g);
        return { value: val, unit: 'كجم/م³', formulaLatex: '\\rho = \\frac{P}{hg}', substitutionText: `ث = ${fmt(v.P)} ÷ (${fmt(v.h)}×${fmt(v.g)}) = ${fmt(val)} كجم/م³`, simpleExplanation: ['نقسم الضغط على (العمق × الجاذبية).'], detailedExplanation: [`ث = ${fmt(val)} كجم/م³.`] };
      },
    },
  },
  {
    id: 'buoyancy-force',
    unitId: 'unit-3',
    lessonId: 'u3-l4',
    title: 'قوة دفع السائل (قاعدة أرشميدس)',
    page: 82,
    important: true,
    bookFormulaLatex: 'F_B = V \\cdot \\rho \\cdot g = m \\cdot g',
    bookFormulaText: 'قوة الدفع = ح × ث × د = ك × د = وزن السائل المزاح',
    bookFormulaNote: 'من ص 82: للجسم الطافي تكون قوة الدفع مساوية لوزن الجسم نفسه.',
    easyFormulaLatex: 'V = \\frac{F_B}{\\rho \\cdot g}',
    easyFormulaText: 'حجم السائل المزاح = قوة الدفع ÷ (كثافة السائل × الجاذبية)',
    howToSimplify: ['احفظها: قوة الدفع = (حجم الجزء المغمور) × (كثافة السائل) × (9.8).'],
    whenBookFormUsed: 'لحساب قوة الدفع للأعلى على جسم مغمور كلياً أو جزئياً.',
    whenEasyFormUsed: 'لحساب حجم الجزء المغمور من قوة الدفع.',
    verbalStatement: 'قوة دفع السائل للجسم المغمور تساوي وزن السائل الذي يزيحه ذلك الجسم.',
    variables: [
      { key: 'Fb', symbol: 'ق_دفع', latinSymbol: 'F_B', name: 'قوة الدفع', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_B = V \\rho g', rearrangedWords: 'ق_دفع = ح × ث × د', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'V', symbol: 'ح', latinSymbol: 'V', name: 'حجم السائل المزاح', unit: 'م³', unitType: 'volume', rearrangedLatex: 'V = \\frac{F_B}{\\rho g}', rearrangedWords: 'ح = ق_دفع ÷ (ث×د)', rearrangeSteps: ['اقسم الطرفين على ث×د.'] },
      { key: 'rho', symbol: 'ث', latinSymbol: 'ρ', name: 'كثافة السائل', unit: 'كجم/م³', unitType: 'density', rearrangedLatex: '\\rho = \\frac{F_B}{V g}', rearrangedWords: 'ث = ق_دفع ÷ (ح×د)', rearrangeSteps: ['اقسم الطرفين على ح×د.'] },
    ],
    whenToUse: ['في مسائل الطفو والغمر داخل السوائل والبالونات في الهواء.'],
    example: {
      problem: 'مكعب حجمه 0.05 م³ غُمر كلياً في ماء كثافته 1000 كجم/م³ (د = 9.8). احسب قوة الدفع.',
      given: ['ح = 0.05 م³', 'ث = 1000 كجم/م³', 'د = 9.8 م/ث²'],
      required: 'قوة الدفع',
      simpleSteps: ['0.05 × 1000 = 50، ثم 50 × 9.8 = 490 نيوتن.'],
      detailedSteps: ['قوة الدفع = ح × ث × د = 0.05 × 1000 × 9.8 = 490 نيوتن.'],
      result: '490 نيوتن',
      page: 82,
    },
    commonMistakes: ['تعويض كثافة الجسم بدلاً من كثافة السائل!'],
  },

  // ============ UNIT 4 ============
  {
    id: 'work-angle',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'قانون الشغل الميكانيكي (الأفقي والمائل)',
    page: 88,
    important: true,
    bookFormulaLatex: 'W = F \\cdot d \\cdot \\cos\\theta',
    bookFormulaText: 'شغ = ق × ف × جتا هـ',
    bookFormulaNote: 'من ص 86 و88: عندما تكون القوة في اتجاه الإزاحة (هـ = 0°) يصبح الشغل شغ = ق × ف.',
    easyFormulaLatex: 'W = F \\cdot d \\; (\\theta=0^\\circ) \\quad , \\quad F = \\frac{W}{d \\cos\\theta}',
    easyFormulaText: 'إذا كانت القوة أفقية تماماً: الشغل = القوة × المسافة فقط',
    howToSimplify: ['لأن جتا 0° = 1 تختفي الجتا في الحالة الأفقية؛ ولأن جتا 90° = 0 ينعدم الشغل إذا كانت القوة عمودية.'],
    whenBookFormUsed: 'عندما تميل القوة بزاوية هـ عن اتجاه الإزاحة.',
    whenEasyFormUsed: 'عندما تكون القوة في نفس خط واتجاه الإزاحة.',
    verbalStatement: 'الشغل يساوي حاصل الضرب القياسي للقوة في الإزاحة، أي القوة في الإزاحة في جيب تمام الزاوية بينهما.',
    variables: [
      { key: 'W', symbol: 'شغ', latinSymbol: 'W', name: 'الشغل', unit: 'جول', unitType: 'energy', rearrangedLatex: 'W = F d \\cos\\theta', rearrangedWords: 'شغ = ق × ف × جتا هـ', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\frac{W}{d\\cos\\theta}', rearrangedWords: 'ق = شغ ÷ (ف×جتا هـ)', rearrangeSteps: ['اقسم الطرفين على (ف×جتا هـ).'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'الإزاحة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\frac{W}{F\\cos\\theta}', rearrangedWords: 'ف = شغ ÷ (ق×جتا هـ)', rearrangeSteps: ['اقسم الطرفين على (ق×جتا هـ).'] },
      { key: 'theta', symbol: 'هـ', latinSymbol: 'θ', name: 'الزاوية', unit: 'درجة', unitType: 'angle', rearrangedLatex: '\\theta = \\cos^{-1}\\left(\\frac{W}{Fd}\\right)', rearrangedWords: 'هـ = معكوس الجتا (شغ ÷ ق×ف)', rearrangeSteps: ['اقسم على (ق×ف) ثم خذ cos⁻¹.'] },
    ],
    whenToUse: ['لحساب الشغل المبذول لتحريك جسم مسافة معينة.'],
    example: {
      problem: 'أثرت قوة 20 نيوتن بزاوية 60° فأزاحت جسماً 2 م. احسب الشغل.',
      given: ['ق = 20 نيوتن', 'ف = 2 م', 'هـ = 60°'],
      required: 'شغ',
      simpleSteps: ['جتا 60° = نص. فنضرب: 20 × 2 × 0.5 = 20 جول.'],
      detailedSteps: ['شغ = 20 × 2 × cos(60°) = 40 × 0.5 = 20 جول.'],
      result: '20 جول',
      page: 88,
    },
    commonMistakes: ['استخدام جا بدلاً من جتا.', 'الظن بأن حمل جسم والسير به أفقياً يبذل شغلاً ضد الجاذبية (الشغل صفر لأن هـ = 90°).'],
    solver: {
      solveFor: ['W', 'F', 'd'],
      compute: (target, v) => {
        const rad = (v.theta * Math.PI) / 180;
        const cosT = Math.cos(rad);
        if (target === 'W') {
          const val = v.F * v.d * cosT;
          return { value: val, unit: 'جول', formulaLatex: 'W = F d \\cos\\theta', substitutionText: `شغ = ${fmt(v.F)} × ${fmt(v.d)} × cos(${fmt(v.theta)}°) = ${fmt(val)} جول`, simpleExplanation: ['نضرب القوة في المسافة في جتا الزاوية.'], detailedExplanation: [`cos(${fmt(v.theta)}°) = ${fmt(cosT)}`, `شغ = ${fmt(val)} جول.`] };
        }
        if (target === 'F') {
          if (v.d * cosT === 0) return { error: 'المقام يساوي صفراً (تحقق من المسافة والزاوية 90°).' };
          const val = v.W / (v.d * cosT);
          return { value: val, unit: 'نيوتن', formulaLatex: 'F = \\frac{W}{d\\cos\\theta}', substitutionText: `ق = ${fmt(v.W)} ÷ (${fmt(v.d)}×${fmt(cosT)}) = ${fmt(val)} نيوتن`, simpleExplanation: ['نقسم الشغل على (المسافة × جتا الزاوية).'], detailedExplanation: [`ق = ${fmt(val)} نيوتن.`] };
        }
        if (v.F * cosT === 0) return { error: 'المقام يساوي صفراً.' };
        const val = v.W / (v.F * cosT);
        return { value: val, unit: 'م', formulaLatex: 'd = \\frac{W}{F\\cos\\theta}', substitutionText: `ف = ${fmt(v.W)} ÷ (${fmt(v.F)}×${fmt(cosT)}) = ${fmt(val)} م`, simpleExplanation: ['نقسم الشغل على (القوة × جتا الزاوية).'], detailedExplanation: [`ف = ${fmt(val)} م.`] };
      },
    },
  },
  {
    id: 'work-friction',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'شغل قوة الاحتكاك',
    page: 89,
    bookFormulaLatex: 'W_f = -F_f \\cdot d',
    bookFormulaText: 'شغ_ح = −ق_ح × ف',
    bookFormulaNote: 'من ص 89: دائماً سالب لأن الزاوية بين الاحتكاك والإزاحة 180° (جتا 180° = −1).',
    easyFormulaLatex: '|W_f| = F_f \\cdot d',
    easyFormulaText: 'مقدار الشغل اللازم للتغلب على الاحتكاك = قوة الاحتكاك × المسافة',
    howToSimplify: ['تذكر فقط وضع الإشارة السالبة لشغل قوة الاحتكاك نفسه.'],
    whenBookFormUsed: 'عند طلب الشغل الذي تبذله قوة الاحتكاك.',
    whenEasyFormUsed: 'عند طلب الشغل المبذول للتغلب على الاحتكاك.',
    verbalStatement: 'شغل قوة الاحتكاك يساوي سالب حاصل ضرب قوة الاحتكاك في الإزاحة.',
    variables: [
      { key: 'Wf', symbol: 'شغ_ح', latinSymbol: 'W_f', name: 'شغل الاحتكاك', unit: 'جول', unitType: 'energy', rearrangedLatex: 'W_f = -F_f \\cdot d', rearrangedWords: 'شغ_ح = −ق_ح × ف', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'Ff', symbol: 'ق_ح', latinSymbol: 'F_f', name: 'قوة الاحتكاك', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F_f = \\frac{|W_f|}{d}', rearrangedWords: 'ق_ح = |شغ_ح| ÷ ف', rearrangeSteps: ['اقسم على ف.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\frac{|W_f|}{F_f}', rearrangedWords: 'ف = |شغ_ح| ÷ ق_ح', rearrangeSteps: ['اقسم على ق_ح.'] },
    ],
    whenToUse: ['عند تحريك جسم على سطح أفقي خشن.'],
    example: {
      problem: 'قطعة خشب قوة احتكاكها 6 نيوتن حُرّكت مسافة 20 م. احسب الشغل المبذول ضد الاحتكاك.',
      given: ['ق_ح = 6 نيوتن', 'ف = 20 م'],
      required: 'الشغل',
      simpleSteps: ['6 × 20 = 120 جول (وشغل الاحتكاك نفسه −120 جول).'],
      detailedSteps: ['شغ = 6 × 20 = 120 جول.'],
      result: '120 جول',
      page: 89,
    },
    commonMistakes: ['إهمال معنى الإشارة السالبة (تدل على أن الاحتكاك يقاوم الحركة).'],
  },
  {
    id: 'work-gravity',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'شغل قوة الجاذبية الأرضية',
    page: 90,
    bookFormulaLatex: 'W_g = \\pm m \\cdot g \\cdot d',
    bookFormulaText: 'شغ_ج = ± ك × د × ف',
    bookFormulaNote: 'من ص 90: موجب عند السقوط لأسفل، وسالب عند الرفع لأعلى.',
    easyFormulaLatex: 'W_g = W_{\\text{weight}} \\cdot h',
    easyFormulaText: 'الشغل = الوزن × الارتفاع الرأسي',
    howToSimplify: ['اضرب كتلة الجسم في 9.8 (لتحصل على الوزن) ثم في الارتفاع الرأسي.'],
    whenBookFormUsed: 'عند معرفة الكتلة والارتفاع وعجلة الجاذبية.',
    whenEasyFormUsed: 'عند معرفة وزن الجسم مباشرة.',
    verbalStatement: 'شغل قوة الجاذبية يساوي حاصل ضرب وزن الجسم في الإزاحة الرأسية.',
    variables: [
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{W_g}{g d}', rearrangedWords: 'ك = شغ ÷ (د×ف)', rearrangeSteps: ['اقسم على د×ف.'] },
      { key: 'g', symbol: 'د', latinSymbol: 'g', name: 'عجلة الجاذبية', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'g = 9.8', rearrangedWords: 'د = 9.8 م/ث²', rearrangeSteps: ['ثابت.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'h', name: 'الارتفاع الرأسي', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\frac{W_g}{m g}', rearrangedWords: 'ف = شغ ÷ (ك×د)', rearrangeSteps: ['اقسم على ك×د.'] },
    ],
    whenToUse: ['عند رفع جسم رأسياً لأعلى أو سقوطه لأسفل.'],
    example: {
      problem: 'احسب الشغل اللازم لرفع كتلة 4 كجم إلى ارتفاع 2 م بسرعة ثابتة.',
      given: ['ك = 4 كجم', 'ف = 2 م', 'د = 9.8 م/ث²'],
      required: 'شغ',
      simpleSteps: ['4 × 9.8 × 2 = 78.4 جول.'],
      detailedSteps: ['شغ = ك × د × ف = 4 × 9.8 × 2 = 78.4 جول.'],
      result: '78.4 جول',
      page: 90,
    },
    commonMistakes: ['استخدام المسافة المائلة بدلاً من الارتفاع الرأسي.'],
  },
  {
    id: 'work-spring',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'شغل قوة المرونة (النابض)',
    page: 92,
    bookFormulaLatex: 'W_e = \\frac{1}{2} k (\\Delta L)^2',
    bookFormulaText: 'شغ_ر = ½ هـ (Δل)²',
    bookFormulaNote: 'من ص 92: ويمثل مساحة المثلث تحت منحنى (القوة − الاستطالة).',
    easyFormulaLatex: 'W_e = \\frac{1}{2} F \\cdot \\Delta L',
    easyFormulaText: 'شغل المرونة = نصف × القوة × الاستطالة',
    howToSimplify: ['عندما تُعطى القوة (ق) مباشرة دون ثابت هوك، نستخدم ½ ق × Δل لأن ق = هـ × Δل.'],
    whenBookFormUsed: 'عند معرفة ثابت هوك (هـ) ومقدار الاستطالة (Δل).',
    whenEasyFormUsed: 'عند معرفة قوة الشد (ق) والاستطالة (Δل).',
    verbalStatement: 'شغل قوة المرونة لنابض يساوي نصف حاصل ضرب ثابت النابض في مربع الاستطالة.',
    variables: [
      { key: 'We', symbol: 'شغ_ر', latinSymbol: 'W_e', name: 'شغل المرونة', unit: 'جول', unitType: 'energy', rearrangedLatex: 'W_e = \\frac{1}{2}k(\\Delta L)^2', rearrangedWords: 'شغ_ر = ½ هـ (Δل)²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'k', symbol: 'هـ', latinSymbol: 'k', name: 'ثابت النابض', unit: 'نيوتن/م', unitType: 'springConstant', rearrangedLatex: 'k = \\frac{2W_e}{(\\Delta L)^2}', rearrangedWords: 'هـ = 2×شغ_ر ÷ (Δل)²', rearrangeSteps: ['اضرب في 2 واقسم على (Δل)².'] },
      { key: 'dL', symbol: 'Δل', latinSymbol: 'ΔL', name: 'الاستطالة', unit: 'م', unitType: 'length', rearrangedLatex: '\\Delta L = \\sqrt{\\frac{2W_e}{k}}', rearrangedWords: 'Δل = √(2×شغ_ر ÷ هـ)', rearrangeSteps: ['اضرب في 2، اقسم على هـ، ثم خذ الجذر.'] },
    ],
    whenToUse: ['في مسائل شد أو ضغط الزنبركات.'],
    example: {
      problem: 'نابض ثابت هوك له 1000 نيوتن/م زاد طوله 0.25 مم. احسب شغل المرونة.',
      given: ['هـ = 1000 نيوتن/م', 'Δل = 0.25×10⁻³ م'],
      required: 'شغ_ر',
      simpleSteps: ['0.5 × 1000 × (0.00025)² = 3.125×10⁻⁵ جول.'],
      detailedSteps: ['شغ_ر = ½ × 1000 × 6.25×10⁻⁸ = 3.13×10⁻⁵ جول.'],
      result: '3.13×10⁻⁵ جول',
      page: 92,
    },
    commonMistakes: ['نسيان النصف (½) أو نسيان تحويل المليمتر إلى متر قبل التربيع.'],
  },
  {
    id: 'power-basic',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'قانون القدرة',
    page: 93,
    important: true,
    bookFormulaLatex: 'P = \\frac{W}{t}',
    bookFormulaText: 'قد = شغ ÷ ز',
    bookFormulaNote: 'من ص 93: تقاس بالوات (جول/ث)، و1 قدرة حصان ≈ 746 وات.',
    easyFormulaLatex: 'W = P \\cdot t \\quad , \\quad t = \\frac{W}{P}',
    easyFormulaText: 'الشغل = القدرة × الزمن ، الزمن = الشغل ÷ القدرة',
    howToSimplify: ['مثلث القدرة: الشغل (شغ) بالأعلى، والقدرة (قد) والزمن (ز) بالأسفل.'],
    whenBookFormUsed: 'لحساب القدرة من الشغل والزمن.',
    whenEasyFormUsed: 'لحساب الطاقة/الشغل المنجز أو الزمن اللازم.',
    verbalStatement: 'القدرة هي معدل الشغل المبذول بالنسبة للزمن.',
    variables: [
      { key: 'P', symbol: 'قد', latinSymbol: 'P', name: 'القدرة', unit: 'وات', unitType: 'power', rearrangedLatex: 'P = \\frac{W}{t}', rearrangedWords: 'قد = شغ ÷ ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'W', symbol: 'شغ', latinSymbol: 'W', name: 'الشغل', unit: 'جول', unitType: 'energy', rearrangedLatex: 'W = P \\cdot t', rearrangedWords: 'شغ = قد × ز', rearrangeSteps: ['اضرب في ز.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{W}{P}', rearrangedWords: 'ز = شغ ÷ قد', rearrangeSteps: ['بدل موضعي قد و ز.'] },
    ],
    whenToUse: ['عند مقارنة سرعة إنجاز الشغل بين آلتين أو شخصين.'],
    example: {
      problem: 'متسلق كتلته 60 كجم تسلق 10 م في 4 دقائق بسرعة ثابتة. احسب قدرته.',
      given: ['ك = 60 كجم', 'ف = 10 م', 'ز = 4 × 60 = 240 ث', 'د = 9.8'],
      required: 'قد',
      simpleSteps: ['الشغل = 60×9.8×10 = 5880 جول. القدرة = 5880÷240 = 24.5 وات.'],
      detailedSteps: ['قد = (ك×د×ف) ÷ ز = (60×9.8×10) ÷ 240 = 24.5 وات.'],
      result: '24.5 وات',
      page: 94,
    },
    commonMistakes: ['ترك الزمن بالدقائق دون تحويله إلى ثوانٍ!'],
    solver: {
      solveFor: ['P', 'W', 't'],
      compute: (target, v) => {
        if (target === 'P') {
          if (v.t === 0) return { error: 'الزمن لا يساوي صفراً.' };
          const val = v.W / v.t;
          return { value: val, unit: 'وات', formulaLatex: 'P = \\frac{W}{t}', substitutionText: `قد = ${fmt(v.W)} ÷ ${fmt(v.t)} = ${fmt(val)} وات (≈ ${fmt(val / 746)} حصان)`, simpleExplanation: ['نقسم الشغل على الزمن بالثواني.'], detailedExplanation: [`قد = ${fmt(val)} وات، وبالحصان = ${fmt(val)} ÷ 746 ≈ ${fmt(val / 746)} حصان.`] };
        }
        if (target === 'W') {
          const val = v.P * v.t;
          return { value: val, unit: 'جول', formulaLatex: 'W = P \\cdot t', substitutionText: `شغ = ${fmt(v.P)} × ${fmt(v.t)} = ${fmt(val)} جول`, simpleExplanation: ['نضرب القدرة في الزمن.'], detailedExplanation: [`شغ = ${fmt(val)} جول.`] };
        }
        if (v.P === 0) return { error: 'القدرة لا تساوي صفراً.' };
        const val = v.W / v.P;
        return { value: val, unit: 'ث', formulaLatex: 't = \\frac{W}{P}', substitutionText: `ز = ${fmt(v.W)} ÷ ${fmt(v.P)} = ${fmt(val)} ث`, simpleExplanation: ['نقسم الشغل على القدرة.'], detailedExplanation: [`ز = ${fmt(val)} ث.`] };
      },
    },
  },
  {
    id: 'power-velocity',
    unitId: 'unit-4',
    lessonId: 'u4-l1',
    title: 'العلاقة بين القدرة والسرعة',
    page: 93,
    bookFormulaLatex: 'P = F \\cdot v',
    bookFormulaText: 'قد = ق × ع',
    bookFormulaNote: 'من ص 94: تُستخدم فقط عندما يتحرك الجسم بسرعة ثابتة.',
    easyFormulaLatex: 'F = \\frac{P}{v} \\quad , \\quad v = \\frac{P}{F}',
    easyFormulaText: 'القوة = القدرة ÷ السرعة ، السرعة = القدرة ÷ القوة',
    howToSimplify: ['بما أن قد = (ق×ف)/ز و ف/ز = ع، نستبدل (ف/ز) بـ (ع) فتصبح قد = ق × ع.'],
    whenBookFormUsed: 'لحساب قدرة محرك سيارة أو جسم يسير بسرعة منتظمة.',
    whenEasyFormUsed: 'لحساب قوة الدفع أو أقصى سرعة ممكنة.',
    verbalStatement: 'عند ثبوت السرعة تساوي القدرة حاصل ضرب القوة المؤثرة في سرعة الجسم.',
    variables: [
      { key: 'P', symbol: 'قد', latinSymbol: 'P', name: 'القدرة', unit: 'وات', unitType: 'power', rearrangedLatex: 'P = F \\cdot v', rearrangedWords: 'قد = ق × ع', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\frac{P}{v}', rearrangedWords: 'ق = قد ÷ ع', rearrangeSteps: ['اقسم على ع.'] },
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة المنتظمة', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = \\frac{P}{F}', rearrangedWords: 'ع = قد ÷ ق', rearrangeSteps: ['اقسم على ق.'] },
    ],
    whenToUse: ['في مسائل محركات السيارات والمضخات عند السرعة الثابتة.'],
    example: {
      problem: 'سيارة تتحرك بسرعة ثابتة 200 م/ث ضد احتكاك 2500 نيوتن. ما قدرة محركها؟',
      given: ['ع = 200 م/ث', 'ق = 2500 نيوتن'],
      required: 'قد',
      simpleSteps: ['2500 × 200 = 500,000 وات = 500 كيلووات.'],
      detailedSteps: ['قد = ق × ع = 2500 × 200 = 500000 وات = 500 كيلووات.'],
      result: '500 كيلووات',
      page: 95,
    },
    commonMistakes: ['تعويض السرعة بوحدة كم/س دون تحويلها إلى م/ث.'],
  },
  {
    id: 'kinetic-energy',
    unitId: 'unit-4',
    lessonId: 'u4-l2',
    title: 'قانون طاقة الحركة',
    page: 100,
    important: true,
    bookFormulaLatex: 'KE = \\frac{1}{2} m v^2',
    bookFormulaText: 'ط_ح = ½ ك ع²',
    bookFormulaNote: 'من ص 100: الشغل المنجز على جسم من السكون يساوي طاقة حركته.',
    easyFormulaLatex: 'v = \\sqrt{\\frac{2 KE}{m}} \\quad , \\quad m = \\frac{2 KE}{v^2}',
    easyFormulaText: 'السرعة = جذر(2 × طاقة الحركة ÷ الكتلة)',
    howToSimplify: ['لإزالة النصف (½) اضرب طرفي المعادلة في 2 دائماً: 2 ط_ح = ك ع².'],
    whenBookFormUsed: 'لحساب طاقة الحركة بمعلومية الكتلة والسرعة.',
    whenEasyFormUsed: 'لحساب السرعة أو الكتلة مباشرة من طاقة الحركة.',
    verbalStatement: 'طاقة حركة الجسم تساوي نصف حاصل ضرب كتلته في مربع سرعته.',
    variables: [
      { key: 'KE', symbol: 'ط_ح', latinSymbol: 'KE', name: 'طاقة الحركة', unit: 'جول', unitType: 'energy', rearrangedLatex: 'KE = \\frac{1}{2}mv^2', rearrangedWords: 'ط_ح = ½ ك ع²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{2KE}{v^2}', rearrangedWords: 'ك = 2 ط_ح ÷ ع²', rearrangeSteps: ['اضرب في 2 واقسم على ع².'] },
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = \\sqrt{\\frac{2KE}{m}}', rearrangedWords: 'ع = √(2 ط_ح ÷ ك)', rearrangeSteps: ['اضرب في 2، اقسم على ك، ثم خذ الجذر.'] },
    ],
    whenToUse: ['لكل جسم متحرك أو عند تحويل طاقة الوضع إلى حركة.'],
    example: {
      problem: 'جسم كتلته 5 كجم وسرعته 10 م/ث. احسب طاقة حركته.',
      given: ['ك = 5 كجم', 'ع = 10 م/ث'],
      required: 'ط_ح',
      simpleSteps: ['مربع السرعة = 100. نضربه في الكتلة (500)، ثم نأخذ النصف = 250 جول.'],
      detailedSteps: ['ط_ح = ½ × 5 × 10² = ½ × 5 × 100 = 250 جول.'],
      result: '250 جول',
      page: 100,
    },
    commonMistakes: ['تربيع الكتلة مع السرعة.', 'نسيان أخذ الجذر التربيعي عند حساب السرعة.'],
    solver: {
      solveFor: ['KE', 'm', 'v'],
      compute: (target, v) => {
        if (target === 'KE') {
          const val = 0.5 * v.m * v.v * v.v;
          return { value: val, unit: 'جول', formulaLatex: 'KE = \\frac{1}{2}mv^2', substitutionText: `ط_ح = 0.5 × ${fmt(v.m)} × ${fmt(v.v)}² = ${fmt(val)} جول`, simpleExplanation: ['نربع السرعة ثم نضربها في الكتلة ثم نقسم على 2.'], detailedExplanation: [`ع² = ${fmt(v.v * v.v)}`, `ط_ح = 0.5 × ${fmt(v.m)} × ${fmt(v.v * v.v)} = ${fmt(val)} جول.`] };
        }
        if (target === 'm') {
          if (v.v === 0) return { error: 'السرعة لا تساوي صفراً.' };
          const val = (2 * v.KE) / (v.v * v.v);
          return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{2KE}{v^2}', substitutionText: `ك = (2×${fmt(v.KE)}) ÷ ${fmt(v.v * v.v)} = ${fmt(val)} كجم`, simpleExplanation: ['نضاعف طاقة الحركة ثم نقسم على مربع السرعة.'], detailedExplanation: [`ك = ${fmt(val)} كجم.`] };
        }
        if (v.m <= 0 || v.KE < 0) return { error: 'تأكد من أن الكتلة موجبة وطاقة الحركة غير سالبة.' };
        const val = Math.sqrt((2 * v.KE) / v.m);
        return { value: val, unit: 'م/ث', formulaLatex: 'v = \\sqrt{\\frac{2KE}{m}}', substitutionText: `ع = √((2×${fmt(v.KE)}) ÷ ${fmt(v.m)}) = ${fmt(val)} م/ث`, simpleExplanation: ['نضاعف الطاقة ونقسم على الكتلة ثم نأخذ الجذر التربيعي.'], detailedExplanation: [`ع = ${fmt(val)} م/ث.`] };
      },
    },
  },
  {
    id: 'potential-energy',
    unitId: 'unit-4',
    lessonId: 'u4-l2',
    title: 'قانون طاقة الوضع (الطاقة الكامنة)',
    page: 102,
    important: true,
    bookFormulaLatex: 'PE = m \\cdot g \\cdot h',
    bookFormulaText: 'ط_و = ك × د × ل',
    bookFormulaNote: 'من ص 101–102: طاقة الوضع عند سطح الأرض تساوي صفراً.',
    easyFormulaLatex: 'h = \\frac{PE}{m \\cdot g} \\quad , \\quad m = \\frac{PE}{g \\cdot h}',
    easyFormulaText: 'الارتفاع = طاقة الوضع ÷ الوزن',
    howToSimplify: ['بما أن ك × د = الوزن، تذكرها: طاقة الوضع = الوزن × الارتفاع.'],
    whenBookFormUsed: 'لحساب طاقة وضع جسم على ارتفاع محدد فوق سطح الأرض.',
    whenEasyFormUsed: 'لحساب الارتفاع أو الكتلة من طاقة الوضع.',
    verbalStatement: 'طاقة الوضع تساوي حاصل ضرب كتلة الجسم في عجلة الجاذبية الأرضية في ارتفاعه الرأسي عن سطح الأرض.',
    variables: [
      { key: 'PE', symbol: 'ط_و', latinSymbol: 'PE', name: 'طاقة الوضع', unit: 'جول', unitType: 'energy', rearrangedLatex: 'PE = m g h', rearrangedWords: 'ط_و = ك × د × ل', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{PE}{g h}', rearrangedWords: 'ك = ط_و ÷ (د×ل)', rearrangeSteps: ['اقسم على د×ل.'] },
      { key: 'h', symbol: 'ل', latinSymbol: 'h', name: 'الارتفاع', unit: 'م', unitType: 'length', rearrangedLatex: 'h = \\frac{PE}{m g}', rearrangedWords: 'ل = ط_و ÷ (ك×د)', rearrangeSteps: ['اقسم على ك×د.'] },
      { key: 'g', symbol: 'د', latinSymbol: 'g', name: 'عجلة الجاذبية', unit: 'م/ث²', unitType: 'acceleration', rearrangedLatex: 'g = 9.8', rearrangedWords: 'د = 9.8 م/ث²', rearrangeSteps: ['ثابت.'] },
    ],
    whenToUse: ['عند وجود جسم على ارتفاع معين عن سطح الأرض أو نقطة مرجعية.'],
    example: {
      problem: 'حقيبة كتلتها 1 كجم رُفعت إلى طاولة ارتفاعها 0.5 م. احسب طاقة وضعها.',
      given: ['ك = 1 كجم', 'ل = 0.5 م', 'د = 9.8 م/ث²'],
      required: 'ط_و',
      simpleSteps: ['1 × 9.8 × 0.5 = 4.9 جول.'],
      detailedSteps: ['ط_و = ك × د × ل = 1 × 9.8 × 0.5 = 4.9 جول.'],
      result: '4.9 جول',
      page: 102,
    },
    commonMistakes: ['استخدام المسافة الأفقية أو المائلة بدلاً من الارتفاع الرأسي.'],
    solver: {
      solveFor: ['PE', 'h', 'm'],
      compute: (target, v) => {
        if (target === 'PE') {
          const val = v.m * v.g * v.h;
          return { value: val, unit: 'جول', formulaLatex: 'PE = mgh', substitutionText: `ط_و = ${fmt(v.m)} × ${fmt(v.g)} × ${fmt(v.h)} = ${fmt(val)} جول`, simpleExplanation: ['نضرب الكتلة في الجاذبية في الارتفاع.'], detailedExplanation: [`ط_و = ${fmt(val)} جول.`] };
        }
        if (target === 'h') {
          if (v.m * v.g === 0) return { error: 'الكتلة والجاذبية لا تساويان صفراً.' };
          const val = v.PE / (v.m * v.g);
          return { value: val, unit: 'م', formulaLatex: 'h = \\frac{PE}{mg}', substitutionText: `ل = ${fmt(v.PE)} ÷ (${fmt(v.m)}×${fmt(v.g)}) = ${fmt(val)} م`, simpleExplanation: ['نقسم طاقة الوضع على الوزن.'], detailedExplanation: [`ل = ${fmt(val)} م.`] };
        }
        if (v.g * v.h === 0) return { error: 'الجاذبية والارتفاع لا يساويان صفراً.' };
        const val = v.PE / (v.g * v.h);
        return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{PE}{gh}', substitutionText: `ك = ${fmt(v.PE)} ÷ (${fmt(v.g)}×${fmt(v.h)}) = ${fmt(val)} كجم`, simpleExplanation: ['نقسم طاقة الوضع على (الجاذبية × الارتفاع).'], detailedExplanation: [`ك = ${fmt(val)} كجم.`] };
      },
    },
  },
  {
    id: 'mechanical-energy',
    unitId: 'unit-4',
    lessonId: 'u4-l2',
    title: 'مبدأ حفظ الطاقة الميكانيكية',
    page: 104,
    bookFormulaLatex: 'm g h_1 + \\frac{1}{2} m v_1^2 = m g h_2 + \\frac{1}{2} m v_2^2',
    bookFormulaText: 'ط_و₁ + ط_ح₁ = ط_و₂ + ط_ح₂ = مقدار ثابت',
    bookFormulaNote: 'من ص 104: الطاقة الميكانيكية ثابتة في غياب الاحتكاك ومقاومة الهواء.',
    easyFormulaLatex: 'E_{\\text{mech}} = PE + KE = \\text{Const}',
    easyFormulaText: 'الطاقة الكلية فوق = الطاقة الكلية في الوسط = الطاقة الكلية تحت',
    howToSimplify: ['عند أعلى نقطة (السرعة صفر) الكلية = ط_و فقط. وعند الأرض (الارتفاع صفر) الكلية = ط_ح فقط!'],
    whenBookFormUsed: 'عند مقارنة ارتفاع وسرعة الجسم بين نقطتين وسط المسار.',
    whenEasyFormUsed: 'لإيجاد سرعة الجسم لحظة وصوله إلى الأرض: v = √(2gh).',
    verbalStatement: 'مجموع طاقتي الوضع والحركة لجسم في مجال الجاذبية يبقى ثابتاً بشرط إهمال مقاومة الهواء والاحتكاك.',
    variables: [
      { key: 'PE', symbol: 'ط_و', latinSymbol: 'PE', name: 'طاقة الوضع', unit: 'جول', unitType: 'energy', rearrangedLatex: 'PE = E - KE', rearrangedWords: 'ط_و = الطاقة الميكانيكية − ط_ح', rearrangeSteps: ['اطرح ط_ح من الطاقة الكلية.'] },
      { key: 'KE', symbol: 'ط_ح', latinSymbol: 'KE', name: 'طاقة الحركة', unit: 'جول', unitType: 'energy', rearrangedLatex: 'KE = E - PE', rearrangedWords: 'ط_ح = الطاقة الميكانيكية − ط_و', rearrangeSteps: ['اطرح ط_و من الطاقة الكلية.'] },
    ],
    whenToUse: ['في مسائل السقوط والبندول والمنزلقات الملساء.'],
    example: {
      problem: 'جسم طاقته الميكانيكية 1000 جول. إذا أصبحت طاقة وضعه 600 جول، ما طاقة حركته؟',
      given: ['ط_ميكانيكية = 1000 جول', 'ط_و = 600 جول'],
      required: 'ط_ح',
      simpleSteps: ['1000 − 600 = 400 جول.'],
      detailedSteps: ['ط_ح = 1000 − 600 = 400 جول.'],
      result: '400 جول',
      page: 105,
    },
    commonMistakes: ['تطبيق حفظ الطاقة الميكانيكية دون خصم شغل الاحتكاك على السطوح الخشنة.'],
    reviewFlag: { page: 104, reason: 'ورد تباين بسيط في ترقيم المؤشرات السفلية (ع₁ و ع₂) في الخطوة (3) ص 104 لكن النتيجة النهائية سليمة.' },
  },
  {
    id: 'impulse-law',
    unitId: 'unit-4',
    lessonId: 'u4-l3',
    title: 'قانون الدفع وعلاقته بكمية التحرك',
    page: 110,
    bookFormulaLatex: 'J = F \\cdot t = m(v_2 - v_1)',
    bookFormulaText: 'الدفع = ق × ز = ك ع₂ − ك ع₁',
    bookFormulaNote: 'من ص 109–110: وحدة الدفع نيوتن·ث = كجم·م/ث.',
    easyFormulaLatex: 'F = \\frac{m(v_2 - v_1)}{t}',
    easyFormulaText: 'متوسط القوة = التغير في كمية التحرك ÷ الزمن',
    howToSimplify: ['احسب التغير في كمية التحرك (الكتلة × فرق السرعتين)، ثم اقسمه على الزمن لتعرف القوة.'],
    whenBookFormUsed: 'لحساب الدفع مباشرة من القوة والزمن.',
    whenEasyFormUsed: 'لحساب القوة المتوسطة أثناء التصادم أو الكبح.',
    verbalStatement: 'دفع قوة يساوي حاصل ضرب القوة في زمن تأثيرها، ويساوي التغير في كمية تحرك الجسم.',
    variables: [
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'متوسط القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = \\frac{m(v_2-v_1)}{t}', rearrangedWords: 'ق = ك(ع₂−ع₁) ÷ ز', rearrangeSteps: ['اقسم الطرفين على ز.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'زمن التأثير', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{J}{F}', rearrangedWords: 'ز = الدفع ÷ ق', rearrangeSteps: ['اقسم على ق.'] },
    ],
    whenToUse: ['في مسائل ركل الكرات والكبح والتصادمات السريعة.'],
    example: {
      problem: 'سيارة كتلتها 150 كجم نقصت سرعتها من 20 إلى 15 م/ث في 3 ثوان. احسب متوسط قوة المقاومة.',
      given: ['ك = 150 كجم', 'ع₁ = 20 م/ث', 'ع₂ = 15 م/ث', 'ز = 3 ث'],
      required: 'ق',
      simpleSteps: ['150 × (−5) ÷ 3 = −250 نيوتن.'],
      detailedSteps: ['ق = 150 × (15 − 20) ÷ 3 = −750 ÷ 3 = −250 نيوتن (سالبة لأنها معيقة للحركة).'],
      result: '−250 نيوتن',
      page: 111,
    },
    commonMistakes: ['إهمال الإشارات عند ارتداد جسم في عكس اتجاه حركته الأصلية!'],
  },
  {
    id: 'momentum-law',
    unitId: 'unit-4',
    lessonId: 'u4-l3',
    title: 'قانون كمية التحرك (الزخم)',
    page: 109,
    important: true,
    bookFormulaLatex: 'p = m \\cdot v',
    bookFormulaText: 'كت = ك × ع',
    bookFormulaNote: 'من ص 109: كمية متجهة في اتجاه السرعة ووحدتها كجم·م/ث.',
    easyFormulaLatex: 'v = \\frac{p}{m} \\quad , \\quad m = \\frac{p}{v}',
    easyFormulaText: 'السرعة = الزخم ÷ الكتلة ، الكتلة = الزخم ÷ السرعة',
    howToSimplify: ['مثلث الزخم: (كت) بالأعلى، و(ك) و(ع) بالأسفل.'],
    whenBookFormUsed: 'لحساب كمية التحرك لجسم متحرك.',
    whenEasyFormUsed: 'لحساب السرعة أو الكتلة من كمية التحرك.',
    verbalStatement: 'كمية تحرك الجسم تساوي حاصل ضرب كتلته في سرعته المتجهة.',
    variables: [
      { key: 'p', symbol: 'كت', latinSymbol: 'p', name: 'كمية التحرك', unit: 'كجم·م/ث', unitType: 'momentum', rearrangedLatex: 'p = m v', rearrangedWords: 'كت = ك × ع', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{p}{v}', rearrangedWords: 'ك = كت ÷ ع', rearrangeSteps: ['اقسم على ع.'] },
      { key: 'v', symbol: 'ع', latinSymbol: 'v', name: 'السرعة', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v = \\frac{p}{m}', rearrangedWords: 'ع = كت ÷ ك', rearrangeSteps: ['اقسم على ك.'] },
    ],
    whenToUse: ['لمقارنة زخم الأجسام المتحركة أو قبل حل مسائل التصادم.'],
    example: {
      problem: 'احسب كمية تحرك سيارة كتلتها 1000 كجم وسرعتها 90 كم/س.',
      given: ['ك = 1000 كجم', 'ع = 90 كم/س = 25 م/ث'],
      required: 'كت',
      simpleSteps: ['1000 × 25 = 25000 كجم·م/ث.'],
      detailedSteps: ['نحول السرعة: 90 ÷ 3.6 = 25 م/ث.', 'كت = 1000 × 25 = 25000 كجم·م/ث.'],
      result: '25000 كجم·م/ث',
      page: 110,
    },
    commonMistakes: ['ترك السرعة بوحدة كم/س بدون تحويل إلى م/ث.'],
    solver: {
      solveFor: ['p', 'm', 'v'],
      compute: (target, v) => {
        if (target === 'p') {
          const val = v.m * v.v;
          return { value: val, unit: 'كجم·م/ث', formulaLatex: 'p = mv', substitutionText: `كت = ${fmt(v.m)} × ${fmt(v.v)} = ${fmt(val)} كجم·م/ث`, simpleExplanation: ['نضرب الكتلة في السرعة.'], detailedExplanation: [`كت = ${fmt(val)} كجم·م/ث.`] };
        }
        if (target === 'm') {
          if (v.v === 0) return { error: 'السرعة لا تساوي صفراً.' };
          const val = v.p / v.v;
          return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{p}{v}', substitutionText: `ك = ${fmt(v.p)} ÷ ${fmt(v.v)} = ${fmt(val)} كجم`, simpleExplanation: ['نقسم الزخم على السرعة.'], detailedExplanation: [`ك = ${fmt(val)} كجم.`] };
        }
        if (v.m === 0) return { error: 'الكتلة لا تساوي صفراً.' };
        const val = v.p / v.m;
        return { value: val, unit: 'م/ث', formulaLatex: 'v = \\frac{p}{m}', substitutionText: `ع = ${fmt(v.p)} ÷ ${fmt(v.m)} = ${fmt(val)} م/ث`, simpleExplanation: ['نقسم الزخم على الكتلة.'], detailedExplanation: [`ع = ${fmt(val)} م/ث.`] };
      },
    },
  },
  {
    id: 'momentum-conservation',
    unitId: 'unit-4',
    lessonId: 'u4-l3',
    title: 'قانون بقاء كمية التحرك في التصادمات',
    page: 113,
    important: true,
    bookFormulaLatex: 'm_1 v_1 + m_2 v_2 = m_1 v_1^{\\prime} + m_2 v_2^{\\prime}',
    bookFormulaText: 'ك₁ ع₁ + ك₂ ع₂ = ك₁ ع′₁ + ك₂ ع′₂',
    bookFormulaNote: 'من ص 113: ينطبق في التصادم المرن وغير المرن معاً.',
    easyFormulaLatex: "v' = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2} \\; (\\text{عند الالتحام})",
    easyFormulaText: 'عند التصاق الجسمين: السرعة المشتركة = مجموع الزخمين ÷ مجموع الكتلتين',
    howToSimplify: ['عندما يلتحم الجسمان تصبح ع′₁ = ع′₂ = ع′، فنخرجها عاملاً مشتركاً ونقسم على (ك₁ + ك₂).'],
    whenBookFormUsed: 'عندما يتحرك كل جسم بسرعة منفصلة بعد التصادم.',
    whenEasyFormUsed: 'عندما يلتحم الجسمان ويسيران كجسم واحد بعد التصادم.',
    verbalStatement: 'مجموع كميتي التحرك لجسمين معزولين قبل التصادم يساوي مجموعهما بعد التصادم.',
    variables: [
      { key: 'm1', symbol: 'ك₁', latinSymbol: 'm₁', name: 'كتلة الجسم الأول', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm_1', rearrangedWords: 'كتلة الأول', rearrangeSteps: ['معطى.'] },
      { key: 'm2', symbol: 'ك₂', latinSymbol: 'm₂', name: 'كتلة الجسم الثاني', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm_2', rearrangedWords: 'كتلة الثاني', rearrangeSteps: ['معطى.'] },
      { key: 'v1', symbol: 'ع₁', latinSymbol: 'v₁', name: 'سرعة الأول قبل التصادم', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_1', rearrangedWords: 'سرعة الأول قبل', rearrangeSteps: ['معطى مع مراعاة الإشارة.'] },
      { key: 'v2', symbol: 'ع₂', latinSymbol: 'v₂', name: 'سرعة الثاني قبل التصادم', unit: 'م/ث', unitType: 'velocity', rearrangedLatex: 'v_2', rearrangedWords: 'سرعة الثاني قبل', rearrangeSteps: ['سالبة إذا كان معاكساً للأول.'] },
    ],
    whenToUse: ['في جميع مسائل تصادم الكرات والسيارات والالتحام.'],
    example: {
      problem: 'كرة 10 جم بسرعة 5 سم/ث تصطدم بأخرى 6 جم بسرعة 7 سم/ث عكسها وتلتحمان. احسب سرعتهما المشتركة.',
      given: ['ك₁ = 10 جم', 'ع₁ = +5', 'ك₂ = 6 جم', 'ع₂ = −7'],
      required: 'ع′',
      simpleSteps: ['(50 − 42) ÷ (10 + 6) = 8 ÷ 16 = 0.5 سم/ث.'],
      detailedSteps: ['ع′ = (10×5 + 6×(−7)) ÷ (10 + 6) = (50 − 42) ÷ 16 = 0.5 سم/ث.'],
      result: '0.5 سم/ث في اتجاه الأولى',
      page: 114,
    },
    commonMistakes: ['نسيان وضع إشارة سالبة للسرعة المعاكسة لاتجاه الحركة الموجب!'],
  },
];
