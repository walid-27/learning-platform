---
title: Fiche 3 · Régime, affectation et transport
chapter: TD/Série 3 2024-2025.pdf
---
> Fiche de révision construite à partir de la **Série 3** (pas de cours publié pour ce module).

## Problème du régime alimentaire

On minimise le **coût** d'un régime qui couvre des **besoins minimaux (BM)**.

```
xⱼ = quantité de l'aliment j (lait, œufs, salade, viande)
Min W = Σ coûtⱼ · xⱼ
Pour chaque nutriment i :  Σⱼ teneurᵢⱼ · xⱼ ≥ BMᵢ
xⱼ ≥ 0
```

> **À retenir** : un problème de **minimisation de coût** a des contraintes **`≥`** (on doit au moins couvrir les besoins).

## Problème d'affectation

Affecter des **personnes** à des **tâches** (ici 4 experts pour 3 clients X, Y, Z), chacun prenant **au plus une** vérification, en minimisant le **temps total**.

```
xᵢⱼ = 1 si l'expert i fait la vérification j, 0 sinon
Min W = Σᵢ Σⱼ tᵢⱼ · xᵢⱼ
Chaque client est vérifié une fois :     Σᵢ xᵢⱼ = 1     pour chaque j
Chaque expert fait au plus une tâche :   Σⱼ xᵢⱼ ≤ 1     pour chaque i
xᵢⱼ ∈ {0, 1}
```

Avec 4 experts et 3 clients, il y a **12 variables** et un expert reste **sans affectation** : c'est pour cela que la contrainte des experts est `≤ 1`, pas `= 1`.

## Problème de transport

Livrer des produits depuis des **usines** (capacités `aᵢ`) vers des **magasins** (demandes `bⱼ`) au **coût minimal**.

```
xᵢⱼ = quantité envoyée de l'usine i au magasin j
Min W = Σᵢ Σⱼ cᵢⱼ · xᵢⱼ
Capacité de chaque usine :   Σⱼ xᵢⱼ ≤ aᵢ
Demande de chaque magasin :  Σᵢ xᵢⱼ ≥ bⱼ   (ou = bⱼ)
xᵢⱼ ≥ 0
```

Série 3 : 3 usines (Alger 6000, Blida 6000, Boumerdès 2500) et 4 magasins (Bouira 4000, Tipaza 6000, Béjaïa 2000, Tizi-Ouzou 1500), donc **12 variables**.

> **Vérifier l'équilibre** : offre totale = 6000 + 6000 + 2500 = **14 500**, demande totale = 4000 + 6000 + 2000 + 1500 = **13 500**. L'offre dépasse la demande : les contraintes d'usines sont des **`≤`**.
