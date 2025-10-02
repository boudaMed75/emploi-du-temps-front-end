import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';

/**
 * Create a new bloc
 * @param {BlocRequest} blocData - Bloc creation data
 * @returns {Promise<BlocDto>} - Created bloc DTO
 */
export const createBloc = async (blocData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.BLOCS.CREATE, blocData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get bloc by ID
 * @param {number} id - Bloc ID
 * @returns {Promise<BlocDto>} - Bloc DTO
 */
export const getBlocById = async (id) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.BLOCS.BASE}/${id}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all blocs
 * @returns {Promise<Array<BlocDto>>} - List of bloc DTOs
 */
export const getAllBlocs = async () => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.BLOCS.GET_ALL);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update a bloc
 * @param {number} id - Bloc ID
 * @param {BlocRequest} blocData - Bloc update data
 * @returns {Promise<BlocDto>} - Updated bloc DTO
 */
export const updateBloc = async (id, blocData) => {
    try {
        const response = await apiClient.put(`${ADMIN_ENDPOINTS.BLOCS.BASE}/${id}`, blocData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a bloc
 * @param {number} id - Bloc ID
 * @returns {Promise<void>}
 */
export const deleteBloc = async (id) => {
    try {
        await apiClient.delete(`${ADMIN_ENDPOINTS.BLOCS.BASE}/${id}`);
    } catch (error) {
        throw handleServiceError(error);
    }
};