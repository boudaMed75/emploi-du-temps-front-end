import apiClient from '../../../config/axiosConfig';
import { ETUDIANT_ENDPOINTS } from './etudiantEndPoint';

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
 * Fetches the details for the currently authenticated student.
 * Corresponds to the GET_MY_DETAILS endpoint.
 * @returns {Promise<Object>} - The student's detailed profile DTO.
 */
export const getMyDetails = async () => {
    try {
        const response = await apiClient.get(ETUDIANT_ENDPOINTS.PROFILE.GET_MY_DETAILS);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};