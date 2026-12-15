---
title: Fiche 2 · Méthode graphique, forme standard et solutions de base
chapter: TD/Série 2 2025-2026.pdf
---
> Fiche de révision construite à partir de la **Série 2** et de sa correction (pas de cours publié pour ce module).

## Méthode graphique (2 variables)

1. Tracer chaque contrainte comme une **droite** (remplacer `≤` par `=`), en trouvant deux points (souvent les intersections avec les axes).
2. Trouver le **demi-plan** valide en testant un point, par exemple `(0, 0)`.
3. L'intersection de tous les demi-plans (avec `x₁, x₂ ≥ 0`) est le **domaine réalisable**, un polygone convexe.
4. Tracer une **droite d'isoprofit** `Z = c₁x₁ + c₂x₂ = k` et la **déplacer** dans le sens où Z augmente (Max) ou diminue (Min).
5. L'optimum est atteint en un **sommet** du domaine. On peut aussi calculer Z en chaque sommet et garder le meilleur.

## Les cas possibles (« Quelles sont vos observations ? »)

| Cas | Ce qu'on voit |
|---|---|
| **Solution unique** | un seul sommet optimal |
| **Infinité de solutions** | la droite d'isoprofit est **parallèle** à un côté du domaine : tout le segment est optimal |
| **Solution non bornée** | le domaine est ouvert dans la direction d'amélioration : Z → ±∞ |
| **Pas de solution** | domaine **vide** (contraintes incompatibles) |

## Forme standard

On transforme toutes les inégalités en **égalités** avec des variables **positives** :

- `≤` : on **ajoute** une variable d'**écart** `+ xₑ` (ressource non utilisée) ;
- `≥` : on **retranche** une variable d'**excédent** `− xₑ` ;
- les variables d'écart ont un coefficient **0** dans l'objectif.

```
Max Z = 6x₁ + 15x₂                    Max Z = 6x₁ + 15x₂ + 0x₃ + 0x₄
  x₁ + 2x₂ ≤ 40          →              x₁ + 2x₂ + x₃       = 40
 3x₁ + 2x₂ ≤ 60                        3x₁ + 2x₂      + x₄  = 60
                                        xⱼ ≥ 0
```

Forme **matricielle** : `Max Z = c·x` avec `A x = b`, `x ≥ 0`. On peut séparer les colonnes de **base** `B` et **hors base** `N` : `B x_B + N x_N = b`.

## Solutions de base

Avec `m` contraintes et `n` variables (en forme standard), une **solution de base** s'obtient en mettant `n − m` variables **hors base à 0** et en résolvant pour les `m` variables **de base**.

```
Nombre maximal de solutions de base = C(n, m) = n! / ( m! (n − m)! )
```

Exemple ci-dessus : `n = 4`, `m = 2`, donc `C(4, 2) = 6` solutions de base.

- Une solution de base est **réalisable** si toutes ses variables sont **≥ 0**.
- Les solutions de base réalisables sont exactement les **sommets** du domaine graphique, et les non réalisables sont des intersections de droites **hors** du domaine.

> **À retenir** : énumérer les solutions de base, garder les réalisables et calculer Z pour chacune, c'est la méthode graphique « par le calcul ». Le simplexe fait la même chose, mais **intelligemment**.

## Méthode du pivot

Pour pivoter sur l'élément `a_rs` (ligne `r`, colonne `s`) :

1. **Diviser la ligne du pivot** par `a_rs` (le pivot devient 1) ;
2. Pour chaque autre ligne `i` : `Lᵢ ← Lᵢ − aᵢₛ × L_r` (la colonne du pivot devient 0).
