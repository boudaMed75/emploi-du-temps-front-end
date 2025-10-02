// import { createBrowserRouter, RouterProvider, Navigate, Outlet } from "react-router-dom";
// import App from "../App";
// import Login from "../pages/Login";
// import AdminDashboard from "../pages/admin/AdminDashboard";
// import UserDashboard from "../pages/user/UserDashboard";
// import AdminProfile from "../pages/admin/AdminProfile";
// import UserProfile from "../pages/user/AdminProfile";
// import NotFound from "../pages/NotFound";



// // 
// import EmployePage from "../pages/admin/employe/EmployePage";
// import AjouterEmployePage from "../pages/admin/employe/AjouterEmployePage";

// const ProtectedRoute = ({ role }) => {
//   const auth = { token: true, role: "admin" }; // Remplacez par votre vrai état d'authentification

//   if (!auth.token) {
//     return <Navigate to="/login" replace />;
//   }

//   if (role && auth.role !== role) {
//     return <Navigate to="/" replace />;
//   }

//   return <Outlet />;
// };




import React from 'react'

import { Routes, Route,Navigate } from "react-router-dom"
import ProtectedRoute from '../security/ProtectedRoute';
import AdminRoutes from './AdminRoutes';
import UserRoutes from './UserRoutes';
import MangerRoutes from './MangerRoutes';
import LoginPage from '../pages/Login';
import App from '../App';
import RecruitmentForm from '../pages/PostulerPage';


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/postoler" element={<RecruitmentForm />} />
      <Route element={<App />} >
        <Route element={<ProtectedRoute role={"admin"} />}>
          <Route path="espace-employe/admin/*" element={<AdminRoutes />} />
        </Route>
        <Route element={<ProtectedRoute role={"admin"} />}>
          <Route path="espace-employe/gestionnaire/*" element={<MangerRoutes />} />
        </Route>
        <Route element={<ProtectedRoute role={"etudiant"} />}>
          <Route path="espace-employe/etudiant/*" element={<UserRoutes />} />
        </Route>
        </Route>
      
    </Routes>
   
  )
}
