import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './endpoints';

/**
 * RÃ©cupÃ¨re les congÃ©s en cours
 * @returns {Promise<Array>} Liste des congÃ©s actifs
 */
export const getCongesActuels = async () => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CONGE.ACTUELS);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re les congÃ©s pour un mois spÃ©cifique
 * @param {string} mois - Mois au format 'YYYY-MM'
 * @returns {Promise<Array>} Liste des congÃ©s pour le mois
 */
export const getCongesParMois = async (mois) => {
  try {
    const response = await apiClient.get(
      ADMIN_ENDPOINTS.CONGE.PAR_MOIS.replace('{mois}', mois)
    );
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re les congÃ©s d'un employÃ© spÃ©cifique
 * @param {number} employeId - ID de l'employÃ©
 * @returns {Promise<Array>} Liste des congÃ©s de l'employÃ©
 */
export const getCongesParEmploye = async (employeId) => {
  try {
    const response = await apiClient.get(
      ADMIN_ENDPOINTS.CONGE.PAR_EMPLOYE.replace('{employeId}', employeId)
    );
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re les congÃ©s futurs
 * @returns {Promise<Array>} Liste des congÃ©s Ã  venir
 */
export const getCongesFuturs = async () => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CONGE.FUTURS);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re les congÃ©s passÃ©s
 * @returns {Promise<Array>} Liste des congÃ©s terminÃ©s
 */
export const getCongesPasses = async () => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CONGE.PASSES);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Gestion centralisÃ©e des erreurs
 */
export const handleServiceError = (error) => {
  let errorMessage = "Une erreur s'est produite";

  if (error.response) {
    switch (error.response.status) {
      case 400:
        errorMessage = "DonnÃ©es invalides";
        break;
      case 401:
        errorMessage = "Non autorisÃ©";
        break;
      case 403:
        errorMessage = "AccÃ¨s refusÃ©";
        break;
      case 404:
        errorMessage = "Ressource non trouvÃ©e";
        break;
      case 500:
        errorMessage = "Erreur serveur";
        break;
      default:
        errorMessage = error.response.data?.message || errorMessage;
    }
  }

  return new Error(errorMessage);
};

export default {
  getCongesActuels,
  getCongesParMois,
  getCongesParEmploye,
  getCongesFuturs,
  getCongesPasses,
  handleServiceError
};
