import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Scale, Search } from 'lucide-react';
import { runPhysicsSearch } from './search';
import { MathDisplay } from './MathDisplay';

interface SearchViewProps {
  initialQuery: string;
  onQueryChange: (q: string) => void;
  onOpenLaw: (lawId: string) => void;
  onOpenLesson: (lessonId: string) => void;
}

export function SearchView({
  initialQuery,
  onQueryChange,
  onOpenLaw,
  onOpenLesson,
}: SearchViewProps) {
  const [inputValue, setInputValue] = useState(initialQuery);

  useEffect(() => {
    setInputValue(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => runPhysicsSearch(initialQuery), [initialQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onQueryChange(inputValue.trim());
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          البحث الشامل في المنهج
        </h1>
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900"
        >
          <Search className="mr-2 h-5 w-5 shrink-0 text-slate-400" />
          <input
            type="search"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              onQueryChange(e.target.value);
            }}
            placeholder="اكتب اسم قانون، درس، تعريف، رمز فيزيائي (ع، ق، م، θ) أو كلمة من الشرح..."
            autoFocus
            className="w-full bg-transparent px-1 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base dark:text-white"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            بحث
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>كلمات شائعة:</span>
          {['السرعة', 'نيوتن', 'أوم', 'الكثافة', 'المكثف', 'بويل', 'الطاقة الحركية', 'هوك'].map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                setInputValue(word);
                onQueryChange(word);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {!initialQuery.trim() ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-slate-600 dark:text-slate-300">
            ابدأ بكتابة أي مصطلح أو رمز أو قانون في صندوق البحث بالأعلى للوصول المباشر إليه في الكتاب.
          </p>
        </div>
      ) : results.total === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
            لا توجد نتائج مطابقة لـ «{initialQuery}»
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            جرّب استخدام كلمة أبسط أو البحث بالرمز الفيزيائي.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            تم العثور على <strong className="tabular-nums text-slate-900 dark:text-white">{results.total}</strong> نتيجة لـ «{results.query}»
          </p>

          {/* Laws */}
          {results.laws.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                <Scale className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span>القوانين ({results.laws.length})</span>
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {results.laws.map(({ law, unitTitle, matchReason }) => (
                  <button
                    key={law.id}
                    type="button"
                    onClick={() => onOpenLaw(law.id)}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                  >
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {unitTitle} · ص {law.page} · {matchReason}
                    </span>
                    <span className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                      {law.title}
                    </span>
                    <div className="my-2 rounded-lg bg-slate-50 px-2 py-2 text-center dark:bg-slate-800/50">
                      <MathDisplay latex={law.easyFormulaLatex} className="text-blue-700 dark:text-blue-300" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Lessons */}
          {results.lessons.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span>الدروس ({results.lessons.length})</span>
              </h2>
              <div className="space-y-2.5">
                {results.lessons.map(({ lesson, unitTitle, matchReason }) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {unitTitle} · ص {lesson.startPage}–{lesson.endPage} · {matchReason}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-sm text-slate-600 dark:text-slate-300">
                        {lesson.summary}
                      </p>
                    </div>
                    <ArrowLeft className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Definitions */}
          {results.definitions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                التعريفات ({results.definitions.length})
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {results.definitions.map((hit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onOpenLesson(hit.lessonId)}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{hit.lessonTitle}</span>
                      <span className="tabular-nums">ص {hit.definition.page}</span>
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-blue-700 dark:text-blue-300">
                      {hit.definition.term}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {hit.definition.definition}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Symbols */}
          {results.symbols.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                الرموز والوحدات ({results.symbols.length})
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <table className="w-full text-right text-sm">
                  <thead className="bg-slate-50 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-2.5">الرمز</th>
                      <th className="px-4 py-2.5">الاسم</th>
                      <th className="px-4 py-2.5">الوحدة</th>
                      <th className="px-4 py-2.5">الدرس</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {results.symbols.map((hit, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-bold text-blue-700 dark:text-blue-400">
                          {hit.symbol.arabicSymbol} ({hit.symbol.latinSymbol})
                        </td>
                        <td className="px-4 py-2.5 text-slate-900 dark:text-white">
                          {hit.symbol.name}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                          {hit.symbol.unit}
                        </td>
                        <td className="px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => onOpenLesson(hit.lessonId)}
                            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
                          >
                            {hit.lessonTitle} (ص {hit.symbol.page})
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
