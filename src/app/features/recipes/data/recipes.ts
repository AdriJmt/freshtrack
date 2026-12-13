import { Recipe } from '../types/recipe';

// Original, fixed recipes: amounts are for two people; every added ingredient is listed.
export const RECIPES: Recipe[] = [
  {
    id: 'poulet-riz-brocoli',
    image: { src: '/images/recipes/recipes-1.webp', column: 0, row: 0 },
    name: 'Poulet, riz et brocoli',
    description: 'Un plat complet à préparer dans deux casseroles.',
    minutes: 30,
    diet: 'OMNIVORE',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'chicken',
        amount: 300,
      },
      {
        ingredientId: 'rice',
        amount: 140,
      },
      {
        ingredientId: 'broccoli',
        amount: 400,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire le riz dans l’eau selon le paquet.',
      'Détailler le brocoli et le cuire à la vapeur 8 à 10 minutes.',
      'Couper le poulet en morceaux et le cuire dans l’huile jusqu’à cuisson complète à cœur.',
      'Réunir les ingrédients et arroser de jus de citron.',
    ],
  },
  {
    id: 'saumon-epinards-pates',
    image: { src: '/images/recipes/recipes-1.webp', column: 1, row: 0 },
    name: 'Pâtes au saumon et aux épinards',
    description: 'Une sauce simple avec les épinards à utiliser en priorité.',
    minutes: 25,
    diet: 'PESCATARIAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'salmon',
        amount: 280,
      },
      {
        ingredientId: 'pasta',
        amount: 160,
      },
      {
        ingredientId: 'spinach',
        amount: 300,
      },
      {
        ingredientId: 'cream',
        amount: 100,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire les pâtes selon le paquet.',
      'Faire tomber les épinards dans une poêle avec un fond d’eau.',
      'Ajouter le saumon en dés et cuire complètement.',
      'Ajouter la crème, les pâtes et un peu de citron ; chauffer ensemble 2 minutes.',
    ],
  },
  {
    id: 'curry-pois-chiches',
    image: { src: '/images/recipes/recipes-1.webp', column: 2, row: 0 },
    name: 'Curry de pois chiches',
    description: 'Des légumes et des légumineuses dans une sauce coco.',
    minutes: 30,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'chickpeas',
        amount: 300,
      },
      {
        ingredientId: 'rice',
        amount: 140,
      },
      {
        ingredientId: 'carrots',
        amount: 250,
      },
      {
        ingredientId: 'coconut',
        amount: 200,
      },
      {
        ingredientId: 'curry',
        amount: 3,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
    ],
    steps: [
      'Émincer l’oignon et couper les carottes finement.',
      'Les cuire avec un fond d’eau 10 minutes.',
      'Ajouter les pois chiches rincés, le lait de coco et le curry ; mijoter 12 minutes.',
      'Servir avec le riz cuit selon le paquet.',
    ],
  },
  {
    id: 'chili-haricots',
    image: { src: '/images/recipes/recipes-1.webp', column: 0, row: 1 },
    name: 'Chili de haricots rouges',
    description: 'Une base de placard pour accompagner le riz.',
    minutes: 35,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'beans',
        amount: 350,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 400,
      },
      {
        ingredientId: 'peppers',
        amount: 200,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'rice',
        amount: 140,
      },
      {
        ingredientId: 'paprika',
        amount: 3,
      },
    ],
    steps: [
      'Cuire le riz selon le paquet.',
      'Émincer l’oignon et le poivron ; les attendrir avec un fond d’eau.',
      'Ajouter les tomates, les haricots rincés et le paprika.',
      'Laisser mijoter 20 minutes et servir avec le riz.',
    ],
  },
  {
    id: 'tofu-quinoa-legumes',
    image: { src: '/images/recipes/recipes-1.webp', column: 1, row: 1 },
    name: 'Tofu et quinoa aux légumes',
    description: 'Un bol végétal qui utilise courgettes et carottes.',
    minutes: 30,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'tofu',
        amount: 300,
      },
      {
        ingredientId: 'quinoa',
        amount: 140,
      },
      {
        ingredientId: 'zucchini',
        amount: 250,
      },
      {
        ingredientId: 'carrots',
        amount: 200,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Rincer le quinoa et le cuire selon le paquet.',
      'Couper les légumes en petits morceaux et les poêler dans la moitié de l’huile.',
      'Dorer le tofu en cubes dans le reste de l’huile.',
      'Assembler et ajouter le jus de citron.',
    ],
  },
  {
    id: 'omelette-champignons',
    image: { src: '/images/recipes/recipes-1.webp', column: 2, row: 1 },
    name: 'Omelette aux champignons',
    description: 'Un repas rapide avec une salade croquante.',
    minutes: 20,
    diet: 'VEGETARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'eggs',
        amount: 4,
      },
      {
        ingredientId: 'mushrooms',
        amount: 300,
      },
      {
        ingredientId: 'salad',
        amount: 120,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
    ],
    steps: [
      'Nettoyer et émincer les champignons.',
      'Les faire revenir dans la moitié de l’huile jusqu’à évaporation de l’eau.',
      'Battre les œufs, verser sur les champignons et cuire jusqu’à prise complète.',
      'Servir avec la salade lavée et le reste de l’huile.',
    ],
  },
  {
    id: 'salade-lentilles-oeufs',
    image: { src: '/images/recipes/recipes-2.webp', column: 0, row: 0 },
    name: 'Salade tiède de lentilles et œufs',
    description: 'Les carottes apportent du croquant aux lentilles.',
    minutes: 35,
    diet: 'VEGETARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'lentils',
        amount: 160,
      },
      {
        ingredientId: 'eggs',
        amount: 4,
      },
      {
        ingredientId: 'carrots',
        amount: 250,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Rincer les lentilles et les cuire selon le paquet avec les carottes en dés.',
      'Cuire les œufs 10 minutes dans l’eau frémissante et les écaler.',
      'Égoutter les lentilles, ajouter l’oignon émincé, l’huile et le citron.',
      'Servir avec les œufs coupés en quartiers.',
    ],
  },
  {
    id: 'wraps-thon',
    image: { src: '/images/recipes/recipes-2.webp', column: 1, row: 0 },
    name: 'Wraps au thon et crudités',
    description: 'À assembler au dernier moment pour garder le croquant.',
    minutes: 15,
    diet: 'PESCATARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'tuna',
        amount: 200,
      },
      {
        ingredientId: 'wraps',
        amount: 4,
      },
      {
        ingredientId: 'cucumber',
        amount: 200,
      },
      {
        ingredientId: 'tomato',
        amount: 200,
      },
      {
        ingredientId: 'yogurt',
        amount: 125,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Égoutter le thon et laver les légumes.',
      'Couper le concombre et les tomates en petits morceaux.',
      'Mélanger le yaourt avec le jus de citron.',
      'Garnir les tortillas de thon, légumes et sauce puis rouler.',
    ],
  },
  {
    id: 'quinoa-feta',
    image: { src: '/images/recipes/recipes-2.webp', column: 2, row: 0 },
    name: 'Quinoa, courgettes et feta',
    description: 'Une salade tiède qui se prépare aussi à l’avance.',
    minutes: 30,
    diet: 'VEGETARIAN',
    sport: ['ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'quinoa',
        amount: 160,
      },
      {
        ingredientId: 'zucchini',
        amount: 350,
      },
      {
        ingredientId: 'feta',
        amount: 120,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire le quinoa rincé selon le paquet.',
      'Faire dorer les courgettes en dés dans l’huile.',
      'Mélanger avec le quinoa et le jus de citron.',
      'Émietter la feta au moment de servir.',
    ],
  },
  {
    id: 'soupe-poireaux',
    image: { src: '/images/recipes/recipes-2.webp', column: 0, row: 1 },
    name: 'Soupe de poireaux et pommes de terre',
    description: 'Un dîner doux pour utiliser les poireaux.',
    minutes: 35,
    diet: 'VEGETARIAN',
    sport: [],
    ingredients: [
      {
        ingredientId: 'leek',
        amount: 400,
      },
      {
        ingredientId: 'potatoes',
        amount: 350,
      },
      {
        ingredientId: 'bread',
        amount: 100,
      },
      {
        ingredientId: 'cheese',
        amount: 60,
      },
    ],
    steps: [
      'Laver soigneusement les poireaux et éplucher les pommes de terre.',
      'Couper en morceaux, couvrir d’eau et cuire 25 minutes.',
      'Mixer en ajustant la quantité d’eau.',
      'Servir avec du pain grillé garni d’emmental.',
    ],
  },
  {
    id: 'pates-thon-tomate',
    image: { src: '/images/recipes/recipes-2.webp', column: 1, row: 1 },
    name: 'Pâtes au thon et à la tomate',
    description: 'Un plat de placard prêt en vingt minutes.',
    minutes: 20,
    diet: 'PESCATARIAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'pasta',
        amount: 180,
      },
      {
        ingredientId: 'tuna',
        amount: 200,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 300,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
    ],
    steps: [
      'Cuire les pâtes selon le paquet.',
      'Faire revenir l’oignon émincé dans l’huile.',
      'Ajouter les tomates et mijoter 10 minutes.',
      'Incorporer le thon égoutté et les pâtes ; chauffer 2 minutes.',
    ],
  },
  {
    id: 'poulet-four',
    image: { src: '/images/recipes/recipes-2.webp', column: 2, row: 1 },
    name: 'Poulet rôti et légumes',
    description: 'Une cuisson au four pour tout préparer ensemble.',
    minutes: 45,
    diet: 'OMNIVORE',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'chicken',
        amount: 350,
      },
      {
        ingredientId: 'potatoes',
        amount: 500,
      },
      {
        ingredientId: 'carrots',
        amount: 300,
      },
      {
        ingredientId: 'oil',
        amount: 20,
      },
      {
        ingredientId: 'herbs',
        amount: 2,
      },
    ],
    steps: [
      'Préchauffer le four à 200 °C.',
      'Couper les pommes de terre et les carottes en petits morceaux.',
      'Mélanger les légumes avec l’huile et les herbes dans un plat ; ajouter le poulet.',
      'Cuire environ 35 minutes, jusqu’à cuisson complète du poulet à cœur ; prolonger si nécessaire.',
    ],
  },
  {
    id: 'salade-pommes-terre',
    image: { src: '/images/recipes/recipes-3.webp', column: 0, row: 0 },
    name: 'Salade de pommes de terre et feta',
    description: 'Un plat frais avec concombre et citron.',
    minutes: 30,
    diet: 'VEGETARIAN',
    sport: ['ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'potatoes',
        amount: 500,
      },
      {
        ingredientId: 'feta',
        amount: 120,
      },
      {
        ingredientId: 'cucumber',
        amount: 250,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire les pommes de terre en dés dans l’eau 15 à 20 minutes.',
      'Les égoutter et les laisser tiédir.',
      'Couper le concombre et la feta en dés.',
      'Mélanger avec l’huile et le citron et servir.',
    ],
  },
  {
    id: 'riz-oeufs',
    image: { src: '/images/recipes/recipes-3.webp', column: 1, row: 0 },
    name: 'Riz sauté aux œufs et carottes',
    description: 'Une cuisson minute après la préparation du riz.',
    minutes: 25,
    diet: 'VEGETARIAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'rice',
        amount: 160,
      },
      {
        ingredientId: 'eggs',
        amount: 4,
      },
      {
        ingredientId: 'carrots',
        amount: 250,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
    ],
    steps: [
      'Cuire le riz selon le paquet.',
      'Émincer l’oignon, râper les carottes et les faire revenir dans l’huile.',
      'Ajouter les œufs battus et remuer jusqu’à cuisson complète.',
      'Ajouter le riz bien chaud et mélanger 2 minutes.',
    ],
  },
  {
    id: 'lentilles-tomates',
    image: { src: '/images/recipes/recipes-3.webp', column: 2, row: 0 },
    name: 'Lentilles mijotées à la tomate',
    description: 'Un plat végétal de placard, sans ingrédients compliqués.',
    minutes: 40,
    diet: 'VEGAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'lentils',
        amount: 180,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 400,
      },
      {
        ingredientId: 'carrots',
        amount: 250,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'herbs',
        amount: 2,
      },
    ],
    steps: [
      'Rincer les lentilles et émincer l’oignon et les carottes.',
      'Réunir dans une casserole avec les tomates et de l’eau à hauteur.',
      'Mijoter selon le temps du paquet de lentilles, en ajoutant de l’eau si besoin.',
      'Ajouter les herbes en fin de cuisson.',
    ],
  },
  {
    id: 'poelee-pois-chiches',
    image: { src: '/images/recipes/recipes-3.webp', column: 0, row: 1 },
    name: 'Poêlée de pois chiches aux épinards',
    description: 'Un repas végétal rapide avec du pain complet.',
    minutes: 20,
    diet: 'VEGAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'chickpeas',
        amount: 350,
      },
      {
        ingredientId: 'spinach',
        amount: 300,
      },
      {
        ingredientId: 'bread',
        amount: 120,
      },
      {
        ingredientId: 'garlic',
        amount: 1,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Faire revenir l’ail émincé dans l’huile sans le brûler.',
      'Ajouter les pois chiches rincés puis les épinards lavés.',
      'Cuire 8 à 10 minutes en remuant.',
      'Ajouter le citron et servir avec le pain grillé.',
    ],
  },
  {
    id: 'pates-courgettes',
    image: { src: '/images/recipes/recipes-3.webp', column: 1, row: 1 },
    name: 'Pâtes aux courgettes et mozzarella',
    description: 'Une assiette fondante pour utiliser les courgettes.',
    minutes: 25,
    diet: 'VEGETARIAN',
    sport: ['ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'pasta',
        amount: 180,
      },
      {
        ingredientId: 'zucchini',
        amount: 400,
      },
      {
        ingredientId: 'mozzarella',
        amount: 125,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'garlic',
        amount: 1,
      },
    ],
    steps: [
      'Cuire les pâtes selon le paquet.',
      'Faire revenir les courgettes en petits dés avec l’ail et l’huile.',
      'Ajouter une petite louche d’eau de cuisson des pâtes.',
      'Mélanger avec les pâtes et la mozzarella en morceaux, puis laisser fondre.',
    ],
  },
  {
    id: 'salade-thon-haricots',
    image: { src: '/images/recipes/recipes-3.webp', column: 2, row: 1 },
    name: 'Salade de haricots rouges au thon',
    description: 'Une assiette sans cuisson avec des tomates fraîches.',
    minutes: 15,
    diet: 'PESCATARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'beans',
        amount: 300,
      },
      {
        ingredientId: 'tuna',
        amount: 200,
      },
      {
        ingredientId: 'tomato',
        amount: 250,
      },
      {
        ingredientId: 'corn',
        amount: 150,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Rincer les haricots et le maïs et égoutter le thon.',
      'Couper les tomates lavées en dés.',
      'Réunir tous les ingrédients dans un saladier.',
      'Ajouter l’huile et le jus de citron, puis mélanger.',
    ],
  },
  {
    id: 'tofu-brocoli',
    image: { src: '/images/recipes/recipes-4.webp', column: 0, row: 0 },
    name: 'Tofu au brocoli et riz',
    description: 'Une poêlée végétale simple au citron.',
    minutes: 25,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'tofu',
        amount: 300,
      },
      {
        ingredientId: 'broccoli',
        amount: 400,
      },
      {
        ingredientId: 'rice',
        amount: 150,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire le riz selon le paquet.',
      'Cuire les fleurettes de brocoli à la vapeur 8 minutes.',
      'Dorer le tofu en dés dans l’huile.',
      'Ajouter le brocoli, le citron et servir avec le riz.',
    ],
  },
  {
    id: 'curry-lentilles',
    image: { src: '/images/recipes/recipes-4.webp', column: 1, row: 0 },
    name: 'Lentilles au lait de coco',
    description: 'Un mijoté végétal avec carottes et curry.',
    minutes: 40,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'lentils',
        amount: 180,
      },
      {
        ingredientId: 'carrots',
        amount: 300,
      },
      {
        ingredientId: 'coconut',
        amount: 200,
      },
      {
        ingredientId: 'curry',
        amount: 3,
      },
      {
        ingredientId: 'rice',
        amount: 120,
      },
    ],
    steps: [
      'Cuire les lentilles rincées selon le paquet.',
      'Cuire les carottes en petits dés dans un fond d’eau.',
      'Ajouter les lentilles cuites, le lait de coco et le curry ; mijoter 10 minutes.',
      'Servir avec le riz cuit selon le paquet.',
    ],
  },
  {
    id: 'quinoa-pois-chiches',
    image: { src: '/images/recipes/recipes-4.webp', column: 2, row: 0 },
    name: 'Salade de quinoa et pois chiches',
    description: 'Un bol frais avec concombre et tomates.',
    minutes: 25,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'quinoa',
        amount: 140,
      },
      {
        ingredientId: 'chickpeas',
        amount: 250,
      },
      {
        ingredientId: 'cucumber',
        amount: 200,
      },
      {
        ingredientId: 'tomato',
        amount: 250,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Rincer le quinoa et le cuire selon le paquet.',
      'Couper le concombre et les tomates lavés.',
      'Rincer les pois chiches et les ajouter au quinoa tiédi.',
      'Mélanger avec les légumes, l’huile et le citron.',
    ],
  },
  {
    id: 'pommes-terre-brocoli',
    image: { src: '/images/recipes/recipes-4.webp', column: 0, row: 1 },
    name: 'Pommes de terre et brocoli au four',
    description: 'Des légumes rôtis pour un dîner végétal.',
    minutes: 40,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'potatoes',
        amount: 500,
      },
      {
        ingredientId: 'broccoli',
        amount: 350,
      },
      {
        ingredientId: 'chickpeas',
        amount: 250,
      },
      {
        ingredientId: 'oil',
        amount: 20,
      },
      {
        ingredientId: 'paprika',
        amount: 3,
      },
    ],
    steps: [
      'Préchauffer le four à 200 °C.',
      'Couper les pommes de terre en petits dés et les mélanger avec l’huile et le paprika.',
      'Enfourner 20 minutes.',
      'Ajouter le brocoli en petites fleurettes et les pois chiches rincés ; cuire encore 15 minutes.',
    ],
  },
  {
    id: 'pates-lentilles',
    image: { src: '/images/recipes/recipes-4.webp', column: 1, row: 1 },
    name: 'Pâtes à la sauce de lentilles',
    description: 'Une sauce végétale mijotée à la tomate.',
    minutes: 40,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'pasta',
        amount: 160,
      },
      {
        ingredientId: 'lentils',
        amount: 120,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 400,
      },
      {
        ingredientId: 'carrots',
        amount: 200,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
    ],
    steps: [
      'Cuire les lentilles rincées selon le paquet.',
      'Faire mijoter les tomates, l’oignon et les carottes en petits dés avec un peu d’eau.',
      'Ajouter les lentilles cuites dans la sauce.',
      'Servir avec les pâtes cuites selon le paquet.',
    ],
  },
  {
    id: 'riz-courgettes-pois-chiches',
    image: { src: '/images/recipes/recipes-4.webp', column: 2, row: 1 },
    name: 'Riz aux courgettes et pois chiches',
    description: 'Une poêlée parfumée aux herbes de Provence.',
    minutes: 30,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'rice',
        amount: 160,
      },
      {
        ingredientId: 'zucchini',
        amount: 350,
      },
      {
        ingredientId: 'chickpeas',
        amount: 250,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'herbs',
        amount: 2,
      },
    ],
    steps: [
      'Cuire le riz selon le paquet.',
      'Poêler les courgettes en dés dans l’huile.',
      'Ajouter les pois chiches rincés et les herbes ; chauffer 5 minutes.',
      'Mélanger avec le riz chaud.',
    ],
  },
  {
    id: 'soupe-carottes-lentilles',
    image: { src: '/images/recipes/recipes-5.webp', column: 0, row: 0 },
    name: 'Soupe de carottes aux lentilles',
    description: 'Une soupe épaisse sans crème ni bouillon industriel.',
    minutes: 40,
    diet: 'VEGAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'carrots',
        amount: 500,
      },
      {
        ingredientId: 'lentils',
        amount: 140,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'curry',
        amount: 2,
      },
    ],
    steps: [
      'Émincer l’oignon et couper les carottes en petits morceaux.',
      'Ajouter les lentilles rincées et couvrir largement d’eau.',
      'Cuire selon le temps du paquet de lentilles en surveillant le niveau d’eau.',
      'Ajouter le curry puis mixer à la texture souhaitée.',
    ],
  },
  {
    id: 'wraps-haricots',
    image: { src: '/images/recipes/recipes-5.webp', column: 1, row: 0 },
    name: 'Wraps aux haricots rouges',
    description: 'Une garniture végétale de haricots, maïs et tomate.',
    minutes: 20,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'wraps',
        amount: 4,
      },
      {
        ingredientId: 'beans',
        amount: 300,
      },
      {
        ingredientId: 'corn',
        amount: 150,
      },
      {
        ingredientId: 'tomato',
        amount: 250,
      },
      {
        ingredientId: 'paprika',
        amount: 2,
      },
    ],
    steps: [
      'Rincer les haricots et le maïs.',
      'Couper les tomates en petits dés.',
      'Chauffer les haricots avec la moitié des tomates et le paprika pendant 8 minutes.',
      'Garnir les tortillas avec ce mélange, le maïs et les tomates restantes.',
    ],
  },
  {
    id: 'tofu-champignons',
    image: { src: '/images/recipes/recipes-5.webp', column: 2, row: 0 },
    name: 'Tofu aux champignons et quinoa',
    description: 'Une poêlée végétale pour changer du riz.',
    minutes: 30,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'tofu',
        amount: 300,
      },
      {
        ingredientId: 'mushrooms',
        amount: 300,
      },
      {
        ingredientId: 'quinoa',
        amount: 140,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'garlic',
        amount: 1,
      },
    ],
    steps: [
      'Rincer le quinoa et le cuire selon le paquet.',
      'Faire dorer les champignons émincés dans la moitié de l’huile avec l’ail.',
      'Réserver les champignons et dorer le tofu en cubes dans le reste de l’huile.',
      'Réunir et servir avec le quinoa.',
    ],
  },
  {
    id: 'ratatouille-riz',
    image: { src: '/images/recipes/recipes-5.webp', column: 0, row: 1 },
    name: 'Ratatouille express au riz',
    description: 'Des légumes d’été à utiliser ensemble.',
    minutes: 35,
    diet: 'VEGAN',
    sport: ['ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'rice',
        amount: 160,
      },
      {
        ingredientId: 'zucchini',
        amount: 300,
      },
      {
        ingredientId: 'peppers',
        amount: 200,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 300,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'herbs',
        amount: 2,
      },
    ],
    steps: [
      'Cuire le riz selon le paquet.',
      'Émincer l’oignon et couper courgettes et poivrons en petits dés.',
      'Faire revenir dans l’huile puis ajouter les tomates et les herbes.',
      'Mijoter 20 minutes et servir avec le riz.',
    ],
  },
  {
    id: 'salade-lentilles-carottes',
    image: { src: '/images/recipes/recipes-5.webp', column: 1, row: 1 },
    name: 'Lentilles, carottes et concombre',
    description: 'Une salade végétale qui se sert tiède ou froide.',
    minutes: 35,
    diet: 'VEGAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'lentils',
        amount: 180,
      },
      {
        ingredientId: 'carrots',
        amount: 250,
      },
      {
        ingredientId: 'cucumber',
        amount: 250,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Cuire les lentilles rincées selon le paquet.',
      'Râper les carottes et couper le concombre lavé.',
      'Laisser tiédir les lentilles égouttées.',
      'Mélanger avec les légumes, l’huile et le jus de citron.',
    ],
  },
  {
    id: 'quinoa-haricots',
    image: { src: '/images/recipes/recipes-5.webp', column: 2, row: 1 },
    name: 'Quinoa aux haricots rouges et maïs',
    description: 'Une assiette végétale colorée, simple à assembler.',
    minutes: 25,
    diet: 'VEGAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'quinoa',
        amount: 140,
      },
      {
        ingredientId: 'beans',
        amount: 300,
      },
      {
        ingredientId: 'corn',
        amount: 150,
      },
      {
        ingredientId: 'peppers',
        amount: 200,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'paprika',
        amount: 2,
      },
    ],
    steps: [
      'Cuire le quinoa rincé selon le paquet.',
      'Poêler le poivron en dés dans l’huile.',
      'Ajouter les haricots et le maïs rincés, puis le paprika.',
      'Réunir avec le quinoa et chauffer 2 minutes.',
    ],
  },
  {
    id: 'poulet-wraps',
    image: { src: '/images/recipes/recipes-6.webp', column: 0, row: 0 },
    name: 'Wraps de poulet au yaourt',
    description: 'Du poulet chaud et une garniture fraîche.',
    minutes: 25,
    diet: 'OMNIVORE',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'chicken',
        amount: 300,
      },
      {
        ingredientId: 'wraps',
        amount: 4,
      },
      {
        ingredientId: 'salad',
        amount: 100,
      },
      {
        ingredientId: 'cucumber',
        amount: 200,
      },
      {
        ingredientId: 'yogurt',
        amount: 125,
      },
      {
        ingredientId: 'oil',
        amount: 10,
      },
    ],
    steps: [
      'Couper le poulet en lamelles et le cuire dans l’huile jusqu’à cuisson complète à cœur.',
      'Laver la salade et couper le concombre.',
      'Étaler le yaourt dans les tortillas.',
      'Garnir avec le poulet et les crudités puis rouler.',
    ],
  },
  {
    id: 'saumon-pommes-terre',
    image: { src: '/images/recipes/recipes-6.webp', column: 1, row: 0 },
    name: 'Saumon au four et pommes de terre',
    description: 'Une cuisson au citron avec du brocoli.',
    minutes: 40,
    diet: 'PESCATARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'salmon',
        amount: 300,
      },
      {
        ingredientId: 'potatoes',
        amount: 450,
      },
      {
        ingredientId: 'broccoli',
        amount: 300,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'lemon',
        amount: 1,
      },
    ],
    steps: [
      'Préchauffer le four à 200 °C.',
      'Couper les pommes de terre en petits dés, huiler et enfourner 20 minutes.',
      'Ajouter le saumon, le brocoli en petites fleurettes et le jus de citron.',
      'Cuire encore environ 15 minutes, jusqu’à cuisson complète du poisson.',
    ],
  },
  {
    id: 'oeufs-tomate',
    image: { src: '/images/recipes/recipes-6.webp', column: 2, row: 0 },
    name: 'Œufs à la tomate et aux poivrons',
    description: 'Une poêlée à partager avec du pain complet.',
    minutes: 30,
    diet: 'VEGETARIAN',
    sport: ['PROTEIN'],
    ingredients: [
      {
        ingredientId: 'eggs',
        amount: 4,
      },
      {
        ingredientId: 'canned-tomato',
        amount: 400,
      },
      {
        ingredientId: 'peppers',
        amount: 200,
      },
      {
        ingredientId: 'onion',
        amount: 1,
      },
      {
        ingredientId: 'bread',
        amount: 100,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
    ],
    steps: [
      'Émincer l’oignon et le poivron et les faire revenir dans l’huile.',
      'Ajouter les tomates et mijoter 15 minutes.',
      'Creuser quatre espaces et y casser les œufs.',
      'Couvrir jusqu’à cuisson complète des œufs et servir avec le pain.',
    ],
  },
  {
    id: 'gratin-poireaux',
    image: { src: '/images/recipes/recipes-6.webp', column: 0, row: 1 },
    name: 'Gratin de poireaux et pommes de terre',
    description: 'Un gratin simple avec un peu de crème et d’emmental.',
    minutes: 45,
    diet: 'VEGETARIAN',
    sport: ['ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'leek',
        amount: 400,
      },
      {
        ingredientId: 'potatoes',
        amount: 500,
      },
      {
        ingredientId: 'cream',
        amount: 120,
      },
      {
        ingredientId: 'cheese',
        amount: 80,
      },
    ],
    steps: [
      'Préchauffer le four à 200 °C.',
      'Cuire les pommes de terre en fines tranches dans l’eau 12 minutes.',
      'Émincer les poireaux et les faire fondre dans un fond d’eau 10 minutes.',
      'Disposer dans un plat avec la crème et l’emmental ; gratiner 20 minutes.',
    ],
  },
  {
    id: 'salade-tomate-mozza',
    image: { src: '/images/recipes/recipes-6.webp', column: 1, row: 1 },
    name: 'Tomates, mozzarella et tartines',
    description: 'Un repas frais sans cuisson compliquée.',
    minutes: 15,
    diet: 'VEGETARIAN',
    sport: [],
    ingredients: [
      {
        ingredientId: 'tomato',
        amount: 400,
      },
      {
        ingredientId: 'mozzarella',
        amount: 250,
      },
      {
        ingredientId: 'bread',
        amount: 140,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
      {
        ingredientId: 'herbs',
        amount: 2,
      },
    ],
    steps: [
      'Laver et trancher les tomates.',
      'Égoutter et trancher la mozzarella.',
      'Griller le pain complet.',
      'Disposer les tomates et la mozzarella, ajouter l’huile et les herbes et servir avec les tartines.',
    ],
  },
  {
    id: 'pates-brocoli-oeufs',
    image: { src: '/images/recipes/recipes-6.webp', column: 2, row: 1 },
    name: 'Pâtes au brocoli et œufs durs',
    description: 'Une assiette simple à préparer dans deux casseroles.',
    minutes: 25,
    diet: 'VEGETARIAN',
    sport: ['PROTEIN', 'ENDURANCE'],
    ingredients: [
      {
        ingredientId: 'pasta',
        amount: 160,
      },
      {
        ingredientId: 'broccoli',
        amount: 350,
      },
      {
        ingredientId: 'eggs',
        amount: 4,
      },
      {
        ingredientId: 'oil',
        amount: 15,
      },
    ],
    steps: [
      'Cuire les œufs 10 minutes dans l’eau frémissante.',
      'Cuire les pâtes selon le paquet et le brocoli à la vapeur.',
      'Écaler les œufs et les couper en quartiers.',
      'Mélanger les pâtes et le brocoli avec l’huile puis ajouter les œufs.',
    ],
  },
];
