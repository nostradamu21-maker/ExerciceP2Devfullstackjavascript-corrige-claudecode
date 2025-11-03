/**
 * Loader - Composant d'indicateur de chargement
 *
 * Responsabilités :
 * - Afficher un indicateur de chargement pendant les opérations asynchrones
 */

export class Loader {
  /**
   * @param {string} message - Message à afficher pendant le chargement
   */
  constructor(message = 'Chargement...') {
    this.message = message;
  }

  /**
   * Crée l'élément DOM du loader
   * @returns {HTMLElement}
   */
  render() {
    const container = document.createElement('div');
    container.className = 'loader-container';
    container.style.textAlign = 'center';
    container.style.padding = '4rem 2rem';

    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.style.width = '50px';
    spinner.style.height = '50px';
    spinner.style.margin = '0 auto 1rem';
    spinner.style.border = '4px solid #f3f3f3';
    spinner.style.borderTop = '4px solid #667eea';
    spinner.style.borderRadius = '50%';
    spinner.style.animation = 'spin 1s linear infinite';

    const message = document.createElement('p');
    message.textContent = this.message;
    message.style.color = '#666';
    message.style.fontSize = '1.1rem';

    container.appendChild(spinner);
    container.appendChild(message);

    // Ajoute l'animation CSS si elle n'existe pas déjà
    this.addSpinnerAnimation();

    return container;
  }

  /**
   * Ajoute l'animation CSS pour le spinner (si elle n'existe pas)
   */
  addSpinnerAnimation() {
    const styleId = 'loader-spinner-animation';

    // Vérifie si l'animation existe déjà
    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}
