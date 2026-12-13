import { Allergen } from '../types/recipe';
export const DIET_OPTIONS = [
  { value: 'OMNIVORE', label: 'Tout type de cuisine' },
  {
    value: 'VEGETARIAN',
    label: 'Végétarien',
    description: 'Sans viande ni poisson',
  },
  {
    value: 'VEGAN',
    label: 'Végétalien',
    description: 'Sans ingrédient d’origine animale',
  },
  { value: 'PESCATARIAN', label: 'Sans viande, avec poisson' },
];
export const SPORT_OPTIONS = [
  {
    value: 'BALANCED',
    label: 'Variété au quotidien',
    description: 'Pas de préférence sportive',
  },
  {
    value: 'PROTEIN',
    label: 'Priorité aux sources de protéines',
    description: 'Légumineuses, tofu, œufs, poisson ou viande',
  },
  {
    value: 'ENDURANCE',
    label: 'Endurance et énergie',
    description: 'Priorité aux recettes avec féculents',
  },
];
export const ALLERGEN_OPTIONS: Array<{ value: Allergen; label: string }> = [
  { value: 'GLUTEN', label: 'Céréales contenant du gluten' },
  { value: 'CRUSTACEANS', label: 'Crustacés' },
  { value: 'EGGS', label: 'Œufs' },
  { value: 'FISH', label: 'Poisson' },
  { value: 'PEANUTS', label: 'Arachides' },
  { value: 'SOY', label: 'Soja' },
  { value: 'MILK', label: 'Lait' },
  { value: 'NUTS', label: 'Fruits à coque' },
  { value: 'CELERY', label: 'Céleri' },
  { value: 'MUSTARD', label: 'Moutarde' },
  { value: 'SESAME', label: 'Sésame' },
  { value: 'SULPHITES', label: 'Sulfites' },
  { value: 'LUPIN', label: 'Lupin' },
  { value: 'MOLLUSCS', label: 'Mollusques' },
];
