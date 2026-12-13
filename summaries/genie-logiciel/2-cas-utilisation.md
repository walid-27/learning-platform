---
title: Chapitre 2 · Diagramme de cas d'utilisation (DCU)
chapter: Cours/Chapitre 2 [DCU].pdf
---
## À quoi sert le DCU ?

C'est le diagramme de l'**analyse des besoins fonctionnels** (vue « **qui fait quoi ?** »). Il donne une vue du système **dans son environnement**, il dit **ce que le système doit faire** et il relie **acteurs** et **cas d'utilisation**. C'est la base du modèle UML.

## Acteurs

Un **acteur** est une entité **externe** qui interagit avec le système : une personne, une machine, un autre système. UML dit *acteur*, pas *utilisateur*. On le dessine en bonhomme ou en classeur `<<actor>>`.

- **Principal** : sollicite le système pour obtenir un **résultat**.
- **Secondaire** : est sollicité pour fournir des **informations** complémentaires.

Quand un cas a un acteur secondaire, on stéréotype les associations `<<principal>>` / `<<secondaire>>`.

## Cas d'utilisation (CU)

Un CU est un **ensemble de scénarios** (nominal, alternatifs, d'exception). Il représente une **fonction métier** vue par un acteur et décrit le **service rendu**, **sans dire comment** il est réalisé.

> **À retenir, bien nommer un CU** : un **verbe à l'infinitif + complément**, **du point de vue de l'acteur**. Exemple : « **Retirer de l'argent** », et non « Distribuer de l'argent ».

Pour les trouver : se mettre à la place de chaque acteur (comment et **pourquoi** il utilise le système), éviter les redondances, garder un bon niveau d'abstraction. **L'ordre dans le temps n'est pas représenté.**

## Relations

| Entre | Relation | Lecture |
|---|---|---|
| Acteur – Acteur | **généralisation** (la seule possible) | l'acteur spécialisé a accès à tous les CU de l'acteur général (pas l'inverse) |
| Acteur – CU | **association** (avec multiplicité possible : `*`, `n`, `n..m`) | chemin de communication |
| CU – CU | **généralisation** | « B est une sorte de A » |
| CU – CU | **`<<include>>`** : partie **obligatoire** | « A inclut B » (flèche de A vers B) |
| CU – CU | **`<<extend>>`** : partie **optionnelle**, souvent sous condition, à un **point d'extension** | « B étend A » (flèche de B vers A) |

> **Attention** : on utilise `include` pour **factoriser** une partie commune ou **décomposer** un cas complexe. Le sens des flèches `include` et `extend` est **opposé**. Un CU qui n'est relié à aucun acteur est un **CU interne**.

## Description textuelle d'un CU

Tous les CU doivent être **décrits par écrit**. Trois parties :

1. **Identification** : nom, résumé, acteurs (principaux et secondaires), dates, responsables, version.
2. **Séquencement** :
   - **préconditions** (état du système avant) ;
   - **scénario nominal** : événement déclencheur, puis échanges acteur ↔ système (« appel du cas X » pour un include) ;
   - **scénarios alternatifs** (avec leur condition ; ils reviennent au nominal) ;
   - **scénarios d'exception** (erreurs : panne réseau, etc. ; ils terminent le cas) ;
   - **postconditions** (état du système après).
3. **Rubriques optionnelles** : exigences **non fonctionnelles** (sécurité, IHM…).

> **À retenir** : **modèle des besoins = DCU + descriptions textuelles**. L'ensemble des CU doit couvrir **toutes** les exigences fonctionnelles.
