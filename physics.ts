export type ViewMode =
  | 'home'
  | 'library'
  | 'laws'
  | 'solver'
  | 'tools'
  | 'quiz'
  | 'notebook'
  | 'search';

export interface DefinitionItem {
  term: string;
  english?: string;
  definition: string;
  page: number;
  note?: string;
}

export interface SymbolUnitItem {
  arabicSymbol: string;
  latinSymbol: string;
  name: string;
  unit: string;
  unitSymbol: string;
  page: number;
  isVector?: boolean;
}

export interface WorkedExample {
  title: string;
  problem: string;
  given: string[];
  required: string;
  steps: string[];
  result: string;
  page: number;
}

export interface ReviewFlag {
  page: number;
  reason: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  order: number;
  title: string;
  englishTitle?: string;
  startPage: number;
  endPage: number;
  summary: string;
  explanation: string[];
  definitions: DefinitionItem[];
  symbols: SymbolUnitItem[];
  lawIds: string[];
  examples: WorkedExample[];
  notes: string[];
  reviewFlags?: ReviewFlag[];
}

export interface PhysicsUnit {
  id: string;
  number: number;
  title: string;
  englishTitle: string;
  startPage: number;
  endPage: number;
  overview: string;
  objectives: string[];
  accentColor: string;
}

export interface LawVariable {
  key: string; // internal variable id for solver
  symbol: string; // Arabic symbol as used in textbook (e.g. "ع", "ف", "ز")
  latinSymbol: string; // e.g. "v", "d", "t"
  name: string;
  unit: string; // SI unit display
  unitType: 'length' | 'time' | 'velocity' | 'acceleration' | 'mass' | 'force' | 'area' | 'volume' | 'density' | 'pressure' | 'energy' | 'power' | 'momentum' | 'charge' | 'voltage' | 'electricField' | 'capacitance' | 'current' | 'resistance' | 'temperature' | 'deltaT' | 'specificHeat' | 'heatCapacity' | 'springConstant' | 'strain' | 'thermalCoeff' | 'angle' | 'count' | 'unitless' | 'surfaceTension' | 'thermalCond';
  defaultUnit?: string;
  rearrangedLatex: string; // Easy formula isolated for this variable
  rearrangedWords: string; // Arabic words
  rearrangeSteps: string[]; // How to go from book form to this isolated form
}

export interface SolverVariableOption {
  value: string;
  label: string;
  toBaseFactor: number; // multiplier to convert to SI base unit
  isTempC?: boolean;
  isTempF?: boolean;
  isTempK?: boolean;
}

export interface PhysicsLaw {
  id: string;
  unitId: string;
  lessonId: string;
  title: string;
  page: number;
  important?: boolean;
  // Book vs Easy formula (CORE FEATURE)
  bookFormulaLatex: string;
  bookFormulaText: string; // Arabic book-style readable text
  bookFormulaNote: string;
  easyFormulaLatex: string;
  easyFormulaText: string; // Simplified/arranged mathematical form
  howToSimplify: string[]; // Step-by-step derivation from book formula to easy formula
  whenBookFormUsed: string;
  whenEasyFormUsed: string;
  // 9 Mandatory educational elements per law
  verbalStatement: string; // 2. القانون مكتوباً بالكلام العربي
  variables: LawVariable[]; // 3 & 4. معنى كل رمز ووحدة كل كمية
  whenToUse: string[]; // 5. متى نستخدم القانون؟
  // 6. كيفية استخراج كل مجهول (inside variables[].rearrangedLatex & rearrangeSteps)
  example: {
    problem: string; // 7. مثال تطبيقي
    given: string[];
    required: string;
    simpleSteps: string[]; // 8a. شرح مبسط للمبتدئ
    detailedSteps: string[]; // 8b. شرح مفصل خطوة بخطوة
    result: string;
    page?: number;
  };
  commonMistakes: string[]; // 9. الأخطاء الشائعة
  // Interactive problem solver configuration
  solver?: {
    solveFor: string[]; // variable keys that can be solved numerically
    compute: (target: string, values: Record<string, number>) => {
      value: number;
      unit: string;
      formulaLatex: string;
      substitutionText: string;
      simpleExplanation: string[];
      detailedExplanation: string[];
    } | { error: string };
  };
  reviewFlag?: ReviewFlag;
}

export type QuestionType = 'mcq' | 'truefalse' | 'numerical' | 'definition';

export interface QuizQuestion {
  id: string;
  unitId: string;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string; // index or exact string for mcq/tf/definition, numeric string for numerical
  tolerance?: number; // for numerical answers
  unit?: string;
  explanation: string;
  page: number;
  difficulty: 'سهل' | 'متوسط' | 'تحدي';
}

export interface SavedNote {
  id: string;
  title: string;
  content: string;
  unitId?: string;
  lessonId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SavedProblem {
  id: string;
  lawId: string;
  lawTitle: string;
  targetLabel: string;
  inputsSummary: string;
  result: string;
  steps: string[];
  createdAt: string;
}

export interface QuizRecord {
  id: string;
  unitId: string | 'all';
  score: number;
  total: number;
  percentage: number;
  date: string;
}

export interface StudentNotebookState {
  favoriteLawIds: string[];
  reviewedLessonIds: string[];
  recentLessonIds: string[];
  notes: SavedNote[];
  savedProblems: SavedProblem[];
  quizHistory: QuizRecord[];
}
