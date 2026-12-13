---
title: Chapitre 4 · Ergonomie des IHM
chapter: Cours/Chapitre 4 [Ergonomie des IHM].pdf
---
Ce chapitre est un **recueil de règles pratiques**. Les chiffres (tailles, nombres, délais) tombent souvent à l'examen : ils sont regroupés à la fin.

## I. Apparence des fenêtres

### Densité et disposition

- **Trop dense** → plus d'**erreurs** et un **temps d'accès** plus long. Mais trop de fenêtres **gêne la vue d'ensemble**.
- Regrouper les données **en rubriques**, ordonnées selon : 1) la **fréquence d'utilisation**, 2) l'**ordre d'utilisation** dans la tâche, 3) l'**importance** (obligatoire / optionnel). Le plus important **en haut**.
- Si l'utilisateur part d'un **formulaire papier**, reproduire sa structure.
- **Aligner verticalement** champs et libellés ; un **libellé** pour chaque donnée et chaque groupe ; séparer les catégories par des **espaces** ou des **boîtes de groupe** (en-tête **au-dessus**) ; **pas de boîte de groupe autour des boutons**.

### Listes, tableaux et textes

- Un **titre** pour chaque liste ou tableau. Texte aligné **à gauche**, nombres **à droite**, **pas de centrage**. Ordre : habitudes de l'utilisateur, sinon alphabétique ou numérique.
- **Vocabulaire du métier** de l'utilisateur, termes **explicites**, formes **affirmatives**, **unités** indiquées, **pas d'abréviations** (ou seulement les plus connues).
- **Homogénéité** : un même objet ou une même action porte **toujours le même libellé**.
- Texte trop long : garder le **début**, mettre `…`, puis la **fin**.

### Éléments graphiques

- **Typographie** : taille entre **8 et 16 points** ; **éviter l'italique** ; **3 polices au plus** ; **une seule police par champ** ; un codage (gras, couleur…) pour les mots-clés, liens, champs obligatoires.
- **Couleurs** :
  - associations **à éviter** : rouge/bleu, jaune/violet, jaune/vert ;
  - fond : **gris pâle ou bleu foncé** (pas de rouge, jaune et dérivés) ; pas de couleurs pâles pour un texte à lire ;
  - conventions : **vert** = tout va bien, **jaune/orange** = attention, **rouge** = alerte, danger ;
  - **5 ou 6 couleurs au plus** par fenêtre (et par application) ; mêmes codes couleur partout.
- **Icônes** : identifier une information ou représenter une action (loupe → *Rechercher*). Représentatives, **doublées d'un libellé** par prudence, **toujours la même** pour la même chose.
- **Onglets** : remplacent une suite de boîtes de dialogue ; **une seule rangée** ; libellés centrés sur une ligne. Onglets **liés** → OK / Annuler **en dehors** ; onglets **indépendants** → OK / Annuler **sur chaque onglet**.

## II. Navigation

| Conversation | Qui pilote ? | Exemple |
|---|---|---|
| **Libre** | l'utilisateur, grande liberté | gestion de stock |
| **Guidée** | l'application impose la procédure | examen en ligne, contexte de productivité |

Compromis entre **tout afficher** et rester **lisible**. Profondeur limitée à **3 niveaux** de fenêtres, au-delà l'utilisateur se perd.

## III. Saisie

### Au clavier

- **Valeur par défaut** chaque fois que possible : la **plus probable** ou la **dernière saisie** dans ce contexte.
- **Champs obligatoires** distingués, par ordre de préférence : libellé **en gras**, **astérisque** ou triangle de couleur, fond coloré discret, encadrement gras.
- **Aucune création, modification ou suppression sans validation explicite** de l'utilisateur.
- **Retour immédiat** à chaque caractère (affichage, `*` pour un mot de passe, bip pour un caractère interdit).
- Erreurs de **format** : détectées **pendant la saisie** ou avant de passer au champ suivant. Erreurs **fonctionnelles** : signalées **après validation**.
- Clic sur **Annuler** dans une fenêtre avec erreurs : **fermer sans message d'erreur**.

### Par sélection

| Contrôle | Usage | Règles |
|---|---|---|
| **Boutons d'option** (radio) | choix **exclusifs** | au moins 2 options, **toujours une valeur par défaut** (ajouter « Aucun » si besoin), dans une boîte de groupe, libellé **à droite** |
| **Cases à cocher** | choix **non exclusifs** | pas pour des choix **fonctionnellement importants** (sauvegarde), boîte de groupe, libellé à droite, grisées si inutilisables |
| **Listes** | suite d'éléments, sélection simple ou multiple | désélection **aussi simple** que la sélection, mise en évidence immédiate, **la sélection ne déclenche jamais d'action** |

## IV. Actions : menus et boutons

### Règles générales

- **Libellés** : **verbe à l'infinitif**, **initiale en capitale** (« Valider »), courts, **sans synonymes** (pas « Valider », « OK » et « Appliquer » pour la même action). Si l'action ouvre une étape de dialogue de plus : **`…`** (« Confirmer… »).
- **Raccourcis** : même comportement qu'au clic (même confirmation) ; **bip** si l'action est indisponible. Standards : Ctrl+C / X / V / Z / O / P / S, **F1** aide, **Alt+F4** fermer, Shift+F1 aide contextuelle.
- **Actions indisponibles** : **grisées** si cela dépend du contexte ; **masquées** si elles ne sont **jamais** accessibles. Action interdite → **signal sonore** (+ message si l'utilisateur peut y remédier).
- **Retour arrière** : pouvoir revenir à l'état précédent (en gardant la sélection). Avant une **destruction de données** : **prévenir** des conséquences et demander une **confirmation explicite**.
- **Action par défaut** : bouton encadré en sombre ; touche **Entrée** = action par défaut (ou celle de l'objet sous le curseur) ; inactive si la fenêtre est iconisée. Les **boutons** sont réservés aux actions **fréquentes** non déjà dans un menu.

### Menus

| Élément | Règle |
|---|---|
| **Barre de menus** | **2 à 10** menus, chacun avec un raccourci ; **un seul mot** ; ouvre un menu déroulant (**jamais une action directe**) ; menu jamais accessible → non affiché |
| **Option de menu** | **4 mots au plus** ; `…` seulement si des **informations supplémentaires** sont demandées |
| **Menu déroulant** | **2 à 10** options ; **2 niveaux** au plus (déroulant + cascade) ; groupes séparés par des **lignes** ; **puce ronde** pour un choix exclusif, **coche** pour actif / inactif |
| **Menu contextuel** | à côté de l'objet **sans le couvrir** ; disparaît après un choix, un clic ailleurs ou **Échap** |
| **Barre d'outils** | icônes explicites ; curseur à la forme de l'outil, « stationnement interdit » hors zone, flèche sur la barre |

### Boutons de commande

- **Rectangles** de taille raisonnable ; `…` s'ils ouvrent une boîte de dialogue ; groupés par fonction.
- Boutons de la fenêtre **en bas** ou **verticalement à droite**, disposition **identique** dans toute l'application, **toujours visibles**.
- Ordre de gauche à droite : **OK, Annuler, Aide**. Les boutons propres à un élément vont **à côté** de lui. Pas de boîte de groupe autour.
- **Bouton par défaut** = le **plus probable** (ou le **moins dangereux**). **Échap** = Annuler, **Entrée** = objet sélectionné.

## V. Actions du système

### Messages

Une boîte de message contient : **barre de titre** (origine), **icône** (type), **texte**, **boutons** adaptés. Mots du domaine de l'utilisateur ; préférer des **verbes d'action** à « Oui / Non ».

| Type | Quand ? | Boutons | Particularité |
|---|---|---|---|
| **Information** | résultat d'une action **sans risque** | **OK** seulement | peut être recouverte |
| **Avertissement** | action **potentiellement dangereuse**, signalée à l'avance | continuer / annuler | éventuellement un bip |
| **Confirmation** | **obligatoire** pour une opération **irréversible** ; toujours une **question** | **Arrêter / Continuer** (Oui / Non à éviter) | **ne peut pas être recouverte**, réponse obligatoire |
| **Arrêt (bloquant)** | action **irréalisable** dans le contexte | **OK** seulement | |

### Curseur, temps de réponse, son, confidentialité

- **Curseur** : change de forme pour une attente **> 1 s** ; **sablier** quand plus rien ne peut être lancé ; seulement dans la fenêtre active. Formes : flèche, barre verticale (texte), sablier, loupe.
- **Temps de réponse** :

| Délai | Ressenti |
|---|---|
| **0,1 s** | au-delà, la réaction ne paraît plus **instantanée** |
| **1 s** | au-delà, l'utilisateur sent qu'il **ne contrôle plus** |
| **10 s** | au-delà, il **n'est plus attentif** → indicateur de progression obligatoire |

- **Indicateur de progression** pour les attentes **> 6 s** : dire **pourquoi** on attend ; **Annuler / Arrêter** doit vraiment interrompre et rendre la main.
- **Signal sonore** : avec modération, **désactivable**, toujours la même signification, **couplé à une information visuelle**. Pour une action interdite, un avertissement, ou la fin d'une longue tâche.
- **Confidentialité** : l'utilisateur **choisit et change** son mot de passe ; mot de passe **masqué** (`*`) ; **nombre de tentatives limité** ; **verrouillage** après une période d'inactivité.

## Les chiffres à retenir

| Règle | Valeur |
|---|---|
| Taille des caractères | **8 à 16 points** |
| Polices différentes | **3 au plus** |
| Couleurs par fenêtre | **5 ou 6 au plus** |
| Profondeur de l'application | **3 niveaux** |
| Rangées d'onglets | **1** |
| Menus dans la barre / options par menu | **2 à 10** |
| Niveaux de menus | **2** (déroulant + cascade) |
| Mots par option de menu | **4 au plus** |
| Changer le curseur | attente **> 1 s** |
| Indicateur de progression | attente **> 6 s** |
| Seuils de réponse | **0,1 s / 1 s / 10 s** |
