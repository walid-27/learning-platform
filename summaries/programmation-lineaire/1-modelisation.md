---
title: Fiche 1 · Modéliser un programme linéaire
chapter: TD/Série 1 2025-2026.pdf
---
> Ce module n'a **pas de cours publié** dans le dossier. Ces fiches reprennent la **méthode attendue dans les séries de TD** (et leurs corrections). Elles ne remplacent pas le cours de l'enseignant.

## Les trois éléments d'un programme linéaire (PL)

1. **Variables de décision** `x₁, x₂, …` : ce que l'on choisit (quantités à produire, nombre d'annonces…). Toujours préciser **l'unité**.
2. **Fonction objectif** : `Max Z` (chiffre d'affaires, bénéfice) ou `Min W` (coût, temps), **linéaire** en les variables.
3. **Contraintes** : ressources limitées (`≤`), besoins minimaux (`≥`), égalités (`=`), et les contraintes de **non-négativité** `xⱼ ≥ 0`.

## Méthode

1. Lire l'énoncé et **lister les ressources** (machines, bois, clous, budget…).
2. Faire un **tableau** : une colonne par produit, une ligne par ressource, plus la ligne du profit.
3. Écrire une contrainte par ligne : `consommation totale ≤ disponible`.
4. Ne pas oublier les contraintes **cachées** (maximum d'annonces, demande, `xⱼ ≥ 0`).

## Exemple : Série 1, exercice 1

Deux biens A et B, deux machines M1 (≤ 15 h/jour) et M2 (≤ 10 h/jour), prix de vente 20 DA et 30 DA.

| | A | B | Disponible |
|---|---|---|---|
| M1 (h) | 2 | 1 | 15 |
| M2 (h) | 3 | 2 | 10 |
| Prix (DA) | 20 | 30 | |

```
x₁ = quantité de A, x₂ = quantité de B
Max Z = 20 x₁ + 30 x₂
     2 x₁ +   x₂ ≤ 15
     3 x₁ + 2 x₂ ≤ 10
     x₁ ≥ 0,  x₂ ≥ 0
```

## Autres modèles des séries

| Exercice | Variables | Objectif | Contraintes |
|---|---|---|---|
| Caisses C1, C2 (Série 1, ex. 2) | nombre de caisses | Max bénéfice `200x₁ + 150x₂` | heures (2 menuisiers × 8 h = **16 h**), bois (330 kg), clous (1500) |
| Mélange de cafés (Série 1, ex. 3) | kg de café A et B | Max `12x₁ + 16x₂` | un stock par **variété de base** (africain, brésilien, colombien) |
| Supports publicitaires (Série 1, ex. 4) | nombre d'annonces par média | Max **indice de contact** | budget (51 000 DA), maximum d'annonces par média |
| Régime alimentaire (Série 3, ex. 1) | quantité de chaque aliment | **Min coût** | besoins minimaux (`≥`) en protéines, calories, vitamines |

> **Attention** : dans le mélange de cafés, la contrainte porte sur la **variété de base** : par exemple brésilien `0,5x₁ + 0,75x₂ ≤ 1000`. Et pour les heures de travail, bien **multiplier** par le nombre d'ouvriers.
