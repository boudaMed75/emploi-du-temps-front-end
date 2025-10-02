import apiClient from '../../../config/axiosConfig';
import { MANAGER_ENDPOINTS } from './endpoints';

/**
 * Get employees list by day and shift
 * @returns {Promise<Array<Object>>} - List of employees with their schedule
 */
export const getEmployeesByDayAndShift = async () => {
  try {
    const response = await apiClient.get(MANAGER_ENDPOINTS.GET_EMPLOYEES_BY_DAY_SHIFT);
    return response.data;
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
        errorMessage = "Données invalides";
        break;
      case 401:
        errorMessage = "Non autorisé";
        break;
      case 403:
        errorMessage = "Accès refusé";
        break;
      case 404:
        errorMessage = "Données non trouvées";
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

// Export par défaut pour rétro-compatibilité
export default {
  getEmployeesByDayAndShift,
  handleServiceError
};