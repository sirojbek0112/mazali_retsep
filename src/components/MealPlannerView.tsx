import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import {
  DAYS,
  MEAL_SLOTS,
  PANTRY_GROUPS_ORDER,
  RECIPES,
  SAMPLE_WEEKLY_PLAN,
  formatQuantity,
} from '../data/recipes';
import type { DayKey, MealSlot, PantryGroup, WeeklyPlan } from '../types/recipe';

interface MealPlannerViewProps {
  plan: WeeklyPlan;
  onAssign: (day: DayKey, slot: MealSlot, recipeId: string | null) => void;
  onReplacePlan: (next: WeeklyPlan) => void;
  onOpenRecipe: (recipeId: string) => void;
}

interface AggregatedIngredient {
  key: string;
  name: string;
  unit: string;
  totalAmount: number | null;
  group: PantryGroup;
}

export function MealPlannerView({
  plan,
  onAssign,
  onReplacePlan,
  onOpenRecipe,
}: MealPlannerViewProps) {
  const [pickerTarget, setPickerTarget] = useState<{
    day: DayKey;
    slot: MealSlot;
  } | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [checkedShopping, setCheckedShopping] = useState<string[]>([]);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const recipeMap = useMemo(() => {
    const map = new Map(RECIPES.map((r) => [r.id, r]));
    return map;
  }, []);

  const plannedCount = useMemo(() => {
    let total = 0;
    for (const day of DAYS) {
      for (const slot of MEAL_SLOTS) {
        if (plan[day.key][slot.key]) total += 1;
      }
    }
    return total;
  }, [plan]);

  // Aggregate shopping list from all planned meals
  const shoppingByGroup = useMemo(() => {
    const map = new Map<string, AggregatedIngredient>();
    for (const day of DAYS) {
      for (const slot of MEAL_SLOTS) {
        const recipeId = plan[day.key][slot.key];
        if (!recipeId) continue;
        const recipe = recipeMap.get(recipeId);
        if (!recipe) continue;
        for (const ing of recipe.ingredients) {
          const composite = `${ing.key}__${ing.unit}`;
          const existing = map.get(composite);
          if (existing) {
            if (existing.totalAmount !== null && ing.amount !== null) {
              existing.totalAmount += ing.amount;
            }
          } else {
            map.set(composite, {
              key: composite,
              name: ing.name,
              unit: ing.unit,
              totalAmount: ing.amount,
              group: ing.pantryGroup,
            });
          }
        }
      }
    }

    const items = Array.from(map.values());
    return PANTRY_GROUPS_ORDER.map((group) => ({
      group,
      items: items.filter((item) => item.group === group),
    })).filter((g) => g.items.length > 0);
  }, [plan, recipeMap]);

  const pickerRecipes = useMemo(() => {
    if (!pickerTarget) return [];
    const q = pickerQuery.trim().toLowerCase();
    const slotLabel =
      MEAL_SLOTS.find((s) => s.key === pickerTarget.slot)?.label ?? '';
    return RECIPES.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q)
    ).sort((a, b) => {
      const aFits = a.mealTimes.some((m) => m === slotLabel) ? 1 : 0;
      const bFits = b.mealTimes.some((m) => m === slotLabel) ? 1 : 0;
      return bFits - aFits;
    });
  }, [pickerTarget, pickerQuery]);

  const toggleShoppingItem = (key: string) => {
    setCheckedShopping((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleCopyShoppingList = async () => {
    const lines: string[] = ['Mazali — Haftalik xarid ro‘yxati', ''];
    for (const section of shoppingByGroup) {
      lines.push(`${section.group}:`);
      for (const item of section.items) {
        const qty = formatQuantity(item.totalAmount, 1);
        lines.push(`- ${item.name}: ${qty ? `${qty} ${item.unit}` : item.unit}`);
      }
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2400);
    } catch {
      // Clipboard API may be unavailable inside some embedded frames
      setCopiedNotice(false);
    }
  };

  const handleClearPlan = () => {
    const empty: WeeklyPlan = {
      dushanba: { nonushta: null, tushlik: null, kechki: null },
      seshanba: { nonushta: null, tushlik: null, kechki: null },
      chorshanba: { nonushta: null, tushlik: null, kechki: null },
      payshanba: { nonushta: null, tushlik: null, kechki: null },
      juma: { nonushta: null, tushlik: null, kechki: null },
      shanba: { nonushta: null, tushlik: null, kechki: null },
      yakshanba: { nonushta: null, tushlik: null, kechki: null },
    };
    onReplacePlan(empty);
    setCheckedShopping([]);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-[#E0D9C8] pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-[#243028]">
        <div>
          <p className="text-sm font-medium text-[#1E5631] dark:text-[#86CA9C]">
            Rejalashtirish
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#1A211B] sm:text-4xl dark:text-[#F2F6F3]">
            Haftalik ovqatlanish rejasi
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#525E54] sm:text-base dark:text-[#B1BEB3]">
            Har bir kun uchun nonushta, tushlik va kechki ovqatni belgilang.
            Rejangiz asosida xarid ro‘yxati avtomatik yig‘iladi.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onReplacePlan(SAMPLE_WEEKLY_PLAN)}
            className="h-10 rounded-lg border border-[#1E5631] px-4 text-xs font-medium text-[#1E5631] transition-colors hover:bg-[#1E5631] hover:text-white cursor-pointer whitespace-nowrap dark:border-[#7BC192] dark:text-[#86CA9C] dark:hover:bg-[#25683F] dark:hover:text-white"
          >
            Namuna rejani yuklash
          </button>
          {plannedCount > 0 && (
            <button
              type="button"
              onClick={handleClearPlan}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D8D0C0] bg-white px-3.5 text-xs font-medium text-[#525E54] transition-colors hover:text-[#1D241E] cursor-pointer whitespace-nowrap dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#A8B7AB] dark:hover:text-[#EDF2EE]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tozalash</span>
            </button>
          )}
        </div>
      </section>

      {/* Weekly 7-day grid (horizontal scroll on narrow viewports) */}
      <section className="mt-8">
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[760px] rounded-2xl border border-[#E3DCCD] bg-white dark:border-[#243028] dark:bg-[#17201A]">
            <div className="grid grid-cols-[130px_repeat(3,1fr)] border-b border-[#E5DEC9] bg-[#FBF9F4] text-xs font-semibold text-[#4D5A50] dark:border-[#243028] dark:bg-[#131B16] dark:text-[#A4B4A7]">
              <div className="p-4">Kun</div>
              {MEAL_SLOTS.map((slot) => (
                <div key={slot.key} className="p-4 border-l border-[#EDE6D7] dark:border-[#222F27]">
                  {slot.label}
                </div>
              ))}
            </div>

            {DAYS.map((day) => (
              <div
                key={day.key}
                className="grid grid-cols-[130px_repeat(3,1fr)] border-b border-[#EFE9DC] last:border-b-0 dark:border-[#222F27]"
              >
                <div className="flex items-center p-4 text-sm font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                  {day.label}
                </div>

                {MEAL_SLOTS.map((slot) => {
                  const recipeId = plan[day.key][slot.key];
                  const recipe = recipeId ? recipeMap.get(recipeId) : null;
                  return (
                    <div
                      key={slot.key}
                      className="flex min-h-[76px] items-center border-l border-[#EDE6D7] p-3 dark:border-[#222F27]"
                    >
                      {recipe ? (
                        <div className="flex w-full items-start justify-between gap-2 rounded-lg bg-[#EFF5F0] px-3 py-2 dark:bg-[#18271E]">
                          <button
                            type="button"
                            onClick={() => onOpenRecipe(recipe.id)}
                            className="min-w-0 text-left cursor-pointer group"
                          >
                            <p className="truncate text-sm font-medium text-[#1D241E] group-hover:text-[#1E5631] dark:text-[#EDF2EE] dark:group-hover:text-[#86CA9C]">
                              {recipe.title}
                            </p>
                            <p className="mt-0.5 text-xs tabular-nums text-[#5A675C] dark:text-[#98A89B]">
                              {recipe.totalMinutes} daq · {recipe.cuisine}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onAssign(day.key, slot.key, null)}
                            aria-label={`${recipe.title} ni rejadan o‘chirish`}
                            className="no-print shrink-0 rounded p-1 text-[#68756A] hover:bg-white hover:text-[#1D241E] cursor-pointer dark:text-[#95A798] dark:hover:bg-[#223429]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setPickerTarget({ day: day.key, slot: slot.key });
                            setPickerQuery('');
                          }}
                          className="no-print flex h-full min-h-[48px] w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#D7CFBE] text-xs font-medium text-[#606D62] transition-colors hover:border-[#1E5631] hover:text-[#1E5631] cursor-pointer dark:border-[#2E3E34] dark:text-[#8E9F91] dark:hover:border-[#7BC192] dark:hover:text-[#86CA9C]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Taom tanlash</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-generated shopping list */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0D9C8] pb-4 dark:border-[#243028]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
              Umumiy xarid ro‘yxati
            </h2>
            <p className="mt-1 text-sm text-[#58655A] dark:text-[#9BAE9F]">
              Rejadagi {plannedCount} ta taom asosida avtomatik jamlangan
              masalliqlar.
            </p>
          </div>

          {shoppingByGroup.length > 0 && (
            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShoppingList}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D8D0C0] bg-white px-4 text-xs font-medium text-[#1D241E] hover:bg-[#EFEADE] cursor-pointer dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#223027]"
              >
                {copiedNotice ? (
                  <>
                    <Check className="h-4 w-4 text-[#1E5631] dark:text-[#86CA9C]" aria-hidden="true" />
                    <span>Nusxalandi</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Nusxalash</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D8D0C0] bg-white px-4 text-xs font-medium text-[#1D241E] hover:bg-[#EFEADE] cursor-pointer dark:border-[#2D3C32] dark:bg-[#17201A] dark:text-[#EDF2EE] dark:hover:bg-[#223027]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Chop etish</span>
              </button>
            </div>
          )}
        </div>

        {shoppingByGroup.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#D3CBB9] bg-[#FBF9F4] px-6 py-12 text-center dark:border-[#2D3D33] dark:bg-[#141D17]">
            <p className="text-sm text-[#58655A] dark:text-[#9BAE9F]">
              Xarid ro‘yxati shakllanishi uchun yuqoridagi jadvalga kamida bitta
              retsept qo‘shing yoki namuna rejani yuklang.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shoppingByGroup.map(({ group, items }) => (
              <div
                key={group}
                className="print-break-inside-avoid rounded-2xl border border-[#E3DCCD] bg-white p-5 dark:border-[#243028] dark:bg-[#17201A]"
              >
                <h3 className="text-sm font-semibold text-[#1E5631] dark:text-[#86CA9C]">
                  {group}
                </h3>
                <ul className="mt-3 space-y-2">
                  {items.map((item) => {
                    const checked = checkedShopping.includes(item.key);
                    const qty = formatQuantity(item.totalAmount, 1);
                    return (
                      <li key={item.key}>
                        <button
                          type="button"
                          onClick={() => toggleShoppingItem(item.key)}
                          className="flex w-full items-start justify-between gap-2 text-left text-sm cursor-pointer"
                        >
                          <span className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#1E5631] bg-[#1E5631] text-white dark:border-[#7BC192] dark:bg-[#2A6F43]'
                                  : 'border-[#C9C1B0] dark:border-[#394A3F]'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                            </span>
                            <span
                              className={
                                checked
                                  ? 'text-[#7C877E] line-through dark:text-[#6D7D71]'
                                  : 'text-[#1D241E] dark:text-[#EDF2EE]'
                              }
                            >
                              {item.name}
                            </span>
                          </span>
                          <span className="shrink-0 tabular-nums text-xs font-medium text-[#5A675C] dark:text-[#98A89B]">
                            {qty ? `${qty} ${item.unit}` : item.unit}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recipe picker modal */}
      {pickerTarget && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setPickerTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Retsept tanlash"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] w-full max-w-lg flex-col rounded-2xl border border-[#DDD5C4] bg-white shadow-xl dark:border-[#2B3A30] dark:bg-[#17201A]"
          >
            <div className="flex items-center justify-between border-b border-[#EAE3D5] px-5 py-4 dark:border-[#25322A]">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1D241E] dark:text-[#EDF2EE]">
                  Taom tanlang
                </h3>
                <p className="text-xs text-[#5B685D] dark:text-[#98A89B]">
                  {DAYS.find((d) => d.key === pickerTarget.day)?.label} ·{' '}
                  {MEAL_SLOTS.find((s) => s.key === pickerTarget.slot)?.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerTarget(null)}
                aria-label="Yopish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#566358] hover:bg-[#EFEADE] cursor-pointer dark:text-[#A9B7AC] dark:hover:bg-[#223027]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[#EAE3D5] px-5 py-3 dark:border-[#25322A]">
              <input
                type="search"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Retsept nomi bo‘yicha qidirish..."
                className="h-10 w-full rounded-lg border border-[#D8D0C0] bg-[#FBF9F4] px-3 text-sm text-[#1D241E] placeholder:text-[#78847A] focus:border-[#1E5631] focus:outline-none dark:border-[#2D3C32] dark:bg-[#111713] dark:text-[#EDF2EE]"
              />
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              <div className="space-y-1">
                {pickerRecipes.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      onAssign(pickerTarget.day, pickerTarget.slot, r.id);
                      setPickerTarget(null);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#EFF5F0] cursor-pointer dark:hover:bg-[#1D2D23]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#1D241E] dark:text-[#EDF2EE]">
                        {r.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5E6A60] dark:text-[#98A89B]">
                        {r.cuisine} · {r.mealTimes.join(', ')} ·{' '}
                        <span className="tabular-nums">{r.totalMinutes} daq</span>
                      </p>
                    </div>
                    <Plus className="h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#86CA9C]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
