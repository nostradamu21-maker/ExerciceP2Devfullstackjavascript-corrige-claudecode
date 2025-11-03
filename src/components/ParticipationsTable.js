/**
 * ParticipationsTable - Composant tableau des participations
 *
 * Responsabilités :
 * - Afficher un tableau des participations d'un pays
 * - Gérer le tri et l'affichage des données
 */

export class ParticipationsTable {
  /**
   * @param {Array} participations - Liste des participations
   */
  constructor(participations) {
    this.participations = participations;
  }

  /**
   * Crée l'élément DOM du tableau
   * @returns {HTMLElement}
   */
  render() {
    const container = document.createElement('div');

    const title = document.createElement('h3');
    title.textContent = 'Historique des participations';

    const table = document.createElement('table');
    table.className = 'participations-table';

    // En-tête du tableau
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');

    ['Année', 'Ville', 'Médailles', 'Athlètes'].forEach(headerText => {
      const th = document.createElement('th');
      th.textContent = headerText;
      headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Corps du tableau
    const tbody = document.createElement('tbody');

    this.participations.forEach(participation => {
      const row = document.createElement('tr');

      // Année
      const yearCell = document.createElement('td');
      yearCell.textContent = participation.year;
      row.appendChild(yearCell);

      // Ville
      const cityCell = document.createElement('td');
      cityCell.textContent = participation.city;
      row.appendChild(cityCell);

      // Médailles
      const medalsCell = document.createElement('td');
      medalsCell.textContent = participation.medalsCount;
      row.appendChild(medalsCell);

      // Athlètes
      const athletesCell = document.createElement('td');
      athletesCell.textContent = participation.athleteCount;
      row.appendChild(athletesCell);

      tbody.appendChild(row);
    });

    table.appendChild(tbody);

    container.appendChild(title);
    container.appendChild(table);

    return container;
  }
}
