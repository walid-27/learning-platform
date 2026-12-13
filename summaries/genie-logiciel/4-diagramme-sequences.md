---
title: Chapitre 4-1 · Diagramme de séquences (DS)
chapter: Cours/Chapitre 4-1 [DS].pdf
---
## Rôle du diagramme de séquences

Trois diagrammes, trois questions :

| Diagramme | Question | Nature |
|---|---|---|
| Cas d'utilisation | **À quoi** sert le système ? | fonctionnel |
| Classes | **Qui** est à l'œuvre ? | structurel (statique) |
| Séquences | **Comment** les éléments interagissent **dans le temps** ? | comportemental (dynamique), diagramme d'**interaction** |

Les objets interagissent en **s'échangeant des messages**, les acteurs passent par l'**IHM**. En général, **un cas d'utilisation donne un diagramme de séquences** (fiche descriptive → séquencement → DS).

## Éléments de base

Le diagramme est dessiné dans un grand cadre avec son nom en haut à gauche (`sd Nom`).

1. **Acteurs** ;
2. **Objets** : même notation qu'au diagramme d'objets (`nom : Classe`) ;
3. **Ligne de vie** : trait pointillé vertical, **axe du temps de haut en bas**, de la création à la destruction de l'objet. Une **croix X** la termine quand l'objet est détruit ;
4. **Zone (bande) d'activité** : rectangle sur la ligne de vie, quand l'objet **exécute une méthode** ;
5. **Messages** : flèches entre lignes de vie, dans l'**ordre chronologique** (de haut en bas).

## Types de messages

| Message | Notation | Sens |
|---|---|---|
| **Synchrone** | flèche pleine, pointe **pleine** | appel de méthode : l'expéditeur **reste bloqué** jusqu'à la fin |
| **Retour** | **pointillés** | reprise du contrôle par l'émetteur (souvent omis) |
| **Asynchrone** | pointe **ouverte** | **ne bloque pas** : signal, événement, multi-thread |
| **Trouvé** | part d'un **rond noir** | émetteur **inconnu** ou sans importance |
| **Perdu** | arrive sur un **rond noir** | récepteur **inconnu** |
| **Réflexif** | boucle vers soi-même | l'objet appelle une de **ses** méthodes (bande d'activation dédoublée) |
| **Création** | `<<create>>`, vers la **tête** de la ligne de vie | appel du constructeur (pointillé en UML 2) |
| **Destruction** | `<<destroy>>`, suivi d'une **X** | appel du destructeur |

> **Attention** : un message synchrone reçu par B correspond à une **méthode de la classe de B** (le récepteur), pas de l'émetteur. Les messages **asynchrones** correspondent à des **signaux** : classes stéréotypées `<<signal>>` dont les attributs sont les paramètres.

### Du diagramme au code

Si `b` reçoit `message1(p)` puis appelle `message2()` et `message3(p)` sur `c` :

```
class B {
  C c;
  void message1(Type p) { c.message2(); c.message3(p); }
}
class C {
  void message2() { ... }
  void message3(Type p) { ... }
}
```

B a donc une **association** (navigable) vers C dans le diagramme de classes. La flèche du DCL est une association, **pas** un message.

## Fragments combinés

Un **fragment** (cadre avec un opérateur en haut à gauche) découpe une interaction complexe. Les fragments peuvent s'imbriquer, et les conditions de garde s'écrivent **entre crochets**.

| Opérateur | Équivalent | Rôle |
|---|---|---|
| `opt` | `if` sans `else` | exécuté seulement si la garde est vraie |
| `alt` | `if / else`, `switch` | zones séparées par des **pointillés**, une seule s'exécute, `[else]` possible |
| `loop` | boucle | répète tant que la garde est vraie |
| `par` | parallélisme | séquences entrelacées (temps réel) |
| `break` | sortie | si exécuté, **le reste est abandonné** |
| `critical` | section critique | messages **non entrelacés** avec d'autres |
| `seq` | ordre faible | ordre imposé seulement sur une même ligne de vie |
| `strict` | ordre strict | les fragments dans l'ordre donné |
| `consider` / `ignore` | filtre | messages pris en compte / ignorés |
| `assert` | validité | les **seules** séquences valides |
| `neg` | interdit | séquence qui **ne doit pas** se produire |
| `ref` | réutilisation | renvoie à un autre DS (ex. `ref Authentification`) |

## Polymorphisme

Un diagramme montre le message polymorphe envoyé à la **super-classe abstraite** (ou à l'interface), puis **un diagramme par cas concret**, chacun commençant par un **message trouvé**.

## Deux niveaux de représentation

- **Niveau 1, analyse (DS système / fonctionnel)** : interactions **acteur(s) ↔ système** (vu comme une boîte noire) pour un cas d'utilisation.
- **Niveau 2, conception (DS technique)** : interactions **acteur ↔ IHM ↔ objets** du système.

> **À retenir** : pour chaque cas d'utilisation, un ou plusieurs **scénarios** (nominal, alternatifs) sont détaillés, chacun par un diagramme de séquences.
