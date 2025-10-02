import apiClient from '../../../config/axiosConfig'; 
import { ADMIN_ENDPOINTS } from './adminEndpoints'; 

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
 * Get all classes with optional pagination.
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' }).
 * @returns {Promise<Object>} - Page of Classes DTOs.
 */
export const getAllClasses = async (pageable = { page: 0, size: 10, sort: 'id,asc' }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.CLASSES.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Creates a new class.
 * @param {Object} classRequest - The class data.
 * @returns {Promise<Object>} The created Classes DTO.
 */
export const createClass = async (classRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.CLASSES.CREATE, classRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Fetches a class by its ID.
 * @param {number} id - The ID of the class.
 * @returns {Promise<Object>} The Classes DTO.
 */
export const getClassById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.CLASSES.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Updates an existing class.
 * @param {number} id - The ID of the class to update.
 * @param {Object} classRequest - The updated class data.
 * @returns {Promise<Object>} The updated Classes DTO.
 */
export const updateClass = async (id, classRequest) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.CLASSES.UPDATE.replace('{id}', id), classRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Deletes a class by its ID.
 * @param {number} id - The ID of the class to delete.
 * @returns {Promise<void>}
 */
export const deleteClass = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.CLASSES.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Gets classes by a specific promotion ID.
 * @param {number} promotionId - The ID of the promotion.
 * @returns {Promise<Array<Object>>} - List of Classes DTOs.
 */
export const getClassesByPromotionId = async (promotionId) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.CLASSES.BY_PROMOTION.replace('{promotionId}', promotionId));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Triggers the backend to assign students to classes for a given promotion.
 * @param {number} promotionId - The ID of the promotion.
 * @returns {Promise<string>} - A success message.
 */
export const assignStudentsToClasses = async (promotionId) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.CLASSES.ASSIGN_STUDENTS.replace('{promotionId}', promotionId));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};