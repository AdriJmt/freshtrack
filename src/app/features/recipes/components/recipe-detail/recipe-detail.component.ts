import { RecipeImageComponent } from '../recipe-image/recipe-image.component';
import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import {
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { ProductDto } from '../../../../core/api/models';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import { INGREDIENT_BY_ID } from '../../data/ingredients';
import { MealSlot, Recipe, RecipePreferences } from '../../types/recipe';
import { dateKey, shiftDate, suggestRecipes } from '../../utils/recipe-engine';
@Component({
  selector: 'app-recipe-detail',
  imports: [
    RecipeImageComponent,
    AlertComponent,
    ModalComponent,
    SelectComponent,
  ],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.scss',
})
export class RecipeDetailComponent {
  readonly recipe = input.required<Recipe>();
  readonly preferences = input.required<RecipePreferences>();
  readonly products = input<ProductDto[]>([]);
  readonly week = input.required<string>();
  readonly slots = input<MealSlot[]>([]);
  readonly saving = input(false);
  readonly error = input('');
  readonly place = output<MealSlot>();
  readonly cancel = output<void>();
  readonly initialDestination = input('');
  readonly destination = signal('');
  constructor() {
    effect(() => this.destination.set(this.initialDestination()));
  }
  amount(value: number): string {
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(
      (value * this.preferences().servings) / 2,
    );
  }
  readonly ingredients = INGREDIENT_BY_ID;
  readonly options = computed(() =>
    Array.from({ length: 7 }, (_, day) => {
      const date = shiftDate(this.week(), day);
      const label = new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      });
      return (['LUNCH', 'DINNER'] as const).map((meal) => ({
        value: `${day}:${meal}`,
        label: `${label} · ${meal === 'LUNCH' ? 'Déjeuner' : 'Dîner'}`,
        description: this.slots().some((s) => s.day === day && s.meal === meal)
          ? 'Remplace la recette prévue'
          : 'Repas libre',
        disabled: date < dateKey(),
      }));
    }).flat(),
  );
  readonly match = computed(() => {
    const date = this.destination()
      ? shiftDate(this.week(), Number(this.destination().split(':')[0]))
      : dateKey();
    return suggestRecipes(this.products(), this.preferences(), date).find(
      (m) => m.recipe.id === this.recipe().id,
    );
  });
  readonly canPlace = computed(
    () =>
      !this.saving() &&
      !!this.match() &&
      this.options().some(
        (option) => option.value === this.destination() && !option.disabled,
      ),
  );
  hasIngredient(id: string): boolean {
    return !!this.match()?.available.some((i) => i.ingredientId === id);
  }
  submit(): void {
    if (!this.canPlace()) return;
    const [day, meal] = this.destination().split(':');
    this.place.emit({
      day: Number(day),
      meal: meal as MealSlot['meal'],
      recipeId: this.recipe().id,
    });
  }
}
