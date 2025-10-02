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
 * Create a new Filiere
 * @param {Object} filiereData - Filiere data to create
 * @returns {Promise<Object>} - Created Filiere DTO
 */
export const createFiliere = async (filiereData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.FILIERE.CREATE, filiereData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get a Filiere by ID
 * @param {number} id - ID of the Filiere
 * @returns {Promise<Object>} - Filiere DTO
 */
export const getFiliereById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.FILIERE.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all Filieres with pagination
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' })
 * @returns {Promise<Object>} - Page of Filiere DTOs
 */
export const getAllFilieres = async (pageable) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.FILIERE.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing Filiere
 * @param {number} id - ID of the Filiere to update
 * @param {Object} filiereData - Updated Filiere data
 * @returns {Promise<Object>} - Updated Filiere DTO
 */
export const updateFiliere = async (id, filiereData) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.FILIERE.UPDATE.replace('{id}', id), filiereData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a Filiere by ID
 * @param {number} id - ID of the Filiere to delete
 * @returns {Promise<void>}
 */
export const deleteFiliere = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.FILIERE.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

