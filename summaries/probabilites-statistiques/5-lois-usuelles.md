---
title: Chapitre 5 · Lois usuelles
chapter: Résumé/Résumé Chapitres 4+5.pdf
---
> Résumé établi à partir du **résumé manuscrit** du dossier *Résumé*. La **table de la loi normale** est dans le même dossier.

## Lois discrètes

| Loi | Situation | `P(X = k)` | `E[X]` | `Var(X)` |
|---|---|---|---|---|
| **Bernoulli** `B(p)` | **une** épreuve à deux issues : succès (`X = 1`) ou échec (`X = 0`) | `P(1) = p`, `P(0) = 1 − p` | `p` | `p(1 − p)` |
| **Binomiale** `B(n, p)` | nombre de succès sur **n** épreuves de Bernoulli **indépendantes** | `C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ`, `k = 0…n` | `np` | `np(1 − p)` |
| **Géométrique** | rang du **premier succès** dans des épreuves répétées indépendantes | `(1 − p)ᵏ⁻¹ p`, `k ≥ 1` | `1/p` | `(1 − p)/p²` |
| **Poisson** `P(λ)` | nombre d'événements **dans un intervalle** (temps, journée…) | `e^{−λ} λᵏ / k!`, `k ∈ ℕ` | `λ` | `λ` |

> **À retenir** : Poisson a **espérance = variance = λ**. Quand l'énoncé donne un **nombre moyen par période**, penser à Poisson.

## Lois continues

### Uniforme sur [a, b]

```
f(x) = 1 / (b − a)  si a ≤ x ≤ b,   0 sinon        E[X] = (a + b)/2     Var(X) = (b − a)²/12
```

### Exponentielle `E(λ)`, λ > 0

```
f(x) = λ e^{−λx}  si x ≥ 0,   0 sinon      F(x) = 1 − e^{−λx}      E[X] = 1/λ      Var(X) = 1/λ²
```

### Normale (Gauss, Laplace-Gauss) `N(μ, σ²)`

```
f(x) = 1 / (σ√(2π)) · e^{ −½ ((x − μ)/σ)² }        E[X] = μ      Var(X) = σ²
```

Courbe en **cloche**, symétrique autour de `μ`. Transformation affine : si `X ~ N(μ, σ²)` alors `Y = aX + b ~ N(aμ + b, a²σ²)`.

### Normale centrée réduite `N(0, 1)`

On **centre et réduit** :

```
Z = (X − μ) / σ  ~  N(0, 1)
```

Sa fonction de répartition `Φ(z) = P(Z ≤ z)` se lit **dans la table**, avec :

```
Φ(0) = 1/2        Φ(−z) = 1 − Φ(z)
P(a < X < b) = Φ((b − μ)/σ) − Φ((a − μ)/σ)
```

> **Méthode** : 1) centrer-réduire les bornes, 2) se ramener à des `Φ(z)` avec `z ≥ 0` (symétrie), 3) lire la table.
