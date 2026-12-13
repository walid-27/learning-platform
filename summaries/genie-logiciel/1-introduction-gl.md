---
title: Chapitre 1 · Introduction au génie logiciel et à UML
chapter: Cours/Chapitre 1 [Introduction au GL].pdf
---
## Génie logiciel : définitions

- **Génie logiciel** : ensemble des **méthodes, techniques et outils** pour **concevoir, développer et maintenir** des logiciels. L'idée est d'appliquer les méthodes de l'ingénierie classique au logiciel.
- **Buts** : la spécification correspond aux **vrais besoins** du client, le logiciel respecte sa **spécification**, et les **délais et coûts** sont tenus.
- **Logiciel** : programmes + données + documentation. *Logiciel = programme + utilisation.*

## La crise du logiciel (fin des années 60)

Délais et budgets dépassés, besoins non satisfaits, logiciels difficiles à utiliser, maintenir et faire évoluer.

**Causes de la mauvaise qualité :**
- tâche **complexe** (taille des logiciels et des équipes) ;
- **manque de méthodes** de conception et de validation ;
- **mauvaise compréhension des besoins** (analyse négligée, client peu impliqué).

## Critères de qualité

| Critère | Sens |
|---|---|
| Validité | répond aux besoins des utilisateurs |
| Facilité d'utilisation | prise en main, robustesse |
| Performance | temps de réponse, débit |
| Fiabilité | tolérance aux pannes |
| Sécurité | intégrité des données, contrôle des accès |
| Maintenabilité | facile à corriger et faire évoluer |
| Portabilité | change d'environnement facilement |

## Activités et cycle de vie

Activités : **analyse des besoins → spécification → conception → programmation → validation et vérification → livraison → maintenance**. Chaque activité utilise et produit des **documents**.

> **À retenir** : la qualité du **processus** garantit la qualité du **produit**. La suite des étapes forme le **cycle de vie** du logiciel.

Les 6 phases de l'approche traditionnelle :
1. **Pré-analyse** (étude d'opportunité et de faisabilité) : faut-il faire ce logiciel ? Réponse : **oui ou non**.
2. **Analyse et spécification des besoins** : le **QUOI**, pas le comment. Méthodes : entretiens, questionnaires, observation de l'existant. En UML : **diagrammes de cas d'utilisation** + fiches descriptives. Résultat : le **cahier des charges**.
3. **Conception** : le **COMMENT**.
   - *globale (architecturale)* : structure générale, modules, interfaces ;
   - *détaillée* : algorithmes, données, traitement des erreurs. En UML : classes, objets, paquetages, séquence, activité, états.
4. **Implémentation** : programmer à partir de la conception détaillée.
5. **Tests** : validation et vérification.
6. **Maintenance**, gestion de configuration et intégration.

**Niveaux de test :** **unitaire** (chaque méthode, classe, composant) → **intégration** (les interfaces entre composants) → **système** (tout le système face au cahier des charges) → **acceptation / recette** (par le client, face aux besoins initiaux).

## Modèles de cycle de vie

| Modèle | Principe | + / − |
|---|---|---|
| **Cascade** | phases successives, chacune se termine par des documents | simple ; une erreur découverte tard coûte très cher |
| **En V** | chaque phase de conception a sa phase de test en face (spécification ↔ recette, conception ↔ intégration, codage ↔ unitaire) | normalisé, très utilisé |
| **Spirale** (Boehm, 1988) | cycles successifs centrés sur l'**analyse des risques**, avec des prototypes | maîtrise les risques ; demande beaucoup d'expérience |
| **Par incréments** | le logiciel est livré en **incréments** développés et intégrés un par un | livraisons rapides |
| **Agiles / XP** | itérations courtes, client impliqué, tests au centre | réactif ; peu de spécification et de documentation |

Modèles **linéaires** : cascade, V. **Non linéaires** : prototypage, incrémental, spirale.

## UML (Unified Modeling Language)

- **Langage graphique** pour visualiser, spécifier, construire et documenter un logiciel. Il fusionne Booch, OMT et OOSE ; c'est un standard de l'**OMG**.
- **Semi-formel** et très répandu.

> **Attention** : UML **n'est pas une méthode** de développement. C'est un **langage de modélisation**, utilisé par une méthode.

UML 2.5 propose **14 diagrammes**, regroupés en trois vues :

| Vue | Question | Diagrammes |
|---|---|---|
| **Fonctionnelle** | ce que le système **FAIT** | cas d'utilisation |
| **Statique** | ce que le système **EST** | classes, objets, composants, déploiement, paquetages |
| **Dynamique** | comment il **ÉVOLUE** | séquence, communication, états-transitions, activités |
