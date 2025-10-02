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
 * Create a new Module
 * @param {Object} moduleData - Module data to create
 * @returns {Promise<Object>} - Created Module DTO
 */
export const createModule = async (moduleData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.MODULE.CREATE, moduleData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get a Module by ID
 * @param {number} id - ID of the Module
 * @returns {Promise<Object>} - Module DTO
 */
export const getModuleById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.MODULE.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all Modules with pagination
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' })
 * @returns {Promise<Object>} - Page of Module DTOs
 */
export const getAllModules = async (pageable) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.MODULE.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing Module
 * @param {number} id - ID of the Module to update
 * @param {Object} moduleData - Updated Module data
 * @returns {Promise<Object>} - Updated Module DTO
 */
export const updateModule = async (id, moduleData) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.MODULE.UPDATE.replace('{id}', id), moduleData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a Module by ID
 * @param {number} id - ID of the Module to delete
 * @returns {Promise<void>}
 */
export const deleteModule = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.MODULE.DELETE.replace('{id}', id));
    }
    catch (error) {
        throw handleServiceError(error);
    }
};

