export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  prepTime: number;
  ingredients: Ingredient[];
  emoji?: string;
}

export interface Ingredient {
  name: string;
  quantity?: string;
  category: IngredientCategory;
}

export type IngredientCategory =
  | 'produce'
  | 'protein'
  | 'grains'
  | 'dairy'
  | 'pantry'
  | 'beverages'
  | 'spices';

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface PlannedMeal {
  id: string;
  mealId: string;
  name: string;
  type: MealType;
  emoji?: string;
  ingredients: Ingredient[];
}

export interface DayPlan {
  day: DayOfWeek;
  meals: PlannedMeal[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity?: string;
  category: IngredientCategory;
  checked: boolean;
}

export interface MealPlannerState {
  weekPlan: DayPlan[];
  favoriteMeals: Meal[];
  shoppingList: ShoppingItem[];
  isShoppingListOpen: boolean;
  selectedDay: DayOfWeek | null;
  suggestionsPanelOpen: boolean;
}
