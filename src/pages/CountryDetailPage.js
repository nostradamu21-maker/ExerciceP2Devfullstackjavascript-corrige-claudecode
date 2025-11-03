/**
 * CountryDetailPage - Page de détail d'un pays
 *
 * Responsabilités :
 * - Afficher les statistiques détaillées d'un pays
 * - Afficher le graphique d'évolution
 * - Afficher le tableau des participations
 * - Gérer le bouton retour
 */

import dataService from '../services/DataService.js';
import chartService from '../services/ChartService.js';
import router from '../router/Router.js';
import { Country } from '../models/Country.js';
import { StatCard } from '../components/StatCard.js';
import { ParticipationsTable } from '../components/ParticipationsTable.js';

export class CountryDetailPage {
  /**
   * @param {number|string} countryId - ID du pays à afficher
   */
  constructor(countryId) {
    this.countryId = parseInt(countryId);
    this.container = document.getElementById('app');
  }

  /**
   * Rend la page de détail
   */
  render() {
    // Nettoie le contenu
    this.container.innerHTML = '';

    // Récupère les données du pays
    const countryData = dataService.getCountryById(this.countryId);

    // Si le pays n'existe pas, redirige vers la page 404
    if (!countryData) {
      router.navigate('/404');
      return;
    }

    // Crée une instance du modèle Country
    const country = new Country(countryData);

    // Bouton retour
    const backButton = document.createElement('button');
    backButton.className = 'back-button';
    backButton.textContent = '← Retour';
    backButton.addEventListener('click', () => {
      router.navigate('/');
    });

    // Titre de la page
    const pageTitle = document.createElement('h2');
    pageTitle.textContent = country.name;

    // Container pour les cartes de statistiques
    const statsGrid = document.createElement('div');
    statsGrid.className = 'stats-grid';

    // Crée les cartes de statistiques
    const participationCard = new StatCard('Participations', country.getParticipationCount());
    const medalsCard = new StatCard('Total Médailles', country.getTotalMedals());
    const athletesCard = new StatCard('Total Athlètes', country.getTotalAthletes());

    statsGrid.appendChild(participationCard.render());
    statsGrid.appendChild(medalsCard.render());
    statsGrid.appendChild(athletesCard.render());

    // Container pour le graphique d'évolution
    const chartContainer = document.createElement('div');
    chartContainer.className = 'chart-container';

    const canvas = document.createElement('canvas');
    canvas.id = 'evolutionChart';
    chartContainer.appendChild(canvas);

    // Tableau des participations
    const participationsTable = new ParticipationsTable(country.getSortedParticipations());

    // Ajoute tous les éléments à la page
    this.container.appendChild(backButton);
    this.container.appendChild(pageTitle);
    this.container.appendChild(statsGrid);
    this.container.appendChild(chartContainer);
    this.container.appendChild(participationsTable.render());

    // Crée le graphique d'évolution
    this.createEvolutionChart(canvas, country);
  }

  /**
   * Crée le graphique d'évolution des médailles
   * @param {HTMLCanvasElement} canvas - Canvas pour le graphique
   * @param {Country} country - Instance du pays
   */
  createEvolutionChart(canvas, country) {
    const years = country.getYears();
    const medals = country.getMedalsPerYear();

    chartService.createLineChart(
      canvas,
      years,
      medals,
      `Évolution des médailles - ${country.name}`
    );
  }

  /**
   * Nettoie la page
   */
  cleanup() {
    chartService.destroyChart();
  }
}
