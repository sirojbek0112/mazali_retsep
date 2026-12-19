import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import {
  COMMON_PANTRY_KEYS,
  PANTRY_GROUPS_ORDER,
  PANTRY_ITEMS,
  RECIPES,
} from '../data/recipes';
import type { Recipe } from '../types/recipe';
import { RecipeCard } from './RecipeCard';

interface IngredientMatcherViewProps {
  selectedIngredients: string[];
  onChangeSelected: (keys: string[]) => void;
  favorites: string[];
  onOpenRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

interface MatchedRecipe {
  recipe: Recipe;
  matchedCount: number;
  totalRequired: number;
  missingNames: string[];
  ratio: number;
}

export function IngredientMatcherView({
  selectedIngredients,
  onChangeSelected,
  favorites,
  onOpenRecipe,
  onToggleFavorite,
}: IngredientMatcherViewProps) {
  const [pantryQuery, setPantryQuery] = useState('');

  const pantryLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of PANTRY_ITEMS) {
      map.set(item.key, item.label);
    }
    return map;
  }, []);

  const filteredGroups = useMemo(() => {
    const q = pantryQuery.trim().toLowerCase();
    return PANTRY_GROUPS_ORDER.map((group) => ({
      group,
      items: PANTRY_ITEMS.filter(
        (item) =>
          item.group === group &&
          (!q || item.label.toLowerCase().includes(q))
      ),
    })).filter((g) => g.items.length > 0);
  }, [pantryQuery]);

  const toggleItem = (key: string) => {
    if (selectedIngredients.includes(key)) {
      onChangeSelected(selectedIngredients.filter((k) => k !== key));
    } else {
      onChangeSelected([...selectedIngredients, key]);
    }
  };

  const matchedResults = useMemo<MatchedRecipe[]>(() => {
    if (selectedIngredients.length === 0) return [];
    const selectedSet = new Set(selectedIngredients);

    return RECIPES.map((recipe) => {
      const required = recipe.ingredients.filter((ing) => !ing.optional);
      const matched = required.filter((ing) => selectedSet.has(ing.key));
      const missing = required.filter((ing) => !selectedSet.has(ing.key));
      return {
        recipe,
        matchedCount: matched.length,
        totalRequired: required.length,
        missingNames: missing.map(
          (m) => pantryLabelMap.get(m.key) ?? m.name
        ),
        ratio: required.length > 0 ? matched.length / required.length : 0,
      };
    })
      .filter((entry) => entry.matchedCount > 0)
      .sort((a, b) => {
        if (a.missingNames.length === 0 && b.missingNames.length > 0) return -1;
        if (b.missingNames.length === 0 && a.missingNames.length > 0) return 1;
        if (b.ratio !== a.ratio) return b.ratio - a.ratio;
        return a.missingNames.length - b.missingNames.length;
      });
  }, [selectedIngredients, pantryLabelMap]);

  const readyNow = matchedResults.filter((r) => r.missingNames.length === 0);
  const almostReady = matchedResults.filter((r) => r.missingNames.length > 0);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="border-b border-[#E0D9C8] pb-8 dark:border-[#243028]">
        <p className="text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
          Aqlli tanlov
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#1A211B] sm:text-4xl dark:text-[#F2F6F3]">
          Uyingizda qaysi masalliqlar bor?
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4E5B50] dark:text-[#B2BFB4]">
          Muzlatgich va oshxonangizdagi mahsulotlarni belgilang. Mazali darhol
          hozir tayyorlashingiz mumkin bo‘lgan yoki 1–2 ta masalliq
          yetishmaydigan retseptlarni saralab beradi.
        </p>
      </section>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Ingredient selection panel */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E3DCCD] bg-white p-5 sm:p-6 dark:border-[#243028] dark:bg-[#17201A]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                Masalliqlar ({selectedIngredients.length})
              </h2>
              <div className="flex items-center gap-3 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => onChangeSelected(COMMON_PANTRY_KEYS)}
                  className="text-[#1E5631] hover:underline cursor-pointer dark:text-[#86CA9C]"
                >
                  Asosiylarni tanlash
                </button>
                {selectedIngredients.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChangeSelected([])}
                    className="text-[#667368] hover:text-[#1D241E] cursor-pointer dark:text-[#98A89B] dark:hover:text-[#EDF2EE]"
                  >
                    Tozalash
                  </button>
                )}
              </div>
            </div>

            <div className="relative mt-4">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B786D] dark:text-[#8F9F92]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={pantryQuery}
                onChange={(e) => setPantryQuery(e.target.value)}
                placeholder="Masalliq qidirish (masalan, tuxum)"
                className="h-10 w-full rounded-lg border border-[#D8D0C0] bg-[#FBF9F4] pl-9 pr-8 text-sm text-[#1D241E] placeholder:text-[#78847A] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#111713] dark:text-[#EDF2EE] dark:placeholder:text-[#758579]"
              />
              {pantryQuery && (
                <button
                  type="button"
                  onClick={() => setPantryQuery('')}
                  aria-label="Qidiruvni tozalash"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B786D] hover:text-[#1D241E] cursor-pointer dark:text-[#98A89B]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-5 space-y-5 max-h-[520px] overflow-y-auto pr-1">
              {filteredGroups.map(({ group, items }) => (
                <div key={group}>
                  <h3 className="text-xs font-semibold text-[#5C695E] dark:text-[#98A89B]">
                    {group}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((item) => {
                      const active = selectedIngredients.includes(item.key);
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => toggleItem(item.key)}
                          aria-pressed={active}
                          className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#1E5631] bg-[#1E5631] text-white dark:border-[#7BC192] dark:bg-[#2A6F43]'
                              : 'border-[#DCD4C3] bg-[#FBF9F4] text-[#2A342C] hover:border-[#1E5631] dark:border-[#2D3C32] dark:bg-[#121915] dark:text-[#D1DBD3] dark:hover:border-[#7BC192]'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {filteredGroups.length === 0 && (
                <p className="py-6 text-center text-sm text-[#667368] dark:text-[#98A89B]">
                  “{pantryQuery}” bo‘yicha masalliq topilmadi.
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* Results area */}
        <section className="lg:col-span-7">
          {selectedIngredients.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D3CBB9] bg-[#FBF9F4] px-6 py-16 text-center dark:border-[#2D3D33] dark:bg-[#141D17]">
              <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                Hozircha masalliq tanlanmagan
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#59665B] dark:text-[#9EB0A2]">
                Chap tomondan o‘zingizda mavjud mahsulotlarni belgilang yoki tezda
                sinab ko‘rish uchun asosiy masalliqlarni yuklang.
              </p>
              <button
                type="button"
                onClick={() => onChangeSelected(COMMON_PANTRY_KEYS)}
                className="mt-6 h-11 rounded-lg bg-[#1E5631] px-5 text-sm font-medium text-white transition-colors hover:bg-[#174427] cursor-pointer dark:bg-[#2A6F43] dark:hover:bg-[#225A36]"
              >
                Asosiy mahsulotlarni belgilash
              </button>
            </div>
          ) : matchedResults.length === 0 ? (
            <div className="rounded-2xl border border-[#E3DCCD] bg-white px-6 py-14 text-center dark:border-[#243028] dark:bg-[#17201A]">
              <h2 className="font-display text-xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                Mos retsept topilmadi
              </h2>
              <p className="mt-2 text-sm text-[#5A675C] dark:text-[#9DAE9F]">
                Yana bir nechta masalliq qo‘shib ko‘ring.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {readyNow.length > 0 && (
                <div>
                  <div className="mb-4 border-b border-[#E0D9C8] pb-2 dark:border-[#243028]">
                    <h2 className="font-display text-2xl font-semibold text-[#1E5631] dark:text-[#86CA9C]">
                      Hoziroq tayyorlash mumkin ({readyNow.length})
                    </h2>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {readyNow.map((entry) => (
                      <RecipeCard
                        key={entry.recipe.id}
                        recipe={entry.recipe}
                        isFavorite={favorites.includes(entry.recipe.id)}
                        onOpen={onOpenRecipe}
                        onToggleFavorite={onToggleFavorite}
                        matchInfo={{
                          matched: entry.matchedCount,
                          total: entry.totalRequired,
                          missingNames: entry.missingNames,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {almostReady.length > 0 && (
                <div>
                  <div className="mb-4 border-b border-[#E0D9C8] pb-2 dark:border-[#243028]">
                    <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                      Yana bir nechta masalliq kerak ({almostReady.length})
                    </h2>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {almostReady.map((entry) => (
                      <RecipeCard
                        key={entry.recipe.id}
                        recipe={entry.recipe}
                        isFavorite={favorites.includes(entry.recipe.id)}
                        onOpen={onOpenRecipe}
                        onToggleFavorite={onToggleFavorite}
                        matchInfo={{
                          matched: entry.matchedCount,
                          total: entry.totalRequired,
                          missingNames: entry.missingNames,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
