import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InventoryStore } from '../../../inventory/services/inventory-store.service';
import { INGREDIENTS } from '../../data/ingredients';
import { DEFAULT_PREFERENCES } from '../../types/recipe';
import { RecipeApiService } from '../../services/recipe-api.service';
import { RecipesComponent } from './recipes.component';

describe('Page des recettes', () => {
  it('affiche les recettes et garde les allergies enregistrées actives pendant la modification du formulaire', async () => {
    const api = jasmine.createSpyObj<RecipeApiService>('recipes', [
      'get',
      'saveWeek',
      'savePreferences',
    ]);
    api.get.and.resolveTo({
      preferences: { ...DEFAULT_PREFERENCES, allergies: ['MILK'] },
      slots: [],
    });
    api.savePreferences.and.callFake(async (p) => p);
    const inventory = {
      products: signal(
        INGREDIENTS.map((i) => ({
          name: i.name,
          quantity: 5,
          expiryDate: '2099-01-01',
        })),
      ),
      error: signal(''),
      load: jasmine.createSpy().and.resolveTo(),
    };
    TestBed.configureTestingModule({
      imports: [RecipesComponent],
      providers: [
        provideRouter([]),
        { provide: RecipeApiService, useValue: api },
        { provide: InventoryStore, useValue: inventory },
      ],
    });
    const fixture = TestBed.createComponent(RecipesComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelectorAll('app-recipe-card').length,
    ).toBeGreaterThan(0);
    expect(fixture.componentInstance.planner.preferences().allergies).toEqual([
      'MILK',
    ]);
    fixture.componentInstance.openPreferences();
    fixture.detectChanges();
    const checkboxes = fixture.nativeElement.querySelectorAll(
      'app-recipe-preferences input[type="checkbox"]',
    ) as NodeListOf<HTMLInputElement>;
    expect(checkboxes.length).toBe(14);
    const milk = Array.from(checkboxes).find(
      (input) => input.parentElement?.textContent?.trim() === 'Lait',
    )!;
    expect(milk.checked).toBeTrue();
    milk.click();
    fixture.detectChanges();
    // Draft changes never silently alter the active persisted allergy filters.
    expect(fixture.componentInstance.planner.preferences().allergies).toEqual([
      'MILK',
    ]);
    fixture.componentInstance.editingPreferences.set(false);
    fixture.detectChanges();
    fixture.destroy();
  });
});
