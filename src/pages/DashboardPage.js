/**
 * DashboardPage - Page d'accueil avec vue d'ensemble
 *
 * Responsabilités :
 * - Afficher le graphique circulaire des médailles
 * - Afficher la liste des pays sous forme de cartes
 * - Gérer le rendu de la page d'accueil
 */

import dataService from '../services/DataService.js';
import chartService from '../services/ChartService.js';
import { Country } from '../models/Country.js';
import { CountryCard } from '../components/CountryCard.js';

export class DashboardPage {
  constructor() {
    this.container = document.getElementById('app');
  }

  /**
   * Rend la page dashboard
   */
  render() {
    // Nettoie le contenu
    this.container.innerHTML = '';

    // Crée la structure de la page
    const pageTitle = document.createElement('h2');
    pageTitle.textContent = 'Tableau des Médailles';

    // Container pour le graphique
    const chartContainer = document.createElement('div');
    chartContainer.className = 'chart-container';

    const canvas = document.createElement('canvas');
    canvas.id = 'dashboardChart';
    chartContainer.appendChild(canvas);

    // Container pour les cartes de pays
    const countriesContainer = document.createElement('div');
    countriesContainer.className = 'countries-list';

    // Ajoute les éléments à la page
    this.container.appendChild(pageTitle);
    this.container.appendChild(chartContainer);
    this.container.appendChild(countriesContainer);

    // Charge et affiche les données
    this.loadData(canvas, countriesContainer);
  }

  /**
   * Charge les données et génère le contenu
   * @param {HTMLCanvasElement} canvas - Canvas pour le graphique
   * @param {HTMLElement} countriesContainer - Container pour les cartes pays
   */
  loadData(canvas, countriesContainer) {
    const countriesData = dataService.getAllCountries();

    // Transforme les données en instances du modèle Country
    const countries = countriesData.map(data => new Country(data));

    // Prépare les données pour le graphique
    const labels = countries.map(country => country.name);
    const data = countries.map(country => country.getTotalMedals());
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'];

    // Crée le graphique circulaire
    chartService.createPieChart(canvas, labels, data, colors);

    // Crée et affiche les cartes de pays
    countries.forEach(country => {
      const card = new CountryCard(country);
      countriesContainer.appendChild(card.render());
    });
  }

  /**
   * Nettoie la page (détruit les graphiques, etc.)
   */
  cleanup() {
    chartService.destroyChart();
  }
}
