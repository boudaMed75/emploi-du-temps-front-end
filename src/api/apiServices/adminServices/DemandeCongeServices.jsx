import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './endpoints';

/**
 * Get all leave requests with a specific status
 * @param {string} status - Status of the requests (EN_ATTENTE, APPROUVEE, REJETEE)
 * @returns {Promise<Array<Object>>} - List of leave requests
 */
export const getAllDemandeConge = async (status) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.DEMANDE_CONGE.GET_ALL, {
      params: { status }
    });
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Get a specific leave request by ID
 * @param {number} id - ID of the leave request
 * @returns {Promise<Object>} - Leave request details
 */
export const getDemandeCongeById = async (id) => {
  try {
    const response = await apiClient.get(
      ADMIN_ENDPOINTS.DEMANDE_CONGE.GET_BY_ID.replace('{id}', id)
    );
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Approve a leave request
 * @param {number} id - ID of the leave request
 * @returns {Promise<void>}
 */
export const approveDemandeConge = async (id) => {
  try {
    const response = await apiClient.get(
      `${ADMIN_ENDPOINTS.DEMANDE_CONGE.BASE}/${id}/accepter`
    );

    return response.status ;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Reject a leave request
 * @param {number} id - ID of the leave request
 * @returns {Promise<void>}
 */
export const rejectDemandeConge = async (id) => {
  try {
    const response = await apiClient.get(
      `${ADMIN_ENDPOINTS.DEMANDE_CONGE.BASE}/${id}/refuser`
    );

    return response.status;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Handle service errors consistently
 * @param {Error} error - Error to handle
 * @returns {Error} - Formatted error with message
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
        errorMessage = "Demande de congÃ© non trouvÃ©e";
        break;
      case 409:
        errorMessage = "Conflit: La demande a dÃ©jÃ  Ã©tÃ© traitÃ©e";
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
  getAllDemandeConge,
  getDemandeCongeById,
  approveDemandeConge,
  rejectDemandeConge,
  handleServiceError
};
