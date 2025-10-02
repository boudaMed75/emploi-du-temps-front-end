import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { Provider } from "react-redux"
import { store } from './app/store'
import { AuthProvider } from './features/auth/authProvider'
import { ForbiddenProvider } from './contexts/ForbiddenContext'
import apiClient from './config/axiosConfig.jsx'
import { withForbiddenHandler } from './config/axiosConfig.jsx'

// Créer le handler pour les erreurs 403
const ForbiddenHandler = withForbiddenHandler(apiClient)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <ForbiddenProvider>
          <ForbiddenHandler>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </ForbiddenHandler>
        </ForbiddenProvider>
      </AuthProvider>
    </Provider>
  </StrictMode>
)