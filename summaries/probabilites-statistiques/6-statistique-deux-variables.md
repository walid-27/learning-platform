---
title: Statistique descriptive à deux variables (2026-2027)
chapter: Cours/2026-2027/Cours [Descriptive Statistics with Two Variables].pdf; Résumé/2026-2027/Résumé [Statistique à deux variables - manuscrit].pdf
---
On observe **deux caractères** `X` et `Y` sur les mêmes `N` individus pour mettre en évidence **une relation** entre eux.

## Deux présentations des données

- **Série simple** : une observation par couple `(xᵢ, yᵢ)`, `i = 1…N`. On la représente par un **nuage de points**. Si l'un des caractères est le temps, la série est **chronologique**.
- **Tableau de contingence** (à double entrée) : modalités de `X` en lignes, de `Y` en colonnes. La case `(i, j)` contient l'**effectif conjoint** `nᵢⱼ`.

| Notation | Sens |
|---|---|
| `nᵢ. = Σⱼ nᵢⱼ` | effectif **marginal** de `xᵢ` (total de la ligne) |
| `n.ⱼ = Σᵢ nᵢⱼ` | effectif **marginal** de `yⱼ` (total de la colonne) |
| `N = n..` | effectif total |
| `fᵢⱼ = nᵢⱼ / N` | fréquence **conjointe** |
| `fᵢ. = nᵢ. / N`, `f.ⱼ = n.ⱼ / N` | fréquences **marginales** |

## Distributions marginales et conditionnelles

- **Marginale** de `X` : la ligne des totaux `(xᵢ, nᵢ.)` ; de même pour `Y` avec `(yⱼ, n.ⱼ)`.
- **Conditionnelle de Y sachant X = xᵢ** : la **ligne i** du tableau, rapportée à `nᵢ.` : `f(yⱼ | xᵢ) = nᵢⱼ / nᵢ.`. Il y en a autant que de modalités de `X`.
- **Conditionnelle de X sachant Y = yⱼ** : la **colonne j**, rapportée à `n.ⱼ` : `f(xᵢ | yⱼ) = nᵢⱼ / n.ⱼ`.

> **Indépendance** : `X` et `Y` sont indépendants **si et seulement si**, pour tous `i` et `j`, `fᵢⱼ = fᵢ. × f.ⱼ` (soit `nᵢⱼ = nᵢ. · n.ⱼ / N`).

## Moyennes, variances, covariance

```
x̄ = (1/N) Σᵢ nᵢ. xᵢ                ȳ = (1/N) Σⱼ n.ⱼ yⱼ
V(X) = (1/N) Σᵢ nᵢ. xᵢ² − x̄²       V(Y) = (1/N) Σⱼ n.ⱼ yⱼ² − ȳ²
σ(X) = √V(X)                        σ(Y) = √V(Y)
Cov(X, Y) = (1/N) Σᵢ Σⱼ nᵢⱼ (xᵢ − x̄)(yⱼ − ȳ) = (1/N) Σᵢ Σⱼ nᵢⱼ xᵢ yⱼ − x̄ ȳ
```

Pour une série simple, on prend tous les effectifs égaux à 1 : `x̄ = (1/N) Σ xᵢ`, `Cov = (1/N) Σ xᵢyᵢ − x̄ȳ`.

> **Astuce** : avec des **classes** (ex. `]20-30]`), on utilise les **centres de classes**.

## Coefficient de corrélation linéaire

```
r = Cov(X, Y) / ( σ(X) · σ(Y) )          −1 ≤ r ≤ 1    (indépendant des unités)
```

| Valeur de r | Interprétation |
|---|---|
| `0,95 ≤ |r| ≤ 1` | corrélation **très forte** |
| `0,70 ≤ |r| < 0,95` | corrélation **forte** |
| `|r| < 0,70` | corrélation **faible** |
| `r > 0` / `r < 0` | nuage aligné sur une droite **croissante** / **décroissante** |

> **Attention** : si `X` et `Y` sont indépendants, alors `r = 0`. **La réciproque est fausse** : `r = 0` signifie seulement qu'il n'y a pas de relation **linéaire**.

## Ajustement linéaire : moindres carrés

Quand le nuage est **allongé**, on cherche la droite la plus « proche » des points.

**Droite de régression de Y en X** (`D_{Y/X}` : `y = ax + b`), qui minimise `Σ (yᵢ − a xᵢ − b)²` :

```
a = Cov(X, Y) / V(X)          b = ȳ − a x̄
```

**Droite de régression de X en Y** (`D_{X/Y}` : `x = a'y + b'`) :

```
a' = Cov(X, Y) / V(Y)         b' = x̄ − a' ȳ
```

> **À retenir** : les deux droites passent par le **point moyen** `(x̄, ȳ)`, et `a · a' = r²`. Plus `|r|` est proche de 1, plus les deux droites sont proches.
