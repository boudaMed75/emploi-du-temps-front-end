import apiClient from '../../../config/axiosConfig';
import { ADMIN_ENDPOINTS } from './endpoints';

/**
 * CrÃ©e un nouveau candidat
 * @param {FormData} candidatData - DonnÃ©es du candidat (avec fichier si nÃ©cessaire)
 * @returns {Promise<void>}
 */
export const createCandidat = async (candidatData) => {
  try {
    await apiClient.post(ADMIN_ENDPOINTS.CANDIDAT.BASE, candidatData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Met Ã  jour un candidat existant
 * @param {number} id - ID du candidat
 * @param {FormData} candidatData - DonnÃ©es mises Ã  jour
 * @returns {Promise<void>}
 */
export const updateCandidat = async (id, candidatData) => {
  try {
    await apiClient.put(
      ADMIN_ENDPOINTS.CANDIDAT.BASE + `/${id}`,
      candidatData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Supprime un candidat
 * @param {number} id - ID du candidat
 * @returns {Promise<void>}
 */
export const deleteCandidat = async (id) => {
  try {
    await apiClient.delete(ADMIN_ENDPOINTS.CANDIDAT.BASE + `/${id}`);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re un candidat par son ID
 * @param {number} id - ID du candidat
 * @returns {Promise<Object>} DonnÃ©es du candidat
 */
export const getCandidatById = async (id) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CANDIDAT.BASE + `/${id}`);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re tous les candidats avec pagination
 * @param {number} page - NumÃ©ro de page
 * @param {number} size - Taille de la page
 * @returns {Promise<Object>} Objet contenant les candidats et les mÃ©tadonnÃ©es de pagination
 */
export const getAllCandidats = async (page = 0, size = 10) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CANDIDAT.BASE, {
      params: { page, size }
    });
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Recherche des candidats
 * @param {string} keyword - Mot-clÃ© de recherche
 * @param {number} page - NumÃ©ro de page
 * @param {number} size - Taille de la page
 * @returns {Promise<Object>} RÃ©sultats de la recherche paginÃ©s
 */
export const searchCandidats = async (keyword, page = 0, size = 10) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.CANDIDAT.SEARCH, {
      params: { keyword, page, size }
    });
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * RÃ©cupÃ¨re les candidats par statut
 * @param {string} statut - Statut de candidature
 * @returns {Promise<Array>} Liste des candidats
 */
export const getCandidatsByStatut = async (statut) => {
  try {
    const response = await apiClient.get(
      ADMIN_ENDPOINTS.CANDIDAT.STATUT.replace('{statut}', statut)
    );
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Planifie un entretien pour un candidat
 * @param {number} id - ID du candidat
 * @param {string} dateEntretien - Date au format ISO
 * @returns {Promise<Object>} Candidat mis Ã  jour
 */
export const planifierEntretien = async (id, dateEntretien) => {
  try {
    const response = await apiClient.post(
      ADMIN_ENDPOINTS.CANDIDAT.PLANIFIER_ENTRETIEN.replace('{id}', id),
      null,
      { params: { dateEntretien } }
    );
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Passe un candidat en statut "examinÃ©"
 * @param {number} id - ID du candidat
 * @returns {Promise<void>}
 */
export const examinerCandidat = async (id) => {
  try {
    const response = await apiClient.post(
      ADMIN_ENDPOINTS.CANDIDAT.EXAMINER.replace('{id}', id)
    );

    console.log(response);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Valide un candidat (le transforme en employÃ©)
 * @param {number} id - ID du candidat
 * @returns {Promise<void>}
 */
export const validerCandidat = async (id) => {
  try {
    await apiClient.post(
      ADMIN_ENDPOINTS.CANDIDAT.VALIDER.replace('{id}', id)
    );
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Refuse un candidat
 * @param {number} id - ID du candidat
 * @returns {Promise<void>}
 */
export const refuserCandidat = async (id) => {
  try {
    await apiClient.post(
      ADMIN_ENDPOINTS.CANDIDAT.REFUSER.replace('{id}', id)
    );
  } catch (error) {
    throw handleServiceError(error);
  }
};


export const changerDateEntretien = async (id, dateEntretien) => {

    try{
        await apiClient.post(`/admin/candidat/${id}/changer-entreien-date`, null, {
            params: { dateEntretien }
          });

          
          
    }

    catch (error) {
        console.log(error);
        throw handleServiceError(error);
    }

    
};
  

/**
 * Gestion centralisÃ©e des erreurs
 */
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
        errorMessage = "Candidat non trouvÃ©";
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

export default {
  createCandidat,
  changerDateEntretien,
  updateCandidat,
  deleteCandidat,
  getCandidatById,
  getAllCandidats,
  searchCandidats,
  getCandidatsByStatut,
  planifierEntretien,
  examinerCandidat,
  validerCandidat,
  refuserCandidat,
  handleServiceError
};
