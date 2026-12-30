import { ALL_LAWS, ALL_LESSONS, getUnitById } from './dataIndex';
import { DefinitionItem, Lesson, PhysicsLaw, SymbolUnitItem } from './physics';

export function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SearchLawHit {
  law: PhysicsLaw;
  unitTitle: string;
  matchReason: string;
}

export interface SearchLessonHit {
  lesson: Lesson;
  unitTitle: string;
  matchReason: string;
}

export interface SearchDefinitionHit {
  definition: DefinitionItem;
  lessonId: string;
  lessonTitle: string;
  unitTitle: string;
}

export interface SearchSymbolHit {
  symbol: SymbolUnitItem;
  lessonId: string;
  lessonTitle: string;
  unitTitle: string;
}

export interface SearchResults {
  query: string;
  laws: SearchLawHit[];
  lessons: SearchLessonHit[];
  definitions: SearchDefinitionHit[];
  symbols: SearchSymbolHit[];
  total: number;
}

export function runPhysicsSearch(rawQuery: string): SearchResults {
  const query = normalizeArabic(rawQuery);
  if (!query) {
    return { query: '', laws: [], lessons: [], definitions: [], symbols: [], total: 0 };
  }

  const laws: SearchLawHit[] = [];
  for (const law of ALL_LAWS) {
    const unitTitle = getUnitById(law.unitId)?.title ?? '';
    const titleN = normalizeArabic(law.title);
    const verbalN = normalizeArabic(law.verbalStatement);
    const bookTextN = normalizeArabic(law.bookFormulaText);
    const easyTextN = normalizeArabic(law.easyFormulaText);
    const varMatch = law.variables.some(
      (v) =>
        normalizeArabic(v.symbol) === query ||
        normalizeArabic(v.latinSymbol) === query ||
        normalizeArabic(v.name).includes(query) ||
        normalizeArabic(v.unit).includes(query)
    );

    let matchReason = '';
    if (titleN.includes(query)) matchReason = 'تطابق في اسم القانون';
    else if (varMatch) matchReason = 'تطابق في أحد رموز أو متغيرات القانون';
    else if (bookTextN.includes(query) || easyTextN.includes(query)) matchReason = 'تطابق في صيغة القانون';
    else if (verbalN.includes(query)) matchReason = 'تطابق في الشرح اللفظي للقانون';

    if (matchReason) {
      laws.push({ law, unitTitle, matchReason });
    }
  }

  const lessons: SearchLessonHit[] = [];
  const definitions: SearchDefinitionHit[] = [];
  const symbols: SearchSymbolHit[] = [];
  const seenSymbols = new Set<string>();

  for (const lesson of ALL_LESSONS) {
    const unitTitle = getUnitById(lesson.unitId)?.title ?? '';
    const titleN = normalizeArabic(lesson.title);
    const summaryN = normalizeArabic(lesson.summary);
    const explMatch = lesson.explanation.some((p) => normalizeArabic(p).includes(query));
    const noteMatch = lesson.notes.some((n) => normalizeArabic(n).includes(query));
    const exMatch = lesson.examples.some(
      (ex) => normalizeArabic(ex.title).includes(query) || normalizeArabic(ex.problem).includes(query)
    );

    let matchReason = '';
    if (titleN.includes(query)) matchReason = 'تطابق في عنوان الدرس';
    else if (summaryN.includes(query)) matchReason = 'تطابق في ملخص الدرس';
    else if (explMatch) matchReason = 'تطابق في شرح الدرس';
    else if (exMatch) matchReason = 'تطابق في أمثلة الدرس';
    else if (noteMatch) matchReason = 'تطابق في ملاحظات الدرس';

    if (matchReason) {
      lessons.push({ lesson, unitTitle, matchReason });
    }

    for (const def of lesson.definitions) {
      if (
        normalizeArabic(def.term).includes(query) ||
        normalizeArabic(def.definition).includes(query) ||
        (def.english && normalizeArabic(def.english).includes(query))
      ) {
        definitions.push({
          definition: def,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          unitTitle,
        });
      }
    }

    for (const sym of lesson.symbols) {
      const hit =
        normalizeArabic(sym.arabicSymbol).includes(query) ||
        normalizeArabic(sym.latinSymbol).includes(query) ||
        normalizeArabic(sym.name).includes(query) ||
        normalizeArabic(sym.unit).includes(query) ||
        normalizeArabic(sym.unitSymbol).includes(query);
      if (hit) {
        const key = `${sym.arabicSymbol}|${sym.name}|${lesson.id}`;
        if (!seenSymbols.has(key)) {
          seenSymbols.add(key);
          symbols.push({
            symbol: sym,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            unitTitle,
          });
        }
      }
    }
  }

  return {
    query: rawQuery.trim(),
    laws,
    lessons,
    definitions,
    symbols,
    total: laws.length + lessons.length + definitions.length + symbols.length,
  };
}
