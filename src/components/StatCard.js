/**
 * StatCard - Composant carte de statistique
 *
 * Responsabilités :
 * - Afficher une statistique avec son titre et sa valeur
 * - Composant réutilisable pour différentes stats
 */

export class StatCard {
  /**
   * @param {string} title - Titre de la statistique
   * @param {string|number} value - Valeur de la statistique
   */
  constructor(title, value) {
    this.title = title;
    this.value = value;
  }

  /**
   * Crée l'élément DOM de la carte
   * @returns {HTMLElement}
   */
  render() {
    const card = document.createElement('div');
    card.className = 'stat-card';

    const title = document.createElement('h3');
    title.textContent = this.title;

    const valueElement = document.createElement('p');
    valueElement.className = 'stat-value';
    valueElement.textContent = this.value;

    card.appendChild(title);
    card.appendChild(valueElement);

    return card;
  }
}
