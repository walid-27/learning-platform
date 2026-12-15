---
title: Fiche 5 · Dualité et interprétation économique
chapter: TD/2026-2027/Série 4 [Simplexe & Dualité].pdf
---
> Fiche de révision construite à partir de la **Série 4 (2026-2027)** (pas de cours publié pour ce module).

## Écrire le dual

À un **primal** de maximisation sous forme canonique correspond un **dual** de minimisation :

```
Primal (P)                          Dual (D)
Max Z = c · x                        Min W = b · y
A x ≤ b                              Aᵀ y ≥ c
x ≥ 0                                y ≥ 0
```

| Primal (Max) | Dual (Min) |
|---|---|
| `n` variables | `n` contraintes |
| `m` contraintes | `m` variables |
| coefficients de l'objectif `c` | second membre `c` |
| second membre `b` | coefficients de l'objectif `b` |
| matrice `A` | matrice **transposée** `Aᵀ` |
| contrainte `≤` | variable `yᵢ ≥ 0` |
| contrainte `=` | variable `yᵢ` **de signe quelconque** |

Exemple (P1 de la série) :

```
Max Z = 66x₁ + 84x₂                    Min W = 4200y₁ + 2250y₂ + 2600y₃ + 1100y₄
 3x₁ + 4x₂ ≤ 4200     (ressource 1)    3y₁ +  y₂ + 2y₃ + y₄ ≥ 66
  x₁ + 3x₂ ≤ 2250     (ressource 2)    4y₁ + 3y₂ + 2y₃      ≥ 84
 2x₁ + 2x₂ ≤ 2600     (ressource 3)    yᵢ ≥ 0
  x₁       ≤ 1100     (ressource 4)
```

## Théorèmes de dualité

- **Dualité faible** : pour toute solution réalisable, `Z(x) ≤ W(y)`.
- **Dualité forte** : si l'un a un optimum fini, l'autre aussi, et **`Z* = W*`**.
- **Écarts complémentaires** : si une contrainte du primal n'est **pas saturée** (écart > 0), la variable duale associée **vaut 0**, et inversement.

## Lire la solution duale dans le tableau optimal du primal

La valeur optimale de la variable duale `yᵢ` se lit sur la ligne **−z**, dans la colonne de la **variable d'écart** de la contrainte `i`, **au signe près**.

Tableau optimal de P1 (variables d'écart `x₃` à `x₆` pour les ressources 1 à 4) :

| v.b | x₁ | x₂ | x₃ | x₄ | x₅ | x₆ | b |
|---|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | −1 | 0 | 2 | 0 | 1000 |
| x₂ | 0 | 1 | 1 | 0 | −3/2 | 0 | 300 |
| x₄ | 0 | 0 | −2 | 1 | 5/2 | 0 | 350 |
| x₆ | 0 | 0 | 1 | 0 | −2 | 1 | 100 |
| −z | 0 | 0 | −18 | 0 | −6 | 0 | −91200 |

- **Primal** : `x₁ = 1000`, `x₂ = 300`, `Z* = 91 200`. Écarts : `x₄ = 350` (ressource 2 **non saturée**), `x₆ = 100` (ressource 4 non saturée) ; ressources 1 et 3 **saturées** (`x₃ = x₅ = 0`).
- **Dual** : `y₁ = 18`, `y₂ = 0`, `y₃ = 6`, `y₄ = 0`, et `W* = 4200 × 18 + 2600 × 6 = 91 200 = Z*`.

## Interprétation économique

`yᵢ` est la **valeur marginale** (prix fictif, *shadow price*) de la ressource `i` : de combien augmente `Z*` si l'on dispose d'**une unité de plus** de cette ressource.

- Ressource 1 : `y₁ = 18` → une unité de plus rapporte **18**. Elle est **saturée**, donc rare.
- Ressource 2 : `y₂ = 0` → une unité de plus ne rapporte **rien**, car il en reste déjà 350 non utilisées.

> **À retenir** : ressource **saturée** → valeur marginale **≥ 0** (souvent > 0) ; ressource **non saturée** → valeur marginale **= 0**.

## Vérifier qu'une solution est optimale

Pour tester une solution donnée (Série 4, ex. 3) :

1. Vérifier qu'elle est **réalisable** (toutes les contraintes et `x ≥ 0`).
2. Avec les **écarts complémentaires**, déduire les `yᵢ` nuls (contraintes non saturées) et résoudre pour les autres (variables `xⱼ > 0` → contrainte duale **saturée**).
3. La solution est optimale si et seulement si le `y` obtenu est **réalisable pour le dual**.
