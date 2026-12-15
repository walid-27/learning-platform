---
title: Chapitre 1 · Analyse combinatoire
chapter: Résumé/Résumé Chapitres 1+2+3.pdf
---
> Ce module n'a pas de cours publié pour les chapitres 1 à 5. Ce résumé reprend le **résumé manuscrit** du dossier *Résumé* et le met au propre.

## Arrangements

Un **arrangement** de `r` objets pris parmi `n` est une sélection **ordonnée** et **sans répétition**.

```
A(n, r) = n (n-1) (n-2) … (n-r+1) = n! / (n-r)!      (r ≤ n)
```

## Permutations

Une **permutation** est un arrangement des `n` objets **pris tous en même temps**, dans un ordre donné.

```
Nombre de permutations de n objets = A(n, n) = n!
```

**Permutations avec répétitions** : si parmi `n` objets, `n₁` sont semblables, `n₂` sont semblables, …, `n_r` sont semblables :

```
n! / (n₁! · n₂! · … · n_r!)
```

## Échantillonnage (tirages)

| Tirage | Ordre compte ? | Nombre de résultats |
|---|---|---|
| **Avec remise** | oui | `n × n × … × n = nʳ` |
| **Sans remise** | oui | `A(n, r) = n! / (n-r)!` |
| **Sans remise**, ordre ignoré | non | `C(n, r)` |

## Combinaisons

Une **combinaison** est un choix quelconque de `r` objets parmi `n`, **sans tenir compte de l'ordre**.

```
C(n, r) = n! / ( r! (n-r)! )          et    A(n, r) = r! · C(n, r)
```

- **Formule de Pascal** : `C(n+1, r) = C(n, r-1) + C(n, r)`.
- **Binôme de Newton** : `(a + b)ⁿ = Σ_{r=0..n} C(n, r) · aⁿ⁻ʳ · bʳ`.
- **Coefficients multinomiaux** : si `n₁ + n₂ + … + n_r = n`, le nombre de façons de répartir `n` objets en groupes de tailles `n₁, …, n_r` est `n! / (n₁! n₂! … n_r!)`.

## Diagrammes en arbre

Un **arbre** énumère tous les résultats possibles d'une suite d'épreuves : chaque branche est un choix, chaque chemin complet est un résultat (exemple : `(M, M)`, `(M, E, E)`…).

> **À retenir, la bonne question** : **l'ordre compte-t-il ?** (arrangement ou combinaison) et **y a-t-il remise / répétition ?** La méthode : comprendre le contexte, extraire les informations, puis choisir la formule.
