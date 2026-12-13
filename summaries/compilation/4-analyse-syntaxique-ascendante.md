---
title: Chapitre 4 · Analyse syntaxique ascendante (LR, SLR, LR(1), LALR)
chapter: Cours/Chapitre 4 [Analyse Syntaxique -Ascendante].pdf
---
## Principe : décalage – réduction

L'analyse **ascendante** (*bottom-up*) construit l'arbre **des feuilles vers la racine**. Elle part du mot et applique les règles **à l'envers** (**réductions**) jusqu'à l'axiome. Elle retrouve ainsi une **dérivation la plus à droite**, en sens inverse.

L'analyseur utilise une **pile** et quatre actions :

| Action | Effet |
|---|---|
| **Shift** (décaler) | lire le prochain terminal et l'empiler |
| **Reduce** (réduire) | le sommet de pile correspond à une partie droite `α` de `A → α` : on remplace α par A |
| **Accept** | la pile contient seulement l'axiome et l'entrée est vide (`$`) |
| **Erreur** | aucune action possible |

> **Attention, les conflits** :
> - **shift / reduce** : on ne sait pas s'il faut lire ou réduire ;
> - **reduce / reduce** : plusieurs règles peuvent réduire.
>
> Les analyseurs **LR** ont été créés pour décider de façon **déterministe**.

Il existe aussi des analyseurs à **précédence d'opérateurs**, plus simples, réservés aux grammaires d'opérateurs.

## Analyse LR

**L** : lecture de gauche à droite ; **R** : dérivation la plus à droite (en sens inverse). Un analyseur LR utilise :
- une **pile d'états** ;
- une table **ACTION[état, terminal]** : shift, reduce, accept ou erreur ;
- une table **GOTO[état, non-terminal]** : l'état où aller après une réduction.

### Construire la table

1. **Augmenter** la grammaire : ajouter `S' → S`, qui donne un état d'acceptation unique.
2. Écrire les **items LR(0)** : une règle avec un **point** qui marque ce qui a déjà été reconnu. `A → XYZ` donne `A → •XYZ`, `A → X•YZ`, `A → XY•Z`, `A → XYZ•`. `A → ε` donne seulement `A → •`.
3. Construire la **collection canonique** des ensembles d'items (les états de l'automate) avec **CLOSURE** et **GOTO**.
4. Remplir les tables ACTION et GOTO.

**CLOSURE(I)** : partir des items de I. Pour chaque item `A → α•Bβ` (un non-terminal B juste après le point) et chaque règle `B → γ`, ajouter `B → •γ`. Répéter jusqu'à ce que rien ne change.

**GOTO(I, X)** = `CLOSURE({ A → αX•β | A → α•Xβ ∈ I })` : on « fait passer le point » au-dessus de X.

**Collection** : `C = { CLOSURE({S' → •S}) }`. Pour chaque état I et chaque symbole X, on ajoute `GOTO(I, X)` s'il est non vide et nouveau, jusqu'à stabilité.

### Remplir les tables LR(0)

- `A → α•aβ` dans Ii et `GOTO(Ii, a) = Ij` (a terminal) : `ACTION[i, a] = shift j`.
- `A → α•` (item complet) dans Ii : `ACTION[i, a] = reduce A → α` **pour tous les terminaux** a.
- `S' → S•` dans Ii : `ACTION[i, $] = accept`.
- `GOTO(Ii, A) = Ij` (A non-terminal) : `GOTO[i, A] = j`.

LR(0) **n'utilise aucun symbole de prévision**, d'où beaucoup de conflits.

## SLR(1)

Même automate LR(0), mêmes shifts et même table GOTO. Seule différence :

> **À retenir** : en SLR(1), on réduit par `A → α•` **seulement pour les terminaux de FOLLOW(A)**, et non plus pour tous les terminaux.

Une grammaire est **SLR(1)** si sa table n'a **aucune case avec deux actions**. Certaines grammaires **non ambiguës** ne sont pas SLR(1). Exemple classique : `S → L = R | R`, `L → *R | id`, `R → L` donne un conflit shift/reduce sur `=`. SLR manque d'information sur le **contexte**.

## LR(1) canonique et LALR(1)

**Item LR(1)** : `[A → α•β, a]`, un item LR(0) + **un symbole de prévision** a. On ne réduit `A → α•` que si le prochain symbole est **a**.
- Item initial : `[S' → •S, $]`.
- **Closure LR(1)** : pour `[A → α•Bβ, a]` et chaque règle `B → γ`, ajouter `[B → •γ, b]` pour chaque `b ∈ FIRST(βa)`.
- GOTO : comme en LR(0), en gardant les prévisions.

| Méthode | Puissance | Taille de la table |
|---|---|---|
| LR(0) | faible | petite |
| SLR(1) | moyenne (utilise FOLLOW) | petite |
| **LALR(1)** | presque LR(1) | **petite** (même nombre d'états que LR(0)) |
| **LR(1)** canonique | la plus grande | **très grande** |

**LALR(1)** : on construit les états LR(1), puis on **fusionne** ceux qui ont le **même cœur** (mêmes items sans les prévisions), en réunissant leurs prévisions. La fusion peut créer des conflits **reduce/reduce**, jamais de nouveaux shift/reduce. C'est la méthode utilisée par **yacc / bison**.

## Dérouler une analyse

Tableau à trois colonnes : **Pile | Entrée | Action**. Départ : pile `0`, entrée `w$`.
- `shift j` : empiler le symbole et l'état j.
- `reduce A → α` : dépiler `|α|` couples (symbole, état), puis empiler A et l'état `GOTO[sommet, A]`.
- Fin sur **accept**.

## À savoir faire

Augmenter la grammaire, construire les items et l'automate LR(0), remplir les tables LR(0) / SLR(1) (avec FOLLOW), repérer et expliquer un conflit, construire LR(1) et LALR(1) pour une petite grammaire, dérouler l'analyse d'un mot.
