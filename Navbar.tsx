import { useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Home,
  Menu,
  Moon,
  NotebookPen,
  Scale,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { ViewMode } from './physics';
import { ThemeMode } from './storage';

interface NavbarProps {
  activeView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  notebookCount: number;
}

const PRIMARY_LINKS: { id: ViewMode; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'library', label: 'المكتبة', icon: BookOpen },
  { id: 'laws', label: 'القوانين', icon: Scale },
  { id: 'solver', label: 'حل المسائل', icon: Sparkles },
  { id: 'tools', label: 'الأدوات', icon: Calculator },
  { id: 'quiz', label: 'الاختبارات', icon: ClipboardCheck },
];

export function Navbar({
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  notebookCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ViewMode) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Right zone (RTL start): Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex shrink-0 items-center gap-2.5 text-right whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Atom className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold text-slate-900 dark:text-white whitespace-nowrap">
              مساعد الطالب الفيزيائي
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block whitespace-nowrap">
              الفيزياء · الصف الأول الثانوي
            </span>
          </span>
        </button>

        {/* Center zone: Single-line navigation links (Desktop) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {PRIMARY_LINKS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative px-3.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Left zone (RTL end): Search, Notebook, Theme toggle, Mobile menu */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSelect('search')}
            aria-label="بحث شامل"
            title="بحث في الكتاب"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              activeView === 'search'
                ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => handleSelect('notebook')}
            className={`hidden sm:inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeView === 'notebook'
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:text-blue-300'
            }`}
          >
            <NotebookPen className="h-4 w-4" />
            <span>دفتري</span>
            {notebookCount > 0 && (
              <span
                className={`font-mono text-xs tabular-nums ${
                  activeView === 'notebook' ? 'text-blue-100' : 'text-blue-600 dark:text-blue-400'
                }`}
              >
                ({notebookCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
            title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:text-amber-300 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <nav className="grid grid-cols-2 gap-2" aria-label="القائمة الجانبية">
            {PRIMARY_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('notebook')}
              className={`col-span-2 flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeView === 'notebook'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <NotebookPen className="h-4 w-4" />
              <span>دفتر الطالب</span>
              {notebookCount > 0 && (
                <span className="font-mono text-xs tabular-nums opacity-80">({notebookCount})</span>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
