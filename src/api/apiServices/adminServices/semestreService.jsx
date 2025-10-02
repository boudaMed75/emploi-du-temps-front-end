import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';

/**
 * Get all semesters
 * @returns {Promise<Array<SemestreDto>>} - List of semester DTOs
 */
export const getAllSemesters = async () => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.SEMESTRES.GET_ALL);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get semester by ID
 * @param {number} id - Semester ID
 * @returns {Promise<SemestreDto>} - Semester DTO
 */
export const getSemesterById = async (id) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.SEMESTRES.GET_ALL}/${id}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Create a new semester
 * @param {SemestreRequest} semesterData - Semester creation data
 * @returns {Promise<SemestreDto>} - Created semester DTO
 */
export const createSemester = async (semesterData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.SEMESTRES.GET_ALL, semesterData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing semester
 * @param {number} id - Semester ID
 * @param {SemestreRequest} semesterData - Semester update data
 * @returns {Promise<SemestreDto>} - Updated semester DTO
 */
export const updateSemester = async (id, semesterData) => {
    try {
        const response = await apiClient.put(`${ADMIN_ENDPOINTS.SEMESTRES.GET_ALL}/${id}`, semesterData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a semester
 * @param {number} id - Semester ID
 * @returns {Promise<void>}
 */
export const deleteSemester = async (id) => {
    try {
        await apiClient.delete(`${ADMIN_ENDPOINTS.SEMESTRES.GET_ALL}/${id}`);
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get semesters by academic year
 * @param {number} academicYearId - Academic year ID
 * @returns {Promise<Array<SemestreDto>>} - List of semester DTOs
 */
export const getSemestersByAcademicYear = async (academicYearId) => {
    try {
        const response = await apiClient.get(`${ADMIN_ENDPOINTS.SEMESTRES.GET_ALL}/annee-universitaire/${academicYearId}`);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Generate automatic semesters for an academic year
 * @param {number} academicYearId - Academic year ID
 * @param {Date} startDate - Start date for the first semester
 * @returns {Promise<void>}
 */
export const generateAutomaticSemesters = async (academicYearId, startDate) => {
    try {
        await apiClient.post(`${ADMIN_ENDPOINTS.SEMESTRES.GET_ALL}/generate/${academicYearId}`, null, {
            params: { startDate: startDate.toISOString().split('T')[0] }
        });
    } catch (error) {
        throw handleServiceError(error);
    }
};