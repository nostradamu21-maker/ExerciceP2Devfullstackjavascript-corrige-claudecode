/**
 * DataService - Service de gestion des données
 *
 * Pattern Singleton : Une seule instance partagée dans toute l'application
 * Responsabilités :
 * - Charger les données depuis olympic-data.json
 * - Fournir les données aux autres modules
 * - Gérer le cache des données
 */

class DataService {
  constructor() {
    // Pattern Singleton : retourne l'instance existante si elle existe déjà
    if (DataService.instance) {
      return DataService.instance;
    }

    this.countries = [];
    this.isLoaded = false;
    DataService.instance = this;
  }

  /**
   * Charge les données depuis le fichier JSON
   * @returns {Promise<void>}
   */
  async loadData() {
    if (this.isLoaded) {
      return; // Données déjà chargées, on évite de recharger
    }

    try {
      const response = await fetch('olympic-data.json');
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      this.countries = data;
      this.isLoaded = true;
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      throw error;
    }
  }

  /**
   * Retourne tous les pays
   * @returns {Array} Liste des pays
   */
  getAllCountries() {
    return this.countries;
  }

  /**
   * Récupère un pays par son ID
   * @param {number} id - Identifiant du pays
   * @returns {Object|null} Le pays trouvé ou null
   */
  getCountryById(id) {
    return this.countries.find(country => country.id === parseInt(id)) || null;
  }

  /**
   * Vérifie si les données sont chargées
   * @returns {boolean}
   */
  isDataLoaded() {
    return this.isLoaded;
  }
}

// Export d'une instance unique (Singleton)
export default new DataService();
