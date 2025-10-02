// apiClient.js
import axios from "axios";
import { useForbidden } from "../contexts/ForbiddenContext";
import React from "react";

const apiUrl = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: `${apiUrl}/api/v1`,
  timeout: 10000,
  withCredentials: true,
});

// Fonction pour rafraîchir le token
const refreshAuthToken = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) throw new Error('No refresh token available');
    
    const response = await axios.post(
      `${apiUrl}/api/klns-care/v1/auth/refresh`,
      { refreshToken }
    );
    
    const { access_token, refresh_token } = response.data;
    
    localStorage.setItem('token', access_token);
    if (refresh_token) {
      localStorage.setItem('refreshToken', refresh_token);
    }
    
    return access_token;
  } catch (error) {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    throw error;
  }
};

// Créer un wrapper pour utiliser le hook dans l'intercepteur
const withForbiddenHandler = (apiClient) => {
  const ForbiddenHandler = ({ children }) => {
    const { showForbiddenDialog } = useForbidden();

    // Intercepteur de requête
    apiClient.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        config.headers['Content-Type'] = 'application/json';
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Intercepteur de réponse
    apiClient.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;
        console.log(error.response);
        
        if (!error.response) {
          console.error('Erreur réseau');
          return Promise.reject(error);
        }
        
        if (status === 403 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            const newToken = await refreshAuthToken();
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return apiClient(originalRequest);
          } catch (refreshError) {
            showForbiddenDialog();
            return Promise.reject(refreshError);
          }
        }
        
        switch (status) {
          case 403:
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            window.location.href = '/login';
            break;
            
          case 401:
            // Vérifie le type d'erreur dans la réponse
            const errorType = error.response?.data?.errorCode;
            
            if (errorType === 'TOKEN_REVOKED') {
              // Cas 1: Token révoqué - afficher le dialogue
              showForbiddenDialog({
                title: "Session expirée",
                message: "Votre session est active sur un autre appareil ou onglet. Veuillez vous reconnecter pour rétablir la connexion ici.",
                countdownDuration: 300, // 5 minutes
                redirectUrl: "/login",
                buttonText: "Se reconnecter"
              });
            } 
            else if (errorType === 'TOKEN_EXPIRED' && !originalRequest._retry) {
              // Cas 2: Token expiré - tenter de le rafraîchir
              originalRequest._retry = true;
              try {
                const newToken = await refreshAuthToken();
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return apiClient(originalRequest);
              } catch (refreshError) {
                // Si le refresh échoue, traiter comme une erreur normale
                localStorage.removeItem('token');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
                //window.location.href = '/login';
              }
            }
            else {
              // Cas 3: Autres erreurs 401 - déconnexion standard
              localStorage.removeItem('token');
              localStorage.removeItem('refreshToken');
              localStorage.removeItem('user');
              //window.location.href = '/login';
            }
            break;
            
          default:
            console.error(`Erreur ${status}:`, error.message);
        }
        
        return Promise.reject(error);
      }
    );

    return children;
  };

  return ForbiddenHandler;
};

export default apiClient ;
export { withForbiddenHandler } ;
