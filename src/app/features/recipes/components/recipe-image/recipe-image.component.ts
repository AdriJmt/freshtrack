import { Component, effect, input, signal } from '@angular/core';
import { Recipe } from '../../types/recipe';

/** Six photos share one local file; CSS crops its cell without downloading other atlases. */
@Component({
  selector: 'app-recipe-image',
  templateUrl: './recipe-image.component.html',
  styleUrl: './recipe-image.component.scss',
})
export class RecipeImageComponent {
  readonly recipe = input.required<Recipe>();
  readonly loaded = signal(false);
  readonly failed = signal(false);
  constructor() {
    effect(() => {
      this.recipe();
      this.loaded.set(false);
      this.failed.set(false);
    });
  }
}
