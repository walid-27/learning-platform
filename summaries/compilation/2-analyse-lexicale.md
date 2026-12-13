---
title: Chapitre 2 · Analyse lexicale
chapter: Cours/Chapitre 2 [Analyse Lexical].pdf; Cours/2026-2027/Chapter 2 [Lexical Analysis].pdf
---
## Rôle de l'analyseur lexical (scanner)

C'est la **première phase** du compilateur. Il :
- lit le source **caractère par caractère**, de gauche à droite ;
- regroupe les caractères en **lexèmes** et donne à chacun son **unité lexicale** (token) ;
- supprime espaces, tabulations, sauts de ligne et **commentaires** ;
- détecte les **erreurs lexicales** ;
- construit la **table des symboles**.

L'analyseur syntaxique (*parser*) ne reçoit plus que la suite de tokens. Exemple : `score > 100` devient `<IDENTIFIANT,"score"> <OP_REL,">"> <NOMBRE,100>`.

## Vocabulaire

| Terme | Sens | Exemple dans `position := 50` |
|---|---|---|
| **Lexème** | suite de caractères du source qui forme un « mot » | `position`, `:=`, `50` |
| **Unité lexicale (token)** | catégorie du lexème ; c'est un **terminal** de la grammaire | `id`, `affect`, `nb` |
| **Modèle (pattern)** | règle (souvent une **ER**) qui décrit les lexèmes d'un token | `lettre(lettre|chiffre)*` |

## Expressions et définitions régulières

ER construites à partir de `∅`, `ε`, `a ∈ Σ` avec **union** `R1 | R2`, **concaténation** `R1R2` et **étoile** `R*`. Exemple : `(a|b)(a|b)*` = mots non vides sur {a, b}.

Une **définition régulière** nomme des ER pour les réutiliser :

```
lettre  → a | b | … | z | A | … | Z
chiffre → 0 | 1 | … | 9
id      → lettre (lettre | chiffre)*
```

## De l'ER à l'automate

### 1. ER → AFN : algorithme de Thompson

Il donne un **AFN normalisé** :
- **un seul** état initial et **un seul** état final (différents) ;
- aucune transition **vers** l'état initial, aucune **depuis** l'état final.

Thompson construit un petit automate pour ε, pour chaque symbole `a`, puis combine les automates pour `r|s`, `rs` et `r*`.

### 2. AFN → AFD : construction par sous-ensembles

1. L'état initial de l'AFD est `{q0}`. Avec des ε-transitions, c'est `ε-closure(q0)`.
2. Pour chaque ensemble E et chaque symbole a : `δ'(E, a) = ε-closure( ⋃ δ(q, a), q ∈ E )`.
3. Chaque nouvel ensemble obtenu devient un état ; on recommence jusqu'à ce qu'il n'en apparaisse plus.
4. Tout ensemble qui contient un état final de l'AFN est **final**.
5. On renomme les ensembles et on supprime les états inaccessibles.

> **À retenir** : la **ε-closure** d'un état est l'ensemble des états atteignables **uniquement par des ε-transitions**, **lui-même compris**.

### 3. Minimisation de l'AFD

L'automate minimal existe et il est **unique**. Il réduit le temps de lecture et la mémoire.

1. Supprimer les états **inaccessibles**.
2. Partition initiale **β₀** : {états finaux} et {états non finaux}.
3. **Raffiner** : deux états restent ensemble seulement si, pour **chaque symbole**, leurs transitions vont dans la **même classe**.
4. Répéter jusqu'à stabilité (`βi = βi+1`).
5. Chaque classe devient un état. La classe de l'état initial est initiale ; les classes qui contiennent un état final sont finales.

## Procédure complète d'analyse lexicale

1. Écrire une **ER** pour chaque type de token.
2. Convertir chaque ER en **automate**.
3. Faire l'**automate union** de tous.
4. Le **déterminiser**, puis le **minimiser**.
5. Implémenter.

## Implémenter un analyseur lexical

| Méthode | Principe |
|---|---|
| **À base de table** | un programme squelette commun + la table de transitions de l'automate |
| **Codage direct** | l'automate est écrit à la main (switch / if) |
| **Générateur** (Lex / Flex) | on écrit les règles `ER → action` dans un fichier `.l` ; l'outil produit le programme C |

Dans Flex, `yytext` contient le lexème reconnu et `yylineno` le numéro de ligne (utile pour les messages d'erreur). Voir le TP.
