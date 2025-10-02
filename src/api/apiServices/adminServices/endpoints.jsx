export const ADMIN_ENDPOINTS = {
  EMPLOYE: {
    BASE: '/admin/employe',
    SEARCH: '/admin/employe/search',
    CREATE: '/admin/employe/ajouter',
    GET_BY_ID: '/admin/employe/{id}',
    GET_BY_EMAIL: '/admin/employe/email/{email}',
    GET_ALL: '/admin/employe',
    UPDATE: '/admin/employe/{id}',
    DELETE: '/admin/employe/{id}',
    GET_ALL_EMPLOYES: '/admin/employe/getAll',
    UPDATE_DAY_OFF: '/admin/employe/afficter-repos',
  },
  SHIFTS: {
    BASE: '/auth/shifts',
    GET_BY_ID: '/auth/shifts/{id}',
    GET_ALL: '/auth/shifts',
    UPDATE: '/auth/shifts/{id}',
    DELETE: '/auth/shifts/{id}'
  },
  EMPLOI_DU_TEMPS: {
    BASE: '/auth/emploi-du-temps',
    CREATE: '/auth/emploi-du-temps',
    FIND_BY_ID: '/auth/emploi-du-temps/{id}',
    UPDATE: '/auth/emploi-du-temps/{id}',
    DELETE: '/auth/emploi-du-temps/{id}',
    GET_ACTIF: '/auth/emploi-du-temps/actif',
    AUTO_ASSIGN_SHIFTS: '/auth/emploi-du-temps/{id}/shifts/auto-assign',
    CUSTOM_ASSIGN_SHIFTS: '/auth/emploi-du-temps/{id}/shifts/custom-assign',
    FIND_JOUR_BY_ID: '/auth/emploi-du-temps/jours/{id}',
    ASSIGN_ONE_DAY: '/auth/emploi-du-temps/un-jour',
    ASSIGN_ALL_DAYS: '/auth/emploi-du-temps/tous-les-jours',
    ASSIGN_SPECIFIC_DAYS: '/auth/emploi-du-temps/jours-specifiques',
    EMPLOYE_WORKED : '/auth/emploi-du-temps/employes/employe-worker',
},


DEMANDE_CONGE: {
  BASE: '/admin/demande-conge',
  GET_ALL: '/admin/demande-conge/getAll',
  GET_BY_ID: '/admin/demande-conge/{id}',
  ACCEPTER: '/admin/demande-conge/{id}/accepter',
  REFUSER: '/admin/demande-conge/{id}/refuser'
},
CONGE: {
  BASE: '/admin/conge',
  ACTUELS: '/admin/conge/actuels',
  PAR_MOIS: '/admin/conge/mois/{mois}',
  PAR_EMPLOYE: '/admin/conge/employe/{employeId}',
  FUTURS: '/admin/conge/futurs',
  PASSES: '/admin/conge/passes'
},
CANDIDAT: {
  BASE: '/admin/candidat',
  SEARCH: '/admin/candidat/search',
  STATUT: '/admin/candidat/statut/{statut}',
  PLANIFIER_ENTRETIEN: '/admin/candidat/{id}/planifier-entretien',
  EXAMINER: '/admin/candidat/{id}/examiner',
  VALIDER: '/admin/candidat/{id}/valider',
  REFUSER: '/admin/candidat/{id}/refuser'
},
BLOC: {
    BASE: '/api/admin/blocs',
    CREATE: '/api/admin/blocs',
    GET_BY_ID: '/api/admin/blocs/{id}',
    GET_ALL: '/api/admin/blocs',
    UPDATE: '/api/admin/blocs/{id}',
    DELETE: '/api/admin/blocs/{id}'
  }
};



export const USER_ENDPOINTS = {
  CONGE: {
    BASE: '/user/conge',
    DEMANDER: '/user/conge/demander',
    MES_DEMANDES: '/user/conge/mes-demandes'
  }
};


