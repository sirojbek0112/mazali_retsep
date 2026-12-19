import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { AppView } from '../types/recipe';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  favoritesCount: number;
  plannedCount: number;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'catalog', label: 'Retseptlar' },
  { id: 'matcher', label: 'Masalliqlar' },
  { id: 'favorites', label: 'Sevimlilar' },
  { id: 'planner', label: 'Haftalik reja' },
];

export function Header({
  activeView,
  onNavigate,
  isDark,
  onToggleTheme,
  favoritesCount,
  plannedCount,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  const getCountLabel = (id: AppView) => {
    if (id === 'favorites' && favoritesCount > 0) return ` (${favoritesCount})`;
    if (id === 'planner' && plannedCount > 0) return ` (${plannedCount})`;
    return '';
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DCCD] bg-[#F7F3EB]/92 backdrop-blur-md transition-colors dark:border-[#243028] dark:bg-[#0F1511]/92">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('catalog')}
          className="font-display text-2xl font-semibold tracking-tight text-[#1E5631] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded whitespace-nowrap shrink-0 dark:text-[#7BC192] cursor-pointer"
        >
          Mazali
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded ${
                  isActive
                    ? 'text-[#1E5631] dark:text-[#7BC192]'
                    : 'text-[#4E5A50] hover:text-[#1D241E] dark:text-[#B4C0B7] dark:hover:text-[#EDF2EE]'
                }`}
              >
                {item.label}
                <span className="tabular-nums text-xs opacity-75">
                  {getCountLabel(item.id)}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1E5631] dark:bg-[#7BC192]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary utility control (theme toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Yorug‘ rejimga o‘tish' : 'Tungi rejimga o‘tish'}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D8D0C0] bg-white px-3.5 text-xs font-medium text-[#1D241E] transition-colors hover:bg-[#EFEADE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2C3A31] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#223027]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#9FD5B0]" aria-hidden="true" />
                <span className="hidden sm:inline">Yorug‘</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#1E5631]" aria-hidden="true" />
                <span className="hidden sm:inline">Tungi</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8D0C0] bg-white text-[#1D241E] transition-colors hover:bg-[#EFEADE] md:hidden cursor-pointer dark:border-[#2C3A31] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#223027]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="border-t border-[#E3DCCD] bg-[#F7F3EB] px-4 py-3 md:hidden dark:border-[#243028] dark:bg-[#121A15]"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex h-11 items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E5631] text-white dark:bg-[#25683F]'
                      : 'text-[#2D382F] hover:bg-[#ECE5D7] dark:text-[#CFD8D1] dark:hover:bg-[#1D2922]'
                  }`}
                >
                  <span>{item.label}</span>
                  {getCountLabel(item.id) && (
                    <span className="tabular-nums text-xs opacity-85">
                      {getCountLabel(item.id).replace(/[()]/g, '').trim()}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
