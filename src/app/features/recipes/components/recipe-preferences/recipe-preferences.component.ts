import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import { Component, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import {
  ALLERGEN_OPTIONS,
  DIET_OPTIONS,
  SPORT_OPTIONS,
} from '../../data/preference-options';
import {
  Allergen,
  DEFAULT_PREFERENCES,
  RecipePreferences,
} from '../../types/recipe';

@Component({
  selector: 'app-recipe-preferences',
  imports: [AlertComponent, FormsModule, ModalComponent, SelectComponent],
  templateUrl: './recipe-preferences.component.html',
  styleUrl: './recipe-preferences.component.scss',
})
export class RecipePreferencesComponent {
  readonly preferences = input.required<RecipePreferences>();
  readonly saving = input(false);
  readonly error = input('');
  readonly save = output<RecipePreferences>();
  readonly cancel = output<void>();
  readonly draft = signal<RecipePreferences>({ ...DEFAULT_PREFERENCES });
  readonly excluded = signal('');
  readonly validationError = signal('');
  readonly diets = DIET_OPTIONS;
  readonly sports = SPORT_OPTIONS;
  readonly allergens = ALLERGEN_OPTIONS;
  readonly durations = [10, 15, 20, 30, 45, 60, 120].map((n) => ({
    value: String(n),
    label: `${n} minutes maximum`,
  }));
  constructor() {
    effect(() => {
      this.draft.set(structuredClone(this.preferences()));
      this.excluded.set(this.preferences().excludedIngredients.join(', '));
    });
  }
  update<K extends keyof RecipePreferences>(
    key: K,
    value: RecipePreferences[K],
  ): void {
    this.draft.update((draft) => ({ ...draft, [key]: value }));
  }
  diet(value: string): void {
    this.update('diet', value as RecipePreferences['diet']);
  }
  sport(value: string): void {
    this.update('sport', value as RecipePreferences['sport']);
  }
  duration(value: string): void {
    this.update('maxMinutes', Number(value));
  }
  toggleAllergy(allergen: Allergen): void {
    this.update(
      'allergies',
      this.draft().allergies.includes(allergen)
        ? this.draft().allergies.filter((a) => a !== allergen)
        : [...this.draft().allergies, allergen],
    );
  }
  submit(): void {
    const servings = this.draft().servings;
    const excludedIngredients = [
      ...new Set(
        this.excluded()
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ];
    if (this.saving()) return;
    if (
      !Number.isInteger(servings) ||
      servings < 1 ||
      servings > 8 ||
      excludedIngredients.length > 20 ||
      excludedIngredients.some((s) => s.length > 60)
    ) {
      this.validationError.set(
        'Choisissez entre 1 et 8 personnes et au maximum 20 ingrédients à éviter (60 caractères chacun).',
      );
      return;
    }
    this.validationError.set('');
    this.save.emit({ ...this.draft(), excludedIngredients });
  }
}
