import apiClient from '../../../config/axiosConfig';
import { USER_ENDPOINTS } from './endpoints';

/**
 * Créer une nouvelle demande de congé
 * @param {DemandeCongeReqDto} demandeData - Données de la demande de congé
 * @returns {Promise<void>}
 */
export const creerDemandeConge = async (demandeData) => {
  try {
    const response = await apiClient.post(USER_ENDPOINTS.CONGE.DEMANDER, demandeData);

    console.log(response);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Récupérer toutes les demandes de congé de l'utilisateur connecté
 * @returns {Promise<DemandeConge[]>}
 */
export const getMesDemandesConge = async () => {
  try {
    const response = await apiClient.get(USER_ENDPOINTS.CONGE.MES_DEMANDES);
    return response.data;




    console.log(response.data);
  } catch (error) {
    throw handleServiceError(error);
  }
};



export const getMesConge = async () => {
  try {
    const response = await apiClient.get(USER_ENDPOINTS.CONGE.MES_CONGE);
    return response.data;




    console.log(response.data);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Gestion centralisée des erreurs
 * @param {Error} error
 * @returns {Error}
 */
const handleServiceError = (error) => {
  let errorMessage = "Une erreur s'est produite lors de l'opération sur les congés";

  if (error.response) {
    switch (error.response.status) {
      case 400:
        errorMessage = "Données de demande de congé invalides";
        break;
      case 401:
        errorMessage = "Non autorisé - Connexion requise";
        break;
      case 403:
        errorMessage = "Accès refusé - Droits insuffisants";
        break;
      case 409:
        errorMessage = "Conflit de dates - Vous avez déjà une demande sur cette période";
        break;
      case 500:
        errorMessage = "Erreur serveur - Impossible de traiter la demande";
        break;
      default:
        errorMessage = error.response.data?.message || errorMessage;
    }
  }

  return new Error(errorMessage);
};

// Types TypeScript
/**
 * @typedef {Object} DemandeCongeReqDto
 * @property {string} dateDebut - Date de début du congé (format YYYY-MM-DD)
 * @property {string} dateFin - Date de fin du congé (format YYYY-MM-DD)
 * @property {string} typeConge - Type de congé (ANNUEL, MALADIE, etc.)
 * @property {string} [motif] - Motif facultatif du congé
 */

/**
 * @typedef {Object} DemandeConge
 * @property {number} id - ID de la demande
 * @property {string} dateDebut - Date de début
 * @property {string} dateFin - Date de fin
 * @property {string} typeConge - Type de congé
 * @property {string} statut - Statut de la demande (EN_ATTENTE, VALIDE, REJETE)
 * @property {string} [motif] - Motif du congé
 * @property {number} employeId - ID de l'employé
 * @property {string} createdAt - Date de création
 * @property {string} updatedAt - Date de mise à jour
 */

// Export groupé pour utilisation dans les composants
export default {
  getMesConge,
  creerDemandeConge,
  getMesDemandesConge,
  handleServiceError
};