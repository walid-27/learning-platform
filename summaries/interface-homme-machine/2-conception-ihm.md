---
title: Chapitre 2 · Conception des IHM
chapter: Cours/Chapitre 2 [Conception d'IHM].pdf
---
## Pourquoi une méthode propre aux IHM ?

Les méthodes classiques du génie logiciel (cascade, V, spirale, Agile/Scrum) ont trois défauts pour l'interface :

- **implication limitée** des utilisateurs ;
- elles sont **centrées système** (garantie fonctionnelle) au détriment de l'utilisateur ;
- **évaluation tardive** : l'**effet tunnel**.

Impliquer les utilisateurs et évaluer régulièrement **réduit les risques et les coûts de maintenance**, **réduit la formation**, rend l'application **attractive** et plus **productive**, et permet de réutiliser les composants.

## Les trois phases

1. **Analyse** : besoins et attentes des utilisateurs, leurs **tâches** et leur **contexte**.
2. **Développement** : réaliser tout ou partie de l'interface, plus ou moins aboutie.
3. **Évaluation** : mesurer l'**utilisabilité** et la **satisfaction**, trouver quoi améliorer.

## Caractéristiques d'une méthode de conception IHM

En résumé, elle est **itérative, incrémentale, prototypée, centrée utilisateur, avec évaluation précoce**, et repose sur une **relation forte** entre concepteurs et utilisateurs. C'est une démarche **empirique**, pas analytique.

| Caractéristique | Idée |
|---|---|
| **Itérative** | des cycles analyse → développement → évaluation sur **toute** l'interface, répétés jusqu'à satisfaction |
| **Incrémentale** | on travaille **une zone** de l'interface jusqu'à satisfaction, puis la suivante |
| **Prototypée** | croquis → maquette → prototype |
| **Centrée utilisateur** | l'utilisateur et sa tâche sont étudiés **dès l'analyse** |
| **Évaluation précoce** | on évalue dès les croquis, à l'aide de **scénarios** |

## Prototypage

Le **prototype** est une version **intermédiaire et incomplète** qu'on teste avec des utilisateurs. À la différence d'une maquette fil de fer (*wireframe*), il **simule le fonctionnement**.

| Étape | Contenu |
|---|---|
| **Croquis** (*sketch*) | idée générale |
| **Maquette** (*mockup, wireframe*) | interface détaillée, **sans interaction** |
| **Prototype** | version incomplète **avec interactions** |

| Prototype **horizontal** | Prototype **vertical** |
|---|---|
| seulement la **partie graphique** (maquette statique : boutons, menus, champs) | quelques fonctionnalités **réellement mises en œuvre**, pour dérouler **une tâche complète** |
| confirme les exigences et l'étendue du produit, sert de démo, donne une **première estimation** (temps, coût) | estime le **volume de données**, dimensionne le système et le réseau, précise la **complexité** |

- **Outils** : papier et post-its, transparents, logiciels **basse fidélité** (liens entre écrans : Pencil, Balsamiq) ou **haute fidélité** (avec interactions : InVision, Figma, Adobe XD, Marvel…), frameworks de développement.
- **Avantages** : travailler plusieurs détails à la fois, se concentrer sur les parties problématiques, **comparer des alternatives**, vérifier l'utilisabilité, **visualiser** le système final.

## Conception centrée utilisateur : trois modèles

- **Modèle de l'utilisateur** : données générales (âge, handicaps, formation, culture comme le format des dates ou le sens d'écriture, profil psychologique) et données liées à l'application (**novice / expert**, usage **occasionnel / quotidien**). Souvent concrétisé par un **persona**.
- **Modèle de la tâche** : **hiérarchie de tâches**. Une tâche = un **but** + une **procédure** (sous-tâches liées par composition ou relations temporelles, ex. `SEQ`). Une **tâche élémentaire** ne se décompose qu'en actions physiques.
- **Modèle de l'interaction** : correspondance **naturelle**, inspirée du monde réel, entre les objets conceptuels (un fichier), leur représentation (ouvert, verrouillé) et leurs opérations (ouvrir, modifier).

## Évaluation par scénarios

Un **scénario** associe **un utilisateur** (ou un groupe), **un contexte** (environnement, contraintes) et **une ou plusieurs tâches**. On mesure :

- le **taux de succès** et le **nombre d'erreurs** ;
- le **temps d'exécution** (modèles **GOMS**, **KLM**) et le **nombre d'étapes** ;
- le **rythme d'apprentissage** et la **satisfaction**.

## Relation concepteur / utilisateur

| Relation | Rôle de l'utilisateur |
|---|---|
| **Informative** | intégré à l'équipe (observé, interrogé, questionné), mais **ne participe pas aux choix finaux** |
| **Participative** | **partenaire à part entière**, participe aux choix finaux (il faut accepter des compromis) |

## Techniques de recueil d'informations

| Technique | Objectif | Points clés |
|---|---|---|
| **Focus group** | comprendre les **motivations** | 5-6 thèmes, **7 à 10** participants, séance filmée ; brise-glace → règles → exercices (≤ 90 min) → synthèse |
| **Brainstorming** | générer des idées | tout noter **sans juger**, puis classer par votes (garder les idées insolites) |
| **Storyboard** | description **réaliste** de l'usage | tâches typiques et inhabituelles, scénarios qui réussissent et qui échouent |
| **Conception en parallèle** | garder les **meilleures idées** | chacun conçoit indépendamment, puis on compare |
| **Inspection cognitive** | se mettre **à la place de l'utilisateur** | dérouler des scénarios : comprend-il les messages ? |
| **Observation** | trouver les **problèmes** | ≥ 2 utilisateurs, mission précise, pensée **à voix haute**, enregistrement |
| **Test A/B** | comparer **deux variantes** d'un composant | version tirée **au hasard**, métrique (ex. clics / vues) ; extensions A/Z, multivarié |
| **Audit ergonomique** | évaluation par des **experts** | idéalement plusieurs experts indépendants |
| **Entretien** | pistes pour la prochaine itération | face à face, dans l'environnement de travail, enregistré, ~1 h |
| **Questionnaire** | avis de **nombreux** utilisateurs à faible coût | questions ouvertes, dirigées ou QCM, bien rédigées |
