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
 * Create a new AnneeUniversitaire
 * @param {Object} anneeUniversitaireData - AnneeUniversitaire data to create
 * @returns {Promise<Object>} - Created AnneeUniversitaire DTO
 */
export const createAnneeUniversitaire = async (anneeUniversitaireData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.ANNEE_UNIVERSITAIRE.CREATE, anneeUniversitaireData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get an AnneeUniversitaire by ID
 * @param {number} id - ID of the AnneeUniversitaire
 * @returns {Promise<Object>} - AnneeUniversitaire DTO
 */
export const getAnneeUniversitaireById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ANNEE_UNIVERSITAIRE.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all AnneeUniversitaires with pagination
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' })
 * @returns {Promise<Object>} - Page of AnneeUniversitaire DTOs
 */
export const getAllAnneeUniversitaires = async (pageable) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ANNEE_UNIVERSITAIRE.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing AnneeUniversitaire
 * @param {number} id - ID of the AnneeUniversitaire to update
 * @param {Object} anneeUniversitaireData - Updated AnneeUniversitaire data
 * @returns {Promise<Object>} - Updated AnneeUniversitaire DTO
 */
export const updateAnneeUniversitaire = async (id, anneeUniversitaireData) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.ANNEE_UNIVERSITAIRE.UPDATE.replace('{id}', id), anneeUniversitaireData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete an AnneeUniversitaire by ID
 * @param {number} id - ID of the AnneeUniversitaire to delete
 * @returns {Promise<void>}
 */
export const deleteAnneeUniversitaire = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.ANNEE_UNIVERSITAIRE.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

