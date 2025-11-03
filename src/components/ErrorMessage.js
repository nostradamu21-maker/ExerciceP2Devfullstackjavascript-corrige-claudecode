/**
 * ErrorMessage - Composant de message d'erreur
 *
 * Responsabilités :
 * - Afficher un message d'erreur convivial
 * - Proposer des actions (retry, retour au dashboard)
 */

import router from '../router/Router.js';

export class ErrorMessage {
  /**
   * @param {string} title - Titre de l'erreur
   * @param {string} message - Message d'erreur
   * @param {Object} options - Options d'affichage
   */
  constructor(title, message, options = {}) {
    this.title = title;
    this.message = message;
    this.options = {
      showRetryButton: options.showRetryButton || false,
      showBackButton: options.showBackButton !== false, // true par défaut
      onRetry: options.onRetry || null
    };
  }

  /**
   * Crée l'élément DOM du message d'erreur
   * @returns {HTMLElement}
   */
  render() {
    const container = document.createElement('div');
    container.className = 'error-container';
    container.style.textAlign = 'center';
    container.style.padding = '4rem 2rem';

    // Icône d'erreur
    const icon = document.createElement('div');
    icon.textContent = '⚠️';
    icon.style.fontSize = '4rem';
    icon.style.marginBottom = '1rem';

    // Titre
    const titleElement = document.createElement('h2');
    titleElement.textContent = this.title;
    titleElement.style.color = '#e74c3c';
    titleElement.style.fontSize = '2rem';
    titleElement.style.marginBottom = '1rem';

    // Message
    const messageElement = document.createElement('p');
    messageElement.textContent = this.message;
    messageElement.style.fontSize = '1.1rem';
    messageElement.style.color = '#666';
    messageElement.style.marginBottom = '2rem';

    // Container pour les boutons
    const buttonsContainer = document.createElement('div');
    buttonsContainer.style.display = 'flex';
    buttonsContainer.style.gap = '1rem';
    buttonsContainer.style.justifyContent = 'center';
    buttonsContainer.style.flexWrap = 'wrap';

    // Bouton Retry
    if (this.options.showRetryButton && this.options.onRetry) {
      const retryButton = document.createElement('button');
      retryButton.className = 'back-button';
      retryButton.textContent = '🔄 Réessayer';
      retryButton.addEventListener('click', () => {
        this.options.onRetry();
      });
      buttonsContainer.appendChild(retryButton);
    }

    // Bouton Retour au dashboard
    if (this.options.showBackButton) {
      const backButton = document.createElement('button');
      backButton.className = 'back-button';
      backButton.textContent = '← Retour au dashboard';
      backButton.addEventListener('click', () => {
        router.navigate('/');
      });
      buttonsContainer.appendChild(backButton);
    }

    container.appendChild(icon);
    container.appendChild(titleElement);
    container.appendChild(messageElement);
    container.appendChild(buttonsContainer);

    return container;
  }
}
