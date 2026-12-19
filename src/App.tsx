/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  DAYS,
  EMPTY_WEEKLY_PLAN,
  MEAL_SLOTS,
  RECIPES,
} from './data/recipes';
import { useLocalStorage } from './hooks/useLocalStorage';
import type {
  AppView,
  CuisineCategory,
  DayKey,
  Difficulty,
  MealSlot,
  MealTime,
  WeeklyPlan,
} from './types/recipe';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetailView } from './components/RecipeDetailView';
import { IngredientMatcherView } from './components/IngredientMatcherView';
import { MealPlannerView } from './components/MealPlannerView';

type SortOption = 'default' | 'fastest' | 'calories';

const CUISINE_FILTERS: ('Barchasi' | CuisineCategory)[] = [
  'Barchasi',
  'Milliy',
  'Yevropa',
  'Osiyo',
];

const MEAL_TIME_FILTERS: ('Hammasi' | MealTime)[] = [
  'Hammasi',
  'Nonushta',
  'Tushlik',
  'Kechki ovqat',
];

const DIFFICULTY_FILTERS: ('Hammasi' | Difficulty)[] = [
  'Hammasi',
  'Oson',
  'O‘rta',
  'Murakkab',
];

export default function App() {
  const [isDark, setIsDark] = useLocalStorage<boolean>('mazali-theme-dark', false);
  const [favorites, setFavorites] = useLocalStorage<string[]>('mazali-favorites', []);
  const [weeklyPlan, setWeeklyPlan] = useLocalStorage<WeeklyPlan>(
    'mazali-weekly-plan',
    EMPTY_WEEKLY_PLAN
  );
  const [pantrySelection, setPantrySelection] = useLocalStorage<string[]>(
    'mazali-pantry',
    []
  );

  const [activeView, setActiveView] = useState<AppView>('catalog');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  // Catalog filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState<'Barchasi' | CuisineCategory>(
    'Barchasi'
  );
  const [mealTimeFilter, setMealTimeFilter] = useState<'Hammasi' | MealTime>(
    'Hammasi'
  );
  const [difficultyFilter, setDifficultyFilter] = useState<'Hammasi' | Difficulty>(
    'Hammasi'
  );
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const heroRecipe = RECIPES[0];

  const plannedCount = useMemo(() => {
    let count = 0;
    for (const day of DAYS) {
      for (const slot of MEAL_SLOTS) {
        if (weeklyPlan[day.key][slot.key]) count += 1;
      }
    }
    return count;
  }, [weeklyPlan]);

  const toggleFavorite = (recipeId: string) => {
    setFavorites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const assignToPlan = (day: DayKey, slot: MealSlot, recipeId: string | null) => {
    setWeeklyPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: recipeId,
      },
    }));
  };

  const openRecipe = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
  };

  const handleNavigate = (view: AppView) => {
    setSelectedRecipeId(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeRecipe = useMemo(
    () => (selectedRecipeId ? RECIPES.find((r) => r.id === selectedRecipeId) ?? null : null),
    [selectedRecipeId]
  );

  const relatedRecipes = useMemo(() => {
    if (!activeRecipe) return [];
    return RECIPES.filter(
      (r) =>
        r.id !== activeRecipe.id &&
        (r.cuisine === activeRecipe.cuisine ||
          r.mealTimes.some((m) => activeRecipe.mealTimes.includes(m)))
    ).slice(0, 3);
  }, [activeRecipe]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    cuisineFilter !== 'Barchasi' ||
    mealTimeFilter !== 'Hammasi' ||
    difficultyFilter !== 'Hammasi' ||
    sortBy !== 'default';

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = RECIPES.filter((r) => {
      if (cuisineFilter !== 'Barchasi' && r.cuisine !== cuisineFilter) return false;
      if (mealTimeFilter !== 'Hammasi' && !r.mealTimes.includes(mealTimeFilter)) {
        return false;
      }
      if (difficultyFilter !== 'Hammasi' && r.difficulty !== difficultyFilter) {
        return false;
      }
      if (q) {
        const haystack = [
          r.title,
          r.subtitle,
          r.description,
          r.cuisine,
          ...r.ingredients.map((i) => i.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'fastest') {
      return [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    }
    if (sortBy === 'calories') {
      return [...list].sort((a, b) => a.caloriesPerServing - b.caloriesPerServing);
    }
    return list;
  }, [searchQuery, cuisineFilter, mealTimeFilter, difficultyFilter, sortBy]);

  const favoriteRecipes = useMemo(
    () => RECIPES.filter((r) => favorites.includes(r.id)),
    [favorites]
  );

  const resetCatalogFilters = () => {
    setSearchQuery('');
    setCuisineFilter('Barchasi');
    setMealTimeFilter('Hammasi');
    setDifficultyFilter('Hammasi');
    setSortBy('default');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F3EB] text-[#1D241E] transition-colors dark:bg-[#0F1511] dark:text-[#EDF2EE]">
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        favoritesCount={favorites.length}
        plannedCount={plannedCount}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {activeRecipe ? (
          <RecipeDetailView
            recipe={activeRecipe}
            relatedRecipes={relatedRecipes}
            isFavorite={favorites.includes(activeRecipe.id)}
            favorites={favorites}
            onBack={() => setSelectedRecipeId(null)}
            onOpenRecipe={openRecipe}
            onToggleFavorite={toggleFavorite}
            onAddToPlan={assignToPlan}
          />
        ) : activeView === 'matcher' ? (
          <IngredientMatcherView
            selectedIngredients={pantrySelection}
            onChangeSelected={setPantrySelection}
            favorites={favorites}
            onOpenRecipe={openRecipe}
            onToggleFavorite={toggleFavorite}
          />
        ) : activeView === 'planner' ? (
          <MealPlannerView
            plan={weeklyPlan}
            onAssign={assignToPlan}
            onReplacePlan={setWeeklyPlan}
            onOpenRecipe={openRecipe}
          />
        ) : activeView === 'favorites' ? (
          <div className="animate-fade-in">
            <section className="border-b border-[#E0D9C8] pb-8 dark:border-[#243028]">
              <p className="text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
                Shaxsiy to‘plam
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[#1A211B] sm:text-4xl dark:text-[#F2F6F3]">
                Sevimli retseptlar
              </h1>
              <p className="mt-2 text-sm text-[#546156] sm:text-base dark:text-[#B1BEB3]">
                Saqlab qo‘ygan taomlaringiz istalgan vaqtda tezda ochish uchun
                shu yerda jamlanadi.
              </p>
            </section>

            {favoriteRecipes.length === 0 ? (
              <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D3CBB9] bg-[#FBF9F4] px-6 py-16 text-center dark:border-[#2D3D33] dark:bg-[#141D17]">
                <Heart
                  className="h-8 w-8 text-[#7C8D7F] dark:text-[#789681]"
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                  Sevimlilar ro‘yxati bo‘sh
                </h2>
                <p className="mt-2 max-w-md text-sm text-[#59665B] dark:text-[#9EB0A2]">
                  Yoqqan retseptlardagi yurakcha tugmasini bosing — ular keyin
                  oson topish uchun shu bo‘limda saqlanadi.
                </p>
                <button
                  type="button"
                  onClick={() => handleNavigate('catalog')}
                  className="mt-6 h-11 rounded-lg bg-[#1E5631] px-5 text-sm font-medium text-white transition-colors hover:bg-[#174427] cursor-pointer dark:bg-[#2A6F43] dark:hover:bg-[#225A36]"
                >
                  Retseptlarni ko‘rish
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    isFavorite
                    onOpen={openRecipe}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* Editorial Hero Section */}
            <section className="grid items-stretch gap-8 pb-12 lg:grid-cols-12 lg:pb-14">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
                  O‘zbek va jahon oshxonasi
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#1A211B] dark:text-[#F2F6F3]">
                  Har kunlik dasturxon uchun sinovdan o‘tgan retseptlar
                </h1>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C584E] dark:text-[#B4C1B6]">
                  An’anaviy milliy taomlardan tortib tez tayyor bo‘ladigan
                  Yevropa va Osiyo retseptlarigacha — bosqichma-bosqich
                  yo‘riqnoma va taymerlar bilan.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openRecipe(heroRecipe.id)}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1E5631] px-5 text-sm font-medium text-white transition-colors hover:bg-[#174427] cursor-pointer whitespace-nowrap dark:bg-[#2A6F43] dark:hover:bg-[#225A36]"
                  >
                    <span>Osh retseptini ko‘rish</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate('matcher')}
                    className="inline-flex h-11 items-center rounded-lg border border-[#CFC7B5] bg-white px-5 text-sm font-medium text-[#1D241E] transition-colors hover:bg-[#EFEADE] cursor-pointer whitespace-nowrap dark:border-[#2E3E34] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#223027]"
                  >
                    Masalliqlar bo‘yicha topish
                  </button>
                </div>
              </div>

              {/* Hero dish photo */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => openRecipe(heroRecipe.id)}
                  className="group relative block h-full min-h-[280px] w-full overflow-hidden rounded-2xl border border-[#E3DCCD] bg-[#EFEADE] text-left aspect-[16/10] lg:aspect-auto cursor-pointer dark:border-[#243028] dark:bg-[#18211B]"
                  aria-label={`${heroRecipe.title} retseptini ochish`}
                >
                  <img
                    src={heroRecipe.image}
                    alt={heroRecipe.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
                    <p className="text-xs text-white/85">
                      Haftaning asosiy taomi · {heroRecipe.totalMinutes} daqiqa ·{' '}
                      {heroRecipe.baseServings} kishilik
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-white">
                      {heroRecipe.title}
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Search & Filter Toolbar */}
            <section
              aria-label="Qidirish va filtrlash"
              className="border-y border-[#E0D9C8] py-5 dark:border-[#243028]"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Cuisine segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Oshxona turi"
                  className="inline-flex w-fit max-w-full overflow-x-auto rounded-lg bg-[#ECE5D7] p-1 dark:bg-[#17201A]"
                >
                  {CUISINE_FILTERS.map((cat) => {
                    const active = cuisineFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCuisineFilter(cat)}
                        className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#1E5631] shadow-xs dark:bg-[#25683F] dark:text-white'
                            : 'text-[#4F5B51] hover:text-[#1D241E] dark:text-[#AAB8AD] dark:hover:text-[#EDF2EE]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Search input & filter button */}
                <div className="flex flex-1 items-center gap-2.5 lg:max-w-md">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B786D] dark:text-[#8F9F92]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Taom yoki masalliq qidirish..."
                      className="h-10 w-full rounded-lg border border-[#D8D0C0] bg-white pl-9 pr-8 text-sm text-[#1D241E] placeholder:text-[#78847A] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:placeholder:text-[#758579]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Qidiruvni tozalash"
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B786D] hover:text-[#1D241E] cursor-pointer dark:text-[#98A89B]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAdvancedFilters((prev) => !prev)}
                    aria-expanded={showAdvancedFilters}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showAdvancedFilters ||
                      mealTimeFilter !== 'Hammasi' ||
                      difficultyFilter !== 'Hammasi' ||
                      sortBy !== 'default'
                        ? 'border-[#1E5631] bg-[#EFF5F0] text-[#1E5631] dark:border-[#7BC192] dark:bg-[#1A2D22] dark:text-[#86CA9C]'
                        : 'border-[#D8D0C0] bg-white text-[#3F4B41] hover:bg-[#EFEADE] dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#CFD8D1]'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Filtr</span>
                  </button>
                </div>
              </div>

              {/* Expanded filters */}
              {showAdvancedFilters && (
                <div className="mt-4 grid gap-4 border-t border-[#EAE3D5] pt-4 sm:grid-cols-3 dark:border-[#222F27]">
                  <label className="block text-xs font-medium text-[#576459] dark:text-[#9DAE9F]">
                    Ovqatlanish vaqti
                    <select
                      value={mealTimeFilter}
                      onChange={(e) =>
                        setMealTimeFilter(e.target.value as 'Hammasi' | MealTime)
                      }
                      className="mt-1 block h-10 w-full rounded-lg border border-[#D8D0C0] bg-white px-3 text-sm text-[#1D241E] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE]"
                    >
                      {MEAL_TIME_FILTERS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-medium text-[#576459] dark:text-[#9DAE9F]">
                    Murakkablik darajasi
                    <select
                      value={difficultyFilter}
                      onChange={(e) =>
                        setDifficultyFilter(e.target.value as 'Hammasi' | Difficulty)
                      }
                      className="mt-1 block h-10 w-full rounded-lg border border-[#D8D0C0] bg-white px-3 text-sm text-[#1D241E] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE]"
                    >
                      {DIFFICULTY_FILTERS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-medium text-[#576459] dark:text-[#9DAE9F]">
                    Saralash
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="mt-1 block h-10 w-full rounded-lg border border-[#D8D0C0] bg-white px-3 text-sm text-[#1D241E] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE]"
                    >
                      <option value="default">Tavsiya etilgan tartib</option>
                      <option value="fastest">Avval tez pishadiganlar</option>
                      <option value="calories">Avval yengil kaloriyali</option>
                    </select>
                  </label>
                </div>
              )}
            </section>

            {/* Recipe Catalog */}
            <section className="mt-10">
              {hasActiveFilters ? (
                <>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                      Topilgan retseptlar ({filteredRecipes.length})
                    </h2>
                    <button
                      type="button"
                      onClick={resetCatalogFilters}
                      className="text-sm font-medium text-[#1E5631] hover:underline cursor-pointer dark:text-[#86CA9C]"
                    >
                      Filtrlarni tozalash
                    </button>
                  </div>

                  {filteredRecipes.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#D3CBB9] bg-[#FBF9F4] px-6 py-16 text-center dark:border-[#2D3D33] dark:bg-[#141D17]">
                      <h3 className="font-display text-xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                        Mos keladigan taom topilmadi
                      </h3>
                      <p className="mt-2 text-sm text-[#58655A] dark:text-[#9EB0A2]">
                        Boshqa so‘z bilan qidirib ko‘ring yoki filtrlarni
                        tozalang.
                      </p>
                      <button
                        type="button"
                        onClick={resetCatalogFilters}
                        className="mt-5 h-10 rounded-lg bg-[#1E5631] px-4 text-sm font-medium text-white hover:bg-[#174427] cursor-pointer dark:bg-[#2A6F43]"
                      >
                        Barcha retseptlarni ko‘rsatish
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredRecipes.map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          isFavorite={favorites.includes(recipe.id)}
                          onOpen={openRecipe}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-14">
                  {/* Signature photo collection */}
                  <div>
                    <div className="mb-6 flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-2xl font-semibold text-[#1D241E] sm:text-[28px] dark:text-[#EDF2EE]">
                        Tanlangan retseptlar
                      </h2>
                      <span className="text-xs text-[#5E6A60] dark:text-[#98A89B]">
                        Fotosuratlar bilan · 6 ta taom
                      </span>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {RECIPES.filter((r) => Boolean(r.image)).map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          isFavorite={favorites.includes(recipe.id)}
                          onOpen={openRecipe}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quick everyday kitchen index */}
                  <div>
                    <div className="mb-6 flex items-baseline justify-between gap-4 border-t border-[#E0D9C8] pt-10 dark:border-[#243028]">
                      <h2 className="font-display text-2xl font-semibold text-[#1D241E] sm:text-[28px] dark:text-[#EDF2EE]">
                        Kundalik oshxona daftaridan
                      </h2>
                      <span className="text-xs text-[#5E6A60] dark:text-[#98A89B]">
                        Tez va oson · 6 ta taom
                      </span>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {RECIPES.filter((r) => !r.image).map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          isFavorite={favorites.includes(recipe.id)}
                          onOpen={openRecipe}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
