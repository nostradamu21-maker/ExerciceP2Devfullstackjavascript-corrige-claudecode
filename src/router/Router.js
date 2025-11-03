/**
 * Router - Système de routing côté client
 *
 * Responsabilités :
 * - Gérer la navigation avec l'History API
 * - Enregistrer et matcher les routes
 * - Extraire les paramètres des URLs dynamiques
 * - Gérer le bouton retour du navigateur
 */

class Router {
  constructor() {
    this.routes = [];
    this.notFoundCallback = null;
    this.init();
  }

  /**
   * Initialise le router (écoute les événements de navigation)
   */
  init() {
    // Écoute le bouton retour du navigateur
    window.addEventListener('popstate', () => {
      this.handleRoute();
    });

    // Écoute les clics sur les liens pour intercepter la navigation
    document.addEventListener('click', (e) => {
      // Si c'est un lien avec attribut data-link
      if (e.target.matches('[data-link]')) {
        e.preventDefault();
        const path = e.target.getAttribute('href');
        this.navigate(path);
      }
    });
  }

  /**
   * Enregistre une nouvelle route
   * @param {string} path - Chemin de la route (peut contenir :param pour paramètres dynamiques)
   * @param {Function} callback - Fonction à appeler quand la route matche
   */
  addRoute(path, callback) {
    this.routes.push({ path, callback });
  }

  /**
   * Définit le callback pour les routes non trouvées (404)
   * @param {Function} callback - Fonction à appeler pour les 404
   */
  setNotFoundCallback(callback) {
    this.notFoundCallback = callback;
  }

  /**
   * Navigue vers un chemin
   * @param {string} path - Chemin de destination
   */
  navigate(path) {
    history.pushState(null, null, path);
    this.handleRoute();
  }

  /**
   * Matche le chemin actuel avec les routes enregistrées
   */
  handleRoute() {
    const path = window.location.pathname;

    // Cherche une route qui matche
    for (const route of this.routes) {
      const params = this.matchRoute(route.path, path);

      if (params !== null) {
        // Route trouvée, on appelle le callback avec les paramètres
        route.callback(params);
        return;
      }
    }

    // Aucune route ne matche, on appelle le callback 404
    if (this.notFoundCallback) {
      this.notFoundCallback();
    }
  }

  /**
   * Vérifie si un chemin matche une route et extrait les paramètres
   * @param {string} routePath - Chemin de la route (avec :param)
   * @param {string} actualPath - Chemin réel à matcher
   * @returns {Object|null} Paramètres extraits ou null si pas de match
   */
  matchRoute(routePath, actualPath) {
    // Gestion des routes exactes
    if (routePath === actualPath) {
      return {};
    }

    // Gestion des routes avec paramètres (:param)
    const routeParts = routePath.split('/').filter(p => p);
    const actualParts = actualPath.split('/').filter(p => p);

    // Nombre de segments différent = pas de match
    if (routeParts.length !== actualParts.length) {
      return null;
    }

    const params = {};

    // Vérifie chaque segment
    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      const actualPart = actualParts[i];

      // Segment avec paramètre (:param)
      if (routePart.startsWith(':')) {
        const paramName = routePart.slice(1); // Enlève le ':'
        params[paramName] = actualPart;
      }
      // Segment fixe qui ne matche pas
      else if (routePart !== actualPart) {
        return null;
      }
    }

    return params;
  }

  /**
   * Retourne le chemin actuel
   * @returns {string}
   */
  getCurrentPath() {
    return window.location.pathname;
  }
}

// Export d'une instance unique
export default new Router();
