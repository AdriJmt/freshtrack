import { RecipeImageComponent } from '../recipe-image/recipe-image.component';
import { Component, input, output } from '@angular/core';
import { INGREDIENT_BY_ID } from '../../data/ingredients';
import { RecipeMatch } from '../../types/recipe';
@Component({
  selector: 'app-recipe-card',
  imports: [RecipeImageComponent],
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.scss',
})
export class RecipeCardComponent {
  readonly match = input.required<RecipeMatch>();
  readonly open = output<void>();
  readonly ingredients = INGREDIENT_BY_ID;
  readonly dietNames = {
    OMNIVORE: 'Avec viande',
    VEGETARIAN: 'Végétarien',
    VEGAN: 'Végétalien',
    PESCATARIAN: 'Avec poisson',
  };
}
