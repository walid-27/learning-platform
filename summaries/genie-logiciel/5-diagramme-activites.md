---
title: Chapitre 4-2 · Diagramme d'activités (DA)
chapter: Cours/Chapitre 4-2 [DA].pdf
---
## Définition

Un diagramme d'activités représente les **activités séquentielles et parallèles** d'un processus. C'est un diagramme **comportemental (dynamique)**. Il sert à modéliser :

- des **processus métier** ;
- des enchaînements d'activités (**workflows**) dans un cas d'utilisation ou entre plusieurs ;
- des **flots de données** ;
- des **algorithmes** complexes.

Il est bien adapté quand le **diagramme de classes n'est pas encore stabilisé**.

## Notation

| Élément | Symbole | Rôle |
|---|---|---|
| **Point initial** | rond noir plein | **un seul** par diagramme |
| **Point final** | rond noir **cerclé** | **un ou plusieurs** (comme plusieurs `return`) |
| **Action / activité** | rectangle arrondi | fait quelque chose |
| **Transition** | flèche | se déclenche **à la fin** de l'activité |
| **Décision / fusion** | **losange** | alternative (`if`, `switch`), gardes `[condition]` |
| **Débranchement (fork)** | barre épaisse, 1 entrée → n sorties | lance des activités **en parallèle** |
| **Jointure (join)** | barre épaisse, n entrées → 1 sortie | attend que **toutes** les branches soient finies |
| **Nœud d'objet** | rectangle | donnée produite ou utilisée (flot d'objets) |
| **Partition (swimlane)** | couloir | **qui** est responsable des activités |

## Synchronisation

- **Débranchement** = synchronisation **disjonctive** : une transition entrante, plusieurs sortantes, les activités suivantes s'exécutent **en parallèle**.
- **Jointure** = synchronisation **conjonctive** : la suite n'a lieu que lorsque **tous** les flots entrants sont arrivés.

> **Attention** : une barre n'a **pas de sens** avec 1 entrée et 1 sortie, ni avec plusieurs entrées **et** plusieurs sorties. Pour des cas que la barre ne sait pas exprimer (délai maximal, `A1 || (A2 && A3)`…), on ajoute une **note**.

## Activités et transitions

- Une activité n'a **aucune contrainte** sur son nombre de transitions entrantes ou sortantes. Mais avec plusieurs sorties, on ne sait pas si elles sont **parallèles**, **séquentielles** ou **conditionnelles** : il faut l'expliciter (barre, enchaînement ou losange).
- Une transition peut porter une **condition de garde** `[…]` qui doit être vraie pour qu'elle ait lieu.
- **Itération** : un losange dont une branche revient en arrière.

## Partitions (swimlanes)

Elles montrent **qui ou quoi** exécute chaque activité. On découpe selon :

- les **lieux ou services** (service client, comptabilité, facturation…) ;
- les **personnes** responsables (client, caissier, gérant…) ;
- les **entités logiques** du système (réseau, base de données, système de paiement…) ;
- ou un **mélange** des trois.

Exemple du cours, *Commander un produit* : partitions **Client** (commande et paie), **Caisse** (encaisse), **Vente** (traite et facture), **Entrepôt** (sort les articles et expédie).

## Méthode de construction

1. Fixer la **portée** : un cas d'utilisation, une partie, un workflow de plusieurs CU, ou une méthode ?
2. Ajouter le **départ** et la (les) **terminaison(s)**.
3. Ajouter les **activités** : une par CU principal, par processus principal ou par grande étape de la méthode.
4. Ajouter les **transitions**, les **décisions**, les **synchronisations** et les **itérations**.
5. Identifier les **swimlanes** et y répartir les activités.

> **À retenir** : DS = **qui envoie quoi à qui, dans le temps** (objets). DA = **enchaînement des activités** d'un processus (flux, parallélisme, responsabilités).
