import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { InventoryStore } from '../../inventory/services/inventory-store.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import {
  DEFAULT_PREFERENCES,
  MealSlot,
  RecipePreferences,
} from '../types/recipe';
import { RecipeApiService } from './recipe-api.service';
import {
  generateWeek,
  monday,
  shoppingList,
  suggestRecipes,
} from '../utils/recipe-engine';

/** Inventory and preferences load once; each week has its own cached, persisted plan. */
@Injectable()
export class RecipePlanner {
  private readonly api = inject(RecipeApiService);
  private readonly inventory = inject(InventoryStore);
  private readonly notifications = inject(NotificationService);
  private readonly weeks = new Map<string, MealSlot[]>();
  private request = 0;
  readonly week = signal(monday());
  readonly preferences = signal<RecipePreferences>({ ...DEFAULT_PREFERENCES });
  readonly slots = signal<MealSlot[]>([]);
  readonly loading = signal(true);
  readonly weekLoading = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly ready = signal(false);
  readonly busy = computed(() => this.saving() || this.weekLoading());
  readonly suggestions = computed(() =>
    this.ready()
      ? suggestRecipes(this.inventory.products(), this.preferences())
      : [],
  );
  readonly shopping = computed(() =>
    this.ready()
      ? shoppingList(
          this.slots(),
          this.inventory.products(),
          this.preferences(),
          this.week(),
        )
      : [],
  );

  async load(week = this.week()): Promise<void> {
    if (this.ready()) return this.changeWeek(week);
    const request = ++this.request;
    this.loading.set(true);
    this.error.set('');
    try {
      const [state] = await Promise.all([
        this.api.get(week),
        this.inventory.load(),
      ]);
      if (request !== this.request) return;
      if (this.inventory.error()) throw new Error('inventory');
      this.preferences.set(state.preferences);
      this.applyWeek(week, state.slots);
      this.ready.set(true);
    } catch {
      if (request === this.request)
        this.error.set(
          'Impossible de charger vos recettes et vos préférences. Réessayez pour utiliser vos réglages enregistrés.',
        );
    } finally {
      if (request === this.request) this.loading.set(false);
    }
  }
  async changeWeek(week: string): Promise<void> {
    if (this.saving()) return;
    const request = ++this.request;
    this.error.set('');
    const cached = this.weeks.get(week);
    if (cached) {
      this.applyWeek(week, cached);
      this.weekLoading.set(false);
      return;
    }
    this.weekLoading.set(true);
    const toast = this.notifications.show(
      'pending',
      'Chargement de la semaine…',
    );
    try {
      const slots = await this.api.getWeek(week);
      if (request === this.request) this.applyWeek(week, slots);
    } catch (error) {
      if (request === this.request) {
        const message = this.errorMessage(
          error,
          'Impossible de charger cette semaine. Le planning affiché est conservé.',
        );
        this.error.set(message);
        this.notifications.update(toast, 'error', message);
        return;
      }
    } finally {
      if (request === this.request) this.weekLoading.set(false);
    }
    this.notifications.dismiss(toast);
  }
  private applyWeek(week: string, slots: MealSlot[]): void {
    this.weeks.set(week, slots);
    this.week.set(week);
    this.slots.set(slots);
  }
  async savePreferences(preferences: RecipePreferences): Promise<boolean> {
    if (this.busy()) return false;
    this.saving.set(true);
    this.error.set('');
    try {
      const saved = await this.notifications.track(
        () => this.api.savePreferences(preferences),
        {
          pending: 'Enregistrement de vos préférences…',
          success: 'Préférences et allergies enregistrées.',
          error: 'Impossible d’enregistrer vos préférences.',
        },
      );
      this.preferences.set(saved);
      return true;
    } catch (error) {
      this.error.set(
        this.errorMessage(
          error,
          'Vos préférences n’ont pas pu être enregistrées. Vos réglages précédents restent actifs.',
        ),
      );
      return false;
    } finally {
      this.saving.set(false);
    }
  }
  async saveSlots(slots: MealSlot[]): Promise<boolean> {
    if (this.busy() || !this.ready()) return false;
    this.saving.set(true);
    this.error.set('');
    const week = this.week();
    const toast = this.notifications.show(
      'pending',
      'Enregistrement de votre semaine…',
    );
    try {
      await this.api.saveWeek(week, slots);
      this.applyWeek(week, slots);
      this.notifications.update(
        toast,
        'success',
        'Votre semaine est enregistrée.',
      );
      return true;
    } catch (error) {
      const message = this.errorMessage(
        error,
        'Le planning n’a pas pu être enregistré. Votre semaine précédente reste affichée.',
      );
      this.error.set(message);
      this.notifications.update(toast, 'error', message);
      return false;
    } finally {
      this.saving.set(false);
    }
  }
  async fillWeek(): Promise<void> {
    if (this.busy() || !this.ready()) return;
    try {
      const slots = generateWeek(
        this.inventory.products(),
        this.preferences(),
        this.week(),
        this.slots(),
      );
      if (slots.length === this.slots().length) {
        this.notifications.show(
          'warning',
          'Aucun repas supplémentaire à proposer : les créneaux sont déjà remplis ou les stocks ne permettent pas de les compléter.',
        );
        return;
      }
      await this.saveSlots(slots);
    } catch {
      const message =
        'Impossible de préparer les propositions. Actualisez votre inventaire puis réessayez.';
      this.error.set(message);
      this.notifications.show('error', message);
    }
  }
  place(
    day: number,
    meal: MealSlot['meal'],
    recipeId: string,
  ): Promise<boolean> {
    return this.saveSlots([
      ...this.slots().filter((s) => s.day !== day || s.meal !== meal),
      { day, meal, recipeId },
    ]);
  }
  async remove(day: number, meal: MealSlot['meal']): Promise<void> {
    await this.saveSlots(
      this.slots().filter((s) => s.day !== day || s.meal !== meal),
    );
  }
  private errorMessage(error: unknown, fallback: string): string {
    if (!(error instanceof HttpErrorResponse)) return fallback;
    if (error.status === 0)
      return 'Le serveur est injoignable. Vérifiez la connexion puis réessayez.';
    if (error.status === 401 || error.status === 403)
      return 'Votre session doit être renouvelée. Reconnectez-vous puis réessayez.';
    if (error.status === 400 && typeof error.error?.message === 'string')
      return error.error.message;
    return fallback;
  }
}
