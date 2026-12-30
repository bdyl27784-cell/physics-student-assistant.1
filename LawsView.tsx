import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Search, Star } from 'lucide-react';
import { ALL_LAWS, PHYSICS_UNITS } from './dataIndex';
import { normalizeArabic } from './search';
import { LawCard } from './LawCard';

interface LawsViewProps {
  favoriteLawIds: string[];
  onToggleFavorite: (lawId: string) => void;
  onOpenSolver: (lawId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  initialUnitFilter?: string | 'all';
  highlightedLawId?: string | null;
}

export function LawsView({
  favoriteLawIds,
  onToggleFavorite,
  onOpenSolver,
  onOpenLesson,
  initialUnitFilter = 'all',
  highlightedLawId,
}: LawsViewProps) {
  const [unitFilter, setUnitFilter] = useState<string>(initialUnitFilter);
  const [modeFilter, setModeFilter] = useState<'all' | 'important' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (highlightedLawId) {
      setUnitFilter('all');
      setModeFilter('all');
      const timer = setTimeout(() => {
        const el = document.getElementById(`law-${highlightedLawId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [highlightedLawId]);

  const filteredLaws = useMemo(() => {
    const q = normalizeArabic(searchQuery);
    return ALL_LAWS.filter((law) => {
      if (unitFilter !== 'all' && law.unitId !== unitFilter) return false;
      if (modeFilter === 'important' && !law.important) return false;
      if (modeFilter === 'favorites' && !favoriteLawIds.includes(law.id)) return false;
      if (q) {
        const matchTitle = normalizeArabic(law.title).includes(q);
        const matchVerbal = normalizeArabic(law.verbalStatement).includes(q);
        const matchVar = law.variables.some(
          (v) =>
            normalizeArabic(v.symbol).includes(q) ||
            normalizeArabic(v.latinSymbol).includes(q) ||
            normalizeArabic(v.name).includes(q)
        );
        return matchTitle || matchVerbal || matchVar;
      }
      return true;
    });
  }, [unitFilter, modeFilter, searchQuery, favoriteLawIds]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          قانون الكتاب والقانون السهل
        </h1>
        <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300">
          جميع قوانين المنهج اليمني للصف الأول الثانوي ({ALL_LAWS.length} قانوناً). بدّل في أي بطاقة بين صيغة الكتاب الأصلية والصيغة السهلة المبسطة مع شرح الرموز واستخراج المجاهيل والأمثلة والأخطاء الشائعة.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم القانون أو الرمز (مثال: السرعة، نيوتن، أوم)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-950"
            />
          </div>

          <div className="inline-flex shrink-0 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setModeFilter('all')}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                modeFilter === 'all'
                  ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              الكل
            </button>
            <button
              type="button"
              onClick={() => setModeFilter('important')}
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                modeFilter === 'important'
                  ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Star className="h-3.5 w-3.5" />
              <span>المهمة</span>
            </button>
            <button
              type="button"
              onClick={() => setModeFilter('favorites')}
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                modeFilter === 'favorites'
                  ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>المفضلة</span>
            </button>
          </div>
        </div>

        {/* Unit Filter Chips */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUnitFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              unitFilter === 'all'
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            كل الوحدات
          </button>
          {PHYSICS_UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUnitFilter(u.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                unitFilter === u.id
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              وحدة {u.number}: {u.title}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        يتم عرض <span className="font-bold text-slate-900 tabular-nums dark:text-white">{filteredLaws.length}</span> قانوناً
      </p>

      {/* Laws List */}
      {filteredLaws.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-slate-800 dark:text-slate-100">
            لا توجد قوانين مطابقة للتصفية الحالية
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            جرّب مسح نص البحث أو اختيار «كل الوحدات».
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredLaws.map((law) => (
            <LawCard
              key={law.id}
              law={law}
              isFavorite={favoriteLawIds.includes(law.id)}
              onToggleFavorite={onToggleFavorite}
              onOpenSolver={onOpenSolver}
              onOpenLesson={onOpenLesson}
              defaultExpanded={law.id === highlightedLawId}
              compact
            />
          ))}
        </div>
      )}
    </div>
  );
}
