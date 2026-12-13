import { ProductDto } from '../../../core/api/models';
import { remainingQuantity } from '../../inventory/utils/product-quantity';
import { INGREDIENTS, INGREDIENT_BY_ID } from '../data/ingredients';
import { RECIPES } from '../data/recipes';
import {
  Ingredient,
  MealSlot,
  Recipe,
  RecipeMatch,
  RecipePreferences,
} from '../types/recipe';

/** Use local calendar dates rather than UTC dates, including at midnight and across DST. */
export function dateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function shiftDate(date: string, days: number): string {
  const parsed = new Date(`${date}T12:00:00`);
  parsed.setDate(parsed.getDate() + days);
  return dateKey(parsed);
}
export function monday(date = dateKey()): string {
  const day = new Date(`${date}T12:00:00`).getDay();
  return shiftDate(date, -((day + 6) % 7));
}
export function normalize(value: string): string {
  return value
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
function contains(name: string, term: string): boolean {
  return ` ${normalize(name)} `.includes(` ${normalize(term)} `);
}
export function ingredientMatches(
  product: ProductDto,
  ingredient: Ingredient,
): boolean {
  return (
    ingredient.aliases.some((alias) => contains(product.name ?? '', alias)) &&
    !ingredient.excludes?.some((term) => contains(product.name ?? '', term))
  );
}

/** A dietary/allergy conflict always excludes a recipe; sports preferences only rank it. */
export function compatible(
  recipe: Recipe,
  preferences: RecipePreferences,
): boolean {
  const diets: Record<RecipePreferences['diet'], RecipePreferences['diet'][]> =
    {
      OMNIVORE: ['OMNIVORE', 'PESCATARIAN', 'VEGETARIAN', 'VEGAN'],
      PESCATARIAN: ['PESCATARIAN', 'VEGETARIAN', 'VEGAN'],
      VEGETARIAN: ['VEGETARIAN', 'VEGAN'],
      VEGAN: ['VEGAN'],
    };
  return (
    diets[preferences.diet].includes(recipe.diet) &&
    recipe.minutes <= preferences.maxMinutes &&
    recipe.ingredients.every((item) => {
      const ingredient = INGREDIENT_BY_ID.get(item.ingredientId)!;
      return (
        !ingredient.allergens.some((a) => preferences.allergies.includes(a)) &&
        !preferences.excludedIngredients.some((term) =>
          [ingredient.name, ...ingredient.aliases].some((name) =>
            contains(name, term),
          ),
        )
      );
    })
  );
}

/** Only active, dated, non-expired stock is eligible. At least one real food must match. */
export function suggestRecipes(
  products: ProductDto[],
  preferences: RecipePreferences,
  neededOn = dateKey(),
  today = dateKey(),
): RecipeMatch[] {
  const earliest = neededOn > today ? neededOn : today;
  const usable = products.filter(
    (p) => remainingQuantity(p) > 0 && p.expiryDate && p.expiryDate >= earliest,
  );
  const matches = new Map(
    INGREDIENTS.map((i) => [
      i.id,
      usable.filter((p) => ingredientMatches(p, i)),
    ]),
  );
  return RECIPES.filter((recipe) => compatible(recipe, preferences))
    .flatMap((recipe) => {
      const available = recipe.ingredients.filter(
        (i) => matches.get(i.ingredientId)!.length,
      );
      if (!available.some((i) => !INGREDIENT_BY_ID.get(i.ingredientId)!.staple))
        return [];
      const missing = recipe.ingredients.filter(
        (i) => !matches.get(i.ingredientId)!.length,
      );
      const urgent = available
        .filter((i) =>
          matches
            .get(i.ingredientId)!
            .some((p) => p.expiryDate! <= shiftDate(today, 3)),
        )
        .map((i) => i.ingredientId);
      const sports =
        preferences.sport !== 'BALANCED' &&
        recipe.sport.includes(preferences.sport)
          ? 18
          : 0;
      return [
        {
          recipe,
          available,
          missing,
          urgent,
          score:
            urgent.length * 40 +
            available.length * 10 -
            missing.length * 7 +
            sports,
        },
      ];
    })
    .sort(
      (a, b) => b.score - a.score || a.recipe.id.localeCompare(b.recipe.id),
    );
}

/** Never fill gaps with unrelated recipes. Variety is preferred to repeating one recipe. */
export function generateWeek(
  products: ProductDto[],
  preferences: RecipePreferences,
  week: string,
  existing: MealSlot[] = [],
  today = dateKey(),
): MealSlot[] {
  const result = [...existing];
  const uses = new Map<string, number>();
  const ingredientsUsed = new Map<string, number>();
  for (const slot of result)
    uses.set(slot.recipeId, (uses.get(slot.recipeId) ?? 0) + 1);
  for (let day = 0; day < 7; day++) {
    const date = shiftDate(week, day);
    if (date < today) continue;
    for (const meal of ['LUNCH', 'DINNER'] as const) {
      if (result.some((s) => s.day === day && s.meal === meal)) continue;
      const matches = suggestRecipes(products, preferences, date, today)
        .filter((m) => (uses.get(m.recipe.id) ?? 0) < 2)
        .map((match) => ({
          match,
          rank:
            match.score -
            (uses.get(match.recipe.id) ?? 0) * 150 -
            match.available.reduce(
              (n, i) => n + (ingredientsUsed.get(i.ingredientId) ?? 0) * 12,
              0,
            ),
        }))
        .sort((a, b) => b.rank - a.rank);
      const selected = matches[0]?.match;
      if (!selected) continue;
      result.push({ day, meal, recipeId: selected.recipe.id });
      uses.set(selected.recipe.id, (uses.get(selected.recipe.id) ?? 0) + 1);
      selected.available.forEach((i) =>
        ingredientsUsed.set(
          i.ingredientId,
          (ingredientsUsed.get(i.ingredientId) ?? 0) + 1,
        ),
      );
    }
  }
  return result;
}

/** Aggregate only genuinely missing ingredients; quantities are scaled to the household. */
export function shoppingList(
  slots: MealSlot[],
  products: ProductDto[],
  preferences: RecipePreferences,
  week: string,
  today = dateKey(),
) {
  const result = new Map<
    string,
    { ingredient: Ingredient; amount: number; meals: number }
  >();
  for (const slot of slots) {
    const date = shiftDate(week, slot.day);
    if (date < today) continue;
    const match = suggestRecipes(products, preferences, date, today).find(
      (m) => m.recipe.id === slot.recipeId,
    );
    for (const item of match?.missing ?? []) {
      const entry = result.get(item.ingredientId) ?? {
        ingredient: INGREDIENT_BY_ID.get(item.ingredientId)!,
        amount: 0,
        meals: 0,
      };
      entry.amount += (item.amount * preferences.servings) / 2;
      entry.meals++;
      result.set(item.ingredientId, entry);
    }
  }
  return [...result.values()].sort((a, b) =>
    a.ingredient.name.localeCompare(b.ingredient.name, 'fr'),
  );
}
