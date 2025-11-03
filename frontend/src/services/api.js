import axios from "axios";

const API_URL = "http://localhost:3000/api";

export const forfaitService = {
  // Obtenir tous les forfaits
  async getAllForfaits() {
    try {
      const response = await axios.get(`${API_URL}/forfaits`);
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la récupération des forfaits:", error);
      throw error;
    }
  },

  // Obtenir un forfait par ID
  async getForfaitById(id) {
    try {
      const response = await axios.get(`${API_URL}/forfaits/${id}`);
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la récupération du forfait:", error);
      throw error;
    }
  },

  // Créer un nouveau forfait
  async createForfait(forfait) {
    try {
      const response = await axios.post(`${API_URL}/forfaits`, forfait);
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la création du forfait:", error);
      throw error;
    }
  },

  // Modifier un forfait existant
  async updateForfait(id, forfait) {
    try {
      const response = await axios.put(`${API_URL}/forfaits/${id}`, forfait);
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la modification du forfait:", error);
      throw error;
    }
  },

  // Supprimer un forfait
  async deleteForfait(id) {
    try {
      const response = await axios.delete(`${API_URL}/forfaits/${id}`);
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la suppression du forfait:", error);
      throw error;
    }
  },
};