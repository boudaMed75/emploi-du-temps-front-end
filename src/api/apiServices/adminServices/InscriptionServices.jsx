import apiClient from '../../../config/axiosConfig'; 
import { ADMIN_ENDPOINTS } from './adminEndpoints'; 

/**
 * Get all inscriptions with optional pagination.
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' }).
 * @returns {Promise<Object>} - Page of Inscription DTOs.
 */
export const getAllInscriptions = async (pageable = { page: 0, size: 10, sort: 'id,asc' }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.INSCRIPTION.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Creates a new inscription.
 * @param {Object} inscriptionRequest - The inscription data.
 * @returns {Promise<Object>} The created Inscription DTO.
 */
export const createInscription = async (inscriptionRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.INSCRIPTION.CREATE, inscriptionRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Fetches an inscription by its ID.
 * @param {number} id - The ID of the inscription.
 * @returns {Promise<Object>} The Inscription DTO.
 */
export const getInscriptionById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.INSCRIPTION.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Updates an existing inscription.
 * @param {number} id - The ID of the inscription to update.
 * @param {Object} inscriptionRequest - The updated inscription data.
 * @returns {Promise<Object>} The updated Inscription DTO.
 */
export const updateInscription = async (id, inscriptionRequest) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.INSCRIPTION.UPDATE.replace('{id}', id), inscriptionRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Deletes an inscription by its ID.
 * @param {number} id - The ID of the inscription to delete.
 * @returns {Promise<void>}
 */
export const deleteInscription = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.INSCRIPTION.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Performs an automatic inscription for a student to a promotion.
 * @param {number} etudiantId - The ID of the student.
 * @param {number} promotionId - The ID of the promotion.
 * @returns {Promise<Object>} The created Inscription DTO.
 */
export const inscriptionAutomatique = async (etudiantId, promotionId) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.INSCRIPTION.AUTO_INSCRIPTION, { etudiantId, promotionId });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Handles a student's manual inscription request.
 * @param {Object} inscriptionRequest - Contains etudiantId, promotionId, redoublant, and annee.
 * @returns {Promise<Object>} The created Inscription DTO.
 */
export const etudiantFaitInscription = async (inscriptionRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.INSCRIPTION.ETUDIANT_ENROLL, inscriptionRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};


export const getInscriptionsByPromotion = async (promotionId) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.INSCRIPTION.GET_BY_PROMOTION.replace('{promotionId}', promotionId));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};