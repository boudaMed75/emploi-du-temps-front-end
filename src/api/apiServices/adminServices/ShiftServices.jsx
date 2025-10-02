import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './endpoints';

/**
 * CrÃ©er un nouveau shift
 * @param {Object} shiftData - DonnÃ©es du shift au format JSON
 * @returns {Promise<void>}
 */
export const createShift = async (shiftData) => {
  try {
    const response = await apiClient.post(ADMIN_ENDPOINTS.SHIFTS.BASE, shiftData);
    return response.status;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ©rer un shift par son ID
 * @param {number} id - ID du shift
 * @returns {Promise<Object>}
 */
export const getShiftById = async (id) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.SHIFTS.GET_BY_ID.replace('{id}', id));
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ©rer tous les shifts
 * @returns {Promise<Array<Object>>}
 */
export const getAllShifts = async () => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.SHIFTS.BASE);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Mettre Ã  jour un shift
 * @param {number} id - ID du shift
 * @param {Object} shiftData - DonnÃ©es mises Ã  jour
 * @returns {Promise<void>}
 */
export const updateShift = async (id, shiftData) => {
  try {
    await apiClient.put(ADMIN_ENDPOINTS.SHIFTS.UPDATE.replace('{id}', id), shiftData);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Supprimer un shift
 * @param {number} id - ID du shift
 * @returns {Promise<void>}
 */
export const deleteShift = async (id) => {
  try {
    await apiClient.delete(ADMIN_ENDPOINTS.SHIFTS.DELETE.replace('{id}', id));
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Gestion centralisÃ©e des erreurs (identique Ã  celle des employÃ©s)
 * @param {Error} error - Erreur Ã  traiter
 * @returns {Error} - Erreur avec message formatÃ©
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
        errorMessage = "Shift non trouvÃ©";
        break;
      case 409:
        errorMessage = "Conflit dÃ©tectÃ©";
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

// Export par dÃ©faut pour rÃ©tro-compatibilitÃ©
export default {
  createShift,
  getShiftById,
  getAllShifts,
  updateShift,
  deleteShift,
  handleServiceError
};
