---
title: Chapitre 1 · Introduction à la compilation
chapter: Cours/Chapitre 1 [Introduction].pdf; Cours/2026-2027/Chapter 1 [Basic Concepts].pdf
---
## Qu'est-ce que compiler ?

La **compilation** traduit un programme écrit dans un langage **de haut niveau** (C, C++, Java…) en un langage **de bas niveau** que la machine comprend (assembleur ou code machine). Le **compilateur** est le traducteur entre le programmeur et l'ordinateur, qui ne comprend que le binaire.

## Les phases de la compilation

**1. Phase d'analyse** (vérifier le programme) :

| Analyse | Rôle | Exemple d'erreur |
|---|---|---|
| **Lexicale** | les mots appartiennent-ils au vocabulaire ? | symbole inconnu |
| **Syntaxique** | la structure respecte-t-elle la grammaire ? | `int = x 5;` |
| **Sémantique** | les instructions ont-elles un sens ? | affecter une chaîne à un entier |

**2. Phase de production** (générer le code) : **code intermédiaire** → **optimisation** → **code machine**. Exemple : `javac` produit du *bytecode* exécuté par la **JVM**.

## Outils

- **Expressions régulières** : reconnaître les lexèmes (identificateurs, mots-clés, nombres).
- **Automates finis** : implémenter l'analyseur lexical.
- **Grammaires** (BNF, EBNF) : définir la syntaxe.
- **Traduction dirigée par la syntaxe** : actions associées aux règles.
- En pratique : **lex / flex** (analyseur lexical), **yacc / bison** (analyseur syntaxique), GCC, Clang, LLVM.

## Types de compilateurs

| | Une passe | Plusieurs passes |
|---|---|---|
| Principe | toutes les étapes sur chaque unité avant la suivante | chaque étape produit un fichier lu par la suivante |
| + | rapide, peu de mémoire | meilleure optimisation, portabilité |
| − | erreurs vues tard, peu d'optimisation | plus lent, plus de mémoire |

## Compilation, interprétation, hybride

- **Compilation** : tout est traduit **avant** l'exécution. Exécution rapide, code source protégé (C, C++).
- **Interprétation** : traduction et exécution **instruction par instruction**. Flexible, mais lent et source exposé (JavaScript, PHP).
- **Hybride** : compilation en code intermédiaire puis interprétation (Java + JVM, C# + .NET CLR).

## Rappels de théorie des langages

- **Alphabet** Σ : ensemble fini de symboles. **Mot** : suite finie de symboles. **ε** : mot vide (longueur 0).
- Opérations sur les mots : longueur `|abba| = 4`, concaténation, puissance `(ab)² = abab`.
- Opérations sur les langages : union, intersection, complément `Σ* \ L`, concaténation, **étoile** `L* = ⋃ Lⁿ (n ≥ 0)`, **plus** `L⁺ = ⋃ Lⁿ (n ≥ 1)`.
- Un langage se décrit par : énumération, propriété, **grammaire**, **automate**, **expression régulière**.

### Grammaire

`G = (V, Σ, P, S)` : non-terminaux, terminaux, productions `A → α`, axiome. Exemple : `S → aA`, `A → bA | b` génère `L(G) = { a bⁿ | n ≥ 1 }`.

### Hiérarchie de Chomsky

| Type | Grammaire | Règles | Reconnu par |
|---|---|---|---|
| 0 | non restreinte | aucune contrainte | machine de Turing |
| 1 | contextuelle | `αAβ → αγβ` | automate linéairement borné |
| 2 | **hors contexte** | `A → α` | **automate à pile** |
| 3 | **régulière** | `A → aB` ou `A → a` | **automate fini** |

### Automates

- **AFD** : une seule transition par (état, symbole), pas de ε-transition.
- **AFN** : plusieurs transitions possibles pour un symbole, ε-transitions autorisées.
- **Automate minimal** : l'AFD avec le moins d'états qui reconnaît le même langage.

### Expressions régulières

Construites à partir de `∅`, `ε`, `a` et des opérations `e1 | e2` (union), `e1 e2` (concaténation), `e*` (étoile). Abréviations : `e+`, `e?`, `[a-z]`.

| À reconnaître | Expression régulière |
|---|---|
| mots finissant par `abb` | `(a|b)*abb` |
| identificateur | `[a-zA-Z][a-zA-Z0-9]*` |
| entier signé ou non | `[+-]?[0-9]+` |

> **À retenir** : les langages réguliers sont **fermés** par union, intersection, complément, concaténation et étoile. Une expression régulière est **équivalente** à un automate fini.
