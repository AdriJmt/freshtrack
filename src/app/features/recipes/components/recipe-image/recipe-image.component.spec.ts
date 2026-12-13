import { TestBed } from '@angular/core/testing';
import { RecipeImageComponent } from './recipe-image.component';
import { RECIPES } from '../../data/recipes';

describe('Photos des recettes', () => {
  it('affiche la bonne cellule et un remplacement accessible si une image est indisponible', () => {
    TestBed.configureTestingModule({ imports: [RecipeImageComponent] });
    const fixture = TestBed.createComponent(RecipeImageComponent);
    fixture.componentRef.setInput('recipe', RECIPES[5]); fixture.detectChanges();
    let image = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(image.getAttribute('src')).toBe('/images/recipes/recipes-1.webp');
    expect(image.style.left).toBe('-200%'); expect(image.style.top).toBe('-100%');
    expect(image.alt).toBe(RECIPES[5].name); expect(image.loading).toBe('lazy');
    image.dispatchEvent(new Event('error')); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="img"]').getAttribute('aria-label')).toContain(RECIPES[5].name);
    fixture.componentRef.setInput('recipe', RECIPES[6]); fixture.detectChanges();
    image = fixture.nativeElement.querySelector('img');
    expect(image.getAttribute('src')).toBe('/images/recipes/recipes-2.webp');
    image.dispatchEvent(new Event('load')); fixture.detectChanges();
    expect(fixture.componentInstance.loaded()).toBeTrue();
    fixture.destroy();
  });
});
