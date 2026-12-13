---
title: Chapitre 5 · Patrons de conception (Design Patterns)
chapter: Cours/Chapitre 5 [Patrons de Conception].pdf
---
## Le modèle MVC

**Modèle-Vue-Contrôleur** (1978) est un motif d'**architecture** pour les interfaces graphiques, très utilisé sur le web (Spring, Symfony, Laravel, Django, ASP.NET MVC…).

| Module | Responsabilité |
|---|---|
| **Modèle** | les **données** à afficher |
| **Vue** | la **présentation** de l'interface |
| **Contrôleur** | la logique des **actions de l'utilisateur** |

Il repose sur des patrons de conception élémentaires. Variantes : **MVP**, **MVVM**.

## Qu'est-ce qu'un patron de conception ?

Une **solution générale, nommée**, à un **problème récurrent** de conception orientée objet. C'est aussi une bonne pratique : **modularité**, **faible couplage**, **réutilisabilité**. Le livre de référence est celui du **Gang of Four (GoF)** : Gamma, Helm, Johnson et Vlissides, 1995.

- La solution peut être **adaptée** aux besoins du logiciel.

> **Attention** : **forcer** un patron est une mauvaise pratique. Les patrons peuvent aussi **augmenter la complexité** du code : il faut peser avantages et inconvénients.

## Les 23 patrons du GoF

| Catégorie | Rôle | Patrons |
|---|---|---|
| **Créationnels (5)** | abstraire l'**instanciation** : créer sans dépendre des classes concrètes | Singleton, Fabrique, Fabrique abstraite, Monteur, Prototype |
| **Structuraux (7)** | **composer** classes et objets en structures plus grandes | Adaptateur, Composite, Pont, Décorateur, Façade, Poids-mouche, Proxy |
| **Comportementaux (11)** | **communication** et interaction entre objets | Observateur, Stratégie, Visiteur, Chaîne de responsabilité, Commande, Interpréteur, Itérateur, Médiateur, Mémento, État, Patron de méthode |

## Structuraux

### Composite

**But** : manipuler **un ensemble d'objets comme un seul**, dans une **structure arborescente** (hiérarchie composant/composé). Le client traite **de la même façon** les feuilles et les nœuds.

| Participant | Rôle |
|---|---|
| **Composant** (interface ou classe abstraite) | interface commune, par exemple `operation()` |
| **Feuille** | objet simple, **sans enfants** : fait le travail directement |
| **Composite** | stocke ses enfants (`add`, `remove`, `getComposant`) et **transmet** l'opération à chacun |
| **Client** | ne manipule que l'interface Composant |

```
interface Composant { void operation(); }
class Feuille implements Composant { public void operation() { ... } }
class Composite implements Composant {
  protected ArrayList<Composant> tab = new ArrayList<>();
  public void operation() { for (Composant c : tab) c.operation(); }
  public void add(Composant c) { tab.add(c); }
  public void remove(Composant c) { tab.remove(c); }
}
```

Exemples du cours : **fichiers / dossiers** (`display()` d'un dossier affiche tout son contenu), **camion semi-remorque** (poids total = tracteur + remorque), **objets graphiques** (`Picture` contient `Rectangle`, `Line`, `Text`).

- **Avantages** : on compose des objets de plus en plus complexes ; le client accepte un composite là où il attend un objet simple ; on ajoute de nouveaux types **sans modifier le client**.

### Adaptateur (Adapter, Wrapper)

**But** : **convertir l'interface** d'une classe existante en l'interface **attendue par le client**, pour faire collaborer des classes incompatibles. Motivé par la **réutilisation** de code.

- **Cible** (`IAdaptateur`) : l'interface que le client utilise ;
- **Adapté** : la classe existante à adapter ;
- **Adaptateur** : traduit les appels de la cible vers l'adapté.
- Deux variantes : **par classe** (héritage) ou **par objet** (composition).

Exemple du cours : `Forme` attend `afficher()`, mais la classe existante `CercleXX` offre `afficherCercle()`. On crée `Cercle`, dérivé de `Forme`, qui **encapsule** un `CercleXX` :

```
class Cercle extends Forme {
  private CercleXX pcx = new CercleXX();
  public void afficher() { pcx.afficherCercle(); }
}
```

Utile surtout pour **garder le polymorphisme** sans réécrire ni modifier le code existant.

## Créationnels

### Fabrique (Factory Method)

**Problème** : une classe qui fait `new` sur tous les produits concrets est **fortement couplée** à eux, et ce code doit changer à chaque nouveau produit (et risque d'être dupliqué).

**Solution** : le **Créateur** (abstrait) déclare une méthode abstraite `creerProduit()`. Chaque **Créateur concret** l'implémente et choisit quel produit instancier. Tous les produits implémentent une **interface Produit** commune.

```
abstract class ABFab { public abstract P creer(String s); }
class Fab extends ABFab {
  public P creer(String s) {
    if (s.equals("P1")) return new P1();
    if (s.equals("P2")) return new P2();
    return null;
  }
}
// Client : ABFab a = new Fab(); P b = a.creer("P1"); b.afficher();
```

À utiliser pour **découpler le client des classes concrètes**, ou quand on ne les connaît pas toutes à l'avance.

### Fabrique abstraite (Abstract Factory, Kit)

**But** : une interface pour créer des **familles d'objets liés** sans connaître leurs classes réelles : on **fabrique des fabriques**. `ABFab` déclare `CreateProductA()` et `CreateProductB()` ; `Fab1` crée la famille 1 (`P1A`, `P1B`), `Fab2` la famille 2 (`P2A`, `P2B`).

- **Avantages** : isole les classes concrètes, **change de famille facilement**, garantit la **cohérence** entre produits.
- **Inconvénient** : ajouter un **nouveau type de produit** est difficile (toutes les fabriques changent).

> **À retenir** : **Fabrique** = créer **des produits**. **Fabrique abstraite** = créer **des familles de produits** (des fabriques).

### Singleton

**But** : une classe qui n'a **qu'une seule instance**, accessible partout (exemple : un objet `Database`). Une variable globale n'est pas assez souple.

1. **Constructeur privé** (personne ne peut faire `new`) ;
2. **Attribut statique privé** qui garde l'instance unique ;
3. **Méthode statique publique** `getInstance()` qui la crée au premier appel puis la renvoie.

```
class Singleton {
  private static Singleton uniqueInstance;
  private Singleton() {}
  public static Singleton getInstance() {
    if (uniqueInstance == null) uniqueInstance = new Singleton();
    return uniqueInstance;
  }
}
// Singleton.getInstance() == Singleton.getInstance()  → true
```

## Comportementaux

### Stratégie (Strategy)

**But** : **changer d'algorithme à l'exécution**, indépendamment du client, sans cascade de `if/else`. Chaque variante de l'algorithme est **encapsulée dans une classe** qui implémente une interface commune. Le contexte garde une référence vers la stratégie et la change avec un setter.

Exemple du cours : `Humain` a un `Comportement` (`Calme`, `Bavard`, `Agressif`) ; `bonjour()` appelle `c.reaction()` ; `setComportement(new Bavard())` change la réaction.

### Observateur (Observer)

**But** : une dépendance **un-à-plusieurs** : quand l'objet observé change d'état, **tous ses dépendants sont prévenus** et mis à jour.

1. Une interface **Observable** (le sujet) avec `ajouterObservateur()`, `supprimerObservateur()` et `notifierObservateurs()` ;
2. Une interface **Observateur** avec une méthode `actualiser()` / `notifier()` ;
3. L'observable garde la **liste** de ses abonnés et appelle leur méthode **à chaque changement**.

Exemple du cours (ascenseur) : `CapteurLaser` (observable) prévient la `Cabine` et le `Moteur` (observateurs) dès qu'il détecte une variation. Après `supprimerObservateur(moteur)`, seule la cabine est notifiée.

> **À retenir** : MVC s'appuie sur l'**Observateur** (la vue observe le modèle) et sur la **Stratégie** (le contrôleur est une stratégie de la vue).
