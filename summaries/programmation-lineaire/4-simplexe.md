---
title: Fiche 4 · Algorithme du simplexe
chapter: TD/Série 4 2024-2025.pdf; TD/2026-2027/Série 4 [Simplexe & Dualité].pdf
---
> Fiche de révision construite à partir de la **Série 4** et de ses corrections (pas de cours publié pour ce module). La notation suit les tableaux de la correction : colonne **v.b** (variables de base), colonne **b**, dernière ligne **−z**.

## Tableau initial (Max, contraintes `≤`, `b ≥ 0`)

1. Mettre sous **forme standard** avec des variables d'écart.
2. Base initiale = les **variables d'écart** (la solution `x = 0` est réalisable).
3. Dernière ligne : les coefficients `cⱼ` de l'objectif, et `−z = 0` dans la colonne b.

## Une itération

1. **Test d'optimalité** (Max) : si tous les `cⱼ ≤ 0` sur la ligne `−z`, la solution est **optimale**.
2. **Variable entrante** : la colonne avec le **plus grand `cⱼ > 0`** : `Max { cⱼ : cⱼ > 0 }`.
3. **Variable sortante** (test du ratio) : `Min { bᵢ / aᵢₑ : aᵢₑ > 0 }`. Seuls les `aᵢₑ` **strictement positifs** comptent.
4. **Pivoter** sur `aᵢₑ` : diviser la ligne pivot par le pivot, puis annuler le reste de la colonne (ligne `−z` comprise).
5. Recommencer.

> **Attention** : en **Min**, soit on prend la colonne du `cⱼ` le **plus négatif**, soit on transforme : `Min W = − Max(−W)`.

## Lire le tableau final

- Les variables **de base** valent la colonne **b** ; les variables **hors base** valent 0.
- La valeur optimale se lit dans la case `−z` : si elle contient `−34`, alors `z* = 34`.

## Cas particuliers

| Cas | Comment le reconnaître |
|---|---|
| **Solution non bornée** | une colonne entrante n'a **aucun** `aᵢₑ > 0` : le ratio est impossible (« Pas de solution finie, l'ensemble des solutions réalisables n'est pas borné ») |
| **Infinité de solutions** | à l'optimum, une variable **hors base** a un `cⱼ = 0` |
| **Dégénérescence** | une variable de base vaut **0** (égalité dans le test du ratio) |
| **Pas de solution** | en phase 1, le minimum de la somme des artificielles est **> 0** |

## Contraintes `≥` ou `=` : la méthode des deux phases

Une contrainte `≥` donne une variable d'excédent **négative** : on ne peut pas la prendre dans la base. On ajoute une **variable artificielle** `+ aᵢ` à chaque contrainte `≥` ou `=`.

- **Phase 1** : `Min W = Σ aᵢ` (somme des artificielles). Si `W* = 0`, on a trouvé une base réalisable sans artificielles ; sinon le PL **n'a pas de solution**.
- **Phase 2** : on supprime les colonnes artificielles, on remet l'**objectif d'origine** et on continue le simplexe à partir de cette base.

Exemple de la correction (Série 4, ex. 3) :

```
Min W = −x₁ + x₂                 −2x₁ +  x₂ + x₃           = 2
 −2x₁ +  x₂ ≤ 2         →         −x₁ + 2x₂      − x₄ + x₆  = 8     (x₆ artificielle)
  −x₁ + 2x₂ ≥ 8                     x₁ +  x₂           + x₅ = 5
   x₁ +  x₂ ≤ 5                    Phase 1 : Min W' = x₆
```
