import { ProductDto } from '../../../core/api/models';
import { INGREDIENTS } from '../data/ingredients';
import { RECIPES } from '../data/recipes';
import { DEFAULT_PREFERENCES, RecipePreferences } from '../types/recipe';
import {
  compatible,
  generateWeek,
  ingredientMatches,
  monday,
  shiftDate,
  shoppingList,
  suggestRecipes,
} from './recipe-engine';

describe('Propositions de recettes anti-gaspillage', () => {
  const today = '2026-11-09';
  const preferences = (): RecipePreferences => ({
    ...DEFAULT_PREFERENCES,
    allergies: [],
    excludedIngredients: [],
  });
  const stock = (): ProductDto[] =>
    INGREDIENTS.map((i) => ({
      id: i.id,
      name: i.name,
      quantity: 10,
      consumedQuantity: 0,
      expiryDate: '2026-12-01',
    }));
  const tofu = RECIPES.find((r) => r.id === 'tofu-brocoli')!;

  it('ne propose aucune recette sans aliment du stock, même avec huile et épices', () => {
    expect(suggestRecipes([], preferences(), today, today)).toEqual([]);
    expect(
      suggestRecipes(
        [{ name: 'Huile d’olive', quantity: 1, expiryDate: '2026-12-01' }],
        preferences(),
        today,
        today,
      ),
    ).toEqual([]);
  });
  it('ne compte ni les produits consommés, ni les dates dépassées ou inconnues', () => {
    const products = [
      { name: 'Carottes', quantity: 2, consumedQuantity: 2, expiryDate: today },
      { name: 'Poulet', quantity: 1, expiryDate: '2026-11-08' },
      { name: 'Tofu', quantity: 1 },
    ];
    expect(suggestRecipes(products, preferences(), today, today)).toEqual([]);
  });
  it('exclut un produit qui aura expiré à la date du repas', () => {
    const products = [{ name: 'Brocoli', quantity: 1, expiryDate: today }];
    expect(
      suggestRecipes(products, preferences(), today, today).length,
    ).toBeGreaterThan(0);
    expect(
      suggestRecipes(products, preferences(), '2026-11-10', today),
    ).toEqual([]);
  });
  it('fait remonter les recettes utilisant les dates proches et conserve les ingrédients manquants', () => {
    const matches = suggestRecipes(
      [
        { name: 'Poulet', quantity: 1, expiryDate: today },
        { name: 'Lentilles', quantity: 1, expiryDate: '2026-12-01' },
      ],
      preferences(),
      today,
      today,
    );
    expect(matches[0].urgent).toContain('chicken');
    expect(matches[0].missing.length).toBeGreaterThan(0);
    expect(matches.every((m) => m.available.length > 0)).toBeTrue();
  });
  it('exclut strictement les allergènes, indépendamment du score ou du sport', () => {
    const prefs = {
      ...preferences(),
      allergies: ['SOY' as const],
      sport: 'PROTEIN' as const,
    };
    expect(compatible(tofu, prefs)).toBeFalse();
    expect(
      suggestRecipes(stock(), prefs, today, today).every(
        (m) => !m.recipe.ingredients.some((i) => i.ingredientId === 'tofu'),
      ),
    ).toBeTrue();
    expect(
      suggestRecipes(
        stock(),
        { ...prefs, allergies: ['GLUTEN', 'MILK', 'EGGS', 'FISH', 'SOY'] },
        today,
        today,
      ).every((m) =>
        m.recipe.ingredients.every(
          (i) =>
            !INGREDIENTS.find(
              (known) => known.id === i.ingredientId,
            )!.allergens.some((a) =>
              ['GLUTEN', 'MILK', 'EGGS', 'FISH', 'SOY'].includes(a),
            ),
        ),
      ),
    ).toBeTrue();
  });
  it('respecte les régimes, les exclusions accentuées et le temps maximum', () => {
    expect(compatible(tofu, { ...preferences(), diet: 'VEGAN' })).toBeTrue();
    const matches = suggestRecipes(
      stock(),
      {
        ...preferences(),
        diet: 'VEGAN',
        excludedIngredients: ['épinards'],
        maxMinutes: 30,
      },
      today,
      today,
    );
    expect(matches.length).toBeGreaterThan(0);
    expect(
      matches.every(
        (m) =>
          m.recipe.diet === 'VEGAN' &&
          m.recipe.minutes <= 30 &&
          !m.recipe.ingredients.some((i) => i.ingredientId === 'spinach'),
      ),
    ).toBeTrue();
  });
  it('ne confond pas le lait de coco avec le lait ou un produit simplement homonyme', () => {
    expect(
      ingredientMatches(
        { name: 'Riz au lait' },
        INGREDIENTS.find((i) => i.id === 'rice')!,
      ),
    ).toBeFalse();
    expect(
      ingredientMatches(
        { name: 'Sauce tomate' },
        INGREDIENTS.find((i) => i.id === 'tomato')!,
      ),
    ).toBeFalse();
    expect(
      ingredientMatches(
        { name: 'Lait de coco' },
        INGREDIENTS.find((i) => i.id === 'coconut')!,
      ),
    ).toBeTrue();
    expect(
      ingredientMatches(
        { name: 'Poulet en sauce' },
        INGREDIENTS.find((i) => i.id === 'oil')!,
      ),
    ).toBeFalse();
  });
  it('remplit quatorze repas variés quand les stocks le permettent sans remplacer les choix', () => {
    const existing = [{ day: 0, meal: 'LUNCH' as const, recipeId: tofu.id }];
    const plan = generateWeek(stock(), preferences(), today, existing, today);
    expect(plan.length).toBe(14);
    expect(plan[0]).toEqual(existing[0]);
    expect(new Set(plan.map((s) => s.recipeId)).size).toBeGreaterThan(7);
    expect(
      plan.every(
        (s) =>
          plan.filter((other) => other.recipeId === s.recipeId).length <= 2,
      ),
    ).toBeTrue();
    expect(new Set(plan.map((s) => s.day + s.meal)).size).toBe(14);
  });
  it('laisse des repas libres au lieu de proposer des recettes sans stock et ignore les jours passés', () => {
    expect(generateWeek([], preferences(), today, [], today)).toEqual([]);
    const plan = generateWeek(stock(), preferences(), today, [], '2026-11-11');
    expect(plan.length).toBe(10);
    expect(plan.every((s) => s.day >= 2)).toBeTrue();
  });
  it('adapte le score à l’option sport sans inventer des macros nutritionnelles', () => {
    const normal = suggestRecipes(stock(), preferences(), today, today).find(
      (m) => m.recipe.id === tofu.id,
    )!;
    const protein = suggestRecipes(
      stock(),
      { ...preferences(), sport: 'PROTEIN' },
      today,
      today,
    ).find((m) => m.recipe.id === tofu.id)!;
    expect(protein.score - normal.score).toBe(18);
  });
  it('garde des semaines locales correctes au passage de mois et d’heure', () => {
    expect(monday('2026-11-01')).toBe('2026-10-26');
    expect(shiftDate('2026-10-25', 7)).toBe('2026-11-01');
  });
  it('garantit un catalogue complet, sans ingrédients ni étapes manquants', () => {
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
    for (const recipe of RECIPES) {
      expect(recipe.steps.length).toBeGreaterThan(2);
      expect(
        recipe.ingredients.every(
          (i) =>
            INGREDIENTS.some((known) => known.id === i.ingredientId) &&
            i.amount > 0,
        ),
      ).toBeTrue();
    }
    expect(
      RECIPES.filter((r) => r.diet === 'VEGAN').length,
    ).toBeGreaterThanOrEqual(14);
  });
  it('regroupe les achats, adapte les portions et ignore les repas passés et incompatibles', () => {
    const products = [{ name: 'Tofu', quantity: 1, expiryDate: '2026-12-01' }];
    const slots = [
      { day: 0, meal: 'LUNCH' as const, recipeId: tofu.id },
      { day: 1, meal: 'DINNER' as const, recipeId: tofu.id },
    ];
    const list = shoppingList(
      slots,
      products,
      { ...preferences(), servings: 4 },
      today,
      today,
    );
    expect(list.some((e) => e.ingredient.id === 'tofu')).toBeFalse();
    const rice = list.find((e) => e.ingredient.id === 'rice')!;
    expect(rice.amount).toBe(600);
    expect(rice.meals).toBe(2);
    expect(
      shoppingList(
        slots,
        products,
        { ...preferences(), allergies: ['SOY'] },
        today,
        today,
      ),
    ).toEqual([]);
    expect(
      shoppingList(slots, products, preferences(), today, '2026-11-11'),
    ).toEqual([]);
  });
});
