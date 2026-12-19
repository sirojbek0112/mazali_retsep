import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Clock,
  Heart,
  Minus,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { DAYS, MEAL_SLOTS, formatQuantity } from '../data/recipes';
import type { DayKey, MealSlot, Recipe } from '../types/recipe';
import { DishVisual } from './CulinaryArt';
import { RecipeCard } from './RecipeCard';

interface RecipeDetailViewProps {
  recipe: Recipe;
  relatedRecipes: Recipe[];
  isFavorite: boolean;
  onBack: () => void;
  onOpenRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
  onAddToPlan: (day: DayKey, slot: MealSlot, recipeId: string) => void;
  favorites: string[];
}

function StepTimer({ minutes }: { minutes: number }) {
  const initialSeconds = minutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(minutes * 60);
    setRunning(false);
  }, [minutes]);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isFinished = secondsLeft === 0;

  return (
    <div className="no-print mt-3 inline-flex items-center gap-2 rounded-lg border border-[#DCD4C3] bg-[#FBF9F4] px-3 py-1.5 text-xs dark:border-[#2C3A31] dark:bg-[#141C17]">
      <Clock className="h-3.5 w-3.5 text-[#1E5631] dark:text-[#7BC192]" aria-hidden="true" />
      <span
        className={`tabular-nums font-semibold ${
          isFinished
            ? 'text-[#1E5631] dark:text-[#86CA9C]'
            : 'text-[#1D241E] dark:text-[#EDF2EE]'
        }`}
      >
        {isFinished ? 'Tayyor!' : formatted}
      </span>
      <button
        type="button"
        onClick={() => {
          if (isFinished) {
            setSecondsLeft(initialSeconds);
            setRunning(true);
          } else {
            setRunning((r) => !r);
          }
        }}
        className="inline-flex h-6 w-6 items-center justify-center rounded text-[#1E5631] hover:bg-[#E7F0E9] cursor-pointer dark:text-[#86CA9C] dark:hover:bg-[#223328]"
        aria-label={running ? 'Taymerni to‘xtatish' : 'Taymerni boshlash'}
      >
        {running ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      {secondsLeft !== initialSeconds && (
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(initialSeconds);
          }}
          className="inline-flex h-6 w-6 items-center justify-center rounded text-[#5E6A60] hover:bg-[#EFE9DC] cursor-pointer dark:text-[#98A89B] dark:hover:bg-[#223027]"
          aria-label="Taymerni qayta o‘rnatish"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function RecipeDetailView({
  recipe,
  relatedRecipes,
  isFavorite,
  onBack,
  onOpenRecipe,
  onToggleFavorite,
  onAddToPlan,
  favorites,
}: RecipeDetailViewProps) {
  const [servings, setServings] = useState(recipe.baseServings);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);
  const [showPlannerPicker, setShowPlannerPicker] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DayKey>('dushanba');
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>(
    recipe.mealTimes.includes('Nonushta')
      ? 'nonushta'
      : recipe.mealTimes.includes('Tushlik')
        ? 'tushlik'
        : 'kechki'
  );
  const [planNotice, setPlanNotice] = useState<string | null>(null);

  useEffect(() => {
    setServings(recipe.baseServings);
    setCheckedIngredients([]);
    setDoneSteps([]);
    setShowPlannerPicker(false);
    setPlanNotice(null);
    setSelectedSlot(
      recipe.mealTimes.includes('Nonushta')
        ? 'nonushta'
        : recipe.mealTimes.includes('Tushlik')
          ? 'tushlik'
          : 'kechki'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [recipe]);

  const scale = servings / recipe.baseServings;

  const toggleIngredient = (key: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleStep = (idx: number) => {
    setDoneSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleConfirmPlan = () => {
    onAddToPlan(selectedDay, selectedSlot, recipe.id);
    const dayLabel = DAYS.find((d) => d.key === selectedDay)?.label ?? selectedDay;
    const slotLabel =
      MEAL_SLOTS.find((s) => s.key === selectedSlot)?.label ?? selectedSlot;
    setPlanNotice(`${dayLabel} — ${slotLabel.toLowerCase()} rejasiga qo‘shildi.`);
    setShowPlannerPicker(false);
  };

  return (
    <article className="animate-fade-in">
      {/* Back button */}
      <div className="no-print mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 items-center gap-2 rounded-lg text-sm font-medium text-[#465348] transition-colors hover:text-[#1E5631] cursor-pointer dark:text-[#A9B8AC] dark:hover:text-[#86CA9C]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Orqaga qaytish</span>
        </button>
      </div>

      {/* Print brand header */}
      <div className="hidden print:block mb-4 border-b border-neutral-300 pb-2">
        <p className="font-display text-lg font-semibold">Mazali — Retsept varaqasi</p>
      </div>

      {/* Split hero */}
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#546156] dark:text-[#9DAE9F]">
            <span className="font-medium text-[#1E5631] dark:text-[#86CA9C]">
              {recipe.cuisine} taom
            </span>
            <span aria-hidden="true">·</span>
            <span>{recipe.mealTimes.join(' / ')}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1A211B] sm:text-4xl lg:text-[44px] dark:text-[#F2F6F3]">
            {recipe.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#4C584E] sm:text-lg dark:text-[#B4C1B6]">
            {recipe.description}
          </p>

          {/* Compact stats row */}
          <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-[#E0D9C8] py-4 sm:grid-cols-4 dark:border-[#243028]">
            <div>
              <dt className="text-xs text-[#616E63] dark:text-[#93A496]">Tayyorgarlik</dt>
              <dd className="mt-0.5 tabular-nums text-sm font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                {recipe.prepMinutes} daqiqa
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#616E63] dark:text-[#93A496]">Pishirish</dt>
              <dd className="mt-0.5 tabular-nums text-sm font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                {recipe.cookMinutes} daqiqa
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#616E63] dark:text-[#93A496]">Jami vaqt</dt>
              <dd className="mt-0.5 tabular-nums text-sm font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                {recipe.totalMinutes} daqiqa
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#616E63] dark:text-[#93A496]">Taxminiy kaloriya</dt>
              <dd className="mt-0.5 tabular-nums text-sm font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                {recipe.caloriesPerServing} kkal
              </dd>
            </div>
          </dl>

          {/* Action buttons */}
          <div className="no-print mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              className={`inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] ${
                isFavorite
                  ? 'bg-[#1E5631] text-white hover:bg-[#174427] dark:bg-[#2A6F43] dark:hover:bg-[#225A36]'
                  : 'border border-[#D5CCBA] bg-white text-[#1D241E] hover:bg-[#EFEADE] dark:border-[#2C3A31] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#212E25]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Sevimlilarda' : 'Sevimlilarga'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPlannerPicker((prev) => !prev)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1E5631] bg-transparent px-4 text-sm font-medium text-[#1E5631] transition-colors hover:bg-[#1E5631] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] dark:border-[#7BC192] dark:text-[#86CA9C] dark:hover:bg-[#25683F] dark:hover:text-white"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Rejaga qo‘shish</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#D5CCBA] bg-white px-4 text-sm font-medium text-[#1D241E] transition-colors hover:bg-[#EFEADE] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] dark:border-[#2C3A31] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#212E25]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Chop etish</span>
            </button>
          </div>

          {/* Inline meal planner picker */}
          {showPlannerPicker && (
            <div className="no-print mt-4 rounded-xl border border-[#DDD5C4] bg-white p-4 dark:border-[#2A382F] dark:bg-[#17201A]">
              <p className="text-sm font-medium text-[#1D241E] dark:text-[#EDF2EE]">
                Haftaning qaysi kuniga qo‘shilsin?
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block text-xs text-[#59665B] dark:text-[#9DAE9F]">
                  Kun
                  <select
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value as DayKey)}
                    className="mt-1 block h-10 w-full rounded-lg border border-[#D5CCBA] bg-[#FBF9F4] px-3 text-sm text-[#1D241E] focus:border-[#1E5631] focus:outline-none dark:border-[#2F3F34] dark:bg-[#111713] dark:text-[#EDF2EE]"
                  >
                    {DAYS.map((day) => (
                      <option key={day.key} value={day.key}>
                        {day.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs text-[#59665B] dark:text-[#9DAE9F]">
                  Ovqatlanish vaqti
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value as MealSlot)}
                    className="mt-1 block h-10 w-full rounded-lg border border-[#D5CCBA] bg-[#FBF9F4] px-3 text-sm text-[#1D241E] focus:border-[#1E5631] focus:outline-none dark:border-[#2F3F34] dark:bg-[#111713] dark:text-[#EDF2EE]"
                  >
                    {MEAL_SLOTS.map((slot) => (
                      <option key={slot.key} value={slot.key}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPlannerPicker(false)}
                  className="h-9 rounded-lg px-3 text-xs font-medium text-[#566358] hover:bg-[#EFEADE] cursor-pointer dark:text-[#A9B7AC] dark:hover:bg-[#223027]"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPlan}
                  className="h-9 rounded-lg bg-[#1E5631] px-4 text-xs font-medium text-white hover:bg-[#174427] cursor-pointer dark:bg-[#2A6F43] dark:hover:bg-[#225A36]"
                >
                  Saqlash
                </button>
              </div>
            </div>
          )}

          {planNotice && (
            <p className="no-print mt-3 text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
              {planNotice}
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E4DEC9] bg-[#EFEADE] lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] dark:border-[#243028] dark:bg-[#18211B]">
          <DishVisual recipe={recipe} className="h-full w-full" />
        </div>
      </div>

      {/* Main recipe body: Ingredients + Steps */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Ingredients sidebar */}
        <section className="lg:col-span-5">
          <div className="print-break-inside-avoid rounded-2xl border border-[#E3DCCD] bg-white p-6 lg:sticky lg:top-24 dark:border-[#243028] dark:bg-[#17201A]">
            <div className="flex items-center justify-between gap-4 border-b border-[#ECE6D8] pb-4 dark:border-[#25322A]">
              <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                Masalliqlar
              </h2>

              <div className="no-print flex items-center gap-2 rounded-lg border border-[#D8D0C0] bg-[#F8F5EE] p-1 dark:border-[#2D3C32] dark:bg-[#111713]">
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  aria-label="Porsiyani kamaytirish"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1D241E] hover:bg-white cursor-pointer dark:text-[#EDF2EE] dark:hover:bg-[#1F2C24]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[66px] text-center tabular-nums text-xs font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                  {servings} kishi
                </span>
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.min(20, s + 1))}
                  aria-label="Porsiyani oshirish"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1D241E] hover:bg-white cursor-pointer dark:text-[#EDF2EE] dark:hover:bg-[#1F2C24]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <span className="hidden print:inline text-xs font-medium">
                {servings} kishi uchun
              </span>
            </div>

            <ul className="mt-4 divide-y divide-[#F0EAE0] dark:divide-[#233028]">
              {recipe.ingredients.map((ing) => {
                const isChecked = checkedIngredients.includes(ing.key);
                const qty = formatQuantity(ing.amount, scale);
                return (
                  <li key={ing.key} className="py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleIngredient(ing.key)}
                      className="flex w-full items-start justify-between gap-3 text-left cursor-pointer group"
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? 'border-[#1E5631] bg-[#1E5631] text-white dark:border-[#7BC192] dark:bg-[#2A6F43]'
                              : 'border-[#C9C1B0] bg-white group-hover:border-[#1E5631] dark:border-[#394A3F] dark:bg-[#121915]'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span
                          className={`text-sm transition-colors ${
                            isChecked
                              ? 'text-[#7C877E] line-through dark:text-[#708074]'
                              : 'text-[#1D241E] dark:text-[#EDF2EE]'
                          }`}
                        >
                          {ing.name}
                          {ing.optional && (
                            <span className="ml-1 text-xs text-[#6B786D] dark:text-[#8E9F91]">
                              (ixtiyoriy)
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
                        {qty ? `${qty} ${ing.unit}` : ing.unit}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 text-xs text-[#667368] dark:text-[#8F9F92]">
              O‘zingizda bor masalliqlar ustiga bosib belgilab boring.
            </p>
          </div>
        </section>

        {/* Preparation steps */}
        <section className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-[#E0D9C8] pb-4 dark:border-[#243028]">
            <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
              Tayyorlash bosqichlari
            </h2>
            <span className="tabular-nums text-xs text-[#5E6A60] dark:text-[#98A89B]">
              {doneSteps.length}/{recipe.steps.length} bajarildi
            </span>
          </div>

          <ol className="mt-6 space-y-6">
            {recipe.steps.map((step, idx) => {
              const isDone = doneSteps.includes(idx);
              return (
                <li
                  key={step.title}
                  className={`print-break-inside-avoid rounded-2xl border p-5 transition-colors ${
                    isDone
                      ? 'border-[#C9DBC9] bg-[#F1F6F1] dark:border-[#2B4333] dark:bg-[#15221A]'
                      : 'border-[#E3DCCD] bg-white dark:border-[#243028] dark:bg-[#17201A]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => toggleStep(idx)}
                      aria-label={`${idx + 1}-bosqichni bajarilgan deb belgilash`}
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        isDone
                          ? 'border-[#1E5631] bg-[#1E5631] text-white dark:border-[#7BC192] dark:bg-[#2A6F43]'
                          : 'border-[#CFC7B5] bg-[#F8F5EE] text-[#1E5631] hover:border-[#1E5631] dark:border-[#34463B] dark:bg-[#111713] dark:text-[#86CA9C]'
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        idx + 1
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-base font-semibold ${
                          isDone
                            ? 'text-[#4E6B55] line-through dark:text-[#7DA087]'
                            : 'text-[#1D241E] dark:text-[#EDF2EE]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#48554A] sm:text-[15px] dark:text-[#B6C3B8]">
                        {step.instruction}
                      </p>

                      {step.timerMinutes && <StepTimer minutes={step.timerMinutes} />}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Chef tip */}
          <div className="print-break-inside-avoid mt-8 rounded-2xl border border-[#DCE5DD] bg-[#EFF5F0] p-6 dark:border-[#263C2E] dark:bg-[#142119]">
            <h3 className="font-display text-lg font-semibold text-[#1E5631] dark:text-[#86CA9C]">
              Oshpaz maslahati
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#354639] dark:text-[#C0CFC3]">
              {recipe.tip}
            </p>
          </div>
        </section>
      </div>

      {/* Related recipes */}
      {relatedRecipes.length > 0 && (
        <section className="no-print mt-16 border-t border-[#E0D9C8] pt-12 dark:border-[#243028]">
          <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
            Shunga o‘xshash retseptlar
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRecipes.map((rel) => (
              <RecipeCard
                key={rel.id}
                recipe={rel}
                isFavorite={favorites.includes(rel.id)}
                onOpen={onOpenRecipe}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
