import type { AppView } from '../types/recipe';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#E3DCCD] bg-[#F2ECE0] dark:border-[#243028] dark:bg-[#0B100D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-xl font-semibold text-[#1E5631] dark:text-[#7BC192]">
            Mazali
          </span>
          <p className="mt-1 text-sm text-[#566258] dark:text-[#99A89C]">
            O‘zbek milliy va jahon taomlari retseptlari to‘plami. Barcha saqlangan
            sevimlilar va rejangiz qurilmangizda saqlanadi.
          </p>
        </div>

        <nav
          aria-label="Pastki navigatsiya"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4A554C] dark:text-[#A9B7AC]"
        >
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hover:text-[#1E5631] transition-colors cursor-pointer dark:hover:text-[#86CA9C]"
          >
            Retseptlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('matcher')}
            className="hover:text-[#1E5631] transition-colors cursor-pointer dark:hover:text-[#86CA9C]"
          >
            Masalliqlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('favorites')}
            className="hover:text-[#1E5631] transition-colors cursor-pointer dark:hover:text-[#86CA9C]"
          >
            Sevimlilar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="hover:text-[#1E5631] transition-colors cursor-pointer dark:hover:text-[#86CA9C]"
          >
            Haftalik reja
          </button>
        </nav>
      </div>
    </footer>
  );
}
