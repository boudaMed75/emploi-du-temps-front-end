// 
import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './adminEndpoints';


export const handleServiceError = (error) => {
  let errorMessage = "Une erreur s'est produite";

  if (error.response) {
    switch (error.response.status) {
      case 400:
        errorMessage = "DonnÃ©es invalides";
        break;
      case 401:
        errorMessage = "Non autorisÃ©";
        break;
      case 403:
        errorMessage = "AccÃ¨s refusÃ©";
        break;
      case 404:
        errorMessage = "Ressource non trouvÃ©e";
        break;
      case 500:
        errorMessage = "Erreur serveur";
        break;
      default:
        errorMessage = error.response.data?.message || errorMessage;
    }
  }

  return new Error(errorMessage);
};

export const getAllEmploiDuTemps = async () => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.GET_ALL);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const getEmploiDuTempsById = async (id) => {
    try {
        const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.GET_BY_ID.replace('{id}', id));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const createEmploiDuTemps = async (data) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.CREATE, data);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const updateEmploiDuTemps = async (id, data) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.UPDATE.replace('{id}', id), data);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const deleteEmploiDuTemps = async (id) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.DELETE.replace('{id}', id));
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const addSeance = async (seanceRequest) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.ADD_SEANCE, seanceRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const updateSeance = async (seanceId, seanceRequest) => {
    try {
        const response = await apiClient.put(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.UPDATE_SEANCE(seanceId), seanceRequest);
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const deleteSeance = async (seanceId) => {
    try {
        await apiClient.delete(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.DELETE_SEANCE(seanceId));
    } catch (error) {
        throw handleServiceError(error);
    }
};

export const generateEmploiDuTemps = async (classeId, semestreId) => {
    try {
        const response = await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.GENERATE(classeId, semestreId));
        return response.data;
    } catch (error) {
        throw handleServiceError(error);
    }
};