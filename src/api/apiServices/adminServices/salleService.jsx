import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';

/**
 * Create a new salle
 * @param {SalleRequest} salleData - Salle creation data
 * @returns {Promise<SalleDto>} - Created salle DTO
 */
export const createSalle = async (salleData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.SALLES.CREATE, salleData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get salle by ID
 * @param {number} id - Salle ID
 * @returns {Promise<SalleDto>} - Salle DTO
 */
export const getSalleById = async (id) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.SALLES.BASE}/${id}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all salles with pagination
 * @param {Object} pageable - Pagination parameters
 * @returns {Promise<Page<SalleDto>>} - Page of salle DTOs
 */
export const getAllSalles = async (pageable = { page: 0, size: 100 }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.SALLES.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Filter salles with criteria
 * @param {SalleFilter} filter - Filter criteria
 * @param {Object} pageable - Pagination parameters
 * @returns {Promise<Page<SalleDto>>} - Filtered page of salle DTOs
 */
export const filterSalles = async (filter, pageable = { page: 0, size: 10 }) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.SALLES.FILTER, { 
            params: { ...filter, ...pageable } 
        });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update a salle
 * @param {number} id - Salle ID
 * @param {SalleRequest} salleData - Salle update data
 * @returns {Promise<SalleDto>} - Updated salle DTO
 */
export const updateSalle = async (id, salleData) => {
    try {
        const response = await apiClient.put(`${ADMIN_ENDPOINTS.SALLES.BASE}/${id}`, salleData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a salle
 * @param {number} id - Salle ID
 * @returns {Promise<void>}
 */
export const deleteSalle = async (id) => {
    try {
        await apiClient.delete(`${ADMIN_ENDPOINTS.SALLES.BASE}/${id}`);
    } catch (error) {
        throw handleServiceError(error);
    }
};