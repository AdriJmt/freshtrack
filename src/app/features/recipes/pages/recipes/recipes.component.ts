import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentSkeletonComponent } from '../../../../shared/ui/content-skeleton/content-skeleton.component';
import { InventoryStore } from '../../../inventory/services/inventory-store.service';
import { RecipeCardComponent } from '../../components/recipe-card/recipe-card.component';
import { RecipeDetailComponent } from '../../components/recipe-detail/recipe-detail.component';
import { RecipePreferencesComponent } from '../../components/recipe-preferences/recipe-preferences.component';
import { DIET_OPTIONS, SPORT_OPTIONS } from '../../data/preference-options';
import { RECIPES } from '../../data/recipes';
import { RecipePlanner } from '../../services/recipe-planner.service';
import { MealSlot, Recipe, RecipePreferences } from '../../types/recipe';
import {
  compatible,
  dateKey,
  monday,
  shiftDate,
  suggestRecipes,
} from '../../utils/recipe-engine';

@Component({
  selector: 'app-recipes',
  providers: [RecipePlanner],
  imports: [
    AlertComponent,
    RouterLink,
    ContentSkeletonComponent,
    RecipeCardComponent,
    RecipeDetailComponent,
    RecipePreferencesComponent,
  ],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss',
})
export class RecipesComponent implements OnInit {
  readonly planner = inject(RecipePlanner);
  readonly inventory = inject(InventoryStore);
  readonly editingPreferences = signal(false);
  readonly selected = signal<Recipe | null>(null);
  readonly choosing = signal('');
  readonly filter = signal<'all' | 'stock' | 'missing'>('all');
  readonly limit = signal(12);
  readonly candidates = computed(() =>
    this.planner.ready()
      ? suggestRecipes(
          this.inventory.products(),
          this.planner.preferences(),
          this.choosing()
            ? shiftDate(
                this.planner.week(),
                Number(this.choosing().split(':')[0]),
              )
            : dateKey(),
        )
      : [],
  );
  readonly filtered = computed(() =>
    this.candidates().filter(
      (match) =>
        this.filter() === 'all' ||
        (this.filter() === 'stock'
          ? !match.missing.length
          : !!match.missing.length),
    ),
  );
  readonly displayed = computed(() => this.filtered().slice(0, this.limit()));
  readonly dietLabel = computed(
    () =>
      DIET_OPTIONS.find((o) => o.value === this.planner.preferences().diet)
        ?.label,
  );
  readonly sportLabel = computed(
    () =>
      SPORT_OPTIONS.find((o) => o.value === this.planner.preferences().sport)
        ?.label,
  );
  readonly weekLabel = computed(
    () =>
      `${this.formatDate(this.planner.week())} – ${this.formatDate(shiftDate(this.planner.week(), 6))}`,
  );
  readonly days = computed(() =>
    Array.from({ length: 7 }, (_, day) => {
      const date = shiftDate(this.planner.week(), day);
      return {
        day,
        date,
        label: this.formatDate(date, true),
        past: date < dateKey(),
        meals: (['LUNCH', 'DINNER'] as const).map((meal) => {
          const slot = this.planner
            .slots()
            .find((s) => s.day === day && s.meal === meal);
          const recipe = RECIPES.find((r) => r.id === slot?.recipeId);
          const allowed =
            !!recipe && compatible(recipe, this.planner.preferences());
          const match = allowed
            ? suggestRecipes(
                this.inventory.products(),
                this.planner.preferences(),
                date,
              ).find((m) => m.recipe.id === recipe.id)
            : undefined;
          return { meal, slot, recipe, match, blocked: !!slot && !match };
        }),
      };
    }),
  );
  ngOnInit(): void {
    void this.planner.load();
  }
  formatDate(date: string, weekday = false): string {
    return new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', {
      ...(weekday ? { weekday: 'short' as const } : {}),
      day: 'numeric',
      month: 'short',
    });
  }
  amount(value: number): string {
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(
      value,
    );
  }
  changeWeek(offset: number): void {
    this.choosing.set('');
    void this.planner.load(shiftDate(this.planner.week(), offset * 7));
  }
  currentWeek(): void {
    void this.planner.load(monday());
  }
  choose(day: number, meal: MealSlot['meal']): void {
    this.choosing.set(`${day}:${meal}`);
    document
      .getElementById('recipe-suggestions')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document
      .getElementById('recipe-suggestions')
      ?.focus({ preventScroll: true });
  }
  async savePreferences(preferences: RecipePreferences): Promise<void> {
    if (await this.planner.savePreferences(preferences))
      this.editingPreferences.set(false);
  }
  async place(slot: MealSlot): Promise<void> {
    const saved = await this.planner.place(slot.day, slot.meal, slot.recipeId);
    if (saved) {
      this.selected.set(null);
      this.choosing.set('');
    }
  }
  openPreferences(): void {
    this.planner.error.set('');
    this.editingPreferences.set(true);
  }
}
