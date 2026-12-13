import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { InventoryStore } from '../../inventory/services/inventory-store.service';
import { RecipeApiService } from './recipe-api.service';
import { RecipePlanner } from './recipe-planner.service';
import { DEFAULT_PREFERENCES } from '../types/recipe';

describe('Planning et préférences de recettes', () => {
  const state = () => ({
    preferences: { ...DEFAULT_PREFERENCES, allergies: ['SOY' as const] },
    slots: [],
  });
  function setup() {
    const api = jasmine.createSpyObj<RecipeApiService>('recipes', [
      'get',
      'getWeek',
      'savePreferences',
      'saveWeek',
    ]);
    api.get.and.resolveTo(state());
    api.getWeek.and.resolveTo([]);
    api.saveWeek.and.resolveTo();
    const inventory = {
      products: signal([
        { id: 'one', name: 'Tofu', quantity: 1, expiryDate: '2099-01-01' },
      ]),
      error: signal(''),
      load: jasmine.createSpy().and.resolveTo(),
    };
    TestBed.configureTestingModule({
      providers: [
        RecipePlanner,
        { provide: RecipeApiService, useValue: api },
        { provide: InventoryStore, useValue: inventory },
      ],
    });
    return { planner: TestBed.inject(RecipePlanner), api, inventory };
  }
  it('charge une seule fois les réglages et attend les allergies avant toute suggestion', async () => {
    const { planner, api, inventory } = setup();
    expect(planner.suggestions()).toEqual([]);
    await planner.load();
    expect(api.get).toHaveBeenCalledTimes(1);
    expect(inventory.load).toHaveBeenCalledTimes(1);
    expect(planner.ready()).toBeTrue();
    expect(planner.suggestions()).toEqual([]);
  });
  it('bloque les propositions si les préférences ne sont pas accessibles', async () => {
    const { planner, api } = setup();
    api.get.and.rejectWith(new Error('offline'));
    await planner.load();
    expect(planner.ready()).toBeFalse();
    expect(planner.suggestions()).toEqual([]);
    expect(planner.error()).toBeTruthy();
  });
  it('ne perd ni les allergies ni la semaine après un échec d’enregistrement', async () => {
    const { planner, api } = setup();
    await planner.load();
    api.savePreferences.and.rejectWith(new Error('offline'));
    expect(
      await planner.savePreferences({ ...DEFAULT_PREFERENCES }),
    ).toBeFalse();
    expect(planner.preferences().allergies).toEqual(['SOY']);
    api.saveWeek.and.rejectWith(new Error('offline'));
    await planner.place(0, 'LUNCH', 'tofu-brocoli');
    expect(planner.slots()).toEqual([]);
    expect(planner.saving()).toBeFalse();
  });
  it('sauvegarde uniquement la semaine visée et remplace un seul repas', async () => {
    const { planner, api } = setup();
    await planner.load('2026-11-09');
    planner.slots.set([
      { day: 0, meal: 'LUNCH', recipeId: 'old' },
      { day: 1, meal: 'DINNER', recipeId: 'keep' },
    ]);
    await planner.place(0, 'LUNCH', 'new');
    expect(api.saveWeek).toHaveBeenCalledWith('2026-11-09', [
      { day: 1, meal: 'DINNER', recipeId: 'keep' },
      { day: 0, meal: 'LUNCH', recipeId: 'new' },
    ]);
  });
  it('ne recharge que les repas et réutilise les semaines déjà consultées', async () => {
    const { planner, api, inventory } = setup();
    await planner.load('2026-11-02');
    let resolve!: (slots: []) => void;
    api.getWeek.and.returnValue(new Promise<[]>((done) => (resolve = done)));
    const pending = planner.changeWeek('2026-11-09');
    expect(planner.loading()).toBeFalse();
    expect(planner.ready()).toBeTrue();
    expect(planner.weekLoading()).toBeTrue();
    expect(planner.week()).toBe('2026-11-02');
    resolve([]);
    await pending;
    expect(planner.week()).toBe('2026-11-09');
    expect(planner.weekLoading()).toBeFalse();
    await planner.changeWeek('2026-11-02');
    await planner.changeWeek('2026-11-09');
    expect(api.getWeek).toHaveBeenCalledTimes(1);
    expect(api.get).toHaveBeenCalledTimes(1);
    expect(inventory.load).toHaveBeenCalledTimes(1);
    expect(planner.preferences().allergies).toEqual(['SOY']);
  });
  it('conserve la semaine affichée si le chargement de la suivante échoue', async () => {
    const { planner, api } = setup();
    await planner.load('2026-11-02');
    api.getWeek.and.rejectWith(new Error('offline'));
    await planner.changeWeek('2026-11-09');
    expect(planner.week()).toBe('2026-11-02');
    expect(planner.ready()).toBeTrue();
    expect(planner.loading()).toBeFalse();
    expect(planner.error()).toBeTruthy();
  });
  it('ignore les réponses tardives et garde le cache cohérent après enregistrement', async () => {
    const { planner, api } = setup();
    await planner.load('2026-11-02');
    let resolve!: (slots: []) => void;
    api.getWeek.and.returnValue(new Promise<[]>((done) => (resolve = done)));
    const pending = planner.changeWeek('2026-11-09');
    await planner.changeWeek('2026-11-02');
    resolve([]);
    await pending;
    expect(planner.week()).toBe('2026-11-02');
    await planner.place(1, 'DINNER', 'tofu-brocoli');
    api.getWeek.and.resolveTo([]);
    await planner.changeWeek('2026-11-16');
    await planner.changeWeek('2026-11-02');
    expect(planner.slots()).toEqual([
      { day: 1, meal: 'DINNER', recipeId: 'tofu-brocoli' },
    ]);
  });
});
