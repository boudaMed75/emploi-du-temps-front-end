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
 * Create a new teacher
 * @param {Object} enseignantData - Teacher data to create
 * @returns {Promise<Object>} - Created teacher DTO
 */
export const createEnseignant = async (enseignantData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.ENSEIGNANT.CREATE, enseignantData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get a teacher by ID
 * @param {number} id - ID of the teacher
 * @returns {Promise<Object>} - Teacher DTO
 */
export const getEnseignantById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ENSEIGNANT.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all teachers with pagination
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' })
 * @returns {Promise<Object>} - Page of teacher DTOs
 */
export const getAllEnseignants = async (pageable) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ENSEIGNANT.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing teacher
 * @param {number} id - ID of the teacher to update
 * @param {Object} enseignantData - Updated teacher data
 * @returns {Promise<Object>} - Updated teacher DTO
 */
export const updateEnseignant = async (id, enseignantData) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.ENSEIGNANT.UPDATE.replace('{id}', id), enseignantData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a teacher by ID
 * @param {number} id - ID of the teacher to delete
 * @returns {Promise<void>}
 */
export const deleteEnseignant = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.ENSEIGNANT.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Assign a teacher as Head of Department
 * @param {number} id - ID of the teacher
 * @param {Object} assignChefRequest - Request body for assigning chef (estChefDepartement, dateNominationChef, departementId)
 * @returns {Promise<Object>} - Updated teacher DTO
 */
export const assignChefDepartement = async (id, assignChefRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.ENSEIGNANT.ASSIGN_CHEF.replace('{id}', id), assignChefRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

