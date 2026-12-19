import { Heart } from 'lucide-react';
import type { Recipe } from '../types/recipe';
import { DishVisual } from './CulinaryArt';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onOpen: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
  matchInfo?: {
    matched: number;
    total: number;
    missingNames: string[];
  };
}

export function RecipeCard({
  recipe,
  isFavorite,
  onOpen,
  onToggleFavorite,
  matchInfo,
}: RecipeCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DEC9] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(30,86,49,0.22)] dark:border-[#243028] dark:bg-[#17201A] dark:hover:shadow-[0_14px_32px_-16px_rgba(0,0,0,0.55)]">
      {/* Uniform 4:3 visual area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEADE] dark:bg-[#1D2821]">
        <button
          type="button"
          onClick={() => onOpen(recipe.id)}
          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E5631] cursor-pointer"
          aria-label={`${recipe.title} retseptini ochish`}
        >
          <DishVisual
            recipe={recipe}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(recipe.id);
          }}
          aria-label={
            isFavorite
              ? `${recipe.title} ni sevimlilardan olib tashlash`
              : `${recipe.title} ni sevimlilarga qo‘shish`
          }
          aria-pressed={isFavorite}
          className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] ${
            isFavorite
              ? 'border-[#1E5631] bg-[#1E5631] text-white dark:border-[#7BC192] dark:bg-[#25683F]'
              : 'border-white/60 bg-white/85 text-[#1D241E] hover:bg-white dark:border-[#2F3F34] dark:bg-[#111713]/85 dark:text-[#EDF2EE] dark:hover:bg-[#1B261F]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Text body with clean unboxed metadata */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5B685D] dark:text-[#9DAE9F]">
          <span className="font-medium text-[#1E5631] dark:text-[#7BC192]">
            {recipe.cuisine}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{recipe.totalMinutes} daqiqa</span>
          <span aria-hidden="true">·</span>
          <span>{recipe.difficulty}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(recipe.id)}
          className="mt-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded"
        >
          <h3 className="font-display text-xl font-semibold leading-snug text-[#1D241E] transition-colors group-hover:text-[#1E5631] dark:text-[#F1F5F2] dark:group-hover:text-[#86CA9C]">
            {recipe.title}
          </h3>
        </button>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525E54] dark:text-[#AEBBB0]">
          {recipe.description}
        </p>

        {matchInfo && (
          <div className="mt-4 border-t border-[#ECE6D8] pt-3 text-xs dark:border-[#25322A]">
            <div className="flex items-center justify-between font-medium text-[#1E5631] dark:text-[#86CA9C]">
              <span>
                {matchInfo.missingNames.length === 0
                  ? 'Barcha asosiy masalliqlar bor'
                  : `${matchInfo.missingNames.length} ta masalliq yetishmaydi`}
              </span>
              <span className="tabular-nums">
                {matchInfo.matched}/{matchInfo.total}
              </span>
            </div>
            {matchInfo.missingNames.length > 0 && (
              <p className="mt-1 line-clamp-1 text-[#5E6A60] dark:text-[#98A89B]">
                Kerak: {matchInfo.missingNames.join(', ')}
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-4 text-xs text-[#5B685D] dark:text-[#9DAE9F]">
          <span className="tabular-nums">
            {recipe.baseServings} kishilik · {recipe.mealTimes.join(', ')}
          </span>
          <button
            type="button"
            onClick={() => onOpen(recipe.id)}
            className="font-medium text-[#1E5631] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer dark:text-[#86CA9C]"
          >
            Ko‘rish
          </button>
        </div>
      </div>
    </article>
  );
}
