/**
 * Country - Modèle représentant un pays
 *
 * Responsabilités :
 * - Encapsuler les données d'un pays
 * - Fournir des méthodes calculées pour éviter la duplication
 * - Centraliser la logique métier liée aux pays
 */

export class Country {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.participations = data.participations || [];
  }

  /**
   * Calcule le nombre total de médailles du pays
   * @returns {number} Total de médailles
   */
  getTotalMedals() {
    return this.participations.reduce((total, participation) => {
      return total + participation.medalsCount;
    }, 0);
  }

  /**
   * Calcule le nombre total d'athlètes du pays
   * @returns {number} Total d'athlètes
   */
  getTotalAthletes() {
    return this.participations.reduce((total, participation) => {
      return total + participation.athleteCount;
    }, 0);
  }

  /**
   * Retourne le nombre de participations
   * @returns {number} Nombre de participations
   */
  getParticipationCount() {
    return this.participations.length;
  }

  /**
   * Calcule le total de médailles par type (or, argent, bronze)
   * @returns {Object} Objet avec gold, silver, bronze, total
   */
  getMedalsByType() {
    const medals = this.participations.reduce((acc, participation) => {
      acc.gold += participation.goldMedals || 0;
      acc.silver += participation.silverMedals || 0;
      acc.bronze += participation.bronzeMedals || 0;
      return acc;
    }, { gold: 0, silver: 0, bronze: 0 });

    medals.total = medals.gold + medals.silver + medals.bronze;

    return medals;
  }

  /**
   * Retourne les années de participation
   * @returns {Array<number>} Tableau des années
   */
  getYears() {
    return this.participations.map(p => p.year);
  }

  /**
   * Retourne les médailles pour chaque année (pour graphique d'évolution)
   * @returns {Array<number>} Tableau des médailles par année
   */
  getMedalsPerYear() {
    return this.participations.map(p => p.medalsCount);
  }

  /**
   * Retourne les participations triées par année
   * @returns {Array} Participations triées
   */
  getSortedParticipations() {
    return [...this.participations].sort((a, b) => a.year - b.year);
  }

  /**
   * Retourne une représentation JSON du pays
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      participations: this.participations,
      totalMedals: this.getTotalMedals(),
      totalAthletes: this.getTotalAthletes(),
      participationCount: this.getParticipationCount()
    };
  }
}
