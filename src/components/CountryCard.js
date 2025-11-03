/**
 * CountryCard - Composant carte pays pour le dashboard
 *
 * Responsabilités :
 * - Créer une carte cliquable représentant un pays
 * - Afficher le nom et le total de médailles
 */

import router from '../router/Router.js';

export class CountryCard {
  /**
   * @param {Country} country - Instance du modèle Country
   */
  constructor(country) {
    this.country = country;
  }

  /**
   * Crée l'élément DOM de la carte
   * @returns {HTMLElement}
   */
  render() {
    const card = document.createElement('div');
    card.className = 'country-card';
    card.setAttribute('data-link', '');
    card.setAttribute('href', `/country/${this.country.id}`);

    const title = document.createElement('h3');
    title.textContent = this.country.name;

    const medals = document.createElement('p');
    medals.textContent = `Total médailles: ${this.country.getTotalMedals()}`;

    card.appendChild(title);
    card.appendChild(medals);

    // Gestion du clic pour la navigation
    card.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate(`/country/${this.country.id}`);
    });

    return card;
  }
}
