import apiClient from '../../../config/axiosConfig'; 
import { ADMIN_ENDPOINTS } from './adminEndpoints';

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
                errorMessage = error.response.data?.message || "Données invalides";
                break;
            case 401:
                errorMessage = "Non autorisé";
                break;
            case 403:
                errorMessage = "Accès refusé";
                break;
            case 404:
                errorMessage = error.response.data?.message || "Ressource non trouvée";
                break;
            case 409:
                errorMessage = error.response.data?.message || "Conflit: La ressource existe déjà ou est en conflit";
                break;
            case 500:
                errorMessage = "Erreur serveur";
                break;
            default:
                errorMessage = error.response.data?.message || errorMessage;
        }
    } else if (error.request) {
        errorMessage = "Aucune réponse du serveur. Vérifiez votre connexion.";
    } else {
        errorMessage = error.message;
    }

    return new Error(errorMessage);
};

/**
 * Get all departments with optional pagination.
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 100, sort: 'id,asc' }).
 * @returns {Promise<Object>} - Page of department DTOs.
 */
export const getAllDepartements = async (pageable = { page: 0, size: 100, sort: 'id,asc' }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.DEPARTEMENTS.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Creates a new department.
 * @param {Object} departementRequest - The department data.
 * @returns {Promise<Object>} The created department DTO.
 */
export const createDepartement = async (departementRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.DEPARTEMENTS.CREATE, departementRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Fetches a department by its ID.
 * @param {number} id - The ID of the department.
 * @returns {Promise<Object>} The department DTO.
 */
export const getDepartementById = async (id) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.DEPARTEMENTS.GET_BY_ID}/${id}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Updates an existing department.
 * @param {number} id - The ID of the department to update.
 * @param {Object} departementRequest - The updated department data.
 * @returns {Promise<Object>} The updated department DTO.
 */
export const updateDepartement = async (id, departementRequest) => {
    try {
        const response = await apiClient.put(`${ADMIN_ENDPOINTS.DEPARTEMENTS.UPDATE}/${id}`, departementRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Deletes a department by its ID.
 * @param {number} id - The ID of the department to delete.
 * @returns {Promise<void>}
 */
export const deleteDepartement = async (id) => {
    try {
        await apiClient.delete(`${ADMIN_ENDPOINTS.DEPARTEMENTS.DELETE}/${id}`);
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Assigns a chef to a department.
 * @param {number} departementId - The ID of the department.
 * @param {Object} assignChefRequest - The request body for assigning a chef.
 * @returns {Promise<Object>} The updated department DTO.
 */
export const assignChefToDepartement = async (departementId, assignChefRequest) => {
    try {
        // Assuming your backend endpoint is /api/v1/admin/departements/{departementId}/assign-chef
        const response = await apiClient.post(`${ADMIN_ENDPOINTS.DEPARTEMENTS.ASSIGN_CHEF}/${departementId}/assign-chef`, assignChefRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};
