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
 * Create a new student
 * @param {Object} etudiantData - Student data to create
 * @returns {Promise<Object>} - Created student DTO
 */
export const createEtudiant = async (etudiantData) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.ETUDIANT.CREATE, etudiantData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get a student by ID
 * @param {number} id - ID of the student
 * @returns {Promise<Object>} - Student DTO
 */
export const getEtudiantById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ETUDIANT.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Get all students with pagination
 * @param {Object} pageable - Pagination parameters (e.g., { page: 0, size: 10, sort: 'id,asc' })
 * @returns {Promise<Object>} - Page of student DTOs
 */
export const getAllEtudiants = async (pageable) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.ETUDIANT.GET_ALL, { params: pageable });
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Update an existing student
 * @param {number} id - ID of the student to update
 * @param {Object} etudiantData - Updated student data
 * @returns {Promise<Object>} - Updated student DTO
 */
export const updateEtudiant = async (id, etudiantData) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.ETUDIANT.UPDATE.replace('{id}', id), etudiantData);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Delete a student by ID
 * @param {number} id - ID of the student to delete
 * @returns {Promise<void>}
 */
export const deleteEtudiant = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.ETUDIANT.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

