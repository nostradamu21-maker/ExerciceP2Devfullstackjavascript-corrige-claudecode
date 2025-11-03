/**
 * ChartService - Service de gestion des graphiques
 *
 * Responsabilités :
 * - Créer des graphiques Chart.js
 * - Gérer le cycle de vie des graphiques (création/destruction)
 * - Fournir des configurations réutilisables
 */

class ChartService {
  constructor() {
    this.currentChart = null;
  }

  /**
   * Détruit le graphique actuel s'il existe
   */
  destroyChart() {
    if (this.currentChart) {
      this.currentChart.destroy();
      this.currentChart = null;
    }
  }

  /**
   * Crée un graphique circulaire (pie chart)
   * @param {HTMLCanvasElement} canvas - Élément canvas
   * @param {Array} labels - Labels des sections
   * @param {Array} data - Données pour chaque section
   * @param {Array} colors - Couleurs pour chaque section
   * @returns {Chart} Instance du graphique créé
   */
  createPieChart(canvas, labels, data, colors) {
    this.destroyChart();

    this.currentChart = new Chart(canvas, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              font: {
                size: 12
              }
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                return `${label}: ${value} médailles`;
              }
            }
          }
        }
      }
    });

    return this.currentChart;
  }

  /**
   * Crée un graphique linéaire (line chart)
   * @param {HTMLCanvasElement} canvas - Élément canvas
   * @param {Array} labels - Labels de l'axe X
   * @param {Array} data - Données pour l'axe Y
   * @param {string} label - Label de la courbe
   * @returns {Chart} Instance du graphique créé
   */
  createLineChart(canvas, labels, data, label = 'Médailles') {
    this.destroyChart();

    this.currentChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: label,
          data: data,
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: '#667eea',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.parsed.y} médailles`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 10
            }
          }
        }
      }
    });

    return this.currentChart;
  }

  /**
   * Retourne le graphique actuel
   * @returns {Chart|null}
   */
  getCurrentChart() {
    return this.currentChart;
  }
}

// Export d'une instance unique
export default new ChartService();
