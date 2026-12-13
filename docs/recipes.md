# Recettes et semaine de repas

La page **Mes recettes** (`/recettes`) propose 36 recettes originales à partir de l’inventaire du compte. Le catalogue est embarqué dans le front, chargé uniquement avec cette page : aucune API de recettes, aucun service d’IA et aucun transfert du stock à un tiers.

## Propositions

Chaque proposition utilise au moins un aliment reconnu du stock, hors huile et épices seules. Les ingrédients sont rapprochés par des alias explicites, avec exclusions pour éviter notamment de confondre du riz sec avec du riz au lait ou une sauce tomate avec une tomate fraîche. Un produit inconnu ne devient pas automatiquement un ingrédient.

Les produits entièrement consommés, sans date ou dont la date est dépassée ne sont pas utilisés. Pour un repas planifié, la date du produit doit aussi couvrir celle du repas. Les recettes sont classées selon les aliments à utiliser dans les trois prochains jours, le nombre d’ingrédients disponibles, les ingrédients manquants et l’option sportive. Le filtre « Ingrédients repérés » n’est pas une garantie de quantité suffisante.

## Préférences et allergies

Le compte conserve son régime (omnivore, végétarien, végétalien ou sans viande avec poisson), le nombre de personnes (1 à 8), le temps maximum, les ingrédients à éviter et l’orientation sportive : variété, sources de protéines ou endurance/féculents. Les quantités des recettes sont adaptées au nombre de personnes. Il n’y a pas de calcul de calories, de macros ni de prescription nutritionnelle personnalisée.

Les 14 catégories d’allergènes proposées sont exclues strictement selon la composition du catalogue. Les mélanges, traces et compositions exactes des produits du stock ne peuvent pas être établis à partir de leur seul nom : la vérification des étiquettes reste indiquée dans le formulaire et dans les recettes lorsqu’une allergie est sélectionnée. Une erreur de chargement des préférences bloque les propositions ; aucun repli silencieux vers des allergies vides.

Modifier le formulaire ne change pas les filtres actifs avant enregistrement réussi. Un planning déjà enregistré conserve ses emplacements ; les recettes devenues incompatibles sont signalées « à remplacer » et ne contribuent plus aux achats.

## Planning

Chaque semaine possède 14 emplacements, déjeuner et dîner du lundi au dimanche. « Compléter les repas libres » préserve les choix existants, ignore les jours passés, favorise la variété et limite une recette à deux occurrences. Un créneau reste libre si aucune proposition adaptée ne partage un aliment disponible à cette date. Un stock insuffisant ou des contraintes strictes peuvent donc empêcher de compléter les 14 repas.

La fiche recette détaille ingrédients, quantités et préparation. Le choix d’un emplacement occupé indique que la recette existante sera remplacée. On peut retirer un repas et naviguer entre les semaines. Les enregistrements du planning sont atomiques ; les échecs sont affichés sans remplacer la semaine visible par un état non enregistré.

Les ingrédients manquants des repas futurs et compatibles sont regroupés avec les quantités nécessaires. Les jours passés ne génèrent pas d’achats. Aucun achat n’est automatiquement ajouté au stock.

**Limite des quantités :** l’inventaire compte des unités/conditionnements, alors que les recettes utilisent aussi des grammes et millilitres. La fonctionnalité repère la présence d’un ingrédient, sans certifier que les conditionnements couvrent les besoins cumulés. Elle ne réserve et ne consomme aucun produit : il faut vérifier les quantités puis déclarer la consommation après avoir cuisiné.

## Code et persistance

- `features/recipes/data` : ingrédients, alias, allergènes, recettes et libellés des préférences.
- `features/recipes/utils/recipe-engine.ts` : fonctions pures de rapprochement, filtrage, classement, planning et achats.
- `features/recipes/components` : carte, fiche recette et formulaire de préférences ; utilisation de la modale et du select partagés.
- `features/recipes/services` : API et état du planning, fourni à la page pour éviter la persistance d’un profil entre comptes.
- `features/recipes/pages` : composition de la page, sans appels par stockage.

L’inventaire reste partagé et mis en cache par `InventoryStore`. Le premier GET charge ensemble les préférences et le planning. Changer de semaine charge uniquement ses repas via `GET /api/recipes/weeks/{week}` (une seule requête SQL), sans recharger l’inventaire ni les préférences. Les semaines consultées sont mises en cache pendant la visite de la page ; les écritures mettent aussi ce cache à jour. La navigation conserve la page visible et signale uniquement le chargement du planning. Les réponses tardives ne remplacent pas la semaine courante. Les types DTO sont générés avec `npm run generate:api` ; les types métier s’appuient dessus.

Backend : `features/recipe/{controller,dto,service,repository}`. Les routes privées sont `GET /api/recipes?week=YYYY-MM-DD`, `PUT /api/recipes/preferences` et `PUT /api/recipes/weeks/{week}`. L’identité vient exclusivement du JWT. Validation des bornes, dates de lundi et unicité des emplacements ; protection CSRF conservée. Les DTO ne contiennent aucun identifiant de propriétaire.

La migration `V6__recipe_preferences_and_weeks.sql` crée deux tables, sans modifier les produits. Elle a été appliquée à la base de développement. Flyway étant désactivé dans la configuration actuelle, cette migration doit aussi être appliquée aux autres environnements avant d’y activer la fonctionnalité. Les clés étrangères suppriment ces données lors de la suppression du compte.

## Vérifications

Tests du moteur : présence réelle d’aliments, dates, allergènes, régimes, exclusions, sport, diversité, préservation du planning, achats regroupés et dates locales. Tests Angular : échec de chargement, conservation des filtres actifs, formulaire des allergies, portions et ajout au planning. Tests backend : contraintes, sérialisation, doublons et dates ; intégration PostgreSQL en transaction annulée pour l’isolation des comptes/semaines et la suppression en cascade (`FRESHTRACK_DATABASE_TESTS=true ./mvnw test`).

## Visuels des recettes

Les 36 recettes disposent chacune d’une illustration culinaire originale, générée avec l’outil intégré imagegen. Les six fichiers locaux `public/images/recipes/recipes-1.webp` à `recipes-6.webp` regroupent chacun six photos en grille 3 × 2. Les prompts et les chemins exacts sont conservés dans [recipe-image-prompts.json](recipe-image-prompts.json). Les WebP conservent la composition des sorties générées, avec compression pour le web (environ 1,8 Mo pour l’ensemble).

Le composant partagé `recipe-image` affiche uniquement la cellule indiquée par les coordonnées de la recette, dans un cadre de taille réservée. La même illustration apparaît sur sa carte et dans sa fiche. Le navigateur charge les images à l’approche de la zone visible (`loading="lazy"`), les décode de façon asynchrone et réutilise chaque fichier entre les cartes. Les textes alternatifs nomment le plat, un état de chargement respecte la préférence de réduction des animations et un remplacement accessible s’affiche si le fichier est indisponible.

Les visuels sont des suggestions de présentation ; les ingrédients et les règles d’allergènes restent ceux de la recette. Aucune URL de service photo tiers n’est utilisée.
