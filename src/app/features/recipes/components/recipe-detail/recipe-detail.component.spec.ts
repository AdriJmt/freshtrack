import { TestBed } from '@angular/core/testing';
import { RecipeDetailComponent } from './recipe-detail.component';
import { RECIPES } from '../../data/recipes';
import { DEFAULT_PREFERENCES } from '../../types/recipe';
import { monday, shiftDate } from '../../utils/recipe-engine';

describe('Ajout d’une recette au planning', () => {
  it('affiche les portions et n’autorise que les dates avec un aliment du stock disponible', () => {
    TestBed.configureTestingModule({ imports: [RecipeDetailComponent] });
    const fixture = TestBed.createComponent(RecipeDetailComponent);
    const week = shiftDate(monday(), 7);
    fixture.componentRef.setInput(
      'recipe',
      RECIPES.find((r) => r.id === 'tofu-brocoli'),
    );
    fixture.componentRef.setInput('preferences', {
      ...DEFAULT_PREFERENCES,
      servings: 4,
    });
    fixture.componentRef.setInput('week', week);
    fixture.componentRef.setInput('products', [
      { name: 'Tofu', quantity: 1, expiryDate: week },
    ]);
    fixture.detectChanges();
    const detail = fixture.componentInstance,
      place = jasmine.createSpy('place');
    detail.place.subscribe(place);
    expect(detail.amount(300)).toBe('600');
    detail.destination.set('1:DINNER');
    detail.submit();
    expect(place).not.toHaveBeenCalled();
    detail.destination.set('0:DINNER');
    detail.submit();
    expect(place).toHaveBeenCalledOnceWith({
      day: 0,
      meal: 'DINNER',
      recipeId: 'tofu-brocoli',
    });
    fixture.componentRef.setInput('saving', true);
    detail.submit();
    expect(place).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput('saving', false);
    fixture.componentRef.setInput('week', shiftDate(monday(), -7));
    fixture.detectChanges();
    detail.destination.set('0:DINNER');
    expect(detail.canPlace()).toBeFalse();
    detail.submit();
    expect(place).toHaveBeenCalledTimes(1);
    fixture.destroy();
  });
});
