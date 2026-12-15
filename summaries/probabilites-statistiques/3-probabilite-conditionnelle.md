---
title: Chapitre 3 · Probabilité conditionnelle et indépendance
chapter: Résumé/Résumé Chapitres 1+2+3.pdf
---
> Résumé établi à partir du **résumé manuscrit** du dossier *Résumé*.

## Probabilité conditionnelle

Elle permet de raisonner sur le résultat d'une expérience **à partir d'une information partielle**. Probabilité de A **sachant** B (avec `P(B) ≠ 0`) :

```
P(A | B) = P(A ∩ B) / P(B)
```

## Probabilités composées

```
P(A ∩ B) = P(A) · P(B | A) = P(B) · P(A | B)
```

D'où la **1ʳᵉ formule de Bayes** : `P(A | B) = P(A) · P(B | A) / P(B)`.

**Théorème de multiplication** (n événements) :

```
P(A₁ ∩ A₂ ∩ … ∩ Aₙ) = P(A₁) · P(A₂ | A₁) · P(A₃ | A₁ ∩ A₂) · … · P(Aₙ | A₁ ∩ … ∩ Aₙ₋₁)
```

## Formule des probabilités totales

Avec `0 < P(A) < 1` :

```
P(B) = P(A) · P(B | A) + P(Ā) · P(B | Ā)
```

**Généralisation** : si `(Aᵢ)` est une **partition** de `Ω` (système complet d'événements),

```
P(B) = Σᵢ P(B ∩ Aᵢ) = Σᵢ P(Aᵢ) · P(B | Aᵢ)
```

## Théorème de Bayes (2ᵉ formule)

```
P(Aᵢ | B) = P(Aᵢ) · P(B | Aᵢ) / P(B) = P(Aᵢ) · P(B | Aᵢ) / Σⱼ P(Aⱼ) · P(B | Aⱼ)
```

> **À retenir** : Bayes « **remonte** » de l'effet `B` vers la cause `Aᵢ`. Le dénominateur est la formule des probabilités totales.

## Indépendance

A et B sont **indépendants** (avec `P(B) ≠ 0`) si `P(A | B) = P(A)` : connaître B **ne change pas** les chances de A. De façon équivalente :

```
P(A ∩ B) = P(A) · P(B)      ⇔   P(A | B) = P(A)   et   P(B | A) = P(B)
```

> **Attention** : **indépendants ≠ incompatibles**. Deux événements incompatibles de probabilité non nulle ne sont **jamais** indépendants (`P(A ∩ B) = 0 ≠ P(A)·P(B)`). Toujours **vérifier** l'indépendance à partir du contexte.
