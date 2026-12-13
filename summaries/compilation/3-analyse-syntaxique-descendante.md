---
title: Chapitre 3 · Analyse syntaxique descendante (LL(1))
chapter: Cours/Chapitre 3 [Analyse Syntaxique -Descendante].pdf; Cours/2026-2027/Chapter 3 [Syntax Analysis].pdf
---
## Rôle de l'analyse syntaxique

C'est la **2e phase**, après l'analyse lexicale. Elle vérifie que la suite de **tokens** respecte la **grammaire** du langage, signale les **erreurs de syntaxe** et construit l'**arbre syntaxique**.

## Grammaires : rappels utiles

- `G = (Vt, Vn, S, P)` : terminaux (tokens), non-terminaux, axiome, productions `α → β`.
- **Dérivation** : de l'axiome vers la phrase. *Gauche* : on développe toujours le non-terminal le plus à gauche ; *droite* : le plus à droite.
- **Réduction** : l'inverse (de la phrase vers l'axiome). C'est la base de l'analyse **ascendante**.
- **Arbre de dérivation** : racine = axiome, nœuds internes = non-terminaux, feuilles = terminaux. Une dérivation gauche et une dérivation droite peuvent donner **le même arbre**.

> **À retenir** : une grammaire est **ambiguë** si un mot a **plusieurs arbres** syntaxiques. Exemples : `E → E+E | E*E | (E) | id` pour `id + id * id`, ou le *dangling else*.

**Lever l'ambiguïté** : ajouter des priorités, ou réécrire avec de nouveaux non-terminaux :

```
E → E + T | T
T → T * F | F
F → (E) | id
```

## Préparer une grammaire pour l'analyse descendante

### Supprimer la récursivité à gauche

Une grammaire est récursive à gauche si `A ⇒+ Aα`. Un analyseur descendant **boucle à l'infini** dessus : il développe `E → E + T` sans jamais lire de symbole.

```
A → Aα1 | Aα2 | β1 | β2      devient      A  → β1 A' | β2 A'
                                           A' → α1 A' | α2 A' | ε
```

Exemple : `E → E + T | T` devient `E → T E'` et `E' → + T E' | ε`.

Pour la récursivité **indirecte** (`A → Bα`, `B → Aβ`) : on **substitue** d'abord, puis on élimine la récursivité directe.

### Factoriser à gauche

S'il y a un préfixe commun, on le factorise : `A → αβ1 | αβ2` devient `A → αA'` et `A' → β1 | β2`.

### Formes normales

- **Chomsky (CNF)** : règles `A → BC` ou `A → a`. Pas de ε, sauf éventuellement pour l'axiome.
- **Greibach (GNF)** : chaque règle commence par un **terminal** : `A → aα`.
- **ε-libre** : aucun ε, sauf l'axiome, qui n'apparaît alors dans aucune partie droite.

## Analyse descendante et analyse prédictive

L'analyse descendante construit l'arbre **de la racine vers les feuilles** (préordre). Sans précaution, elle doit faire des **retours en arrière** (*backtracking*). L'**analyse prédictive** choisit **une seule** production en regardant seulement le **prochain symbole**. Elle a besoin de trois fonctions :

**Nullable(α)** : vrai si `α ⇒* ε`.

**PREMIER (FIRST)(α)** : les terminaux qui peuvent **commencer** un mot dérivé de α.
- `FIRST(a) = {a}` pour un terminal.
- `A → ε` : ajouter ε.
- `A → X1 X2 … Xn` : ajouter `FIRST(X1)` sans ε. Si X1 est nullable, ajouter `FIRST(X2)`, etc. Si tous sont nullables, ajouter ε.

**SUIVANT (FOLLOW)(A)** : les terminaux qui peuvent apparaître **juste après** A.
- `$ ∈ FOLLOW(S)` (S = axiome).
- `B → αAβ` : ajouter `FIRST(β) − {ε}` à FOLLOW(A).
- `B → αA`, ou `B → αAβ` avec β nullable : ajouter `FOLLOW(B)` à FOLLOW(A).

## Grammaire LL(1)

**L** : lecture de gauche à droite ; **L** : dérivation la plus à gauche ; **1** : un seul symbole de prévision.

> **À retenir : condition LL(1)**. Pour chaque paire de règles distinctes `A → α | β` :
> 1. `FIRST(α) ∩ FIRST(β) = ∅` ;
> 2. au plus une des deux peut dériver ε ;
> 3. si `β ⇒* ε`, alors `FIRST(α) ∩ FOLLOW(A) = ∅`.

Une grammaire LL(1) est **non ambiguë**, **sans récursivité à gauche** et **factorisée**. L'inverse n'est pas toujours vrai.

## Implémenter un analyseur LL(1)

**1. Descente récursive** : une **procédure par non-terminal**. Elle regarde le symbole courant (*lookahead*) pour choisir la règle : `if` pour les alternatives, test pour une partie optionnelle (`A → B | ε`), boucle pour une répétition.

**2. Analyseur dirigé par une table** (avec une **pile**) :
- **Table** M : lignes = non-terminaux, colonnes = terminaux + `$`.
- Pour chaque règle `A → α` : mettre la règle dans `M[A, a]` pour chaque `a ∈ FIRST(α)`. Si α est nullable, la mettre aussi dans `M[A, b]` pour chaque `b ∈ FOLLOW(A)`.
- Une case avec **deux règles** veut dire que la grammaire **n'est pas LL(1)**.
- Fonctionnement : pile initiale `$ S`. Si le sommet est un terminal égal à l'entrée, on dépile et on avance. Si c'est un non-terminal A, on remplace A par la partie droite de `M[A, a]`. Une case vide est une **erreur**. On **accepte** quand la pile et l'entrée sont toutes les deux à `$`.

## À savoir faire

Éliminer la récursivité à gauche, factoriser, calculer Nullable / FIRST / FOLLOW, construire la table LL(1), dire si la grammaire est LL(1), puis dérouler l'analyse d'un mot (pile | entrée | action).
