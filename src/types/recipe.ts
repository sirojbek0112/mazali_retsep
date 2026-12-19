export type CuisineCategory = 'Milliy' | 'Yevropa' | 'Osiyo';

export type MealTime = 'Nonushta' | 'Tushlik' | 'Kechki ovqat';

export type Difficulty = 'Oson' | 'O‘rta' | 'Murakkab';

export type PantryGroup =
  | 'Go‘sht va tuxum'
  | 'Sabzavotlar'
  | 'Don va xamir'
  | 'Sut mahsulotlari'
  | 'Ziravorlar va yog‘'
  | 'Ko‘katlar va qo‘shimchalar';

export interface Ingredient {
  key: string; // canonical key for pantry matching & shopping list aggregation
  name: string; // Uzbek display name
  amount: number | null; // null for "ta'bga ko'ra"
  unit: string;
  pantryGroup: PantryGroup;
  optional?: boolean;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  timerMinutes?: number;
}

export type PlateArtwork =
  | 'mastava'
  | 'quymoq'
  | 'karbonara'
  | 'omlet'
  | 'teriyaki'
  | 'suli';

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cuisine: CuisineCategory;
  mealTimes: MealTime[];
  difficulty: Difficulty;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  baseServings: number;
  caloriesPerServing: number;
  image?: string;
  artwork?: PlateArtwork;
  featured?: boolean;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  tip: string;
}

export type DayKey =
  | 'dushanba'
  | 'seshanba'
  | 'chorshanba'
  | 'payshanba'
  | 'juma'
  | 'shanba'
  | 'yakshanba';

export type MealSlot = 'nonushta' | 'tushlik' | 'kechki';

export type WeeklyPlan = Record<DayKey, Record<MealSlot, string | null>>;

export type AppView = 'catalog' | 'matcher' | 'favorites' | 'planner';

export interface PantryItemMeta {
  key: string;
  label: string;
  group: PantryGroup;
}
