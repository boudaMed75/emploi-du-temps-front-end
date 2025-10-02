import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';

/**
 * Handles service errors consistently.
 * @param {Error} error - The error to handle.
 * @returns {Error} A formatted error.
 */
const handleServiceError = (error) => {
    const message = error.response?.data?.message || error.message || "Une erreur inattendue s'est produite.";
    return new Error(message);
};

/**
 * Triggers the automatic generation of modules for a specific promotion.
 * Corresponds to POST /admin/module-promotions/promotion/{promotionId}
 * @param {number} promotionId - The ID of the promotion.
 * @returns {Promise<void>}
 */
export const generateModulesForPromotion = async (promotionId) => {
    try {
        // This is a POST request that triggers an action on the backend.
        // It doesn't need to send a body, as the ID is in the URL.
        await apiClient.post(ADMIN_ENDPOINTS.MODULE_PROMOTION.GENERATE_FOR_PROMOTION(promotionId));
    } catch (error) {
        throw handleServiceError(error);
    }
};

/**
 * Fetches the list of modules for a given promotion and semester.
 * Corresponds to GET /admin/module-promotions/promotion/{promotionId}/semestre/{semestreId}
 * @param {number} promotionId - The ID of the promotion.
 * @param {number} semestreId - The ID of the semester.
 * @returns {Promise<Array<ModulePromotionDto>>} - A list of module promotion DTOs.
 */
export const getModulesByPromotionAndSemester = async (promotionId, semestreId) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.MODULE_PROMOTION.GET_BY_PROMOTION_AND_SEMESTRE(promotionId, semestreId));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};


export const assignEnseignantToModule = async (modulePromotionId, enseignantId) => {
    try {
        // The backend expects the raw ID in the request body
        await apiClient.put(
            `/admin/module-promotions/${modulePromotionId}/assign-enseignant`, 
            enseignantId
        );
    } catch (error) {
        throw handleServiceError(error); // Assumes handleServiceError exists
    }
};