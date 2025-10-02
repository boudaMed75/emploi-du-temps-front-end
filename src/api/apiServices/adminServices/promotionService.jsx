import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';

/**
 * Create a new promotion
 * @param {PromotionRequest} promotionData - Promotion creation data
 * @returns {Promise<PromotionDto>} - Created promotion DTO
 */
export const createPromotion = async (promotionData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.PROMOTIONS.CREATE, promotionData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get promotion by ID
 * @param {number} id - Promotion ID
 * @returns {Promise<PromotionDto>} - Promotion DTO
 */
export const getPromotionById = async (id) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.PROMOTIONS.BASE}/${id}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all promotions with pagination
 * @param {Object} pageable - Pagination parameters
 * @returns {Promise<Page<PromotionDto>>} - Page of promotion DTOs
 */
export const getAllPromotions = async (pageable = { page: 0, size: 10, sort: 'id,asc' }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.PROMOTIONS.GET_ALL, { 
            params: pageable 
        });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update a promotion
 * @param {number} id - Promotion ID
 * @param {PromotionRequest} promotionData - Promotion update data
 * @returns {Promise<PromotionDto>} - Updated promotion DTO
 */
export const updatePromotion = async (id, promotionData) => {
    try {
        const response = await apiClient.put(`${ADMIN_ENDPOINTS.PROMOTIONS.BASE}/${id}`, promotionData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a promotion
 * @param {number} id - Promotion ID
 * @returns {Promise<void>}
 */
export const deletePromotion = async (id) => {
    try {
        await apiClient.delete(`${ADMIN_ENDPOINTS.PROMOTIONS.BASE}/${id}`);
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get promotions by filiere ID
 * @param {number} filiereId - Filiere ID
 * @returns {Promise<Array<PromotionDto>>} - List of promotion DTOs
 */
export const getPromotionsByFiliereId = async (filiereId) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.PROMOTIONS.BASE}/byFiliere/${filiereId}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get promotions by academic year ID
 * @param {number} anneeId - Academic year ID
 * @returns {Promise<Array<PromotionDto>>} - List of promotion DTOs
 */
export const getPromotionsByAnneeUniversitaireId = async (anneeId) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.PROMOTIONS.BASE}/byAnneeUniversitaire/${anneeId}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};