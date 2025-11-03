/**
 * App.js - Point d'entrée de l'application TéléSport
 *
 * Responsabilités :
 * - Initialiser l'application
 * - Charger les données
 * - Configurer les routes
 * - Démarrer le router
 */

import dataService from './services/DataService.js';
import router from './router/Router.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { CountryDetailPage } from './pages/CountryDetailPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';

/**
 * Classe principale de l'application
 */
class App {
  constructor() {
    this.currentPage = null;
  }

  /**
   * Initialise l'application
   */
  async init() {
    try {
      // Affiche un message de chargement
      this.showLoadingMessage();

      // Charge les données
      await dataService.loadData();

      // Configure les routes
      this.setupRoutes();

      // Démarre le routing
      router.handleRoute();

    } catch (error) {
      console.error('Erreur lors de l\'initialisation de l\'application:', error);
      this.showErrorMessage('Impossible de charger les données. Veuillez réessayer plus tard.');
    }
  }

  /**
   * Configure les routes de l'application
   */
  setupRoutes() {
    // Route pour le dashboard (page d'accueil)
    router.addRoute('/', () => {
      this.renderPage(DashboardPage);
    });

    // Route pour la page de détail d'un pays
    router.addRoute('/country/:id', (params) => {
      this.renderPage(CountryDetailPage, params.id);
    });

    // Route 404 pour les pages non trouvées
    router.setNotFoundCallback(() => {
      this.renderPage(NotFoundPage);
    });
  }

  /**
   * Rend une page et nettoie la page précédente
   * @param {Class} PageClass - Classe de la page à rendre
   * @param {...any} args - Arguments pour le constructeur de la page
   */
  renderPage(PageClass, ...args) {
    // Nettoie la page précédente
    if (this.currentPage && typeof this.currentPage.cleanup === 'function') {
      this.currentPage.cleanup();
    }

    // Crée et rend la nouvelle page
    this.currentPage = new PageClass(...args);
    this.currentPage.render();
  }

  /**
   * Affiche un message de chargement
   */
  showLoadingMessage() {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="loading" style="text-align: center; padding: 4rem;">Chargement des données...</div>';
  }

  /**
   * Affiche un message d'erreur
   * @param {string} message - Message d'erreur à afficher
   */
  showErrorMessage(message) {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="error" style="text-align: center; padding: 4rem; color: #e74c3c;">
        <h2>Erreur</h2>
        <p>${message}</p>
      </div>
    `;
  }
}

// Initialise l'application quand le DOM est prêt
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
