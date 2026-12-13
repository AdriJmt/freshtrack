# Organisation du front

- `core/api` contient le client généré depuis OpenAPI. Ne pas le modifier à la main : `npm run generate:api`.
- `core/services` encapsule les appels HTTP. Les DTO restent partagés avec l’API.
- `features/inventory` contient les règles réutilisables des produits et du scan. `InventoryStore`, fourni par le layout connecté, partage un instantané entre les pages. Il ne survit pas à la fermeture de ce layout. Un seul `GET /api/inventory` renvoie les deux collections, avec deux requêtes SQL indépendantes du nombre de stockages. Les navigations rapprochées réutilisent le chargement pendant 30 secondes ; les mutations forcent un rechargement.
- `features/dashboard/pages` assemble les données et les interactions. Les cartes et widgets reçoivent leurs données par inputs, sans lancer leurs propres requêtes d’inventaire.
- `features/dashboard/services/StorageEditor` gère uniquement le cycle créer/modifier/supprimer d’un stockage. Chaque page possède sa propre instance.
- `features/account` gère le profil et le changement de mot de passe. L’API identifie le compte par le JWT, jamais par un identifiant fourni par le formulaire.
- `shared/ui/modal` gère le dialogue natif, le focus, le fond et la fermeture. Les modales métier lui délèguent ce comportement et conservent uniquement leur formulaire ou leur confirmation.
- Les styles communs des pages vivent dans `styles/layout/_workspace.scss`, selon l’architecture SCSS 7–1. Les composants conservent leurs styles propres et utilisent les variables de `abstracts`.

## Règles d’affichage

Une référence correspond à une ligne de produit, les articles disponibles sont la somme des quantités initiales moins les quantités déjà consommées. Les lots entièrement consommés sont exclus des réserves actives et des alertes ; leur historique reste consultable. Une date est proche si elle tombe aujourd’hui ou dans les trois jours suivants. Une date antérieure est affichée séparément comme dépassée. Les cartes, les filtres et les statistiques utilisent `product-expiry.ts`, avec une comparaison de jours calendaires indépendante des changements d’heure.

Les photos de produits proviennent exclusivement d’Open Food Facts. Les photos de scan et les fixtures de test ne deviennent pas des photos de produit.

## Vérifications

```sh
npm run build
CHROME_BIN='/Applications/Brave Browser.app/Contents/MacOS/Brave Browser' npx ng test --configuration=workspace --watch=false --browsers=ChromeHeadless
```

La configuration `workspace` couvre les règles d’inventaire, les compteurs, les filtres, l’inscription, le compte, le dialogue partagé et les régressions du scan. Les photos réelles de test ne sont servies que par Karma.

Les [fixtures de démonstration](demo-fixtures.md) fournissent deux comptes, six stockages et 170 références aux états variés.

## Recettes

La feature `recipes` regroupe ses pages, composants, types, données, fonctions pures et services. Elle réutilise l’inventaire partagé, la modale, le select et les skeletons communs. Préférences et planning sont conservés côté API pour le compte connecté. Le catalogue et le calcul des propositions restent locaux, avec des filtres stricts pour les allergies et les dates. Voir [le fonctionnement et les limites des recettes](recipes.md).

## Notifications et alertes

`core/notifications/NotificationService` possède les notifications globales, rendues une fois dans `AppComponent` par `shared/ui/toast`. `track(action, { pending, success, error })` conserve une même toast pendant toute l’opération et laisse remonter l’échec pour la gestion locale. `show('warning', message)` signale notamment une complétion sans nouvelle proposition. Les opérations sur les recettes, les stockages, les produits, le scan et le compte utilisent ce service.

Le pending n’expire pas ; succès et avertissements/erreurs expirent après 5 et 10 secondes, avec pause au survol ou au focus et reprise du temps restant. La présentation comprend une carte blanche contrastée en bas à droite (pleine largeur utile sur mobile), une icône SVG, un titre, un message de 14 px et une barre de progression synchronisée avec le délai. Le conteneur utilise la couche supérieure des popovers pour rester visible au-dessus des dialogues natifs, sans capturer le focus. Les régions `status`/`alert` et la réduction des animations sont prises en compte.

`shared/ui/alert` affiche les messages persistants dans les pages et les formulaires. Une erreur qui demande une correction reste donc visible après la disparition de la toast. Les chargements initiaux continuent à utiliser les skeletons ; les notifications ne sont pas déclenchées automatiquement sur chaque requête HTTP (caméra, lookup et rafraîchissements internes).

Les notifications de même type et de même texte sont regroupées dans une carte, avec un compteur de répétitions. Chaque nouvelle occurrence renouvelle le délai du groupe. Les opérations asynchrones conservent leurs identifiants indépendants pour que leurs résultats ne se remplacent pas.

## Animations

Les durées et la courbe sont centralisées dans `styles/abstracts/_variables.scss` (140, 220 et 340 ms). Les mixins de surfaces et menus sont dans `abstracts/_motion.scss` ; les animations communes dans `base/_motion.scss`. Les pages et les premiers éléments des grilles apparaissent progressivement, avec un décalage plafonné à huit cartes. Les cartes, boutons et champs réagissent aux interactions ; modales, fonds de modale, selects et menu du compte ont une entrée courte. Les photos de recettes ont un zoom léger au survol sur les appareils avec pointeur précis. Les semaines chargées depuis le cache ne réaniment pas toute la page.

Les animations privilégient l’opacité et les transformations, sans animer les dimensions. Les transformations d’entrée ne persistent pas après l’animation afin de préserver les coordonnées des contrôles fixes. Aucun délai JavaScript n’est ajouté aux actions ni à la fermeture des modales. Les vidéos et cadres de caméra restent stables. Les mouvements décoratifs sont désactivés avec `prefers-reduced-motion`, et les délais de transition/animation existants sont neutralisés dans ce mode.
