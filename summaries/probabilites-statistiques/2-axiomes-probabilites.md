---
title: Chapitre 2 · Modèles et axiomes des probabilités
chapter: Résumé/Résumé Chapitres 1+2+3.pdf
---
> Résumé établi à partir du **résumé manuscrit** du dossier *Résumé*.

## Expérience aléatoire et univers

- Une expérience est **aléatoire** si l'on **ne peut pas prévoir son résultat** à l'avance et si, répétée dans des conditions identiques, elle peut donner des résultats différents.
- L'**univers** `Ω` (ensemble fondamental) est l'ensemble de **tous les résultats possibles**. Il peut être fini ou infini, **dénombrable** ou **non dénombrable**.

## Événements

| Notion | Définition |
|---|---|
| **Événement** `A` | une partie quelconque de `Ω` |
| **Événement élémentaire** | une partie de `Ω` réduite à **un seul élément** |
| `A ∪ B` | A **ou** B |
| `A ∩ B` | A **et** B |
| **Incompatibles (disjoints)** | `A ∩ B = ∅` |
| `∅` | l'événement **impossible** |
| `Ā` | l'événement **contraire** (non A) |

## Tribu (σ-algèbre) d'événements

Une famille `𝒜` de parties de `Ω` est une **tribu** si :

1. `Ω ∈ 𝒜` ;
2. si `A ∈ 𝒜` alors `Ā ∈ 𝒜` (stable par complémentaire) ;
3. pour toute famille dénombrable `(Aᵢ)` de `𝒜`, `∪ Aᵢ ∈ 𝒜` (stable par réunion).

Conséquences : `∅ ∈ 𝒜`, `∩ Aᵢ ∈ 𝒜`, et si `A, B ∈ 𝒜` alors `A − B ∈ 𝒜`.

## Propriétés de la probabilité

| Propriété | Formule |
|---|---|
| Impossible | `P(∅) = 0` |
| Contraire | `P(Ā) = 1 − P(A)` |
| Différence | `P(A − B) = P(A) − P(A ∩ B)` |
| Inclusion | si `A ⊂ B` : `P(A) ≤ P(B)` et `P(B − A) = P(B) − P(A)` |
| Réunion | `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)` |
| Réunion disjointe | `P(A ∪ B) = P(A) + P(B)` si `A ∩ B = ∅` |

> **Attention** : ne pas oublier de **retirer** `P(A ∩ B)` quand les événements ne sont pas incompatibles.
