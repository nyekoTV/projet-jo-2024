# WebApp pédagogique — JO Paris 2024

## Présentation du projet

Cette WebApp a été conçue dans le cadre d’un projet pédagogique autour de l’univers des **Jeux Olympiques de Paris 2024**.  
L’objectif était de transformer **4 exercices du premier projet** en **4 sections interactives** intégrées dans une même application web.

Le projet ne se limite pas à une simple suite de pages statiques : chaque exercice a été retravaillé sous forme d’interface visuelle avec interactions, filtres, animations et navigation interne.

---

## Objectifs

Cette WebApp a pour but de :

- proposer une **navigation claire** entre les différents exercices ;
- mettre en valeur les contenus sous une forme **moderne, dynamique et accessible** ;
- montrer l’utilisation conjointe de **HTML, CSS et JavaScript** ;
- structurer un projet web de manière **cohérente, modulaire et maintenable** ;
- répondre à la consigne en transformant chaque exercice en **véritable section interactive**.

---

## Thème visuel

L’identité graphique du projet s’inspire de l’univers des **JO Paris 2024** :

- ambiance sportive et institutionnelle ;
- couleurs contrastées et dynamiques ;
- mise en page claire ;
- interface pensée pour rester lisible sur différents écrans.

Palette utilisée dans le projet :

- **Bleu** : structure, navigation, identité principale
- **Rouge** : accent visuel, dynamisme
- **Doré** : mise en avant, boutons, références à l’univers olympique
- **Blanc / gris clair** : lisibilité et respiration visuelle

---

## Structure du projet

```bash
webapp_sections_jo_paris2024/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── assets/
    └── images/
```

### Rôle des fichiers

- **index.html**  
  Contient toute la structure principale de la WebApp et les 4 sections interactives.

- **css/style.css**  
  Gère l’apparence générale de l’application : mise en page, couleurs, responsive, animations visuelles.

- **js/script.js**  
  Gère les comportements interactifs : filtres, affichage dynamique, scroll reveal, graphiques et mise à jour des contenus.

- **assets/**  
  Dossier prévu pour stocker les images, icônes ou ressources complémentaires.

---

## Description des sections

## 1. Infographie interactive de l’écosystème JO

Cette première section présente les acteurs de l’écosystème olympique sous forme de **cartes interactives**.

### Contenu
On y retrouve plusieurs catégories d’acteurs :

- CIO
- Comité d’organisation
- Athlètes
- Fédérations
- Sponsors
- Spectateurs

### Interactions
- affichage d’informations au **survol**
- mise à jour d’un **panneau de détails au clic**
- navigation entre plusieurs **sous-thèmes**

### Intérêt pédagogique
Cette section montre comment transformer un contenu théorique ou organisationnel en **interface de consultation interactive**.

---

## 2. Dashboard des performances des athlètes

Cette deuxième section transforme un tableau de données en **dashboard interactif**.

### Contenu
Le dashboard affiche plusieurs performances d’athlètes avec :

- épreuve
- compétition
- période
- score

### Interactions
- filtres dynamiques par :
  - épreuve
  - compétition
  - période
- graphique en barres animé
- affichage du détail d’une performance au clic

### Intérêt pédagogique
Cette section montre comment rendre un tableau plus lisible grâce à la **visualisation des données** et à l’**interaction utilisateur**.

---

## 3. Récit immersif — Héritage olympique

Cette troisième section reprend le principe du **scroll storytelling**.

### Contenu
Elle met en scène plusieurs blocs narratifs :

- territoire
- transformation avant / après
- citation
- impact social et écologique

### Interactions
- apparition progressive des contenus au scroll
- transitions visuelles
- organisation en séquences narratives

### Intérêt pédagogique
Cette partie montre comment présenter un texte argumenté de manière plus vivante, plus visuelle et plus engageante.

---

## 4. Rapport sur les innovations technologiques

Cette quatrième section transforme un rapport classique en **page interactive filtrable**.

### Contenu
Différentes catégories d’innovations sont proposées :

- sécurité
- diffusion
- infrastructures
- transport
- data & analyse

### Interactions
- filtrage dynamique par catégorie
- affichage sous forme de cartes
- jauges d’impact
- graphique radar généré en JavaScript avec Canvas

### Intérêt pédagogique
Cette section illustre la transformation d’un rapport textuel en **interface synthétique de consultation et d’analyse**.

---

## Fonctionnalités principales

Le projet inclut plusieurs éléments interactifs :

- navigation par ancres entre sections ;
- filtres dynamiques ;
- cartes interactives ;
- mise à jour de contenu au clic ;
- animations au scroll ;
- visualisations simples en JavaScript ;
- jauges d’impact ;
- radar chart en Canvas.

---

## Choix techniques

Le projet a été réalisé uniquement avec :

- **HTML**
- **CSS**
- **JavaScript**

### Pourquoi ce choix ?
Le but était de produire une application :

- simple à comprendre ;
- sans dépendance externe ;
- facile à ouvrir directement dans un navigateur ;
- adaptée à un rendu étudiant.

### Avantages
- aucune installation nécessaire ;
- structure lisible ;
- code facilement modifiable ;
- bonne base pour une évolution future.

---

## Maintenabilité du projet

L’architecture choisie rend le projet facile à maintenir :

- séparation claire entre structure, style et logique ;
- styles centralisés dans un seul fichier CSS ;
- interactions regroupées dans un seul fichier JS ;
- ajout de nouvelles sections possible sans casser l’existant ;
- code réutilisable pour d’autres projets pédagogiques.

---

## Accessibilité et lisibilité

Une attention particulière a été portée à :

- la clarté des titres ;
- la hiérarchie visuelle ;
- les contrastes ;
- la lisibilité des boutons ;
- la cohérence de la navigation ;
- l’adaptation sur petits écrans.

Le projet pourrait encore être amélioré avec :

- gestion clavier plus poussée ;
- attributs ARIA supplémentaires ;
- meilleure description textuelle des visualisations.

---

## Lancement du projet

Aucune installation n’est requise.

### Étapes
1. Télécharger le dossier du projet
2. Décompresser l’archive si nécessaire
3. Ouvrir le fichier `index.html` dans un navigateur

Le projet fonctionne directement en local.

---

## Pistes d’amélioration

Plusieurs évolutions sont possibles :

- connecter les graphiques à de vraies données ;
- ajouter davantage d’animations ;
- intégrer des images réelles ou pictogrammes ;
- séparer les sections en composants plus fins ;
- améliorer encore le responsive mobile ;
- ajouter un mode sombre ;
- enrichir l’accessibilité.

---

## Bilan

Cette WebApp répond à la consigne en proposant :

- **une section par exercice** ;
- **une vraie interactivité** ;
- **une cohérence visuelle commune** ;
- **une structure technique propre** ;
- **une approche plus dynamique qu’un simple site statique**.

Le projet constitue donc une base crédible, claire et exploitable pour présenter les 4 exercices dans un format web moderne.

---

## Auteur

Projet réalisé dans un cadre pédagogique.  
Nom à compléter selon le rendu demandé.

