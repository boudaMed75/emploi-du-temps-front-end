import apiClient from '../../../config/axiosConfig';
import { affecterShiftsPersonnalises, ajouterEmploiDuTemps, deleteEmploiDuTemps, effectuerAllShift, getEmploiDuTempsActif, getJoursById, updateEmploiDuTemps } from './EmploiDuTempsServices';
import { ADMIN_ENDPOINTS } from './endpoints';

/**
 * Ajouter un employé
 * @param {Object} employeData - Données de l'employé au format JSON
 * @returns {Promise<void>}
 */
export const ajouterEmploye = async (employeData) => {
  try {
    console.log("bouda");
    const response = await apiClient.post(ADMIN_ENDPOINTS.EMPLOYE.CREATE, employeData);
    console.log(response.data);
    return response.status ;
  } catch (error) {
    throw handleServiceError(error);
  }
};




/**
 * Ajouter un employé
 * @param {Object} employeData - Données de l'employé au format JSON
 * @returns {Promise<void>}
 */
export const searchAllEmployes = async (employeData) => {

    try {

        console.log("bouda med");
      const response = await apiClient.post(ADMIN_ENDPOINTS.EMPLOYE.SEARCH, employeData);
        
      console.log(response.data);
      return response.data;

    } catch (error) {
      throw handleServiceError(error);
    }
  };


  export const getAllEmployes = async () => {

    try {

      const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOYE.GET_ALL_EMPLOYES);
        
      console.log(response.data);
      return response.data;

    } catch (error) {
      throw handleServiceError(error);
    }
  };

/**
 * Récupérer un employé par son ID
 * @param {number} id - ID de l'employé
 * @returns {Promise<Object>}
 */
export const getEmployeById = async (id) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOYE.GET_BY_ID.replace('{id}', id));
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Récupérer un employé par son email
 * @param {string} email - Email de l'employé
 * @returns {Promise<Object>}
 */
export const getEmployeByEmail = async (email) => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOYE.GET_BY_EMAIL.replace('{email}', email));
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Récupérer tous les employés
 * @returns {Promise<Array<Object>>}
 */
export const getAllEmploye = async () => {
  try {
    const response = await apiClient.get(ADMIN_ENDPOINTS.EMPLOYE.GET_ALL);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Rechercher des employés par mot-clé
 * @param {string} keyword - Terme de recherche
 * @returns {Promise<Array<Object>>}
 */
export const searchEmployes = async (keyword) => {
  try {
    const response = await apiClient.get(`${ADMIN_ENDPOINTS.EMPLOYE.SEARCH}?keyword=${encodeURIComponent(keyword)}`);
    return response.data;
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Mettre à jour un employé
 * @param {number} id - ID de l'employé
 * @param {Object} employeData - Données mises à jour
 * @returns {Promise<void>}
 */
export const updateEmploye = async (id, employeData) => {
  try {
    await apiClient.put(ADMIN_ENDPOINTS.EMPLOYE.UPDATE.replace('{id}', id), employeData);
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Supprimer un employé
 * @param {number} id - ID de l'employé
 * @returns {Promise<void>}
 */
export const deleteEmploye = async (id) => {
  try {
    await apiClient.delete(ADMIN_ENDPOINTS.EMPLOYE.DELETE.replace('{id}', id));
  } catch (error) {
    throw handleServiceError(error);
  }
};


/**
 * Affecter des employés à un shift pour un jour spécifique
 * @param {Array<number>} employeIds - IDs des employés à affecter
 * @param {number} shiftId - ID du shift
 * @param {number} jourId - ID du jour
 * @returns {Promise<void>}
 */
export const affecterEmployesUnJour = async (employeIds, shiftId, jourId) => {
  try {
    await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.ASSIGN_ONE_DAY, null, {
      params: {
        employeIds,
        shiftId,
        jourId
      },
      paramsSerializer: {
        indexes: null // Pour éviter les crochets dans les paramètres array
      }
    });
  } catch (error) {
    throw handleServiceError(error);
  }
};

/**
 * Affecter des employés à un shift pour tous les jours
 * @param {Array<number>} employeIds - IDs des employés à affecter
 * @param {number} emploiId - ID de l'emploi du temps
 * @param {number} shiftId - ID du shift
 * @returns {Promise<void>}
 */
export const affecterEmployesTousLesJours = async (employeIds, emploiId, shiftId) => {
  try {
    await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.ASSIGN_ALL_DAYS, null, {
      params: {
        employeIds,
        emploiId,
        shiftId
      },
      paramsSerializer: {
        indexes: null
      }
    });
  } catch (error) {
    console.log(error);
    throw handleServiceError(error);
  }
};

/**
 * Affecter des employés à un shift pour des jours spécifiques
 * @param {Array<number>} employeIds - IDs des employés à affecter
 * @param {number} shiftId - ID du shift
 * @param {Array<number>} joursIds - IDs des jours
 * @returns {Promise<void>}
 */
export const affecterEmployesJoursSpecifiques = async (employeIds, shiftId, joursIds) => {
  try {
    await apiClient.post(ADMIN_ENDPOINTS.EMPLOI_DU_TEMPS.ASSIGN_SPECIFIC_DAYS, null, {
      params: {
        employeIds,
        shiftId,
        joursIds
      },
      paramsSerializer: {
        indexes: null
      }
    });
  } catch (error) {
    throw handleServiceError(error);
  }
};



export const updateEmployesDayOff = async (values) => {
  try {
    await apiClient.post(ADMIN_ENDPOINTS.EMPLOYE.UPDATE_DAY_OFF, values);
  } catch (error) {
    throw handleServiceError(error);
  }
};




/**
 * Gestion centralisée des erreurs
 * @param {Error} error - Erreur à traiter
 * @returns {Error} - Erreur avec message formaté
 */
export const handleServiceError = (error) => {
  let errorMessage = "Une erreur s'est produite";

  if (error.response) {
    switch (error.response.status) {
      case 400:
        errorMessage = "Données invalides";
        break;
      case 401:
        errorMessage = "Non autorisé";
        break;
      case 403:
        errorMessage = "Accès refusé";
        break;
      case 404:
        errorMessage = "Employé non trouvé";
        break;
      case 409:
        errorMessage = "Conflit détecté";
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
  updateEmployesDayOff,
  getJoursById,

  affecterShiftsPersonnalises,
  effectuerAllShift,
  ajouterEmploiDuTemps,
  updateEmploiDuTemps,
  deleteEmploiDuTemps,
  getEmploiDuTempsActif,
  handleServiceError,
  affecterEmployesUnJour,
  affecterEmployesTousLesJours,
  affecterEmployesJoursSpecifiques
};