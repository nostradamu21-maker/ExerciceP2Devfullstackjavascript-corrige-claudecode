# Architecture de l'application TéléSport

## 📋 Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Structure des dossiers](#structure-des-dossiers)
3. [Architecture modulaire](#architecture-modulaire)
4. [Design patterns utilisés](#design-patterns-utilisés)
5. [Flux de données](#flux-de-données)
6. [Gestion de l'état](#gestion-de-létat)
7. [Routing](#routing)
8. [Choix techniques](#choix-techniques)
9. [Évolutions futures](#évolutions-futures)

---

## Vue d'ensemble

L'application TéléSport est une application web interactive (SPA - Single Page Application) construite en JavaScript vanilla (ES6+) sans framework. Elle permet de visualiser les statistiques des médailles olympiques par pays.

### Principes architecturaux

- **Modularité** : Chaque module a une responsabilité unique et bien définie
- **Séparation des responsabilités** : Logique métier, présentation et données sont séparées
- **Réutilisabilité** : Les composants sont conçus pour être réutilisés
- **Maintenabilité** : Code clair, documenté et facile à modifier
- **Évolutivité** : Architecture prête pour l'intégration d'une API back-end

---

## Structure des dossiers

```
telesport-olympiques/
├── src/
│   ├── components/              # Composants réutilisables
│   │   ├── CountryCard.js      # Carte pays pour le dashboard
│   │   ├── StatCard.js         # Carte de statistique
│   │   └── ParticipationsTable.js  # Tableau des participations
│   ├── pages/                   # Pages de l'application
│   │   ├── DashboardPage.js    # Page d'accueil
│   │   ├── CountryDetailPage.js # Page de détail d'un pays
│   │   └── NotFoundPage.js     # Page d'erreur 404
│   ├── services/                # Services métier
│   │   ├── DataService.js      # Gestion des données
│   │   └── ChartService.js     # Gestion des graphiques
│   ├── models/                  # Modèles de données
│   │   └── Country.js          # Modèle Country
│   ├── router/                  # Système de routing
│   │   └── Router.js           # Router avec History API
│   └── app.js                   # Point d'entrée de l'application
├── olympic-data.json            # Données mockées
├── index.html                   # Page HTML principale
├── styles.css                   # Styles CSS
└── README.md                    # Documentation utilisateur
```

### Rôle de chaque dossier

#### `src/components/`
Contient les composants réutilisables de l'interface. Chaque composant est une classe qui génère un élément DOM autonome.

- **CountryCard** : Carte cliquable représentant un pays (nom + total médailles)
- **StatCard** : Carte affichant une statistique (titre + valeur)
- **ParticipationsTable** : Tableau des participations d'un pays

#### `src/pages/`
Contient les pages de l'application. Chaque page gère le rendu d'une vue complète.

- **DashboardPage** : Page d'accueil avec graphique circulaire et liste des pays
- **CountryDetailPage** : Page de détail avec statistiques, graphique d'évolution et tableau
- **NotFoundPage** : Page d'erreur 404

#### `src/services/`
Contient les services métier qui gèrent la logique et les interactions avec des ressources externes.

- **DataService** : Charge et fournit les données des pays (Pattern Singleton)
- **ChartService** : Crée et gère les graphiques Chart.js

#### `src/models/`
Contient les modèles de données qui encapsulent la logique métier.

- **Country** : Modèle représentant un pays avec des méthodes calculées

#### `src/router/`
Contient le système de routing pour la navigation client-side.

- **Router** : Gère les routes, la navigation et l'History API

---

## Architecture modulaire

### Modules ES6

L'application utilise les modules ES6 (`import`/`export`) pour organiser le code :

```javascript
// Export dans un module
export class Country { ... }
export default new DataService();

// Import dans un autre module
import { Country } from './models/Country.js';
import dataService from './services/DataService.js';
```

### Avantages

- **Isolation** : Chaque module a son propre scope
- **Dépendances explicites** : Les imports rendent les dépendances claires
- **Chargement optimisé** : Les navigateurs peuvent charger les modules efficacement
- **Réutilisabilité** : Les modules peuvent être importés où nécessaire

---

## Design patterns utilisés

### 1. Singleton Pattern

**Où** : `DataService`, `ChartService`, `Router`

**Pourquoi** : Assure qu'une seule instance existe dans toute l'application.

```javascript
class DataService {
  constructor() {
    if (DataService.instance) {
      return DataService.instance;
    }
    this.countries = [];
    DataService.instance = this;
  }
}

export default new DataService();
```

**Avantages** :
- État partagé cohérent
- Évite les conflits de données
- Point d'accès unique

### 2. Module Pattern

**Où** : Tous les fichiers utilisent des modules ES6

**Pourquoi** : Encapsulation et organisation du code.

**Avantages** :
- Code organisé et maintenable
- Pas de pollution du scope global
- Dépendances explicites

### 3. Component Pattern

**Où** : `CountryCard`, `StatCard`, `ParticipationsTable`

**Pourquoi** : Créer des éléments UI réutilisables.

```javascript
export class CountryCard {
  constructor(country) {
    this.country = country;
  }

  render() {
    const element = document.createElement('div');
    // ...
    return element;
  }
}
```

**Avantages** :
- Réutilisabilité
- Encapsulation de la logique UI
- Facilite les tests

### 4. Model Pattern

**Où** : `Country`

**Pourquoi** : Encapsuler les données et la logique métier.

```javascript
export class Country {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.participations = data.participations;
  }

  getTotalMedals() {
    return this.participations.reduce((total, p) => total + p.medalsCount, 0);
  }
}
```

**Avantages** :
- Logique métier centralisée
- Évite la duplication de code
- Facilite les modifications

---

## Flux de données

### Diagramme du flux

```
┌─────────────────┐
│   olympic-      │
│   data.json     │
└────────┬────────┘
         │
         ↓ fetch()
┌────────────────────┐
│   DataService      │ ← Singleton
│   (Service)        │
└────────┬───────────┘
         │
         ↓ getAllCountries() / getCountryById()
┌────────────────────┐
│   Country Model    │
│   (Logique métier) │
└────────┬───────────┘
         │
         ↓ Instances Country
┌────────────────────┐
│   Pages            │
│   (DashboardPage,  │
│    CountryDetail)  │
└────────┬───────────┘
         │
         ↓ render()
┌────────────────────┐
│   Components       │
│   (CountryCard,    │
│    StatCard, etc.) │
└────────┬───────────┘
         │
         ↓ DOM
┌────────────────────┐
│   Interface        │
│   Utilisateur      │
└────────────────────┘
```

### Étapes détaillées

1. **Chargement** : `App.init()` charge les données via `DataService.loadData()`
2. **Transformation** : Les données JSON sont transformées en instances de `Country`
3. **Rendu** : Les pages utilisent les modèles pour générer l'UI
4. **Interaction** : L'utilisateur interagit → le Router change de page
5. **Mise à jour** : Une nouvelle page est rendue avec les données nécessaires

---

## Gestion de l'état

### État global

- **DataService** : Contient l'état global des données des pays
- **ChartService** : Maintient la référence au graphique actuel
- **Router** : Gère l'état de la navigation

### État local

- **Pages** : Chaque page gère son propre état de rendu
- **Composants** : Les composants reçoivent leurs données en paramètre (props)

### Principe

- Pas de variables globales (pas de pollution du `window`)
- État centralisé dans les services (Singleton)
- Flux de données unidirectionnel : Services → Models → Pages → Components → DOM

---

## Routing

### Système de routing client-side

Le `Router` utilise l'**History API** pour gérer la navigation sans rechargement de page.

### Fonctionnement

```javascript
// Enregistrement des routes
router.addRoute('/', callback);
router.addRoute('/country/:id', callback);

// Navigation
router.navigate('/country/1'); // Change l'URL et appelle le callback

// Gestion du bouton retour
window.addEventListener('popstate', () => router.handleRoute());
```

### Routes définies

| Route | Page | Description |
|-------|------|-------------|
| `/` | DashboardPage | Page d'accueil |
| `/country/:id` | CountryDetailPage | Détail d'un pays |
| Autre | NotFoundPage | Page 404 |

### Extraction des paramètres

Le router extrait automatiquement les paramètres dynamiques :

```javascript
// URL: /country/3
// Route: /country/:id
// Paramètres extraits: { id: "3" }
```

---

## Choix techniques

### 1. JavaScript Vanilla (ES6+) sans framework

**Pourquoi** :
- Comprendre les fondamentaux du langage
- Pas de dépendance externe (sauf Chart.js)
- Performance optimale
- Contrôle total sur le code

**Inconvénients** :
- Plus de code à écrire qu'avec un framework
- Pas de reactivity out-of-the-box

### 2. Modules ES6

**Pourquoi** :
- Standard moderne du JavaScript
- Import/export natif
- Chargement optimisé par le navigateur

**Prérequis** :
- Nécessite un serveur HTTP (pas de `file://`)
- Navigateurs modernes uniquement

### 3. Manipulation DOM manuelle

**Pourquoi** :
- Contrôle fin sur les performances
- Pas de Virtual DOM nécessaire (app simple)
- Apprentissage des API natives

**Alternative** :
- Template literals pour générer du HTML (attention aux risques XSS)
- `createElement()` + `appendChild()` (plus sûr)

### 4. Chart.js pour les graphiques

**Pourquoi** :
- Bibliothèque mature et bien documentée
- Facile à utiliser
- Graphiques responsives out-of-the-box

**Intégration** :
- Chargé via CDN dans le HTML
- Encapsulé dans `ChartService` pour réutilisabilité

### 5. Données mockées (JSON)

**Pourquoi** :
- Simule une API REST
- Facile à remplacer par une vraie API plus tard

**Préparation API** :
- `DataService` est le seul point d'accès aux données
- Facile de remplacer `fetch('olympic-data.json')` par `fetch('https://api.example.com/countries')`

---

## Évolutions futures

### Architecture prête pour :

#### 1. Intégration d'une API REST

```javascript
// Dans DataService
async loadData() {
  const response = await fetch('https://api.telesport.com/countries');
  const data = await response.json();
  this.countries = data;
}
```

#### 2. Gestion d'état plus avancée

- Implémenter l'Observer Pattern pour notifier les changements
- Ajouter un système de store (Redux-like)

#### 3. Tests automatisés

- Tests unitaires pour les services et modèles
- Tests d'intégration pour les pages
- Tests E2E pour les parcours utilisateur

#### 4. Build process

- Bundler (Webpack, Vite) pour optimiser le code
- Minification et tree-shaking
- Support TypeScript

#### 5. Features supplémentaires

- Filtres et recherche
- Tri des pays
- Authentification utilisateur
- Mode sombre/clair
- Internationalisation (i18n)

---

## Conclusion

Cette architecture modulaire offre :

- ✅ **Maintenabilité** : Code clair et bien organisé
- ✅ **Réutilisabilité** : Composants et services réutilisables
- ✅ **Testabilité** : Modules indépendants faciles à tester
- ✅ **Évolutivité** : Prêt pour de nouvelles fonctionnalités
- ✅ **Performance** : Pas de framework lourd, code optimisé

L'application démontre qu'il est possible de construire une SPA moderne et maintenable sans framework, en utilisant uniquement JavaScript ES6+ et les bonnes pratiques d'architecture logicielle.

---

**Version** : 1.0
**Auteur** : Étudiant OpenClassrooms
**Date** : 2025
