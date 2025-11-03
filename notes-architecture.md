# Notes d'architecture - Analyse du code existant

## 📋 Analyse initiale

Après avoir lancé l'application et analysé le code source, voici mes observations :

### Fonctionnalités actuelles

✅ **Ce qui fonctionne** :
- Dashboard avec graphique circulaire (Chart.js)
- Liste de 5 pays avec leur total de médailles
- Navigation vers les pages de détail
- Page de détail avec statistiques et graphique d'évolution
- Tableau des participations historiques
- Bouton retour vers le dashboard
- Routing avec History API

### Problèmes identifiés

#### 1. Code monolithique (app.js - 250+ lignes)
- **Problème** : Tout le code est dans un seul fichier
- **Impact** : Difficile à maintenir, tester et faire évoluer
- **Solution** : Découper en modules ES6 (services, pages, composants, router)

#### 2. Variables globales
```javascript
let data = [];
let chart = null;
```
- **Problème** : État global accessible partout
- **Impact** : Risque de bugs, difficile à débugger
- **Solution** : Encapsuler dans des services avec pattern Singleton

#### 3. Code dupliqué
Les calculs de totaux sont répétés plusieurs fois :
```javascript
// Répété dans showDashboard() et showCountryDetail()
let total = 0;
for (let j = 0; j < country.participations.length; j++) {
    total += country.participations[j].medalsCount;
}
```
- **Impact** : Maintenance difficile, risque d'incohérence
- **Solution** : Créer un modèle Country avec méthodes calculées

#### 4. Boucles for à l'ancienne
```javascript
for (let i = 0; i < data.length; i++) {
    const country = data[i];
}
```
- **Problème** : Pas moderne, verbeux
- **Solution** : Utiliser map(), filter(), reduce(), forEach()

#### 5. Manipulation DOM avec innerHTML
```javascript
html += '<div class="country-card" onclick="goToCountry(' + country.id + ')">';
```
- **Problème** : Concaténation de strings, événements inline
- **Impact** : Risque XSS, difficile à maintenir
- **Solution** : Créer des composants avec createElement ou template literals propres

#### 6. Aucune séparation des responsabilités
La fonction `showDashboard()` :
- Génère le HTML
- Calcule les statistiques
- Crée les graphiques
- **Impact** : Impossible à tester, pas réutilisable
- **Solution** : Séparer en services, pages et composants

#### 7. Routing simpliste
```javascript
if (path === '/' || path === '/index.html') {
    // ...
} else if (path.includes('/country/')) {
    // ...
}
```
- **Problème** : Pas extensible, pas de gestion 404
- **Solution** : Créer un Router avec système de routes configurables

#### 8. Gestion d'erreurs minimale
```javascript
.catch(error => {
    console.error('Erreur:', error);
});
```
- **Impact** : Mauvaise UX, difficile à débugger
- **Solution** : Afficher des messages clairs, gérer les cas limites

#### 9. Pas de design patterns
- Aucun pattern reconnu utilisé
- **Solution** : Singleton (services), Module Pattern, Observer (optionnel)

#### 10. Gestion du graphique problématique
```javascript
if (chart) {
    chart.destroy();
}
```
- Variable globale, destruction manuelle
- **Solution** : Encapsuler dans ChartService

## 🎯 Plan de refactorisation

### Nouvelle architecture proposée

```
src/
├── components/          # Composants réutilisables
│   ├── CountryCard.js   # Carte pays pour le dashboard
│   ├── StatCard.js      # Carte de statistique
│   └── ParticipationsTable.js  # Tableau des participations
├── pages/               # Pages de l'application
│   ├── DashboardPage.js # Page d'accueil
│   ├── CountryDetailPage.js  # Page de détail
│   └── NotFoundPage.js  # Page d'erreur 404
├── services/            # Services métier
│   ├── DataService.js   # Gestion des données (Singleton)
│   └── ChartService.js  # Gestion des graphiques
├── models/              # Modèles de données
│   └── Country.js       # Classe Country avec méthodes calculées
├── router/              # Système de routing
│   └── Router.js        # Router avec History API
└── app.js               # Point d'entrée
```

### Design patterns à utiliser

1. **Singleton Pattern** : DataService (une seule instance)
2. **Module Pattern** : Tous les modules ES6 avec import/export
3. **Class Pattern** : Country, Pages, Composants

### Avantages de la nouvelle architecture

- ✅ Code modulaire et réutilisable
- ✅ Séparation des responsabilités claire
- ✅ Facile à tester (chaque module indépendant)
- ✅ Facile à maintenir et faire évoluer
- ✅ Prêt pour intégration API back-end
- ✅ Respect des bonnes pratiques JavaScript modernes

## 📝 Prochaines étapes

1. Créer la structure de dossiers `src/`
2. Créer DataService avec Singleton Pattern
3. Créer ChartService
4. Créer le modèle Country
5. Créer le Router
6. Créer les pages (Dashboard, CountryDetail, NotFound)
7. Créer les composants réutilisables
8. Refactoriser app.js comme point d'entrée
9. Mettre à jour index.html avec `<script type="module">`
10. Documenter dans ARCHITECTURE.md
