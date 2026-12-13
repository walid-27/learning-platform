---
title: Chapitre 3 · Modèles et architectures
chapter: Cours/Chapitre 3 [Modèles & Architectures].pdf
---
## Le dialogue

Trois définitions du **dialogue** :

1. l'ensemble des **échanges** entre un utilisateur et une machine (écran tactile, micro, scanner…) ;
2. l'ensemble des **interactions** produites par un humain sur un ordinateur : une **interaction** est une **action qui provoque une réaction perceptible** (clic, frappe, pression). **C'est la définition la plus courante en IHM** ;
3. l'usage du **langage naturel** (écrit ou oral) pour travailler avec l'ordinateur (définition restreinte à ce domaine de recherche).

## Le contrôleur de dialogue

C'est le module dédié au dialogue. Il a **deux rôles** : **analyser** et **contrôler** le dialogue.

### Analyse du dialogue

| Niveau | Contenu |
|---|---|
| **Lexical** | gestion des **entrées/sorties**, affichage, interaction |
| **Syntaxique** | **traitement et séquencement** du dialogue |
| **Sémantique** | les **concepts** manipulés par l'application |

### Contrôle du dialogue

Il **vérifie la validité des interactions** (selon le contexte : données, traitements antérieurs) et **gère les enchaînements** de traitements qui en découlent.

> **Exemple** : un bouton **grisé** ne peut pas être déclenché. C'est le contrôleur qui le décide, selon les données et les opérations déjà faites. Terminer une opération peut **rendre accessibles** un menu, un bouton ou une zone de saisie.

### Qualités d'un bon contrôleur de dialogue

En plus des critères classiques du génie logiciel (extensibilité, réutilisabilité…) :

| Qualité | Sens | Exemple |
|---|---|---|
| **Flexibilité** | offrir **plusieurs types de dialogue** selon le public | menus pour le débutant, **raccourcis** pour l'expert |
| **Adaptabilité** | s'adapter au **niveau et au style** de l'utilisateur | tuteurs intelligents |
| **Intégrité** | **protéger** le système contre les accès ou modifications non autorisés | propriété **fondamentale** |
| **Recouvrement** | **récupérer des erreurs** avec peu d'effort | **Undo / Redo**, historique |
| **Partage** | travailler **simultanément sur plusieurs tâches** | dialogue **multi-fil** |
| **Robustesse** | fonctionner en **conditions anormales** | erreurs prévisibles et imprévisibles (interruptions) |

## Modèles d'architecture

Une architecture décrit schématiquement les éléments d'un système et leurs interactions.

> **Principe fondamental** : **séparer l'interface du noyau fonctionnel** (les services propres à l'application).

### Architecture fondamentale

Le **noyau fonctionnel** doit offrir à l'interface trois services minimum :

- **Notification** : prévenir un module externe quand son état change ;
- **Prévention des erreurs** : savoir **à l'avance** si un appel est licite (fonctions de test : accepté / refusé / ne sait pas), car une exception arrive **trop tard** ;
- **Annulation** : revenir à un état antérieur (transaction en BD, historique).

### Modèle de Seeheim

**Premier** modèle à isoler le **contrôleur de dialogue**. Historiquement, il permettait de **remplacer une interface textuelle par une interface graphique sans toucher au noyau**. Trois modules greffés sur le noyau :

| Module | Niveau | Rôle |
|---|---|---|
| **Présentation** | **lexical** | affichage et **événements physiques** d'E/S ; traduit entre le monde réel et le monde informatique |
| **Contrôleur de dialogue** | **syntaxique** | **médiateur** : séquencement et dynamique du dialogue, coordination affichage / avancement des traitements |
| **Interface de l'application** | **sémantique** | relie le dialogue au **noyau fonctionnel**, convertit les informations en concepts de l'application |

- **Limites** : rôles **pas assez explicites** ; modèle **centralisé**, qui ne colle pas à la programmation **objet et événementielle** (où le contrôle est réparti). D'où des variantes : *Seeheim modifié*, *Seeheim étendu*.

### Modèle à agents

Un **agent** est une entité **autonome** qui poursuit ses objectifs et communique avec d'autres agents (processus, serveur, robot, humain…). Propriétés : **réactivité**, **proactivité** (initiative, but), **sociabilité**, **autonomie**. Un **système multi-agent (SMA)** est un système **distribué** d'agents en interaction.

- Contrairement à Seeheim (**centralisé**), le modèle à agents est **réparti**, fondé sur le principe **stimulus-réponse** et des **événements**.
- Un agent a des **récepteurs** (avec filtres), des **émetteurs** (événements envoyés au système, pas à un agent précis), des **mémoires** et un **processeur**.
- **Fonctionnement** : un événement est capté par tous les agents dont les récepteurs sont actifs, mis dans leur **file d'attente**, puis traité ; l'agent change d'état et peut émettre d'autres événements. Cela permet le **dialogue multi-fil** et le **parallélisme**.
- **En objet** : type d'agent = **classe**, mémoires = **attributs**, traitements = **méthodes**, événements = **messages**. L'héritage et l'instanciation dynamique rendent le système évolutif.

### Modèle MVC

Modèle multi-agent de **Smalltalk**, fait de **triplets autonomes**. Il sépare **données, traitements et présentation**.

| Composant | Rôle |
|---|---|
| **Modèle** | les **données** de l'application (structures et fonctions) |
| **Vue** | la **représentation externe** du modèle |
| **Contrôleur** | gère les **actions de l'utilisateur** sur la vue et en informe le modèle |

Cycle : l'utilisateur agit sur la vue → le contrôleur prévient le modèle → le modèle change d'état et **informe la vue**.

> **À retenir** : un **modèle peut avoir plusieurs vues**, mais **une vue n'a qu'un seul modèle**.

- **Sur le web** : contrôleur = événements, requêtes GET/POST ; modèle = données, SQL, fichiers ; vue = HTML, JavaScript.
- **Avantages** : vues multiples **synchronisées**, composants modulaires et **réutilisables**, cohérence des interfaces.
- **Inconvénient** : **complexité de la communication** entre composants.
- Exemple du cours : `Student` (modèle), `StudentView` (affichage), `StudentController` (`setStudentName()`, `updateView()`).

### Modèle PAC (Présentation – Abstraction – Contrôle)

Modèle multi-agent : l'application est une **hiérarchie récursive d'agents PAC**. Chaque agent gère un aspect de l'application.

| Composant | Équivalent MVC | Rôle |
|---|---|---|
| **Présentation** | **Vue + Contrôleur** | comportement perceptible, interaction avec l'utilisateur |
| **Abstraction** | **Modèle** | concepts, fonctions, données de l'agent (son expertise) |
| **Contrôle** | **aucun** | **cohérence** entre présentation et abstraction : arbitre, **traducteur** de formats, liens avec les **autres agents** PAC |

- Un agent **père hérite des présentations de ses fils** (pas l'inverse). La racine représente l'application, les feuilles les objets élémentaires.
- **Exemple classique** : le **contrôle du trafic aérien**. Un agent par avion (747 qui arrive, DC-10 qui décolle), un agent météo qui dessine les nuages, etc.

> **À retenir** : **Seeheim** = centralisé, 3 couches lexical / syntaxique / sémantique. **MVC** et **PAC** = multi-agents ; dans PAC, le **Contrôle** fait le lien et l'agent est récursif.
