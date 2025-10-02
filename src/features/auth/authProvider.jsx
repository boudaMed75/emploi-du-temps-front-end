// src/context/AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const apiUrl = import.meta.env.VITE_API_URL;
const appTitle = import.meta.env.VITE_APP_TITLE;

console.log(`Connexion à l'API: ${apiUrl}`);

const AuthContext = createContext();

// Fonction de validation du JWT (simplifiée)
const validateJWTStructure = (token) => {
  return typeof token === 'string' && token.split('.').length === 3;
};

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    user: null,
    token: null,
    loading: true,
    error: null
  });
  

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = () => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (validateJWTStructure(storedToken)) {
          setAuthState({
            user,
            token: storedToken,
            loading: false,
            error: null
          });
          return;
        }
      } catch (e) {
        console.error("Erreur lors du parsing des données d'authentification", e);
      }
    }
    
    // Si les données sont invalides ou absentes
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthState(prev => ({
      ...prev,
      loading: false
    }));
  };

  const login = async (credentials) => {
    setAuthState(prev => ({ ...prev, error: null }));
    
    try {
      const response = await axios.post(
        `${apiUrl}/api/v1/auth/login`,
        {
          username: credentials.username,
          password: credentials.password
        }
      );

      console.log(response.data);

      const employee = response.data;

      // Validation des données reçues
      if (!employee?.access_token || !employee?.role) {
        throw new Error('Réponse du serveur incomplète');
      }

    //   if (!validateJWTStructure(employee.access_token)) {
    //     throw new Error('Format de token invalide');
    //   }

      // Normalisation du rôle
      const normalizedRole = employee.role.toLowerCase();
      const userData = {
        role: normalizedRole,
        email: employee.email || credentials.username ,
        name : employee.nom ,
        prenom : employee.prenom
      };

      // Mise à jour du state et du localStorage
      setAuthState({
        user: userData,
        token: employee.access_token,
        loading: false,
        error: null
      });

      localStorage.setItem('token', employee.access_token);
      localStorage.setItem('user', JSON.stringify(userData));

      return employee;

    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                         err.message || 
                         'Échec de l\'authentification. Veuillez réessayer.';
      
      setAuthState(prev => ({
        ...prev,
        error: errorMessage,
        loading: false
      }));
      
      console.error('Erreur de connexion:', err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      token: null,
      loading: false,
      error: null
    });
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{
      user: authState.user,
      token: authState.token,
      loading: authState.loading,
      error: authState.error,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};