# Comptes de démonstration

Les fixtures ont été chargées dans l’environnement de développement : **2 comptes, 6 stockages, 170 références produit**. Les données déjà présentes dans les autres comptes sont conservées.

| Compte | Mot de passe | Contenu |
| --- | --- | --- |
| `demo.camille@freshtrack.invalid` | `DemoFreshTrack2026!` | 3 stockages, 85 références |
| `demo.alex@freshtrack.invalid` | `DemoFreshTrack2026!` | 3 stockages, 85 références |

Chaque compte possède deux réfrigérateurs et un placard. Aux 25 références initiales s’ajoutent 60 ingrédients complémentaires pour deux personnes sur une semaine, sans effacer les produits ni les consommations existants. Les quantités des réserves hebdomadaires sont adaptées aux repas et aux conditionnements. Les dates couvrent des dates dépassées, aujourd’hui, les trois prochains jours et des dates plus lointaines. Les références initiales comprennent des lots entièrement et partiellement consommés ; ces états évoluent avec les actions effectuées dans l’application.

Les comptes sont directement vérifiés et aucun e-mail n’est envoyé. Le chargeur est limité au profil `dev` et nécessite une activation explicite :

```sh
./mvnw spring-boot:run -Dspring-boot.run.arguments=--app.demo.seed=true
```

À exécuter dans `freshtrack-api/api`. Une relance **ne réinitialise pas** les comptes de démonstration existants : leurs modifications sont conservées. Ne pas activer ces fixtures dans un environnement de production.

## Consommation

La quantité d’origine reste enregistrée. `consumedQuantity` indique le cumul consommé ; le stock disponible est la différence. `consumedAt` est renseigné lorsque le lot est entièrement consommé. Le compteur et la vérification du stock sont protégés par un verrou transactionnel.

Le filtre « Consommés » inclut aussi les lots partiellement consommés, pour que son total corresponde au compteur du tableau de bord. Les articles déjà consommés ne sont plus comptés dans les réserves ni dans les alertes de péremption.

## Documentation backend

Toutes les méthodes explicitement déclarées dans les sources principales ont une Javadoc. Les opérations HTTP ont un résumé OpenAPI et leurs réponses documentées. Les méthodes générées par Lombok et les accesseurs implicites des records sont exclus du contrôle syntaxique.

```sh
# Depuis freshtrack-api/api, avec un JDK :
java scripts/CheckDocumentation.java
```

## Exemple de semaine couverte par les réserves

Les quantités représentent des pièces ou des paquets ; le poids utile est indiqué dans le nom du produit. Les 24 œufs, 4 litres de lait, céréales, pain, laitages et fruits permettent aussi de composer les petits-déjeuners et collations.

| Jour | Déjeuner | Dîner |
| --- | --- | --- |
| Lundi | Quinoa, légumes et feta | Poulet, riz et brocoli |
| Mardi | Wraps au thon et crudités | Saumon, pâtes et épinards |
| Mercredi | Lentilles, carottes et œufs | Chili de haricots rouges avec riz |
| Jeudi | Restes du chili | Curry de pois chiches et riz |
| Vendredi | Omelette aux champignons | Pâtes à la tomate et au thon |
| Samedi | Salade de pommes de terre et feta | Tofu, légumes rôtis et quinoa |
| Dimanche | Poulet, pommes de terre et carottes | Soupe de poireaux, pain complet et emmental |

La version `weekly-for-two-v1` est enregistrée dans `demo_fixture_runs`. Un redémarrage ne reconstitue pas les stocks consommés et ne duplique pas les ingrédients. Après le chargement, démarrer normalement l’API sans `--app.demo.seed=true` : les fixtures restent en base et les comptes de démonstration supprimés ne sont alors pas recréés automatiquement.
