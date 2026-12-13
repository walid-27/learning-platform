---
title: Chapitre 3 · Diagrammes de classes, d'objets et de paquetages
chapter: Cours/Chapitre 3 [DCL & DOB & DP].pdf
---
## Diagramme de classes (DCL)

C'est un diagramme **structurel (statique)**, et le **seul obligatoire** dans une modélisation UML. Il montre les **classes** du système et les **relations** entre elles, indépendamment du temps.

- Une **classe** décrit un ensemble d'objets qui ont les mêmes attributs, opérations et relations.
- Un **objet** est une **instance** d'une classe.

### Les trois compartiments

| Compartiment | Contenu |
|---|---|
| 1 | **Nom** de la classe |
| 2 | **Attributs** : `visibilité nom : type [multiplicité] = valeur par défaut` |
| 3 | **Opérations** : `visibilité nom(direction param : type, …) : typeRetour` |

### Visibilité

| Symbole | Visibilité | Accès |
|---|---|---|
| `+` | public | tout le monde |
| `#` | protected | la classe et ses sous-classes |
| `~` | package | les classes du même paquetage |
| `-` | private | la classe seulement |

### Détails à connaître

- **Direction des paramètres** : `in` (entrée, par défaut), `out` (sortie), `inout` (entrée-sortie). Exemple : `régler(in heures:int, in minutes:int)`, `getTime(out heures:int, out minutes:int)`.
- **Membre statique** (de classe, partagé par toutes les instances) : **souligné**.
- **Attribut dérivé** (calculé à partir d'autres) : précédé de `/`, par exemple `/âge`.
- **Contrainte** : entre accolades `{…}`, en langage naturel ou en **OCL**.
- **Stéréotypes** d'opérations : `<<create>>` (constructeur), `<<destroy>>` (destructeur).
- **Énumération** : classe stéréotypée `<<enumeration>>` qui liste des valeurs.
- **Classe paramétrée (modèle, type générique)** : le type est un paramètre choisi à l'utilisation.

## Relations entre classes

### Dépendance

La relation **la plus faible** : une classe **utilise** l'autre (par exemple en paramètre), et un changement de l'une peut affecter l'autre. Flèche **pointillée** ouverte, souvent stéréotypée (`<<use>>`…).

### Association

Lien structurel entre deux classes. Les cycles de vie des objets restent **indépendants** (l'un peut être détruit sans l'autre). On peut préciser :

- **a) le nom** de l'association (avec un sens de lecture) ;
- **b) les rôles** : nom d'une extrémité, c'est-à-dire la façon dont l'objet est vu **de l'autre côté** ;
- **c) la multiplicité** : le nombre d'instances liées à **une** instance de l'autre extrémité ;
- **d) la navigabilité** : flèche dans le sens où l'on peut parcourir le lien. **L'unidirectionnel est le plus fréquent.**

| Multiplicité | Sens |
|---|---|
| `1` | exactement un |
| `0..1` | zéro ou un |
| `*` ou `0..*` | zéro ou plusieurs |
| `1..*` | au moins un |
| `n..m` | entre n et m |

> **Attention** : la multiplicité se lit **à l'extrémité opposée**. « Une Personne travaille pour `1` Entreprise » : le `1` est écrit **côté Entreprise**.

### Associations particulières

- **Réflexive (récursive)** : une classe associée à elle-même (rôles obligatoires pour lever l'ambiguïté, par exemple *chef* / *subordonné*).
- **Contraintes** : `{ordered}` (liens triés), `{xor}` (exclusion : un seul des deux liens à la fois).
- **Qualifiée** : un **qualificateur** (une clé, par exemple `CodeArticle`) sélectionne un objet dans un grand ensemble. La multiplicité `*` devient souvent `1`. Comme une recherche par clé dans une collection.
- **n-aire** : relie plus de deux classes (losange). Imprécise et source d'erreurs : on la remplace vite par **des associations binaires**.
- **Classe d'association** : quand l'association porte elle-même des informations (exemple : la *note* d'un étudiant dans un module). Elle est rattachée à l'association par un **trait pointillé**, sans multiplicité.

## Agrégation et composition

| | Agrégation | Composition |
|---|---|---|
| Symbole | losange **vide** côté agrégat | losange **plein** côté composite |
| Lien | « possède », relation faible | « est constitué de », relation forte |
| Cycle de vie | le composant **existe seul** | le composant **disparaît** avec le composite |
| Partage | le composant peut être partagé | **un seul** composite (multiplicité `1` ou `0..1`) |

> **À retenir** : si on supprime un livre, ses chapitres disparaissent (**composition**). Si on supprime une équipe, ses joueurs existent toujours (**agrégation**). Une même classe peut être agrégat **et** composite (exemple du cours : la classe Cheval).

## Héritage (généralisation)

La sous-classe (classe **fille**, dérivée) **hérite** des attributs et méthodes de la super-classe (classe **mère**) et peut en ajouter ou en **redéfinir**. Cela évite de dupliquer ce qui est commun. Flèche à **triangle vide** vers la classe mère. Exemple : `Client` et `Employé` spécialisent `Personne`.

### Classes concrètes et abstraites

- **Concrète** : modèle complet, elle **peut avoir des instances**.
- **Abstraite** : ne peut pas être instanciée. Elle contient souvent des **méthodes abstraites** (signature seule, sans code) que les sous-classes doivent définir : c'est le **polymorphisme**.
- Notation : nom de la classe ou de la méthode **en italique** (ou `{abstract}`).

## Interfaces et réalisation

- Une **interface** n'est **pas une classe** : c'est une **liste d'opérations** (sans attributs, sans code) qui forme un service cohérent. Elle ne peut pas créer d'objet. But : **diminuer le couplage**.
- Notation : classe stéréotypée `<<interface>>`.
- **Réalisation** : une classe s'engage à implémenter les opérations de l'interface. Flèche **pointillée** à triangle vide.
- Une classe peut réaliser **plusieurs** interfaces, et une interface peut être réalisée par **plusieurs** classes. La généralisation est possible entre interfaces.

## Diagramme d'objets (DOB)

Diagramme **structurel** qui montre des **objets** (instances de classes) et leurs **liens** (instances d'associations) **à un instant donné** : une photographie du système. Il sert à **illustrer** ou à **valider** un diagramme de classes avec un exemple concret.

- Notation d'un objet : `nomObjet : Classe`, **souligné**, avec ses attributs **valués** (`nom = "Ali"`).
- Pas de multiplicité sur les liens : chaque lien relie deux objets précis.

## Diagramme de paquetages (DP)

Un **paquetage** regroupe des éléments (classes, diagrammes, interfaces…) pour découper un grand système.

- Désigner un élément : `Paquetage::Élément` (espace de nommage).
- Les paquetages peuvent **s'imbriquer** mais **pas se chevaucher**. Un élément appartient à **un seul** paquetage, et deux paquetages n'ont pas le même nom.

### Dépendances entre paquetages

| Stéréotype | Effet |
|---|---|
| `<<import>>` | B importe les éléments **publics** de A, qui restent **publics** dans B (donc visibles par ceux qui importent B) |
| `<<access>>` | B accède aux éléments **publics** de A, mais ils deviennent **privés** dans B (non transmis plus loin) |
| `<<merge>>` | A est **fusionné** dans B : A n'est pas modifié, B est réécrit pour contenir les deux |

> **À retenir** : la différence import / access est la **transitivité**. Avec `<<import>>`, C qui importe B voit aussi les classes de A. Avec `<<access>>`, il ne les voit pas.
