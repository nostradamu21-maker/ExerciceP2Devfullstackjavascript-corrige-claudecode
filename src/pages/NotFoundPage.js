/**
 * NotFoundPage - Page d'erreur 404
 *
 * Responsabilités :
 * - Afficher un message d'erreur convivial
 * - Proposer un retour au dashboard
 */

import router from '../router/Router.js';

export class NotFoundPage {
  constructor() {
    this.container = document.getElementById('app');
  }

  /**
   * Rend la page 404
   */
  render() {
    // Nettoie le contenu
    this.container.innerHTML = '';

    const errorContainer = document.createElement('div');
    errorContainer.className = 'error-container';
    errorContainer.style.textAlign = 'center';
    errorContainer.style.padding = '4rem 2rem';

    // Titre d'erreur
    const errorTitle = document.createElement('h2');
    errorTitle.textContent = '404 - Page non trouvée';
    errorTitle.style.color = '#667eea';
    errorTitle.style.fontSize = '2.5rem';
    errorTitle.style.marginBottom = '1rem';

    // Message d'erreur
    const errorMessage = document.createElement('p');
    errorMessage.textContent = 'La page que vous recherchez n\'existe pas ou a été déplacée.';
    errorMessage.style.fontSize = '1.2rem';
    errorMessage.style.color = '#666';
    errorMessage.style.marginBottom = '2rem';

    // Bouton retour
    const backButton = document.createElement('button');
    backButton.className = 'back-button';
    backButton.textContent = '← Retour au dashboard';
    backButton.style.fontSize = '1rem';
    backButton.style.padding = '1rem 2rem';
    backButton.addEventListener('click', () => {
      router.navigate('/');
    });

    errorContainer.appendChild(errorTitle);
    errorContainer.appendChild(errorMessage);
    errorContainer.appendChild(backButton);

    this.container.appendChild(errorContainer);
  }

  /**
   * Nettoie la page
   */
  cleanup() {
    // Rien à nettoyer pour cette page
  }
}
