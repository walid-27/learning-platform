---
title: Chapitre 4 · Variables aléatoires réelles
chapter: Résumé/Résumé Chapitres 4+5.pdf
---
> Résumé établi à partir du **résumé manuscrit** du dossier *Résumé*.

Une **variable aléatoire réelle (v.a.r.)** associe un nombre au résultat d'une expérience. Exemple : pour la transmission d'un message, le temps de transmission, le nombre de symboles reçus par erreur, le retard de réception.

## Variable aléatoire discrète

`X` prend un ensemble de valeurs **dénombrable**.

- **Loi de probabilité** : les valeurs `X(Ω)` et les probabilités `P(X = x)`.
- **Fonction de répartition** : `F_X(a) = P(X ≤ a) = Σ_{xᵢ ≤ a} P(X = xᵢ)`.

| Probabilité | En fonction de F |
|---|---|
| `P(a < X ≤ b)` | `F(b) − F(a)` |
| `P(a ≤ X < b)` | `F(b) − F(a) + P(X = a) − P(X = b)` |
| `P(a < X < b)` | `F(b) − F(a) − P(X = b)` |
| `P(a ≤ X ≤ b)` | `F(b) − F(a) + P(X = a)` |
| `P(X > a)` | `1 − F(a)` |
| `P(X ≥ a)` | `1 − F(a) + P(X = a)` |

> **Attention** : en discret, les bornes **comptent** : `<` et `≤` ne donnent pas le même résultat.

## Variable aléatoire continue

`X` prend un ensemble de valeurs **infini non dénombrable** (heure d'arrivée d'un train, durée de vie d'un transistor). Elle a une **densité** `f` :

```
f(x) ≥ 0 pour tout x        ∫_{−∞}^{+∞} f(x) dx = 1        P(a ≤ X ≤ b) = ∫_a^b f(x) dx
```

- **Fonction de répartition** : `F(x) = P(X ≤ x) = ∫_{−∞}^{x} f(t) dt`, et `F' = f`.
- **Une valeur précise a une probabilité nulle** : `P(X = a) = 0`. Donc les bornes ne comptent pas :
  `P(a < X < b) = P(a ≤ X ≤ b) = F(b) − F(a)` et `P(X > a) = 1 − F(a)`.

## Espérance

```
discret :  E[X] = Σ x · P(X = x)            continu :  E[X] = ∫ x f(x) dx
```

- **Linéarité** : `E[aX + b] = a E[X] + b`.
- `X` est **centrée** si `E[X] = 0`.

## Variance et écart-type

```
discret :  Var(X) = E[(X − E[X])²] = Σ (x − E[X])² · P(X = x)
continu :  Var(X) = ∫ (x − E[X])² f(x) dx
σ(X) = √Var(X)
```

**Théorème de König-Huygens** (la formule de calcul la plus pratique) :

```
Var(X) = E[X²] − (E[X])²
```

Et `Var(aX + b) = a² Var(X)` (la constante `b` ne change pas la dispersion).
