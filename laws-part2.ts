import { PhysicsLaw } from './physics';

const K_COULOMB = 9e9;

const fmt = (n: number) => {
  if (!Number.isFinite(n)) return 'غير معرف';
  if (Math.abs(n) !== 0 && (Math.abs(n) < 0.001 || Math.abs(n) >= 1e6)) {
    return n.toExponential(3);
  }
  return Number(n.toFixed(4)).toString();
};

export const LAWS_PART_2: PhysicsLaw[] = [
  // ============ UNIT 5 ============
  {
    id: 'electric-field-def',
    unitId: 'unit-5',
    lessonId: 'u5-l1',
    title: 'شدة المجال الكهربائي (التعريف)',
    page: 119,
    important: true,
    bookFormulaLatex: 'E = \\frac{F}{q}',
    bookFormulaText: 'مجـ = ق ÷ ش',
    bookFormulaNote: 'من ص 119–120: العلاقة (1) — وحدتها نيوتن/كولوم.',
    easyFormulaLatex: 'F = E \\cdot q \\quad , \\quad q = \\frac{F}{E}',
    easyFormulaText: 'القوة = شدة المجال × الشحنة ، الشحنة = القوة ÷ شدة المجال',
    howToSimplify: ['مثلث المجال: القوة (ق) بالأعلى، وشدة المجال (مجـ) والشحنة (ش) بالأسفل.'],
    whenBookFormUsed: 'لحساب شدة المجال الكهربائي عند نقطة.',
    whenEasyFormUsed: 'لحساب القوة المؤثرة على شحنة موضوعة داخل مجال.',
    verbalStatement: 'شدة المجال الكهربائي عند نقطة تساوي القوة الكهروستاتيكية المؤثرة على وحدة الشحنة الموجبة عند تلك النقطة.',
    variables: [
      { key: 'E', symbol: 'مجـ', latinSymbol: 'E', name: 'شدة المجال', unit: 'نيوتن/كولوم', unitType: 'electricField', rearrangedLatex: 'E = \\frac{F}{q}', rearrangedWords: 'مجـ = ق ÷ ش', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة الكهروستاتيكية', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = E \\cdot q', rearrangedWords: 'ق = مجـ × ش', rearrangeSteps: ['اضرب الطرفين في ش.'] },
      { key: 'q', symbol: 'ش', latinSymbol: 'q', name: 'الشحنة الاختبارية', unit: 'كولوم', unitType: 'charge', rearrangedLatex: 'q = \\frac{F}{E}', rearrangedWords: 'ش = ق ÷ مجـ', rearrangeSteps: ['بدل موضعي مجـ و ش.'] },
    ],
    whenToUse: ['عند وضع شحنة اختبارية داخل مجال كهربائي معلوم الشدة أو القوة.'],
    example: {
      problem: 'شحنة 4×10⁻⁶ كولوم تأثرت بقوة 8×10⁻³ نيوتن. احسب شدة المجال الكهربائي.',
      given: ['ش = 4×10⁻⁶ C', 'ق = 8×10⁻³ N'],
      required: 'مجـ',
      simpleSteps: ['(8÷4) × 10⁽⁻³⁻⁽⁻⁶⁾⁾ = 2×10³ نيوتن/كولوم.'],
      detailedSteps: ['مجـ = (8×10⁻³) ÷ (4×10⁻⁶) = 2×10³ نيوتن/كولوم.'],
      result: '2000 نيوتن/كولوم',
      page: 120,
    },
    commonMistakes: ['إهمال تحويل الميكروكولوم (×10⁻⁶) إلى كولوم.'],
    solver: {
      solveFor: ['E', 'F', 'q'],
      compute: (target, v) => {
        if (target === 'E') {
          if (v.q === 0) return { error: 'الشحنة لا تساوي صفراً.' };
          const val = v.F / v.q;
          return { value: val, unit: 'نيوتن/كولوم', formulaLatex: 'E = \\frac{F}{q}', substitutionText: `مجـ = ${fmt(v.F)} ÷ ${fmt(v.q)} = ${fmt(val)} N/C`, simpleExplanation: ['نقسم القوة على الشحنة.'], detailedExplanation: [`مجـ = ${fmt(val)} نيوتن/كولوم.`] };
        }
        if (target === 'F') {
          const val = v.E * v.q;
          return { value: val, unit: 'نيوتن', formulaLatex: 'F = E q', substitutionText: `ق = ${fmt(v.E)} × ${fmt(v.q)} = ${fmt(val)} N`, simpleExplanation: ['نضرب شدة المجال في الشحنة.'], detailedExplanation: [`ق = ${fmt(val)} نيوتن.`] };
        }
        if (v.E === 0) return { error: 'شدة المجال لا تساوي صفراً.' };
        const val = v.F / v.E;
        return { value: val, unit: 'كولوم', formulaLatex: 'q = \\frac{F}{E}', substitutionText: `ش = ${fmt(v.F)} ÷ ${fmt(v.E)} = ${fmt(val)} C`, simpleExplanation: ['نقسم القوة على شدة المجال.'], detailedExplanation: [`ش = ${fmt(val)} كولوم.`] };
      },
    },
  },
  {
    id: 'electric-field-point',
    unitId: 'unit-5',
    lessonId: 'u5-l1',
    title: 'شدة المجال الكهربائي لشحنة نقطية',
    page: 120,
    bookFormulaLatex: 'E = 9 \\times 10^9 \\cdot \\frac{q}{d^2}',
    bookFormulaText: 'مجـ = 9×10⁹ × (ش ÷ ف²)',
    bookFormulaNote: 'من ص 120: العلاقة (2) في الهواء أو الفراغ.',
    easyFormulaLatex: 'd = \\sqrt{\\frac{9 \\times 10^9 \\cdot q}{E}}',
    easyFormulaText: 'المسافة = √((9×10⁹ × الشحنة) ÷ شدة المجال)',
    howToSimplify: ['لإيجاد المسافة بدّل بين (مجـ) و(ف²) ثم خذ الجذر التربيعي.'],
    whenBookFormUsed: 'لحساب شدة المجال الناتجة عن شحنة واحدة على مسافة ف.',
    whenEasyFormUsed: 'لحساب المسافة التي تتكون عندها شدة مجال محددة.',
    verbalStatement: 'شدة المجال لشحنة نقطية في الفراغ تتناسب طردياً مع مقدار الشحنة وعكسياً مع مربع المسافة عنها.',
    variables: [
      { key: 'E', symbol: 'مجـ', latinSymbol: 'E', name: 'شدة المجال', unit: 'N/C', unitType: 'electricField', rearrangedLatex: 'E = 9\\times10^9\\frac{q}{d^2}', rearrangedWords: 'مجـ = 9×10⁹ × ش ÷ ف²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'q', symbol: 'ش', latinSymbol: 'q', name: 'الشحنة المولدة', unit: 'C', unitType: 'charge', rearrangedLatex: 'q = \\frac{E d^2}{9\\times10^9}', rearrangedWords: 'ش = (مجـ × ف²) ÷ (9×10⁹)', rearrangeSteps: ['اضرب في ف² واقسم على 9×10⁹.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\sqrt{\\frac{9\\times10^9 q}{E}}', rearrangedWords: 'ف = √(9×10⁹×ش ÷ مجـ)', rearrangeSteps: ['بدل موضعي مجـ و ف² ثم خذ الجذر.'] },
    ],
    whenToUse: ['عند معرفة مقدار شحنة واحدة والمسافة إلى نقطة في الهواء.'],
    example: {
      problem: 'شحنة موجبة 4 ميكروكولوم تبعد 20 سم عن النقطة (ب). احسب شدة المجال عند (ب).',
      given: ['ش = 4×10⁻⁶ C', 'ف = 0.2 م'],
      required: 'مجـ',
      simpleSteps: ['(9×10⁹ × 4×10⁻⁶) ÷ 0.04 = 9×10⁵ نيوتن/كولوم.'],
      detailedSteps: ['مجـ = (36×10³) ÷ 0.04 = 9×10⁵ N/C.'],
      result: '9×10⁵ نيوتن/كولوم',
      page: 121,
    },
    commonMistakes: ['نسيان تربيع المسافة (ف²) أو نسيان تحويل سم إلى متر.'],
  },
  {
    id: 'coulombs-law',
    unitId: 'unit-5',
    lessonId: 'u5-l1',
    title: 'قانون كولوم للقوة الكهروستاتيكية',
    page: 121,
    important: true,
    bookFormulaLatex: 'F = 9 \\times 10^9 \\cdot \\frac{q_1 q_2}{d^2}',
    bookFormulaText: 'ق = 9×10⁹ × (ش₁ × ش₂ ÷ ف²)',
    bookFormulaNote: 'من ص 121: العلاقة (3) — سالبة عند التجاذب وموجبة عند التنافر.',
    easyFormulaLatex: 'd = \\sqrt{\\frac{9 \\times 10^9 \\cdot |q_1 q_2|}{F}}',
    easyFormulaText: 'اضرب ثابت كولوم × الشحنة الأولى × الثانية ثم اقسم على مربع المسافة',
    howToSimplify: ['حوّل كل شحنة إلى الكولوم، وحوّل المسافة إلى المتر، ثم طبّق الضرب والقسمة.'],
    whenBookFormUsed: 'لحساب القوة المتبادلة بين شحنتين نقطيتين.',
    whenEasyFormUsed: 'لحساب المسافة الفاصلة بين الشحنتين.',
    verbalStatement: 'القوة المتبادلة بين شحنتين في الهواء تتناسب طردياً مع حاصل ضرب الشحنتين وعكسياً مع مربع المسافة بينهما.',
    variables: [
      { key: 'F', symbol: 'ق', latinSymbol: 'F', name: 'القوة', unit: 'نيوتن', unitType: 'force', rearrangedLatex: 'F = 9\\times10^9\\frac{q_1 q_2}{d^2}', rearrangedWords: 'ق = 9×10⁹×ش₁×ش₂ ÷ ف²', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'q1', symbol: 'ش₁', latinSymbol: 'q₁', name: 'الشحنة الأولى', unit: 'C', unitType: 'charge', rearrangedLatex: 'q_1 = \\frac{F d^2}{9\\times10^9 q_2}', rearrangedWords: 'ش₁ = ق×ف² ÷ (9×10⁹×ش₂)', rearrangeSteps: ['اضرب في ف² واقسم على (9×10⁹×ش₂).'] },
      { key: 'q2', symbol: 'ش₂', latinSymbol: 'q₂', name: 'الشحنة الثانية', unit: 'C', unitType: 'charge', rearrangedLatex: 'q_2 = \\frac{F d^2}{9\\times10^9 q_1}', rearrangedWords: 'ش₂ = ق×ف² ÷ (9×10⁹×ش₁)', rearrangeSteps: ['بنفس الطريقة.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\sqrt{\\frac{9\\times10^9 q_1 q_2}{F}}', rearrangedWords: 'ف = √(9×10⁹×ش₁×ش₂ ÷ ق)', rearrangeSteps: ['بدل موضعي ق و ف² ثم خذ الجذر.'] },
    ],
    whenToUse: ['عند وجود شحنتين نقطيتين تفصل بينهما مسافة في الهواء أو الفراغ.'],
    example: {
      problem: 'شحنتان (5 ، 10) مللي كولوم تفصل بينهما مسافة 10 سم في الهواء. احسب القوة.',
      given: ['ش₁ = 5×10⁻³ C', 'ش₂ = 10×10⁻³ C', 'ف = 0.1 م'],
      required: 'ق',
      simpleSteps: ['(9×10⁹ × 5×10⁻³ × 10×10⁻³) ÷ 0.01 = 45×10⁶ نيوتن.'],
      detailedSteps: ['ق = (9×10⁹ × 50×10⁻⁶) ÷ 10⁻² = 450×10³ ÷ 10⁻² = 45×10⁶ نيوتن.'],
      result: '45×10⁶ نيوتن',
      page: 137,
    },
    commonMistakes: ['نسيان تربيع المسافة (ف²) أو تحويل المللي/الميكرو كولوم.'],
    solver: {
      solveFor: ['F'],
      compute: (_t, v) => {
        if (v.d === 0) return { error: 'المسافة لا تساوي صفراً.' };
        const val = (K_COULOMB * v.q1 * v.q2) / (v.d * v.d);
        return { value: val, unit: 'نيوتن', formulaLatex: 'F = 9\\times10^9\\frac{q_1 q_2}{d^2}', substitutionText: `ق = (9×10⁹ × ${fmt(v.q1)} × ${fmt(v.q2)}) ÷ ${fmt(v.d)}² = ${fmt(val)} نيوتن`, simpleExplanation: ['نضرب ثابت كولوم في الشحنتين ثم نقسم على مربع المسافة.'], detailedExplanation: [`مربع المسافة = ${fmt(v.d ** 2)} م²`, `ق = ${fmt(val)} نيوتن.`] };
      },
    },
  },
  {
    id: 'voltage-work',
    unitId: 'unit-5',
    lessonId: 'u5-l2',
    title: 'فرق الجهد الكهربائي',
    page: 123,
    important: true,
    bookFormulaLatex: 'V = \\frac{W}{q}',
    bookFormulaText: 'جـ = شغ ÷ ش',
    bookFormulaNote: 'من ص 123–124: وحدة الجهد هي الفولت = جول/كولوم.',
    easyFormulaLatex: 'W = V \\cdot q \\quad , \\quad q = \\frac{W}{V}',
    easyFormulaText: 'الشغل = فرق الجهد × الشحنة',
    howToSimplify: ['مثلث الجهد: الشغل (شغ) بالأعلى، والجهد (جـ) والشحنة (ش) بالأسفل.'],
    whenBookFormUsed: 'لحساب فرق الجهد بين نقطتين.',
    whenEasyFormUsed: 'لحساب الشغل اللازم لنقل شحنة كهربائية.',
    verbalStatement: 'فرق الجهد بين نقطتين يساوي الشغل المبذول لنقل وحدة الشحنة الموجبة بينهما.',
    variables: [
      { key: 'V', symbol: 'جـ', latinSymbol: 'V', name: 'فرق الجهد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: 'V = \\frac{W}{q}', rearrangedWords: 'جـ = شغ ÷ ش', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'W', symbol: 'شغ', latinSymbol: 'W', name: 'الشغل الكهربائي', unit: 'جول', unitType: 'energy', rearrangedLatex: 'W = V \\cdot q', rearrangedWords: 'شغ = جـ × ش', rearrangeSteps: ['اضرب الطرفين في ش.'] },
      { key: 'q', symbol: 'ش', latinSymbol: 'q', name: 'الشحنة', unit: 'كولوم', unitType: 'charge', rearrangedLatex: 'q = \\frac{W}{V}', rearrangedWords: 'ش = شغ ÷ جـ', rearrangeSteps: ['اقسم شغ على جـ.'] },
    ],
    whenToUse: ['عند نقل شحنة كهربائية بين نقطتين مختلفتين في الجهد.'],
    example: {
      problem: 'فرق الجهد بين نقطتين 25 فولت. ما الشغل اللازم لنقل شحنة 5 كولوم بينهما؟',
      given: ['جـ = 25 V', 'ش = 5 C'],
      required: 'شغ',
      simpleSteps: ['25 × 5 = 125 جول.'],
      detailedSteps: ['شغ = جـ × ش = 25 × 5 = 125 جول.'],
      result: '125 جول',
      page: 124,
    },
    commonMistakes: ['ترك الشحنة بالميكروكولوم بدلاً من تحويلها إلى كولوم.'],
    solver: {
      solveFor: ['V', 'W', 'q'],
      compute: (target, v) => {
        if (target === 'V') {
          if (v.q === 0) return { error: 'الشحنة لا تساوي صفراً.' };
          const val = v.W / v.q;
          return { value: val, unit: 'فولت', formulaLatex: 'V = \\frac{W}{q}', substitutionText: `جـ = ${fmt(v.W)} ÷ ${fmt(v.q)} = ${fmt(val)} V`, simpleExplanation: ['نقسم الشغل على الشحنة.'], detailedExplanation: [`جـ = ${fmt(val)} فولت.`] };
        }
        if (target === 'W') {
          const val = v.V * v.q;
          return { value: val, unit: 'جول', formulaLatex: 'W = V q', substitutionText: `شغ = ${fmt(v.V)} × ${fmt(v.q)} = ${fmt(val)} J`, simpleExplanation: ['نضرب فرق الجهد في الشحنة.'], detailedExplanation: [`شغ = ${fmt(val)} جول.`] };
        }
        if (v.V === 0) return { error: 'فرق الجهد لا يساوي صفراً.' };
        const val = v.W / v.V;
        return { value: val, unit: 'كولوم', formulaLatex: 'q = \\frac{W}{V}', substitutionText: `ش = ${fmt(v.W)} ÷ ${fmt(v.V)} = ${fmt(val)} C`, simpleExplanation: ['نقسم الشغل على فرق الجهد.'], detailedExplanation: [`ش = ${fmt(val)} كولوم.`] };
      },
    },
  },
  {
    id: 'uniform-field-voltage',
    unitId: 'unit-5',
    lessonId: 'u5-l2',
    title: 'شدة المجال الكهربائي المنتظم وفرق الجهد',
    page: 125,
    bookFormulaLatex: 'V = E \\cdot d \\quad \\Rightarrow \\quad E = \\frac{V}{d}',
    bookFormulaText: 'جـ = مجـ × ف  ←  مجـ = جـ ÷ ف',
    bookFormulaNote: 'من ص 125: العلاقة (6) و(7) بين لوحين متوازيين.',
    easyFormulaLatex: 'd = \\frac{V}{E}',
    easyFormulaText: 'المسافة بين اللوحين = فرق الجهد ÷ شدة المجال',
    howToSimplify: ['مثلث: الجهد (جـ) بالأعلى، و(مجـ) و(ف) بالأسفل.'],
    whenBookFormUsed: 'لحساب فرق الجهد أو شدة المجال بين لوحين متوازيين.',
    whenEasyFormUsed: 'لحساب البعد بين لوحي مكثف منتظم المجال.',
    verbalStatement: 'في المجال الكهربائي المنتظم يساوي فرق الجهد حاصل ضرب شدة المجال في المسافة بين النقطتين.',
    variables: [
      { key: 'V', symbol: 'جـ', latinSymbol: 'V', name: 'فرق الجهد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: 'V = E d', rearrangedWords: 'جـ = مجـ × ف', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'E', symbol: 'مجـ', latinSymbol: 'E', name: 'شدة المجال', unit: 'فولت/م', unitType: 'electricField', rearrangedLatex: 'E = \\frac{V}{d}', rearrangedWords: 'مجـ = جـ ÷ ف', rearrangeSteps: ['اقسم على ف.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'المسافة بين اللوحين', unit: 'م', unitType: 'length', rearrangedLatex: 'd = \\frac{V}{E}', rearrangedWords: 'ف = جـ ÷ مجـ', rearrangeSteps: ['اقسم على مجـ.'] },
    ],
    whenToUse: ['فقط عندما يكون المجال منتظماً (بين لوحين متوازيين).'],
    example: {
      problem: 'مكثف لوحاه متباعدان 0.01 م وفرق الجهد 50 فولت. احسب شدة المجال بين اللوحين.',
      given: ['ف = 0.01 م', 'جـ = 50 فولت'],
      required: 'مجـ',
      simpleSteps: ['50 ÷ 0.01 = 5000 فولت/م.'],
      detailedSteps: ['مجـ = جـ ÷ ف = 50 ÷ 0.01 = 5×10³ فولت/م.'],
      result: '5000 فولت/م',
      page: 131,
    },
    commonMistakes: ['استخدام هذه العلاقة لحساب مجال شحنة نقطية (مجال غير منتظم).'],
  },
  {
    id: 'capacitance-def',
    unitId: 'unit-5',
    lessonId: 'u5-l3',
    title: 'قانون السعة الكهربائية',
    page: 127,
    important: true,
    bookFormulaLatex: 'C = \\frac{q}{V}',
    bookFormulaText: 'سع = ش ÷ جـ',
    bookFormulaNote: 'من ص 127: العلاقة (3) — وحدتها الفاراد (كولوم/فولت).',
    easyFormulaLatex: 'q = C \\cdot V \\quad , \\quad V = \\frac{q}{C}',
    easyFormulaText: 'الشحنة = السعة × الجهد ، الجهد = الشحنة ÷ السعة',
    howToSimplify: ['مثلث السعة: الشحنة (ش) بالأعلى، والسعة (سع) والجهد (جـ) بالأسفل.'],
    whenBookFormUsed: 'لحساب السعة الكهربائية لموصل أو مكثف.',
    whenEasyFormUsed: 'لحساب الشحنة المختزنة أو فرق الجهد بين اللوحين.',
    verbalStatement: 'السعة الكهربائية لموصل تساوي النسبة بين شحنته الكهربائية وجهده الكهربائي.',
    variables: [
      { key: 'C', symbol: 'سع', latinSymbol: 'C', name: 'السعة', unit: 'فاراد', unitType: 'capacitance', rearrangedLatex: 'C = \\frac{q}{V}', rearrangedWords: 'سع = ش ÷ جـ', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'q', symbol: 'ش', latinSymbol: 'q', name: 'الشحنة', unit: 'كولوم', unitType: 'charge', rearrangedLatex: 'q = C V', rearrangedWords: 'ش = سع × جـ', rearrangeSteps: ['اضرب في جـ.'] },
      { key: 'V', symbol: 'جـ', latinSymbol: 'V', name: 'فرق الجهد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: 'V = \\frac{q}{C}', rearrangedWords: 'جـ = ش ÷ سع', rearrangeSteps: ['اقسم ش على سع.'] },
    ],
    whenToUse: ['في جميع مسائل المكثفات الكهربائية.'],
    example: {
      problem: 'مكثف سعته 5×10⁻⁶ فاراد شُحن بشحنة 20 كولوم. احسب فرق الجهد.',
      given: ['سع = 5×10⁻⁶ F', 'ش = 20 C'],
      required: 'جـ',
      simpleSteps: ['20 ÷ (5×10⁻⁶) = 4×10⁶ فولت.'],
      detailedSteps: ['جـ = ش ÷ سع = 20 ÷ (5×10⁻⁶) = 4×10⁶ فولت.'],
      result: '4×10⁶ فولت',
      page: 137,
    },
    commonMistakes: ['نسيان تحويل الميكروفاراد (μF) إلى فاراد بالضرب في 10⁻⁶.'],
    solver: {
      solveFor: ['C', 'q', 'V'],
      compute: (target, v) => {
        if (target === 'C') {
          if (v.V === 0) return { error: 'الجهد لا يساوي صفراً.' };
          const val = v.q / v.V;
          return { value: val, unit: 'فاراد', formulaLatex: 'C = \\frac{q}{V}', substitutionText: `سع = ${fmt(v.q)} ÷ ${fmt(v.V)} = ${fmt(val)} F`, simpleExplanation: ['نقسم الشحنة على الجهد.'], detailedExplanation: [`سع = ${fmt(val)} فاراد.`] };
        }
        if (target === 'q') {
          const val = v.C * v.V;
          return { value: val, unit: 'كولوم', formulaLatex: 'q = C V', substitutionText: `ش = ${fmt(v.C)} × ${fmt(v.V)} = ${fmt(val)} C`, simpleExplanation: ['نضرب السعة في الجهد.'], detailedExplanation: [`ش = ${fmt(val)} كولوم.`] };
        }
        if (v.C === 0) return { error: 'السعة لا تساوي صفراً.' };
        const val = v.q / v.C;
        return { value: val, unit: 'فولت', formulaLatex: 'V = \\frac{q}{C}', substitutionText: `جـ = ${fmt(v.q)} ÷ ${fmt(v.C)} = ${fmt(val)} V`, simpleExplanation: ['نقسم الشحنة على السعة.'], detailedExplanation: [`جـ = ${fmt(val)} فولت.`] };
      },
    },
  },
  {
    id: 'capacitor-energy',
    unitId: 'unit-5',
    lessonId: 'u5-l3',
    title: 'الطاقة المختزنة في مكثف مشحون',
    page: 131,
    important: true,
    bookFormulaLatex: 'PE_c = \\frac{1}{2} V q = \\frac{1}{2} C V^2 = \\frac{1}{2} \\frac{q^2}{C}',
    bookFormulaText: 'ط_م = ½ جـ ش = ½ سع جـ² = ½ (ش² ÷ سع)',
    bookFormulaNote: 'من ص 130–131: ثلاث صور متكافئة لاختيار الأنسب حسب المعطيات.',
    easyFormulaLatex: 'PE_c = \\frac{1}{2} C V^2',
    easyFormulaText: 'اختر الصيغة التي تحتوي على المعطيين المتاحين فقط من بين (ش، جـ، سع)!',
    howToSimplify: ['بتعويض ش = سع×جـ في ½ جـ ش نحصل على ½ سع جـ²، وبتعويض جـ = ش/سع نحصل على ½ ش²/سع.'],
    whenBookFormUsed: 'للمقارنة بين جميع الصيغ المتكافئة.',
    whenEasyFormUsed: 'اختر الصيغة المطابقة لمعطيات سؤالك مباشرة (الأشهر: ½ سع جـ²).',
    verbalStatement: 'الطاقة الكامنة في مكثف مشحون تساوي نصف حاصل ضرب سعته في مربع فرق الجهد بين لوحيه.',
    variables: [
      { key: 'PE', symbol: 'ط_م', latinSymbol: 'PE', name: 'الطاقة المختزنة', unit: 'جول', unitType: 'energy', rearrangedLatex: 'PE = \\frac{1}{2}CV^2', rearrangedWords: 'ط_م = ½ سع جـ²', rearrangeSteps: ['الصيغة الأكثر استخداماً.'] },
      { key: 'C', symbol: 'سع', latinSymbol: 'C', name: 'السعة', unit: 'فاراد', unitType: 'capacitance', rearrangedLatex: 'C = \\frac{2 PE}{V^2}', rearrangedWords: 'سع = 2 ط_م ÷ جـ²', rearrangeSteps: ['اضرب في 2 واقسم على جـ².'] },
      { key: 'V', symbol: 'جـ', latinSymbol: 'V', name: 'فرق الجهد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: 'V = \\sqrt{\\frac{2 PE}{C}}', rearrangedWords: 'جـ = √(2 ط_م ÷ سع)', rearrangeSteps: ['اضرب في 2، اقسم على سع، ثم خذ الجذر.'] },
    ],
    whenToUse: ['لحساب الطاقة الكهربائية المخزنة داخل مكثف مشحون.'],
    example: {
      problem: 'مكثف سعته 4×10⁻⁶ فاراد وفرق جهده 200 فولت. احسب الطاقة المختزنة فيه.',
      given: ['سع = 4×10⁻⁶ F', 'جـ = 200 V'],
      required: 'ط_م',
      simpleSteps: ['0.5 × 4×10⁻⁶ × 40000 = 0.08 جول.'],
      detailedSteps: ['ط_م = ½ × 4×10⁻⁶ × (200)² = 2×10⁻⁶ × 4×10⁴ = 8×10⁻² جول.'],
      result: '0.08 جول (8×10⁻² جول)',
      page: 131,
    },
    commonMistakes: ['نسيان النصف (½) أو نسيان تربيع فرق الجهد (جـ²).'],
    solver: {
      solveFor: ['PE', 'C', 'V'],
      compute: (target, v) => {
        if (target === 'PE') {
          const val = 0.5 * v.C * v.V * v.V;
          return { value: val, unit: 'جول', formulaLatex: 'PE = \\frac{1}{2}CV^2', substitutionText: `ط_م = 0.5 × ${fmt(v.C)} × ${fmt(v.V)}² = ${fmt(val)} جول`, simpleExplanation: ['نربع الجهد ونضربه في السعة ثم نقسم على 2.'], detailedExplanation: [`ط_م = ${fmt(val)} جول.`] };
        }
        if (target === 'C') {
          if (v.V === 0) return { error: 'الجهد لا يساوي صفراً.' };
          const val = (2 * v.PE) / (v.V * v.V);
          return { value: val, unit: 'فاراد', formulaLatex: 'C = \\frac{2PE}{V^2}', substitutionText: `سع = (2×${fmt(v.PE)}) ÷ ${fmt(v.V ** 2)} = ${fmt(val)} F`, simpleExplanation: ['نضاعف الطاقة ونقسم على مربع الجهد.'], detailedExplanation: [`سع = ${fmt(val)} فاراد.`] };
        }
        if (v.C <= 0 || v.PE < 0) return { error: 'تحقق من القيم الموجبة.' };
        const val = Math.sqrt((2 * v.PE) / v.C);
        return { value: val, unit: 'فولت', formulaLatex: 'V = \\sqrt{\\frac{2PE}{C}}', substitutionText: `جـ = √(2×${fmt(v.PE)} ÷ ${fmt(v.C)}) = ${fmt(val)} V`, simpleExplanation: ['نضاعف الطاقة ونقسم على السعة ثم نأخذ الجذر.'], detailedExplanation: [`جـ = ${fmt(val)} فولت.`] };
      },
    },
  },
  {
    id: 'capacitors-series',
    unitId: 'unit-5',
    lessonId: 'u5-l3',
    title: 'توصيل المكثفات على التوالي',
    page: 132,
    bookFormulaLatex: '\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}',
    bookFormulaText: '1/سع_ك = 1/سع₁ + 1/سع₂ + 1/سع₃',
    bookFormulaNote: 'من ص 132: الشحنة متساوية على كل مكثف ويتجزأ الجهد.',
    easyFormulaLatex: 'C_{\\text{eq}} = \\frac{C_1 \\cdot C_2}{C_1 + C_2} \\; (\\text{لمكثفين})',
    easyFormulaText: 'لمكثفين فقط: حاصل ضربهما ÷ مجموعهما',
    howToSimplify: ['لا تنسَ أبداً قلب الناتج في النهاية بعد جمع الكسور!'],
    whenBookFormUsed: 'لثلاثة مكثفات فأكثر على التوالي.',
    whenEasyFormUsed: 'لمكثفين اثنين فقط على التوالي (تجنب توحيد المقامات).',
    verbalStatement: 'مقلوب السعة الكلية لمكثفات على التوالي يساوي مجموع مقلوبات سعاتها.',
    variables: [
      { key: 'C1', symbol: 'سع₁', latinSymbol: 'C₁', name: 'سعة الأول', unit: 'μF أو F', unitType: 'capacitance', rearrangedLatex: 'C_1', rearrangedWords: 'سعة الأول', rearrangeSteps: ['معطى.'] },
      { key: 'C2', symbol: 'سع₂', latinSymbol: 'C₂', name: 'سعة الثاني', unit: 'μF أو F', unitType: 'capacitance', rearrangedLatex: 'C_2', rearrangedWords: 'سعة الثاني', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند توصيل المكثفات في مسار واحد متتالٍ.'],
    example: {
      problem: 'مكثفان سعتهما 2 و4 و6 μF على التوالي. احسب السعة المكافئة.',
      given: ['سع₁ = 2 μF', 'سع₂ = 4 μF', 'سع₃ = 6 μF'],
      required: 'سع_ك',
      simpleSteps: ['1/2 + 1/4 + 1/6 = 11/12 ← نقلب الكسر = 12/11 ≈ 1.09 μF.'],
      detailedSteps: ['1/سع_ك = (6+3+2)/12 = 11/12 ← سع_ك = 12/11 μF.'],
      result: '12/11 μF',
      page: 133,
    },
    commonMistakes: ['نسيان قلب الكسر النهائي واعتبار 11/12 هو الناتج!'],
  },
  {
    id: 'capacitors-parallel',
    unitId: 'unit-5',
    lessonId: 'u5-l3',
    title: 'توصيل المكثفات على التوازي',
    page: 133,
    bookFormulaLatex: 'C_{\\text{eq}} = C_1 + C_2 + C_3',
    bookFormulaText: 'سع_ك = سع₁ + سع₂ + سع₃',
    bookFormulaNote: 'من ص 133: فرق الجهد متساوٍ وتتجزأ الشحنة الكلية.',
    easyFormulaLatex: 'C_{\\text{eq}} = \\sum C_i',
    easyFormulaText: 'اجمع سعات المكثفات جمعاً مباشراً',
    howToSimplify: ['القانون مبسط بالفعل — فقط اجمع الأرقام بنفس الوحدة.'],
    whenBookFormUsed: 'لجميع حالات توصيل المكثفات على التوازي.',
    whenEasyFormUsed: 'مباشرة بالجمع العددي.',
    verbalStatement: 'السعة الكلية لمكثفات متصلة على التوازي تساوي مجموع سعاتها.',
    variables: [
      { key: 'C1', symbol: 'سع₁', latinSymbol: 'C₁', name: 'سعة الأول', unit: 'μF أو F', unitType: 'capacitance', rearrangedLatex: 'C_1', rearrangedWords: 'سعة الأول', rearrangeSteps: ['معطى.'] },
      { key: 'C2', symbol: 'سع₂', latinSymbol: 'C₂', name: 'سعة الثاني', unit: 'μF أو F', unitType: 'capacitance', rearrangedLatex: 'C_2', rearrangedWords: 'سعة الثاني', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند تفرع المكثفات بين نفس النقطتين.'],
    example: {
      problem: 'مكثفات (2، 4، 6) μF على التوازي. احسب السعة الكلية.',
      given: ['سع₁ = 2', 'سع₂ = 4', 'سع₃ = 6'],
      required: 'سع_ك',
      simpleSteps: ['2 + 4 + 6 = 12 μF.'],
      detailedSteps: ['سع_ك = 2 + 4 + 6 = 12 μF.'],
      result: '12 μF',
      page: 134,
    },
    commonMistakes: ['تطبيق قاعدة المقاومات (جمع المقلوبات) خطأً على المكثفات الموصلة توازي!'],
  },

  // ============ UNIT 6 ============
  {
    id: 'current-def',
    unitId: 'unit-6',
    lessonId: 'u6-l1',
    title: 'قانون شدة التيار الكهربائي',
    page: 141,
    important: true,
    bookFormulaLatex: 'I = \\frac{q}{t}',
    bookFormulaText: 'ت = ش ÷ ز',
    bookFormulaNote: 'من ص 141: يقاس بالأمبير (كولوم/ثانية).',
    easyFormulaLatex: 'q = I \\cdot t \\quad , \\quad t = \\frac{q}{I}',
    easyFormulaText: 'الشحنة = التيار × الزمن ، الزمن = الشحنة ÷ التيار',
    howToSimplify: ['مثلث التيار: الشحنة (ش) بالأعلى، والتيار (ت) والزمن (ز) بالأسفل.'],
    whenBookFormUsed: 'لحساب شدة التيار الكهربائي.',
    whenEasyFormUsed: 'لحساب كمية الشحنة المارة أو زمن مرورها.',
    verbalStatement: 'شدة التيار الكهربائي تساوي كمية الشحنة المارة خلال مقطع موصل في الثانية الواحدة.',
    variables: [
      { key: 'I', symbol: 'ت', latinSymbol: 'I', name: 'شدة التيار', unit: 'أمبير', unitType: 'current', rearrangedLatex: 'I = \\frac{q}{t}', rearrangedWords: 'ت = ش ÷ ز', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'q', symbol: 'ش', latinSymbol: 'q', name: 'الشحنة', unit: 'كولوم', unitType: 'charge', rearrangedLatex: 'q = I t', rearrangedWords: 'ش = ت × ز', rearrangeSteps: ['اضرب في ز.'] },
      { key: 't', symbol: 'ز', latinSymbol: 't', name: 'الزمن', unit: 'ث', unitType: 'time', rearrangedLatex: 't = \\frac{q}{I}', rearrangedWords: 'ز = ش ÷ ت', rearrangeSteps: ['اقسم ش على ت.'] },
    ],
    whenToUse: ['عند معرفة الشحنة والزمن في دائرة كهربائية.'],
    example: {
      problem: 'تمر شحنة 30 كولوم خلال سلك في 10 ثوان. احسب شدة التيار.',
      given: ['ش = 30 C', 'ز = 10 ث'],
      required: 'ت',
      simpleSteps: ['30 ÷ 10 = 3 أمبير.'],
      detailedSteps: ['ت = ش ÷ ز = 30 ÷ 10 = 3 أمبير.'],
      result: '3 أمبير',
      page: 141,
    },
    commonMistakes: ['ترك الزمن بالدقائق دون تحويله إلى ثوانٍ.'],
    solver: {
      solveFor: ['I', 'q', 't'],
      compute: (target, v) => {
        if (target === 'I') {
          if (v.t === 0) return { error: 'الزمن لا يساوي صفراً.' };
          const val = v.q / v.t;
          return { value: val, unit: 'أمبير', formulaLatex: 'I = \\frac{q}{t}', substitutionText: `ت = ${fmt(v.q)} ÷ ${fmt(v.t)} = ${fmt(val)} A`, simpleExplanation: ['نقسم الشحنة على الزمن بالثواني.'], detailedExplanation: [`ت = ${fmt(val)} أمبير.`] };
        }
        if (target === 'q') {
          const val = v.I * v.t;
          return { value: val, unit: 'كولوم', formulaLatex: 'q = I t', substitutionText: `ش = ${fmt(v.I)} × ${fmt(v.t)} = ${fmt(val)} C`, simpleExplanation: ['نضرب شدة التيار في الزمن.'], detailedExplanation: [`ش = ${fmt(val)} كولوم.`] };
        }
        if (v.I === 0) return { error: 'التيار لا يساوي صفراً.' };
        const val = v.q / v.I;
        return { value: val, unit: 'ث', formulaLatex: 't = \\frac{q}{I}', substitutionText: `ز = ${fmt(v.q)} ÷ ${fmt(v.I)} = ${fmt(val)} ث`, simpleExplanation: ['نقسم الشحنة على التيار.'], detailedExplanation: [`ز = ${fmt(val)} ث.`] };
      },
    },
  },
  {
    id: 'ohms-law',
    unitId: 'unit-6',
    lessonId: 'u6-l1',
    title: 'قانون أوم',
    page: 143,
    important: true,
    bookFormulaLatex: 'R = \\frac{V}{I}',
    bookFormulaText: 'م = جـ ÷ ت',
    bookFormulaNote: 'من ص 143: يتحقق عند ثبوت درجة حرارة الموصل.',
    easyFormulaLatex: 'V = I \\cdot R \\quad , \\quad I = \\frac{V}{R}',
    easyFormulaText: 'الجهد = التيار × المقاومة ، التيار = الجهد ÷ المقاومة',
    howToSimplify: ['مثلث أوم الأشهر: الجهد (جـ) بالأعلى، والمقاومة (م) والتيار (ت) بالأسفل.'],
    whenBookFormUsed: 'لحساب المقاومة الكهربائية من قراءتي الفولتميتر والأميتر.',
    whenEasyFormUsed: 'لحساب فرق الجهد أو شدة التيار فوراً.',
    verbalStatement: 'شدة التيار الكهربائي المار في موصل تتناسب طردياً مع فرق الجهد بين طرفيه عند ثبوت درجة الحرارة.',
    variables: [
      { key: 'R', symbol: 'م', latinSymbol: 'R', name: 'المقاومة', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R = \\frac{V}{I}', rearrangedWords: 'م = جـ ÷ ت', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'V', symbol: 'جـ', latinSymbol: 'V', name: 'فرق الجهد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: 'V = I \\cdot R', rearrangedWords: 'جـ = ت × م', rearrangeSteps: ['اضرب الطرفين في ت.'] },
      { key: 'I', symbol: 'ت', latinSymbol: 'I', name: 'شدة التيار', unit: 'أمبير', unitType: 'current', rearrangedLatex: 'I = \\frac{V}{R}', rearrangedWords: 'ت = جـ ÷ م', rearrangeSteps: ['اقسم جـ على م.'] },
    ],
    whenToUse: ['في تحليل أي مقاومة أو جزء من دائرة كهربائية.'],
    example: {
      problem: 'مقاومة 10 أوم يمر بها تيار 2 أمبير. احسب فرق الجهد بين طرفيها.',
      given: ['م = 10 Ω', 'ت = 2 A'],
      required: 'جـ',
      simpleSteps: ['2 × 10 = 20 فولت.'],
      detailedSteps: ['جـ = ت × م = 2 × 10 = 20 فولت.'],
      result: '20 فولت',
      page: 144,
    },
    commonMistakes: ['قسمة التيار على الجهد بدلاً من الجهد على التيار.'],
    solver: {
      solveFor: ['V', 'I', 'R'],
      compute: (target, v) => {
        if (target === 'V') {
          const val = v.I * v.R;
          return { value: val, unit: 'فولت', formulaLatex: 'V = I R', substitutionText: `جـ = ${fmt(v.I)} × ${fmt(v.R)} = ${fmt(val)} V`, simpleExplanation: ['نضرب التيار في المقاومة.'], detailedExplanation: [`جـ = ${fmt(val)} فولت.`] };
        }
        if (target === 'I') {
          if (v.R === 0) return { error: 'المقاومة لا تساوي صفراً.' };
          const val = v.V / v.R;
          return { value: val, unit: 'أمبير', formulaLatex: 'I = \\frac{V}{R}', substitutionText: `ت = ${fmt(v.V)} ÷ ${fmt(v.R)} = ${fmt(val)} A`, simpleExplanation: ['نقسم فرق الجهد على المقاومة.'], detailedExplanation: [`ت = ${fmt(val)} أمبير.`] };
        }
        if (v.I === 0) return { error: 'التيار لا يساوي صفراً.' };
        const val = v.V / v.I;
        return { value: val, unit: 'أوم', formulaLatex: 'R = \\frac{V}{I}', substitutionText: `م = ${fmt(v.V)} ÷ ${fmt(v.I)} = ${fmt(val)} Ω`, simpleExplanation: ['نقسم فرق الجهد على التيار.'], detailedExplanation: [`م = ${fmt(val)} أوم.`] };
      },
    },
  },
  {
    id: 'complete-circuit',
    unitId: 'unit-6',
    lessonId: 'u6-l1',
    title: 'قانون أوم للدائرة الكاملة',
    page: 142,
    important: true,
    bookFormulaLatex: 'I = \\frac{\\varepsilon}{R_{\\text{ext}} + r}',
    bookFormulaText: 'ت = ق ÷ (م_خ + م_د)',
    bookFormulaNote: 'من ص 142–143: حيث ق القوة الدافعة الكهربائية، م_د المقاومة الداخلية.',
    easyFormulaLatex: '\\varepsilon = I (R_{\\text{ext}} + r)',
    easyFormulaText: 'القوة الدافعة = التيار × مجموع المقاومتين (الخارجية + الداخلية)',
    howToSimplify: ['اضرب الطرفين في (م_خ + م_د) لإيجاد ق، أو اطرح م_د من (ق÷ت) لإيجاد م_خ.'],
    whenBookFormUsed: 'عند وجود مقاومة داخلية غير مهملة للبطارية.',
    whenEasyFormUsed: 'لحساب القوة الدافعة الكهربائية أو إحدى المقاومتين.',
    verbalStatement: 'شدة التيار في الدائرة الكاملة تساوي القوة الدافعة الكهربائية للمصدر مقسومة على مجموع المقاومتين الخارجية والداخلية.',
    variables: [
      { key: 'I', symbol: 'ت', latinSymbol: 'I', name: 'شدة التيار', unit: 'أمبير', unitType: 'current', rearrangedLatex: 'I = \\frac{\\varepsilon}{R + r}', rearrangedWords: 'ت = ق ÷ (م_خ + م_د)', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'emf', symbol: 'ق', latinSymbol: 'ε', name: 'القوة الدافعة', unit: 'فولت', unitType: 'voltage', rearrangedLatex: '\\varepsilon = I(R + r)', rearrangedWords: 'ق = ت × (م_خ + م_د)', rearrangeSteps: ['اضرب في (م_خ + م_د).'] },
      { key: 'R', symbol: 'م_خ', latinSymbol: 'R', name: 'المقاومة الخارجية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R = \\frac{\\varepsilon}{I} - r', rearrangedWords: 'م_خ = (ق ÷ ت) − م_د', rearrangeSteps: ['اقسم ق على ت ثم اطرح م_د.'] },
      { key: 'r', symbol: 'م_د', latinSymbol: 'r', name: 'المقاومة الداخلية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'r = \\frac{\\varepsilon}{I} - R', rearrangedWords: 'م_د = (ق ÷ ت) − م_خ', rearrangeSteps: ['اقسم ق على ت ثم اطرح م_خ.'] },
    ],
    whenToUse: ['في مسائل البطاريات التي يُذكر لها مقاومة داخلية (م_د).'],
    example: {
      problem: 'بطارية 24 فولت مقاومتها الداخلية 0.5 أوم يمر بها تيار 2 أمبير. ما المقاومة الخارجية؟',
      given: ['ق = 24 V', 'م_د = 0.5 Ω', 'ت = 2 A'],
      required: 'م_خ',
      simpleSteps: ['المقاومة الكلية = 24 ÷ 2 = 12 Ω. نطرح الداخلية 0.5 = 11.5 Ω.'],
      detailedSteps: ['م_خ = (24 ÷ 2) − 0.5 = 12 − 0.5 = 11.5 أوم.'],
      result: '11.5 أوم',
      page: 145,
    },
    commonMistakes: ['نسيان إضافة المقاومة الداخلية (م_د) في المقام.'],
    solver: {
      solveFor: ['I', 'emf', 'R', 'r'],
      compute: (target, v) => {
        if (target === 'I') {
          if (v.R + v.r === 0) return { error: 'مجموع المقاومات لا يساوي صفراً.' };
          const val = v.emf / (v.R + v.r);
          return { value: val, unit: 'أمبير', formulaLatex: 'I = \\frac{\\varepsilon}{R+r}', substitutionText: `ت = ${fmt(v.emf)} ÷ (${fmt(v.R)}+${fmt(v.r)}) = ${fmt(val)} A`, simpleExplanation: ['نجمع المقاومتين ثم نقسم القوة الدافعة على المجموع.'], detailedExplanation: [`ت = ${fmt(val)} أمبير.`] };
        }
        if (target === 'emf') {
          const val = v.I * (v.R + v.r);
          return { value: val, unit: 'فولت', formulaLatex: '\\varepsilon = I(R+r)', substitutionText: `ق = ${fmt(v.I)} × (${fmt(v.R)}+${fmt(v.r)}) = ${fmt(val)} V`, simpleExplanation: ['نجمع المقاومتين ونضرب في التيار.'], detailedExplanation: [`ق = ${fmt(val)} فولت.`] };
        }
        if (v.I === 0) return { error: 'التيار لا يساوي صفراً.' };
        if (target === 'R') {
          const val = v.emf / v.I - v.r;
          return { value: val, unit: 'أوم', formulaLatex: 'R = \\frac{\\varepsilon}{I} - r', substitutionText: `م_خ = (${fmt(v.emf)}÷${fmt(v.I)}) − ${fmt(v.r)} = ${fmt(val)} Ω`, simpleExplanation: ['نقسم القوة الدافعة على التيار ثم نطرح المقاومة الداخلية.'], detailedExplanation: [`م_خ = ${fmt(val)} أوم.`] };
        }
        const val = v.emf / v.I - v.R;
        return { value: val, unit: 'أوم', formulaLatex: 'r = \\frac{\\varepsilon}{I} - R', substitutionText: `م_د = (${fmt(v.emf)}÷${fmt(v.I)}) − ${fmt(v.R)} = ${fmt(val)} Ω`, simpleExplanation: ['نقسم القوة الدافعة على التيار ثم نطرح المقاومة الخارجية.'], detailedExplanation: [`م_د = ${fmt(val)} أوم.`] };
      },
    },
  },
  {
    id: 'resistors-series',
    unitId: 'unit-6',
    lessonId: 'u6-l2',
    title: 'توصيل المقاومات على التوالي',
    page: 148,
    bookFormulaLatex: 'R_{\\text{eq}} = R_1 + R_2 + R_3',
    bookFormulaText: 'م_ك = م₁ + م₂ + م₃',
    bookFormulaNote: 'من ص 148: العلاقة (4) — التيار متساوٍ ويتجزأ الجهد.',
    easyFormulaLatex: 'R_{\\text{eq}} = n \\cdot R \\; (\\text{لمقاومات متماثلة})',
    easyFormulaText: 'اجمع المقاومات مباشرة، وإذا كانت متماثلة اضرب عددها في قيمة الواحدة',
    howToSimplify: ['الجمع المباشر؛ لا توجد كسور.'],
    whenBookFormUsed: 'لجميع المقاومات المتصلة على التوالي.',
    whenEasyFormUsed: 'عند تساوي قيم المقاومات.',
    verbalStatement: 'المقاومة المكافئة لعدة مقاومات على التوالي تساوي مجموعها.',
    variables: [
      { key: 'R1', symbol: 'م₁', latinSymbol: 'R₁', name: 'المقاومة الأولى', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R_1', rearrangedWords: 'الأولى', rearrangeSteps: ['معطى.'] },
      { key: 'R2', symbol: 'م₂', latinSymbol: 'R₂', name: 'المقاومة الثانية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R_2', rearrangedWords: 'الثانية', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عندما يمر نفس التيار بجميع المقاومات دون تفرع.'],
    example: {
      problem: 'مقاومات (2 ، 4.5 ، 13) أوم متصلة على التوالي. احسب المقاومة المكافئة.',
      given: ['م₁ = 2 Ω', 'م₂ = 4.5 Ω', 'م₃ = 13 Ω'],
      required: 'م_ك',
      simpleSteps: ['2 + 4.5 + 13 = 19.5 أوم.'],
      detailedSteps: ['م_ك = 2 + 4.5 + 13 = 19.5 أوم.'],
      result: '19.5 أوم',
      page: 148,
    },
    commonMistakes: ['نسيان إضافة المقاومة الداخلية عند حساب تيار الدائرة.'],
  },
  {
    id: 'resistors-parallel',
    unitId: 'unit-6',
    lessonId: 'u6-l2',
    title: 'توصيل المقاومات على التوازي',
    page: 149,
    bookFormulaLatex: '\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}',
    bookFormulaText: '1/م_ك = 1/م₁ + 1/م₂ + 1/م₃',
    bookFormulaNote: 'من ص 149: العلاقة (3) — فرق الجهد متساوٍ ويتجزأ التيار.',
    easyFormulaLatex: 'R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2} \\quad , \\quad R_{\\text{eq}} = \\frac{R}{n}',
    easyFormulaText: 'لمقاومتين: الضرب ÷ الجمع ، ولمقاومات متماثلة: قيمة الواحدة ÷ عددها',
    howToSimplify: ['لمقاومتين اضربهما واقسم على مجموعهما؛ ولأكثر من اثنتين اجمع المقلوبات ثم اقلب الناتج!'],
    whenBookFormUsed: 'لثلاث مقاومات مختلفة فأكثر.',
    whenEasyFormUsed: 'لمقاومتين فقط أو عدة مقاومات متساوية.',
    verbalStatement: 'مقلوب المقاومة المكافئة لمقاومات على التوازي يساوي مجموع مقلوبات هذه المقاومات.',
    variables: [
      { key: 'R1', symbol: 'م₁', latinSymbol: 'R₁', name: 'المقاومة الأولى', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R_1', rearrangedWords: 'الأولى', rearrangeSteps: ['معطى.'] },
      { key: 'R2', symbol: 'م₂', latinSymbol: 'R₂', name: 'المقاومة الثانية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R_2', rearrangedWords: 'الثانية', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند اتصال المقاومات بين نفس النقطتين وتفرع التيار.'],
    example: {
      problem: 'ثلاث مقاومات (2، 4، 8) أوم على التوازي. احسب المقاومة المكافئة.',
      given: ['م₁ = 2 Ω', 'م₂ = 4 Ω', 'م₃ = 8 Ω'],
      required: 'م_ك',
      simpleSteps: ['1/2 + 1/4 + 1/8 = 7/8 ← نقلبها = 8/7 ≈ 1.14 أوم.'],
      detailedSteps: ['1/م_ك = (4+2+1)/8 = 7/8 ← م_ك = 8/7 أوم.'],
      result: '8/7 أوم (≈ 1.14 أوم)',
      page: 150,
    },
    commonMistakes: ['نسيان قلب الكسر النهائي!'],
  },
  {
    id: 'cells-series',
    unitId: 'unit-6',
    lessonId: 'u6-l3',
    title: 'توصيل الأعمدة الكهربائية على التوالي',
    page: 151,
    bookFormulaLatex: 'I = \\frac{n \\cdot \\varepsilon}{R_{\\text{ext}} + n \\cdot r}',
    bookFormulaText: 'ت = (عدد الأعمدة × قوة العمود) ÷ (م_خ + عدد الأعمدة × م_د)',
    bookFormulaNote: 'من ص 151: العلاقة (2) للأعمدة المتماثلة.',
    easyFormulaLatex: '\\varepsilon_{\\text{total}} = n \\cdot \\varepsilon \\quad , \\quad r_{\\text{total}} = n \\cdot r',
    easyFormulaText: 'القوة الدافعة الكلية = ن × ق ، والمقاومة الداخلية الكلية = ن × م_د',
    howToSimplify: ['احسب القوة الدافعة الكلية والمقاومة الداخلية الكلية أولاً ثم طبّق قانون الدائرة الكاملة.'],
    whenBookFormUsed: 'لأعمدة متماثلة على التوالي.',
    whenEasyFormUsed: 'لتسهيل الفهم قبل التعويض.',
    verbalStatement: 'عند توصيل أعمدة متماثلة على التوالي تساوي القوة الدافعة الكلية مجموع قواها وتزداد مقاومتها الداخلية بالجمع.',
    variables: [
      { key: 'n', symbol: 'ن', latinSymbol: 'n', name: 'عدد الأعمدة', unit: 'عدد', unitType: 'count', rearrangedLatex: 'n', rearrangedWords: 'عدد الأعمدة', rearrangeSteps: ['معطى.'] },
      { key: 'emf', symbol: 'ق', latinSymbol: 'ε', name: 'قوة العمود الواحد', unit: 'فولت', unitType: 'voltage', rearrangedLatex: '\\varepsilon', rearrangedWords: 'قوة العمود', rearrangeSteps: ['معطى.'] },
      { key: 'R', symbol: 'م_خ', latinSymbol: 'R', name: 'المقاومة الخارجية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R', rearrangedWords: 'الخارجية', rearrangeSteps: ['معطى.'] },
      { key: 'r', symbol: 'م_د', latinSymbol: 'r', name: 'الداخلية للعمود', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'r', rearrangedWords: 'الداخلية', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند الحاجة لقوة دافعة كهربائية كبيرة.'],
    example: {
      problem: '4 أعمدة متماثلة (ق = 1.5 V، م_د = 0.5 Ω) على التوالي مع م_خ = 100 Ω. احسب التيار.',
      given: ['ن = 4', 'ق = 1.5 V', 'م_د = 0.5 Ω', 'م_خ = 100 Ω'],
      required: 'ت',
      simpleSteps: ['(4×1.5) ÷ (100 + 4×0.5) = 6 ÷ 102 ≈ 0.059 أمبير.'],
      detailedSteps: ['ت = 6 ÷ (100 + 2) = 6 ÷ 102 ≈ 0.059 A (≈ 0.06 A في الكتاب).'],
      result: '≈ 0.06 أمبير',
      page: 156,
    },
    commonMistakes: ['ضرب (م_خ) أيضاً في عدد الأعمدة خطأً!'],
  },
  {
    id: 'cells-parallel',
    unitId: 'unit-6',
    lessonId: 'u6-l3',
    title: 'توصيل الأعمدة الكهربائية على التوازي',
    page: 152,
    bookFormulaLatex: 'I = \\frac{n \\cdot \\varepsilon}{n \\cdot R_{\\text{ext}} + r}',
    bookFormulaText: 'ت = (ن × ق) ÷ (ن × م_خ + م_د)',
    bookFormulaNote: 'من ص 152: للأعمدة المتماثلة؛ وتكافئ ق ÷ (م_خ + م_د/ن).',
    easyFormulaLatex: '\\varepsilon_{\\text{total}} = \\varepsilon \\quad , \\quad r_{\\text{total}} = \\frac{r}{n}',
    easyFormulaText: 'القوة الدافعة = قوة عمود واحد فقط ، المقاومة الداخلية = م_د ÷ عدد الأعمدة',
    howToSimplify: ['بضرب البسط والمقام في (ن) في الكسر ق/(م_خ + م_د/ن) نحصل على صيغة الكتاب (ن×ق)/(ن×م_خ + م_د).'],
    whenBookFormUsed: 'للحساب المباشر في سطر واحد.',
    whenEasyFormUsed: 'لفهم لماذا تقل المقاومة الداخلية مع ثبات الجهد.',
    verbalStatement: 'عند توصيل أعمدة متماثلة على التوازي تساوي القوة الدافعة الكلية قوة عمود واحد، وتُقسم المقاومة الداخلية على عددها.',
    variables: [
      { key: 'n', symbol: 'ن', latinSymbol: 'n', name: 'عدد الأعمدة', unit: 'عدد', unitType: 'count', rearrangedLatex: 'n', rearrangedWords: 'عدد الأعمدة', rearrangeSteps: ['معطى.'] },
      { key: 'emf', symbol: 'ق', latinSymbol: 'ε', name: 'قوة العمود', unit: 'فولت', unitType: 'voltage', rearrangedLatex: '\\varepsilon', rearrangedWords: 'قوة العمود', rearrangeSteps: ['معطى.'] },
      { key: 'R', symbol: 'م_خ', latinSymbol: 'R', name: 'المقاومة الخارجية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R', rearrangedWords: 'الخارجية', rearrangeSteps: ['معطى.'] },
      { key: 'r', symbol: 'م_د', latinSymbol: 'r', name: 'المقاومة الداخلية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'r', rearrangedWords: 'الداخلية', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند توصيل أعمدة متماثلة على التوازي لتقليل المقاومة الداخلية.'],
    example: {
      problem: '4 أعمدة متماثلة (1.5 V، 0.5 Ω) على التوازي مع م_خ = 100 Ω. احسب التيار.',
      given: ['ن = 4', 'ق = 1.5', 'م_د = 0.5', 'م_خ = 100'],
      required: 'ت',
      simpleSteps: ['1.5 ÷ (100 + 0.5/4) = 1.5 ÷ 100.125 ≈ 0.015 أمبير.'],
      detailedSteps: ['ت = (4 × 1.5) ÷ (4 × 100 + 0.5) = 6 ÷ 400.5 ≈ 0.015 أمبير.'],
      result: '0.015 أمبير',
      page: 156,
    },
    commonMistakes: ['جمع قوى الأعمدة في التوازي بدلاً من أخذ قيمة عمود واحد!'],
  },
  {
    id: 'cells-mixed',
    unitId: 'unit-6',
    lessonId: 'u6-l3',
    title: 'توصيل الأعمدة على التضاعف (مختلط)',
    page: 153,
    bookFormulaLatex: 'I = \\frac{s \\cdot p \\cdot \\varepsilon}{p \\cdot R_{\\text{ext}} + s \\cdot r}',
    bookFormulaText: 'ت = (س × ص × ق) ÷ (ص × م_خ + س × م_د)',
    bookFormulaNote: 'من ص 153: س عدد الأعمدة في الصف الواحد (توالي)، ص عدد الصفوف (توازي).',
    easyFormulaLatex: '\\varepsilon_{\\text{tot}} = s\\cdot\\varepsilon \\; , \\; r_{\\text{tot}} = \\frac{s\\cdot r}{p}',
    easyFormulaText: 'القوة = أعمدة الصف × ق ، الداخلية = (أعمدة الصف × م_د) ÷ عدد الصفوف',
    howToSimplify: ['احسب صفاً واحداً أولاً (توالي)، ثم اعتبر الصفوف متصلة على التوازي!'],
    whenBookFormUsed: 'للتعويض المباشر في مسألة واحدة.',
    whenEasyFormUsed: 'للتفكير المنهجي وعدم الخلط بين س وص.',
    verbalStatement: 'في توصيل التضاعف نضرب حاصل عدد الأعمدة بالصف في عدد الصفوف في قوة العمود ونقسمه على (عدد الصفوف×م_خ + عدد أعمدة الصف×م_د).',
    variables: [
      { key: 's', symbol: 'س', latinSymbol: 's', name: 'أعمدة في كل صف', unit: 'عدد', unitType: 'count', rearrangedLatex: 's', rearrangedWords: 'أعمدة الصف', rearrangeSteps: ['معطى.'] },
      { key: 'p', symbol: 'ص', latinSymbol: 'p', name: 'عدد الصفوف', unit: 'عدد', unitType: 'count', rearrangedLatex: 'p', rearrangedWords: 'عدد الصفوف', rearrangeSteps: ['معطى.'] },
      { key: 'emf', symbol: 'ق', latinSymbol: 'ε', name: 'قوة العمود', unit: 'فولت', unitType: 'voltage', rearrangedLatex: '\\varepsilon', rearrangedWords: 'قوة العمود', rearrangeSteps: ['معطى.'] },
      { key: 'R', symbol: 'م_خ', latinSymbol: 'R', name: 'الخارجية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'R', rearrangedWords: 'الخارجية', rearrangeSteps: ['معطى.'] },
      { key: 'r', symbol: 'م_د', latinSymbol: 'r', name: 'الداخلية', unit: 'أوم', unitType: 'resistance', rearrangedLatex: 'r', rearrangedWords: 'الداخلية', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['عند ترتيب مجموعة كبيرة من الأعمدة في صفوف متوازية.'],
    example: {
      problem: '12 عموداً في 4 صفوف متوازية، كل صف به 3 أعمدة (1.5 V، 0.25 Ω) مع م_خ = 0.5 Ω. احسب التيار.',
      given: ['س = 3', 'ص = 4', 'ق = 1.5', 'م_د = 0.25', 'م_خ = 0.5'],
      required: 'ت',
      simpleSteps: ['(3×4×1.5) ÷ (4×0.5 + 3×0.25) = 18 ÷ 2.75 ≈ 6.55 أمبير.'],
      detailedSteps: ['ت = 18 ÷ (2 + 0.75) = 18 ÷ 2.75 = 6.545 أمبير.'],
      result: '≈ 6.55 أمبير',
      page: 154,
    },
    commonMistakes: ['عكس (س) و(ص) في المقام!'],
  },

  // ============ UNIT 7 ============
  {
    id: 'temp-c-k',
    unitId: 'unit-7',
    lessonId: 'u7-l1',
    title: 'التحويل بين المئوي والكلفن (المطلق)',
    page: 164,
    important: true,
    bookFormulaLatex: 'K = C + 273',
    bookFormulaText: 'K° = C° + 273',
    bookFormulaNote: 'من ص 164: الصفر المطلق = −273°م = 0 كلفن.',
    easyFormulaLatex: 'C = K - 273',
    easyFormulaText: 'للكلفن نجمع 273 ، وللمئوي نطرح 273',
    howToSimplify: ['تذكر: الكلفن دائماً أكبر من المئوي بمقدار 273.'],
    whenBookFormUsed: 'للتحويل من المئوي إلى الكلفن (ضروري في قوانين الغازات).',
    whenEasyFormUsed: 'للتحويل من الكلفن إلى المئوي.',
    verbalStatement: 'درجة الحرارة المطلقة (كلفن) تساوي الدرجة المئوية مضافاً إليها 273.',
    variables: [
      { key: 'K', symbol: 'K', latinSymbol: 'K', name: 'المطلق (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'K = C + 273', rearrangedWords: 'K = C + 273', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'C', symbol: '°م', latinSymbol: '°C', name: 'المئوي', unit: '°C', unitType: 'temperature', rearrangedLatex: 'C = K - 273', rearrangedWords: 'C = K − 273', rearrangeSteps: ['اطرح 273 من الطرفين.'] },
    ],
    whenToUse: ['قبل أي تعويض في قوانين الغازات.'],
    example: {
      problem: 'حوّل 27°م إلى كلفن.',
      given: ['C = 27°م'],
      required: 'K',
      simpleSteps: ['27 + 273 = 300 كلفن.'],
      detailedSteps: ['K = 27 + 273 = 300 K.'],
      result: '300 K',
      page: 164,
    },
    commonMistakes: ['طرح 273 بدلاً من إضافتها عند التحويل إلى كلفن!'],
  },
  {
    id: 'temp-c-f',
    unitId: 'unit-7',
    lessonId: 'u7-l1',
    title: 'التحويل بين المئوي والفهرنهايتي',
    page: 165,
    bookFormulaLatex: 'C = \\frac{5}{9}(F - 32) \\quad , \\quad F = \\frac{9}{5}C + 32',
    bookFormulaText: '°م = (5/9)(°F − 32)  ،  °F = (9/5)×°م + 32',
    bookFormulaNote: 'من ص 165: العلاقة العامة C/100 = (F−32)/180 = (K−273)/100.',
    easyFormulaLatex: 'F = 1.8\\,C + 32',
    easyFormulaText: 'للفهرنهايت: اضرب المئوي في 1.8 ثم أضف 32',
    howToSimplify: ['بما أن 9/5 = 1.8، اضرب المئوي في 1.8 واجمع 32 مباشرة!'],
    whenBookFormUsed: 'للتحويل بين جميع التدريجات الثلاثة.',
    whenEasyFormUsed: 'للحساب السريع بالآلة الحاسبة.',
    verbalStatement: 'الدرجة الفهرنهايتية تساوي حاصل ضرب المئوية في تسعة أخماس مضافاً إليه 32.',
    variables: [
      { key: 'C', symbol: '°م', latinSymbol: '°C', name: 'المئوي', unit: '°C', unitType: 'temperature', rearrangedLatex: 'C = \\frac{5}{9}(F-32)', rearrangedWords: 'C = (F−32) ÷ 1.8', rearrangeSteps: ['اطرح 32 ثم اقسم على 1.8.'] },
      { key: 'F', symbol: '°F', latinSymbol: '°F', name: 'الفهرنهايتي', unit: '°F', unitType: 'temperature', rearrangedLatex: 'F = 1.8C + 32', rearrangedWords: 'F = 1.8×C + 32', rearrangeSteps: ['اضرب في 1.8 ثم أضف 32.'] },
    ],
    whenToUse: ['عند طلب تحويل قراءة ترمومتر بين المئوي والفهرنهايت.'],
    example: {
      problem: 'حوّل 444.6°م إلى فهرنهايت.',
      given: ['C = 444.6°م'],
      required: 'F',
      simpleSteps: ['(1.8 × 444.6) + 32 = 832.28°F.'],
      detailedSteps: ['F = (9/5) × 444.6 + 32 = 800.28 + 32 = 832.28°F.'],
      result: '832.28°F',
      page: 165,
    },
    commonMistakes: ['إضافة 32 قبل الضرب في 1.8 عند التحويل من المئوي للفهرنهايت!'],
  },
  {
    id: 'heat-quantity',
    unitId: 'unit-7',
    lessonId: 'u7-l2',
    title: 'قانون كمية الحرارة المكتسبة أو المفقودة',
    page: 169,
    important: true,
    bookFormulaLatex: 'Q = m \\cdot c \\cdot \\Delta T',
    bookFormulaText: 'حر = ك × ح_ن × ΔT',
    bookFormulaNote: 'من ص 168–169: ΔT هو التغير في درجة الحرارة (النهائية − الابتدائية).',
    easyFormulaLatex: '\\Delta T = \\frac{Q}{m \\cdot c} \\quad , \\quad c = \\frac{Q}{m \\cdot \\Delta T}',
    easyFormulaText: 'لمعرفة أي مجهول في الطرف الأيمن: اقسم كمية الحرارة على حاصل ضرب المجهولَين الآخرَين!',
    howToSimplify: ['تذكّرها: "كمية الحرارة فوق، والباقي (ك × ح_ن × ΔT) تحت".'],
    whenBookFormUsed: 'لحساب كمية الحرارة اللازمة لتسخين أو تبريد جسم.',
    whenEasyFormUsed: 'لحساب الكتلة أو الحرارة النوعية أو فرق الحرارة.',
    verbalStatement: 'كمية الحرارة المكتسبة أو المفقودة تساوي حاصل ضرب كتلة الجسم في حرارته النوعية في التغير في درجة حرارته.',
    variables: [
      { key: 'Q', symbol: 'حر', latinSymbol: 'Q', name: 'كمية الحرارة', unit: 'جول', unitType: 'energy', rearrangedLatex: 'Q = m c \\Delta T', rearrangedWords: 'حر = ك × ح_ن × ΔT', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{Q}{c\\Delta T}', rearrangedWords: 'ك = حر ÷ (ح_ن × ΔT)', rearrangeSteps: ['اقسم على ح_ن × ΔT.'] },
      { key: 'c', symbol: 'ح_ن', latinSymbol: 'c', name: 'الحرارة النوعية', unit: 'J/kg·°C', unitType: 'specificHeat', rearrangedLatex: 'c = \\frac{Q}{m\\Delta T}', rearrangedWords: 'ح_ن = حر ÷ (ك × ΔT)', rearrangeSteps: ['اقسم على ك × ΔT.'] },
      { key: 'dT', symbol: 'ΔT', latinSymbol: 'ΔT', name: 'فرق درجات الحرارة', unit: '°C', unitType: 'deltaT', rearrangedLatex: '\\Delta T = \\frac{Q}{m c}', rearrangedWords: 'ΔT = حر ÷ (ك × ح_ن)', rearrangeSteps: ['اقسم على ك × ح_ن.'] },
    ],
    whenToUse: ['في مسائل التسخين والتبريد والمسعرات الحرارية.'],
    example: {
      problem: '1.6 كجم ماء (ح_ن = 4200 J/kg·°C) سُخن من 25°م إلى 40°م. احسب كمية الحرارة.',
      given: ['ك = 1.6 كجم', 'ح_ن = 4200', 'ΔT = 40 − 25 = 15°م'],
      required: 'حر',
      simpleSteps: ['1.6 × 4200 × 15 = 100,800 جول.'],
      detailedSteps: ['حر = ك × ح_ن × ΔT = 1.6 × 4200 × 15 = 100800 جول.'],
      result: '100,800 جول',
      page: 169,
    },
    commonMistakes: ['خلط وحدات (جم وسعر) مع (كجم وجول)!'],
    solver: {
      solveFor: ['Q', 'm', 'c', 'dT'],
      compute: (target, v) => {
        if (target === 'Q') {
          const val = v.m * v.c * v.dT;
          return { value: val, unit: 'جول', formulaLatex: 'Q = m c \\Delta T', substitutionText: `حر = ${fmt(v.m)} × ${fmt(v.c)} × ${fmt(v.dT)} = ${fmt(val)} جول`, simpleExplanation: ['نضرب الكتلة في الحرارة النوعية في فرق الحرارة.'], detailedExplanation: [`حر = ${fmt(val)} جول (≈ ${fmt(val / 4.2)} سعر).`] };
        }
        if (target === 'm') {
          if (v.c * v.dT === 0) return { error: 'المقام لا يساوي صفراً.' };
          const val = v.Q / (v.c * v.dT);
          return { value: val, unit: 'كجم', formulaLatex: 'm = \\frac{Q}{c\\Delta T}', substitutionText: `ك = ${fmt(v.Q)} ÷ (${fmt(v.c)}×${fmt(v.dT)}) = ${fmt(val)} كجم`, simpleExplanation: ['نقسم الحرارة على (ح_ن × ΔT).'], detailedExplanation: [`ك = ${fmt(val)} كجم.`] };
        }
        if (target === 'c') {
          if (v.m * v.dT === 0) return { error: 'المقام لا يساوي صفراً.' };
          const val = v.Q / (v.m * v.dT);
          return { value: val, unit: 'J/kg·°C', formulaLatex: 'c = \\frac{Q}{m\\Delta T}', substitutionText: `ح_ن = ${fmt(v.Q)} ÷ (${fmt(v.m)}×${fmt(v.dT)}) = ${fmt(val)} J/kg·°C`, simpleExplanation: ['نقسم الحرارة على (الكتلة × ΔT).'], detailedExplanation: [`ح_ن = ${fmt(val)} جول/كجم·°م.`] };
        }
        if (v.m * v.c === 0) return { error: 'المقام لا يساوي صفراً.' };
        const val = v.Q / (v.m * v.c);
        return { value: val, unit: '°C', formulaLatex: '\\Delta T = \\frac{Q}{mc}', substitutionText: `ΔT = ${fmt(v.Q)} ÷ (${fmt(v.m)}×${fmt(v.c)}) = ${fmt(val)} °C`, simpleExplanation: ['نقسم الحرارة على (الكتلة × ح_ن).'], detailedExplanation: [`ΔT = ${fmt(val)}°م.`] };
      },
    },
  },
  {
    id: 'heat-capacity',
    unitId: 'unit-7',
    lessonId: 'u7-l2',
    title: 'قانون السعة الحرارية للجسم',
    page: 170,
    bookFormulaLatex: 'C_h = m \\cdot c = \\frac{Q}{\\Delta T}',
    bookFormulaText: 'سع_ح = ك × ح_ن = حر ÷ ΔT',
    bookFormulaNote: 'من ص 170: وحدة القياس جول/°م (أو سعر/°م).',
    easyFormulaLatex: 'Q = C_h \\cdot \\Delta T',
    easyFormulaText: 'كمية الحرارة = السعة الحرارية للجسم × فرق الحرارة',
    howToSimplify: ['السعة الحرارية تختصر حاصل ضرب (ك × ح_ن) في رقم واحد للجسم كله!'],
    whenBookFormUsed: 'لحساب السعة الحرارية لجسم من كتلته وحرارته النوعية.',
    whenEasyFormUsed: 'لحساب كمية الحرارة عندما تكون السعة الحرارية معلومة.',
    verbalStatement: 'السعة الحرارية للجسم تساوي حاصل ضرب كتلته في حرارته النوعية، وهي كمية الحرارة اللازمة لرفع حرارته درجة مئوية واحدة.',
    variables: [
      { key: 'Ch', symbol: 'سع_ح', latinSymbol: 'C_h', name: 'السعة الحرارية', unit: 'J/°C', unitType: 'heatCapacity', rearrangedLatex: 'C_h = m c', rearrangedWords: 'سع_ح = ك × ح_ن', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'm', symbol: 'ك', latinSymbol: 'm', name: 'الكتلة', unit: 'كجم', unitType: 'mass', rearrangedLatex: 'm = \\frac{C_h}{c}', rearrangedWords: 'ك = سع_ح ÷ ح_ن', rearrangeSteps: ['اقسم على ح_ن.'] },
      { key: 'c', symbol: 'ح_ن', latinSymbol: 'c', name: 'الحرارة النوعية', unit: 'J/kg·°C', unitType: 'specificHeat', rearrangedLatex: 'c = \\frac{C_h}{m}', rearrangedWords: 'ح_ن = سع_ح ÷ ك', rearrangeSteps: ['اقسم على ك.'] },
    ],
    whenToUse: ['للتمييز بين خاصية المادة (ح_ن) وخاصية الجسم بأكمله (سع_ح).'],
    example: {
      problem: 'كتلة ألومنيوم 5 كجم وحرارتها النوعية 924 جول/كجم·°م. احسب سعتها الحرارية.',
      given: ['ك = 5 كجم', 'ح_ن = 924'],
      required: 'سع_ح',
      simpleSteps: ['5 × 924 = 4620 جول/°م.'],
      detailedSteps: ['سع_ح = ك × ح_ن = 5 × 924 = 4620 جول/°م.'],
      result: '4620 جول/°م',
      page: 170,
    },
    commonMistakes: ['الخلط بين الحرارة النوعية (لكل 1 كجم) والسعة الحرارية (للجسم كله).'],
  },
  {
    id: 'thermal-conduction',
    unitId: 'unit-7',
    lessonId: 'u7-l3',
    title: 'قانون التوصيل الحراري',
    page: 172,
    bookFormulaLatex: '\\frac{Q}{t} = k \\cdot A \\cdot \\frac{\\Delta T}{d}',
    bookFormulaText: 'حر ÷ ز = م_تـح × س × (ΔT ÷ ف)',
    bookFormulaNote: 'من ص 172: حيث (ΔT ÷ ف) هو منحدر درجة الحرارة.',
    easyFormulaLatex: 'Q = k \\cdot A \\cdot t \\cdot \\frac{\\Delta T}{d}',
    easyFormulaText: 'كمية الحرارة المنقولة = معامل التوصيل × المساحة × الزمن × منحدر الحرارة',
    howToSimplify: ['اضرب الطرفين في الزمن (ز) لحساب كمية الحرارة الكلية المنقولة.'],
    whenBookFormUsed: 'لحساب معدل انتقال الحرارة في الثانية الواحدة.',
    whenEasyFormUsed: 'لحساب الحرارة المنقولة خلال زمن معلوم (ز).',
    verbalStatement: 'معدل انتقال الحرارة بالتوصيل خلال ساق يتناسب طردياً مع مساحة المقطع ومنحدر درجة الحرارة.',
    variables: [
      { key: 'k', symbol: 'م_تـح', latinSymbol: 'k', name: 'معامل التوصيل', unit: 'J/s·m·°C', unitType: 'thermalCond', rearrangedLatex: 'k = \\frac{Q \\cdot d}{t \\cdot A \\cdot \\Delta T}', rearrangedWords: 'م_تـح = (حر×ف) ÷ (ز×س×ΔT)', rearrangeSteps: ['اضرب تبادلياً لعزل م_تـح.'] },
      { key: 'A', symbol: 'س', latinSymbol: 'A', name: 'مساحة المقطع', unit: 'م²', unitType: 'area', rearrangedLatex: 'A', rearrangedWords: 'المساحة', rearrangeSteps: ['معطى.'] },
      { key: 'd', symbol: 'ف', latinSymbol: 'd', name: 'الطول / السمك', unit: 'م', unitType: 'length', rearrangedLatex: 'd', rearrangedWords: 'المسافة', rearrangeSteps: ['معطى.'] },
    ],
    whenToUse: ['في مسائل انتقال الحرارة عبر قضبان أو جدران معدنية.'],
    example: {
      problem: 'إناء جداره سمكه 1.5 مم، ماء داخله 85°م والجو 25°م. احسب منحدر درجة الحرارة.',
      given: ['ΔT = 85 − 25 = 60°م', 'ف = 1.5×10⁻³ م'],
      required: 'ΔT ÷ ف',
      simpleSteps: ['60 ÷ 0.0015 = 40,000 °م/م.'],
      detailedSteps: ['منحدر الحرارة = 60 ÷ (1.5×10⁻³) = 4×10⁴ °م/م.'],
      result: '4×10⁴ °م/م',
      page: 177,
    },
    commonMistakes: ['نسيان تحويل الدقيقة إلى ثوانٍ أو سم² إلى م².'],
  },

  // ============ UNIT 8 ============
  {
    id: 'linear-expansion',
    unitId: 'unit-8',
    lessonId: 'u8-l1',
    title: 'قانون التمدد الطولي للأجسام الصلبة',
    page: 180,
    important: true,
    bookFormulaLatex: '\\Delta L = L_1 \\cdot \\alpha \\cdot \\Delta T \\quad , \\quad L_2 = L_1(1 + \\alpha \\Delta T)',
    bookFormulaText: 'Δل = ل₁ × م_ط × ΔT  ،  ل₂ = ل₁(1 + م_ط ΔT)',
    bookFormulaNote: 'من ص 180–181: العلاقة (3) و(4) و(5).',
    easyFormulaLatex: '\\alpha = \\frac{\\Delta L}{L_1 \\cdot \\Delta T}',
    easyFormulaText: 'الزيادة في الطول = الطول الأصلي × معامل التمدد × ارتفاع الحرارة',
    howToSimplify: ['احسب الزيادة (Δل) أولاً ثم اجمعها مع الطول الأصلي (ل₂ = ل₁ + Δل) لتجنب الأقواس!'],
    whenBookFormUsed: 'لحساب الطول النهائي في خطوة واحدة.',
    whenEasyFormUsed: 'لحساب الزيادة في الطول فقط أو معامل التمدد الطولي.',
    verbalStatement: 'الزيادة في طول الجسم الصلب تتناسب طردياً مع طوله الأصلي ومقدار ارتفاع درجة حرارته.',
    variables: [
      { key: 'dL', symbol: 'Δل', latinSymbol: 'ΔL', name: 'الزيادة في الطول', unit: 'م أو سم', unitType: 'length', rearrangedLatex: '\\Delta L = L_1 \\alpha \\Delta T', rearrangedWords: 'Δل = ل₁ × م_ط × ΔT', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'L1', symbol: 'ل₁', latinSymbol: 'L₁', name: 'الطول الأصلي', unit: 'م أو سم', unitType: 'length', rearrangedLatex: 'L_1 = \\frac{\\Delta L}{\\alpha \\Delta T}', rearrangedWords: 'ل₁ = Δل ÷ (م_ط × ΔT)', rearrangeSteps: ['اقسم على م_ط × ΔT.'] },
      { key: 'alpha', symbol: 'م_ط', latinSymbol: 'α', name: 'معامل التمدد الطولي', unit: '(°م)⁻¹', unitType: 'thermalCoeff', rearrangedLatex: '\\alpha = \\frac{\\Delta L}{L_1 \\Delta T}', rearrangedWords: 'م_ط = Δل ÷ (ل₁ × ΔT)', rearrangeSteps: ['اقسم على ل₁ × ΔT.'] },
      { key: 'dT', symbol: 'ΔT', latinSymbol: 'ΔT', name: 'الارتفاع في الحرارة', unit: '°م', unitType: 'deltaT', rearrangedLatex: '\\Delta T = \\frac{\\Delta L}{L_1 \\alpha}', rearrangedWords: 'ΔT = Δل ÷ (ل₁ × م_ط)', rearrangeSteps: ['اقسم على ل₁ × م_ط.'] },
    ],
    whenToUse: ['في مسائل تسخين القضبان والأسلاك المعدنية.'],
    example: {
      problem: 'ساق حديد طولها 100 سم سُخنت من 20°م إلى 100°م (م_ط = 0.000011). احسب الزيادة في طولها.',
      given: ['ل₁ = 100 سم', 'ΔT = 80°م', 'م_ط = 1.1×10⁻⁵'],
      required: 'Δل',
      simpleSteps: ['100 × 0.000011 × 80 = 0.088 سم.'],
      detailedSteps: ['Δل = 100 × 0.000011 × (100 − 20) = 0.088 سم.'],
      result: '0.088 سم',
      page: 182,
    },
    commonMistakes: ['الخلط بين (Δل) الزيادة في الطول و(ل₂) الطول النهائي.'],
    reviewFlag: { page: 180, reason: 'طُبع في الكتاب (ΔT = T₁ − T₂) بينما التطبيق الصحيح في جميع الأمثلة المحلولة (ΔT = T₂ − T₁).' },
    solver: {
      solveFor: ['dL', 'alpha', 'dT'],
      compute: (target, v) => {
        if (target === 'dL') {
          const val = v.L1 * v.alpha * v.dT;
          return { value: val, unit: 'م', formulaLatex: '\\Delta L = L_1 \\alpha \\Delta T', substitutionText: `Δل = ${fmt(v.L1)} × ${fmt(v.alpha)} × ${fmt(v.dT)} = ${fmt(val)} م (ل₂ = ${fmt(v.L1 + val)} م)`, simpleExplanation: ['نضرب الطول الأصلي في معامل التمدد في فرق الحرارة.'], detailedExplanation: [`Δل = ${fmt(val)} م`, `الطول النهائي = ${fmt(v.L1)} + ${fmt(val)} = ${fmt(v.L1 + val)} م.`] };
        }
        if (target === 'alpha') {
          if (v.L1 * v.dT === 0) return { error: 'المقام لا يساوي صفراً.' };
          const val = v.dL / (v.L1 * v.dT);
          return { value: val, unit: '(°م)⁻¹', formulaLatex: '\\alpha = \\frac{\\Delta L}{L_1 \\Delta T}', substitutionText: `م_ط = ${fmt(v.dL)} ÷ (${fmt(v.L1)}×${fmt(v.dT)}) = ${fmt(val)} °C⁻¹`, simpleExplanation: ['نقسم الزيادة في الطول على (الطول الأصلي × فرق الحرارة).'], detailedExplanation: [`م_ط = ${fmt(val)} (°م)⁻¹.`] };
        }
        if (v.L1 * v.alpha === 0) return { error: 'المقام لا يساوي صفراً.' };
        const val = v.dL / (v.L1 * v.alpha);
        return { value: val, unit: '°م', formulaLatex: '\\Delta T = \\frac{\\Delta L}{L_1 \\alpha}', substitutionText: `ΔT = ${fmt(v.dL)} ÷ (${fmt(v.L1)}×${fmt(v.alpha)}) = ${fmt(val)} °C`, simpleExplanation: ['نقسم الزيادة في الطول على (ل₁ × م_ط).'], detailedExplanation: [`ΔT = ${fmt(val)}°م.`] };
      },
    },
  },
  {
    id: 'volume-expansion',
    unitId: 'unit-8',
    lessonId: 'u8-l1',
    title: 'التمدد الحجمي والعلاقة مع التمدد الطولي',
    page: 183,
    bookFormulaLatex: '\\Delta V = V_1 \\cdot \\beta \\cdot \\Delta T \\quad , \\quad \\beta = 3 \\alpha',
    bookFormulaText: 'Δح = ح₁ × م_ح × ΔT  ،  م_ح = 3 × م_ط',
    bookFormulaNote: 'من ص 183: العلاقة (2) و(3) و(5).',
    easyFormulaLatex: 'V_2 = V_1 (1 + 3\\alpha \\Delta T)',
    easyFormulaText: 'إذا أعطاك م_ط لجسم ثلاثي الأبعاد: اضربه في 3 أولاً لتحصل على م_ح!',
    howToSimplify: ['لأن للحجم 3 أبعاد (طول، عرض، ارتفاع) فإن معامل التمدد الحجمي يساوي 3 أمثال الطولي.'],
    whenBookFormUsed: 'عند معرفة معامل التمدد الحجمي مباشرة.',
    whenEasyFormUsed: 'عند معرفة معامل التمدد الطولي فقط لجسم صلب.',
    verbalStatement: 'الزيادة في حجم الجسم تتناسب طردياً مع حجمه الأصلي وفرق الحرارة، ومعامل التمدد الحجمي يساوي ثلاثة أمثال معامل التمدد الطولي.',
    variables: [
      { key: 'dV', symbol: 'Δح', latinSymbol: 'ΔV', name: 'الزيادة في الحجم', unit: 'سم³ أو م³', unitType: 'volume', rearrangedLatex: '\\Delta V = V_1 \\beta \\Delta T', rearrangedWords: 'Δح = ح₁ × م_ح × ΔT', rearrangeSteps: ['الصيغة الأصلية.'] },
      { key: 'V1', symbol: 'ح₁', latinSymbol: 'V₁', name: 'الحجم الأصلي', unit: 'سم³ أو م³', unitType: 'volume', rearrangedLatex: 'V_1 = \\frac{\\Delta V}{\\beta \\Delta T}', rearrangedWords: 'ح₁ = Δح ÷ (م_ح × ΔT)', rearrangeSteps: ['اقسم على م_ح × ΔT.'] },
      { key: 'beta', symbol: 'م_ح', latinSymbol: 'β', name: 'معامل التمدد الحجمي', unit: '(°م)⁻¹', unitType: 'thermalCoeff', rearrangedLatex: '\\beta = 3\\alpha', rearrangedWords: 'م_ح = 3 × م_ط', rearrangeSteps: ['اضرب معامل التمدد الطولي في 3.'] },
    ],
    whenToUse: ['في مسائل تمدد الكرات والمكعبات والسوائل.'],
    example: {
      problem: 'قطعة زجاج زاد حجمها 0.54 سم³ عند تسخينها من 20°م إلى 120°م (م_ط = 0.000009). احسب حجمها الأصلي.',
      given: ['Δح = 0.54 سم³', 'ΔT = 100°م', 'م_ط = 9×10⁻⁶'],
      required: 'ح₁',
      simpleSteps: ['م_ح = 3 × 9×10⁻⁶ = 2.7×10⁻⁵. ح₁ = 0.54 ÷ (2.7×10⁻⁵ × 100) = 200 سم³.'],
      detailedSteps: ['م_ح = 3 × 0.000009 = 0.000027.', 'ح₁ = 0.54 ÷ (0.000027 × 100) = 200 سم³.'],
      result: '200 سم³',
      page: 184,
    },
    commonMistakes: ['نسيان ضرب معامل التمدد الطولي في 3 عند حساب تمدد حجمي!'],
  },
  {
    id: 'boyles-law',
    unitId: 'unit-8',
    lessonId: 'u8-l2',
    title: 'قانون بويل (ثبوت درجة الحرارة)',
    page: 189,
    important: true,
    bookFormulaLatex: 'P_1 \\cdot V_1 = P_2 \\cdot V_2',
    bookFormulaText: 'ض₁ × ح₁ = ض₂ × ح₂ = كمية ثابتة',
    bookFormulaNote: 'من ص 189: العملية الأيزوثرمية — علاقة عكسية بين الضغط والحجم.',
    easyFormulaLatex: 'V_2 = \\frac{P_1 V_1}{P_2} \\quad , \\quad P_2 = \\frac{P_1 V_1}{V_2}',
    easyFormulaText: 'اضرب ضغط وحجم الحالة الأولى واقسم على المعلوم في الحالة الثانية!',
    howToSimplify: ['احفظ القاعدة الذهبية: ضغط×حجم (قبل) ÷ الرقم الثالث = المجهول!'],
    whenBookFormUsed: 'للمقارنة بين حالتي الغاز عند ثبوت الحرارة.',
    whenEasyFormUsed: 'لاستخراج ض₂ أو ح₂ في خطوة واحدة.',
    verbalStatement: 'حاصل ضرب حجم كمية معينة من غاز في ضغطه عند ثبوت درجة الحرارة يساوي كمية ثابتة.',
    variables: [
      { key: 'P1', symbol: 'ض₁', latinSymbol: 'P₁', name: 'الضغط الأول', unit: 'Pa / cmHg', unitType: 'pressure', rearrangedLatex: 'P_1 = \\frac{P_2 V_2}{V_1}', rearrangedWords: 'ض₁ = (ض₂×ح₂) ÷ ح₁', rearrangeSteps: ['اقسم على ح₁.'] },
      { key: 'V1', symbol: 'ح₁', latinSymbol: 'V₁', name: 'الحجم الأول', unit: 'L / m³', unitType: 'volume', rearrangedLatex: 'V_1 = \\frac{P_2 V_2}{P_1}', rearrangedWords: 'ح₁ = (ض₂×ح₂) ÷ ض₁', rearrangeSteps: ['اقسم على ض₁.'] },
      { key: 'P2', symbol: 'ض₂', latinSymbol: 'P₂', name: 'الضغط الثاني', unit: 'Pa / cmHg', unitType: 'pressure', rearrangedLatex: 'P_2 = \\frac{P_1 V_1}{V_2}', rearrangedWords: 'ض₂ = (ض₁×ح₁) ÷ ح₂', rearrangeSteps: ['اقسم على ح₂.'] },
      { key: 'V2', symbol: 'ح₂', latinSymbol: 'V₂', name: 'الحجم الثاني', unit: 'L / m³', unitType: 'volume', rearrangedLatex: 'V_2 = \\frac{P_1 V_1}{P_2}', rearrangedWords: 'ح₂ = (ض₁×ح₁) ÷ ض₂', rearrangeSteps: ['اقسم على ض₂.'] },
    ],
    whenToUse: ['عندما يذكر السؤال "عند ثبوت درجة الحرارة".'],
    example: {
      problem: 'غاز حجمه 4 لتر عند ضغط 100 كيلوباسكال. ما حجمه عند ضغط 200 كيلوباسكال بنفس الحرارة؟',
      given: ['ح₁ = 4 L', 'ض₁ = 100 kPa', 'ض₂ = 200 kPa'],
      required: 'ح₂',
      simpleSteps: ['الضغط تضاعف ← الحجم يقل للنصف = 2 لتر.'],
      detailedSteps: ['ح₂ = (100 × 4) ÷ 200 = 2 لتر.'],
      result: '2 لتر',
      page: 189,
    },
    commonMistakes: ['التعامل مع العلاقة كأنها طردية بدلاً من عكسية!'],
    solver: {
      solveFor: ['P2', 'V2'],
      compute: (target, v) => {
        if (target === 'P2') {
          if (v.V2 === 0) return { error: 'الحجم لا يساوي صفراً.' };
          const val = (v.P1 * v.V1) / v.V2;
          return { value: val, unit: 'بنفس وحدة ض₁', formulaLatex: 'P_2 = \\frac{P_1 V_1}{V_2}', substitutionText: `ض₂ = (${fmt(v.P1)}×${fmt(v.V1)}) ÷ ${fmt(v.V2)} = ${fmt(val)}`, simpleExplanation: ['نضرب ض₁ × ح₁ ثم نقسم على ح₂.'], detailedExplanation: [`ض₂ = ${fmt(val)} (بنفس وحدة الضغط المدخل).`] };
        }
        if (v.P2 === 0) return { error: 'الضغط لا يساوي صفراً.' };
        const val = (v.P1 * v.V1) / v.P2;
        return { value: val, unit: 'بنفس وحدة ح₁', formulaLatex: 'V_2 = \\frac{P_1 V_1}{P_2}', substitutionText: `ح₂ = (${fmt(v.P1)}×${fmt(v.V1)}) ÷ ${fmt(v.P2)} = ${fmt(val)}`, simpleExplanation: ['نضرب ض₁ × ح₁ ثم نقسم على ض₂.'], detailedExplanation: [`ح₂ = ${fmt(val)} (بنفس وحدة الحجم المدخل).`] };
      },
    },
  },
  {
    id: 'charles-law-ye',
    unitId: 'unit-8',
    lessonId: 'u8-l2',
    title: 'قانون شارل حسب المنهج اليمني (ثبوت الحجم)',
    page: 190,
    bookFormulaLatex: 'P = P_0\\left(1 + \\frac{T}{273}\\right) \\quad , \\quad \\frac{P_1}{T_1} = \\frac{P_2}{T_2}',
    bookFormulaText: 'ض = ض₀(1 + T/273)  أو  ض₁ ÷ T₁ = ض₂ ÷ T₂ (بالكلفن)',
    bookFormulaNote: 'من ص 189–191: يسميه الكتاب اليمني قانون شارل (عملية ثابتة الحجم).',
    easyFormulaLatex: 'P_2 = \\frac{P_1 \\cdot T_2}{T_1}',
    easyFormulaText: 'حوّل الحرارة إلى كلفن (+273) ثم اضرب ضرباً تبادلياً!',
    howToSimplify: ['الصيغة (ض₁/T₁ = ض₂/T₂) بالكلفن أسهل بكثير من الصيغة المئوية (1 + T/273).'],
    whenBookFormUsed: 'عند معرفة الضغط عند الصفر المئوي (ض₀).',
    whenEasyFormUsed: 'عند المقارنة بين أي درجتي حرارة مئويتين (بعد إضافة 273 لكل منهما).',
    verbalStatement: 'يتناسب ضغط الغاز طردياً مع درجة حرارته المطلقة عند ثبوت حجمه.',
    variables: [
      { key: 'P1', symbol: 'ض₁', latinSymbol: 'P₁', name: 'الضغط الأول', unit: 'cmHg / Pa', unitType: 'pressure', rearrangedLatex: 'P_1', rearrangedWords: 'ض₁', rearrangeSteps: ['معطى.'] },
      { key: 'T1', symbol: 'T₁', latinSymbol: 'T₁', name: 'الحرارة الأولى (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_1', rearrangedWords: 'T₁ بالكلفن', rearrangeSteps: ['°م + 273.'] },
      { key: 'T2', symbol: 'T₂', latinSymbol: 'T₂', name: 'الحرارة الثانية (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_2', rearrangedWords: 'T₂ بالكلفن', rearrangeSteps: ['°م + 273.'] },
    ],
    whenToUse: ['عندما يذكر السؤال "بفرض ثبوت الحجم".'],
    example: {
      problem: 'ضغط غاز عند 26°م يساوي 59.8 سم.زئبق. فما ضغطه عند 130°م بثبوت الحجم؟',
      given: ['ض₁ = 59.8 سم.زئبق', 'T₁ = 26+273 = 299 K', 'T₂ = 130+273 = 403 K'],
      required: 'ض₂',
      simpleSteps: ['(59.8 × 403) ÷ 299 = 80.6 سم.زئبق.'],
      detailedSteps: ['ض₂ = (59.8 × 403) ÷ 299 = 80.6 سم.زئبق.'],
      result: '80.6 سم.زئبق',
      page: 191,
    },
    commonMistakes: ['التعويض بدرجة الحرارة المئوية بدلاً من الكلفن!'],
    reviewFlag: { page: 189, reason: 'ورد العنوان (قانو شارل) ناقص النون. والمنهج اليمني يسمي ثبوت الحجم بشارل.' },
  },
  {
    id: 'gay-lussac-ye',
    unitId: 'unit-8',
    lessonId: 'u8-l2',
    title: 'قانون جاي لوساك حسب المنهج اليمني (ثبوت الضغط)',
    page: 190,
    bookFormulaLatex: '\\frac{V_1}{V_2} = \\frac{T_1}{T_2}',
    bookFormulaText: 'ح₁ ÷ ح₂ = T₁ ÷ T₂ (بالكلفن)',
    bookFormulaNote: 'من ص 190–191: يسميه الكتاب اليمني قانون جاي لوساك (ثبوت الضغط).',
    easyFormulaLatex: 'V_2 = \\frac{V_1 \\cdot T_2}{T_1}',
    easyFormulaText: 'الحجم الثاني = (الحجم الأول × T₂ بالكلفن) ÷ T₁ بالكلفن',
    howToSimplify: ['حوّل كلا درجتي الحرارة إلى كلفن (+273) ثم استخدم الضرب التبادلي.'],
    whenBookFormUsed: 'لمقارنة حجم غاز عند درجتي حرارة بثبوت الضغط.',
    whenEasyFormUsed: 'لاستخراج الحجم النهائي مباشرة.',
    verbalStatement: 'يتناسب حجم كمية معينة من غاز مثالي طردياً مع درجة حرارته المطلقة عند ثبوت ضغطه.',
    variables: [
      { key: 'V1', symbol: 'ح₁', latinSymbol: 'V₁', name: 'الحجم الأول', unit: 'L / cm³', unitType: 'volume', rearrangedLatex: 'V_1', rearrangedWords: 'ح₁', rearrangeSteps: ['معطى.'] },
      { key: 'T1', symbol: 'T₁', latinSymbol: 'T₁', name: 'الحرارة الأولى (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_1', rearrangedWords: 'T₁ بالكلفن', rearrangeSteps: ['°م + 273.'] },
      { key: 'T2', symbol: 'T₂', latinSymbol: 'T₂', name: 'الحرارة الثانية (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_2', rearrangedWords: 'T₂ بالكلفن', rearrangeSteps: ['°م + 273.'] },
    ],
    whenToUse: ['عندما يذكر السؤال "بفرض ثبوت الضغط".'],
    example: {
      problem: 'غاز حجمه 450 سم³ عند 0°م. احسب حجمه عند 91°م بثبوت الضغط.',
      given: ['ح₁ = 450 سم³', 'T₁ = 273 K', 'T₂ = 364 K'],
      required: 'ح₂',
      simpleSteps: ['(450 × 364) ÷ 273 = 600 سم³.'],
      detailedSteps: ['ح₂ = (450 × 364) ÷ 273 = 600 سم³.'],
      result: '600 سم³',
      page: 191,
    },
    commonMistakes: ['القسمة على الصفر عند نسيان تحويل 0°م إلى 273 كلفن!'],
  },
  {
    id: 'general-gas-law',
    unitId: 'unit-8',
    lessonId: 'u8-l2',
    title: 'القانون العام للغازات',
    page: 191,
    important: true,
    bookFormulaLatex: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}',
    bookFormulaText: '(ض₁ × ح₁) ÷ T₁ = (ض₂ × ح₂) ÷ T₂',
    bookFormulaNote: 'من ص 191: المعادلة (3) — درجة الحرارة مقاسة بالمقياس المطلق (كلفن).',
    easyFormulaLatex: 'V_2 = \\frac{P_1 V_1 T_2}{T_1 P_2}',
    easyFormulaText: 'احذف المتغير الثابت فتحصل تلقائياً على بويل أو شارل أو جاي لوساك!',
    howToSimplify: ['هذا القانون يجمع كل قوانين الغازات في معادلة واحدة: إن ثبتت T احذفها (بويل)، إن ثبت ح احذفه (شارل)، إن ثبت ض احذفه (جاي لوساك).'],
    whenBookFormUsed: 'عندما تتغير القيم الثلاث (الضغط والحجم والحرارة) معاً.',
    whenEasyFormUsed: 'لحفظ قانون واحد فقط بدلاً من ثلاثة قوانين!',
    verbalStatement: 'حاصل ضرب ضغط غاز مثالي في حجمه مقسوماً على درجة حرارته المطلقة يظل مقداراً ثابتاً.',
    variables: [
      { key: 'P1', symbol: 'ض₁', latinSymbol: 'P₁', name: 'الضغط الأول', unit: 'cmHg / Pa', unitType: 'pressure', rearrangedLatex: 'P_1', rearrangedWords: 'ض₁', rearrangeSteps: ['معطى.'] },
      { key: 'V1', symbol: 'ح₁', latinSymbol: 'V₁', name: 'الحجم الأول', unit: 'L / m³', unitType: 'volume', rearrangedLatex: 'V_1', rearrangedWords: 'ح₁', rearrangeSteps: ['معطى.'] },
      { key: 'T1', symbol: 'T₁', latinSymbol: 'T₁', name: 'الحرارة الأولى (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_1', rearrangedWords: 'T₁ بالكلفن', rearrangeSteps: ['°م + 273.'] },
      { key: 'P2', symbol: 'ض₂', latinSymbol: 'P₂', name: 'الضغط الثاني', unit: 'cmHg / Pa', unitType: 'pressure', rearrangedLatex: 'P_2 = \\frac{P_1 V_1 T_2}{T_1 V_2}', rearrangedWords: 'ض₂ = (ض₁ ح₁ T₂) ÷ (T₁ ح₂)', rearrangeSteps: ['اضرب تبادلياً.'] },
      { key: 'V2', symbol: 'ح₂', latinSymbol: 'V₂', name: 'الحجم الثاني', unit: 'L / m³', unitType: 'volume', rearrangedLatex: 'V_2 = \\frac{P_1 V_1 T_2}{T_1 P_2}', rearrangedWords: 'ح₂ = (ض₁ ح₁ T₂) ÷ (T₁ ض₂)', rearrangeSteps: ['اضرب تبادلياً.'] },
      { key: 'T2', symbol: 'T₂', latinSymbol: 'T₂', name: 'الحرارة الثانية (كلفن)', unit: 'K', unitType: 'temperature', rearrangedLatex: 'T_2 = \\frac{P_2 V_2 T_1}{P_1 V_1}', rearrangedWords: 'T₂ = (ض₂ ح₂ T₁) ÷ (ض₁ ح₁)', rearrangeSteps: ['اضرب تبادلياً.'] },
    ],
    whenToUse: ['عند تغير الضغط والحجم ودرجة الحرارة معاً للغاز.'],
    example: {
      problem: 'غاز حجمه 64 لتراً عند 75 سم.زئبق و27°م. احسب حجمه عند 56 سم.زئبق و7°م.',
      given: ['ح₁ = 64 L', 'ض₁ = 75', 'T₁ = 300 K', 'ض₂ = 56', 'T₂ = 280 K'],
      required: 'ح₂',
      simpleSteps: ['(75 × 64 × 280) ÷ (300 × 56) = 80 لتراً.'],
      detailedSteps: ['ح₂ = (75 × 64 × 280) ÷ (300 × 56) = 1344000 ÷ 16800 = 80 لتراً.'],
      result: '80 لتراً',
      page: 195,
    },
    commonMistakes: ['نسيان تحويل درجات الحرارة المئوية إلى الكلفن (+273)!'],
    solver: {
      solveFor: ['V2', 'P2', 'T2'],
      compute: (target, v) => {
        if (target === 'V2') {
          if (v.T1 * v.P2 === 0) return { error: 'T₁ و ض₂ لا يساويان صفراً.' };
          const val = (v.P1 * v.V1 * v.T2) / (v.T1 * v.P2);
          return { value: val, unit: 'بنفس وحدة ح₁', formulaLatex: 'V_2 = \\frac{P_1 V_1 T_2}{T_1 P_2}', substitutionText: `ح₂ = (${fmt(v.P1)}×${fmt(v.V1)}×${fmt(v.T2)}) ÷ (${fmt(v.T1)}×${fmt(v.P2)}) = ${fmt(val)}`, simpleExplanation: ['نضرب ض₁×ح₁×T₂ ونقسم على T₁×ض₂ (تأكد أن الحرارة بالكلفن!).'], detailedExplanation: [`ح₂ = ${fmt(val)}.`] };
        }
        if (target === 'P2') {
          if (v.T1 * v.V2 === 0) return { error: 'T₁ و ح₂ لا يساويان صفراً.' };
          const val = (v.P1 * v.V1 * v.T2) / (v.T1 * v.V2);
          return { value: val, unit: 'بنفس وحدة ض₁', formulaLatex: 'P_2 = \\frac{P_1 V_1 T_2}{T_1 V_2}', substitutionText: `ض₂ = (${fmt(v.P1)}×${fmt(v.V1)}×${fmt(v.T2)}) ÷ (${fmt(v.T1)}×${fmt(v.V2)}) = ${fmt(val)}`, simpleExplanation: ['نضرب ض₁×ح₁×T₂ ونقسم على T₁×ح₂.'], detailedExplanation: [`ض₂ = ${fmt(val)}.`] };
        }
        if (v.P1 * v.V1 === 0) return { error: 'ض₁ و ح₁ لا يساويان صفراً.' };
        const val = (v.P2 * v.V2 * v.T1) / (v.P1 * v.V1);
        return { value: val, unit: 'كلفن (K)', formulaLatex: 'T_2 = \\frac{P_2 V_2 T_1}{P_1 V_1}', substitutionText: `T₂ = (${fmt(v.P2)}×${fmt(v.V2)}×${fmt(v.T1)}) ÷ (${fmt(v.P1)}×${fmt(v.V1)}) = ${fmt(val)} K`, simpleExplanation: ['نضرب ض₂×ح₂×T₁ ونقسم على ض₁×ح₁.'], detailedExplanation: [`T₂ = ${fmt(val)} كلفن (= ${fmt(val - 273)}°م).`] };
      },
    },
  },
];
