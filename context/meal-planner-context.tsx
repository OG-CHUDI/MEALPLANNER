'use client';

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from 'react';
import {
  MealPlannerState,
  DayOfWeek,
  PlannedMeal,
  Meal,
  ShoppingItem,
  MealType,
} from '@/lib/types';
import { DAYS_OF_WEEK } from '@/lib/data';
import { nanoid } from 'nanoid';

const buildInitialWeekPlan = () =>
  DAYS_OF_WEEK.map((day) => ({ day, meals: [] }));

const INITIAL_STATE: MealPlannerState = {
  weekPlan: buildInitialWeekPlan(),
  favoriteMeals: [],
  shoppingList: [],
  isShoppingListOpen: false,
  selectedDay: null,
  suggestionsPanelOpen: false,
};

type Action =
  | { type: 'ADD_MEAL'; day: DayOfWeek; meal: PlannedMeal }
  | { type: 'REMOVE_MEAL'; day: DayOfWeek; mealId: string }
  | { type: 'EDIT_MEAL'; day: DayOfWeek; mealId: string; newName: string }
  | { type: 'TOGGLE_FAVORITE'; meal: Meal }
  | { type: 'GENERATE_SHOPPING_LIST' }
  | { type: 'TOGGLE_SHOPPING_LIST' }
  | { type: 'TOGGLE_SHOPPING_ITEM'; itemId: string }
  | { type: 'REMOVE_SHOPPING_ITEM'; itemId: string }
  | { type: 'SET_SELECTED_DAY'; day: DayOfWeek | null }
  | { type: 'TOGGLE_SUGGESTIONS_PANEL' }
  | { type: 'CLOSE_SUGGESTIONS_PANEL' }
  | { type: 'LOAD_STATE'; state: Partial<MealPlannerState> }
  | { type: 'CLEAR_WEEK' };

function mealPlannerReducer(
  state: MealPlannerState,
  action: Action
): MealPlannerState {
  switch (action.type) {
    case 'ADD_MEAL': {
      return {
        ...state,
        weekPlan: state.weekPlan.map((dayPlan) =>
          dayPlan.day === action.day
            ? { ...dayPlan, meals: [...dayPlan.meals, action.meal] }
            : dayPlan
        ),
      };
    }

    case 'REMOVE_MEAL': {
      return {
        ...state,
        weekPlan: state.weekPlan.map((dayPlan) =>
          dayPlan.day === action.day
            ? {
                ...dayPlan,
                meals: dayPlan.meals.filter((m) => m.id !== action.mealId),
              }
            : dayPlan
        ),
      };
    }

    case 'EDIT_MEAL': {
      return {
        ...state,
        weekPlan: state.weekPlan.map((dayPlan) =>
          dayPlan.day === action.day
            ? {
                ...dayPlan,
                meals: dayPlan.meals.map((m) =>
                  m.id === action.mealId ? { ...m, name: action.newName } : m
                ),
              }
            : dayPlan
        ),
      };
    }

    case 'TOGGLE_FAVORITE': {
      const isAlreadyFav = state.favoriteMeals.some(
        (m) => m.id === action.meal.id
      );
      return {
        ...state,
        favoriteMeals: isAlreadyFav
          ? state.favoriteMeals.filter((m) => m.id !== action.meal.id)
          : [...state.favoriteMeals, action.meal],
      };
    }

    case 'GENERATE_SHOPPING_LIST': {
      const allIngredients: Record<
        string,
        { name: string; quantity?: string; category: string; count: number }
      > = {};

      state.weekPlan.forEach((dayPlan) => {
        dayPlan.meals.forEach((meal) => {
          meal.ingredients.forEach((ingredient) => {
            const key = ingredient.name.toLowerCase();
            if (allIngredients[key]) {
              allIngredients[key].count += 1;
            } else {
              allIngredients[key] = {
                name: ingredient.name,
                quantity: ingredient.quantity,
                category: ingredient.category,
                count: 1,
              };
            }
          });
        });
      });

      const shoppingList: ShoppingItem[] = Object.values(allIngredients).map(
        (item) => ({
          id: nanoid(),
          name: item.name,
          quantity: item.count > 1 ? `×${item.count}` : item.quantity,
          category: item.category as any,
          checked: false,
        })
      );

      return {
        ...state,
        shoppingList,
        isShoppingListOpen: true,
      };
    }

    case 'TOGGLE_SHOPPING_LIST': {
      return { ...state, isShoppingListOpen: !state.isShoppingListOpen };
    }

    case 'TOGGLE_SHOPPING_ITEM': {
      return {
        ...state,
        shoppingList: state.shoppingList.map((item) =>
          item.id === action.itemId ? { ...item, checked: !item.checked } : item
        ),
      };
    }

    case 'REMOVE_SHOPPING_ITEM': {
      return {
        ...state,
        shoppingList: state.shoppingList.filter(
          (item) => item.id !== action.itemId
        ),
      };
    }

    case 'SET_SELECTED_DAY': {
      return {
        ...state,
        selectedDay: action.day,
        suggestionsPanelOpen: action.day !== null,
      };
    }

    case 'TOGGLE_SUGGESTIONS_PANEL': {
      return {
        ...state,
        suggestionsPanelOpen: !state.suggestionsPanelOpen,
        selectedDay: state.suggestionsPanelOpen ? null : state.selectedDay,
      };
    }

    case 'CLOSE_SUGGESTIONS_PANEL': {
      return {
        ...state,
        suggestionsPanelOpen: false,
        selectedDay: null,
      };
    }

    case 'CLEAR_WEEK': {
      return {
        ...state,
        weekPlan: buildInitialWeekPlan(),
      };
    }

    case 'LOAD_STATE': {
      return { ...state, ...action.state };
    }

    default:
      return state;
  }
}

interface MealPlannerContextValue {
  state: MealPlannerState;
  addMeal: (day: DayOfWeek, meal: Meal, mealType?: MealType) => void;
  addCustomMeal: (day: DayOfWeek, name: string, type: MealType) => void;
  removeMeal: (day: DayOfWeek, mealId: string) => void;
  editMeal: (day: DayOfWeek, mealId: string, newName: string) => void;
  toggleFavorite: (meal: Meal) => void;
  isFavorite: (mealId: string) => boolean;
  generateShoppingList: () => void;
  toggleShoppingList: () => void;
  toggleShoppingItem: (itemId: string) => void;
  removeShoppingItem: (itemId: string) => void;
  setSelectedDay: (day: DayOfWeek | null) => void;
  toggleSuggestionsPanel: () => void;
  closeSuggestionsPanel: () => void;
  clearWeek: () => void;
}

const MealPlannerContext = createContext<MealPlannerContextValue | null>(null);

const STORAGE_KEY = 'mealplanner_state';

export function MealPlannerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(mealPlannerReducer, INITIAL_STATE);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', state: parsed });
      }
    } catch (e) {
      console.warn('Failed to load saved state:', e);
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    try {
      const toSave = {
        weekPlan: state.weekPlan,
        favoriteMeals: state.favoriteMeals,
        shoppingList: state.shoppingList,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [state.weekPlan, state.favoriteMeals, state.shoppingList]);

  const addMeal = useCallback(
    (day: DayOfWeek, meal: Meal, mealType?: MealType) => {
      const plannedMeal: PlannedMeal = {
        id: nanoid(),
        mealId: meal.id,
        name: meal.name,
        type: mealType || meal.type,
        emoji: meal.emoji,
        ingredients: meal.ingredients,
      };
      dispatch({ type: 'ADD_MEAL', day, meal: plannedMeal });
    },
    []
  );

  const addCustomMeal = useCallback(
    (day: DayOfWeek, name: string, type: MealType) => {
      const plannedMeal: PlannedMeal = {
        id: nanoid(),
        mealId: nanoid(),
        name,
        type,
        emoji: '✏️',
        ingredients: [],
      };
      dispatch({ type: 'ADD_MEAL', day, meal: plannedMeal });
    },
    []
  );

  const removeMeal = useCallback((day: DayOfWeek, mealId: string) => {
    dispatch({ type: 'REMOVE_MEAL', day, mealId });
  }, []);

  const editMeal = useCallback(
    (day: DayOfWeek, mealId: string, newName: string) => {
      dispatch({ type: 'EDIT_MEAL', day, mealId, newName });
    },
    []
  );

  const toggleFavorite = useCallback((meal: Meal) => {
    dispatch({ type: 'TOGGLE_FAVORITE', meal });
  }, []);

  const isFavorite = useCallback(
    (mealId: string) => state.favoriteMeals.some((m) => m.id === mealId),
    [state.favoriteMeals]
  );

  const generateShoppingList = useCallback(() => {
    dispatch({ type: 'GENERATE_SHOPPING_LIST' });
  }, []);

  const toggleShoppingList = useCallback(() => {
    dispatch({ type: 'TOGGLE_SHOPPING_LIST' });
  }, []);

  const toggleShoppingItem = useCallback((itemId: string) => {
    dispatch({ type: 'TOGGLE_SHOPPING_ITEM', itemId });
  }, []);

  const removeShoppingItem = useCallback((itemId: string) => {
    dispatch({ type: 'REMOVE_SHOPPING_ITEM', itemId });
  }, []);

  const setSelectedDay = useCallback((day: DayOfWeek | null) => {
    dispatch({ type: 'SET_SELECTED_DAY', day });
  }, []);

  const toggleSuggestionsPanel = useCallback(() => {
    dispatch({ type: 'TOGGLE_SUGGESTIONS_PANEL' });
  }, []);

  const closeSuggestionsPanel = useCallback(() => {
    dispatch({ type: 'CLOSE_SUGGESTIONS_PANEL' });
  }, []);

  const clearWeek = useCallback(() => {
    dispatch({ type: 'CLEAR_WEEK' });
  }, []);

  return (
    <MealPlannerContext.Provider
      value={{
        state,
        addMeal,
        addCustomMeal,
        removeMeal,
        editMeal,
        toggleFavorite,
        isFavorite,
        generateShoppingList,
        toggleShoppingList,
        toggleShoppingItem,
        removeShoppingItem,
        setSelectedDay,
        toggleSuggestionsPanel,
        closeSuggestionsPanel,
        clearWeek,
      }}
    >
      {children}
    </MealPlannerContext.Provider>
  );
}

export function useMealPlanner() {
  const ctx = useContext(MealPlannerContext);
  if (!ctx)
    throw new Error('useMealPlanner must be used within MealPlannerProvider');
  return ctx;
}
