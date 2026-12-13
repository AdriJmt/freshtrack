import {
  MealSlotDto,
  RecipePreferencesDto,
  RecipeStateDto,
} from '../../../core/api/models';

/** Catalog ingredients use grams/ml or units; stock quantities remain package counts. */
export type RecipePreferences = RecipePreferencesDto;
export type Allergen = RecipePreferences['allergies'][number];
export interface Ingredient {
  id: string;
  name: string;
  aliases: string[];
  excludes?: string[];
  allergens: Allergen[];
  unit: string;
  staple?: boolean;
}
export interface RecipeIngredient {
  ingredientId: string;
  amount: number;
}
export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: { src: string; column: number; row: number };
  minutes: number;
  diet: RecipePreferences['diet'];
  sport: Array<'PROTEIN' | 'ENDURANCE'>;
  ingredients: RecipeIngredient[];
  steps: string[];
}
export interface RecipeMatch {
  recipe: Recipe;
  available: RecipeIngredient[];
  missing: RecipeIngredient[];
  urgent: string[];
  score: number;
}
export type MealSlot = MealSlotDto;
export type RecipeState = RecipeStateDto;
export const DEFAULT_PREFERENCES: RecipePreferences = {
  diet: 'OMNIVORE',
  sport: 'BALANCED',
  servings: 2,
  maxMinutes: 45,
  allergies: [],
  excludedIngredients: [],
};
