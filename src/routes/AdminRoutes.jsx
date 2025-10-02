import React from 'react'
import { Route, Routes, Navigate } from "react-router-dom";


// Existing Imports
import { useNavigate } from 'react-router-dom';


import AdminHomePage from '../pages/admin/HomePage';

// New Imports for Etudiant and Enseignant
import EtudiantListPage from '../pages/admin/etudiant/EtudiantListPage';
import EtudiantFormPage from '../pages/admin/etudiant/EtudiantFormPage';
import EnseignantListPage from '../pages/admin/enseignant/EnseignantListPage';
import EnseignantFormPage from '../pages/admin/enseignant/EnseignantFormPage';




// 

import DepartementListPage from '../pages/admin/departements/DepartementListPage';
import DepartementFormPage from '../pages/admin/departements/DepartementFormPage';
import DepartementDetailsPage from '../pages/admin/departements/DepartementDetailsPage';



import ModuleFormPage from '../pages/admin/module/ModuleFormPage';
import ModuleListPage from '../pages/admin/module/ModuleListPage';


import BlocListPage from '../pages/admin/bloc/BlocListPage';
import BlocFormPage from '../pages/admin/bloc/BlocFormPage';
import BlocDetailsPage from '../pages/admin/bloc/BlocDetailsPage';


import FiliereFormPage from '../pages/admin/filiere/FiliereFormPage';
import FiliereListPage from '../pages/admin/filiere/FiliereListPage';


import PromotionListPage from '../pages/admin/promotions/PromotionListPage';
import PromotionFormPage from '../pages/admin/promotions/PromotionFormPage';
import PromotionDetails from '../pages/admin/promotions/PromotionDetails';


import EmploiDuTempsList from '../pages/admin/emploiDuTemps/EmploiDuTempsList';
import EmploiDuTempsDetails from '../pages/admin/emploiDuTemps/EmploiDuTempsDetails';
import EmploiDuTempsCreate from '../pages/admin/emploiDuTemps/EmploiDuTempsCreate';




export default function AdminRoutes() {
  return (
    <Routes>
        
    <Route index element={<AdminHomePage />} />
    
    {/* Etudiant Routes */}
    <Route path="etudiants" element={<EtudiantListPage />} />
    <Route path="etudiants/new" element={<EtudiantFormPage />} />
    <Route path="etudiants/edit/:id" element={<EtudiantFormPage />} />




    {/* Enseignant Routes */}
    <Route path="enseignants" element={<EnseignantListPage />} />
    <Route path="enseignants/new" element={<EnseignantFormPage />} />
    <Route path="enseignants/edit/:id" element={<EnseignantFormPage />} />


     {/* Enseignant Routes */}
    <Route path="modules" element={<ModuleListPage />} />
    <Route path="modules/new" element={<ModuleFormPage />} />
    <Route path="modules/edit/:id" element={<ModuleFormPage />} />

     <Route path="departements" element={<DepartementListPage />} />
        <Route path="departements/new" element={<DepartementFormPage />} />
        <Route path="departements/edit/:id" element={<DepartementFormPage />} />
        <Route path="departements/details/:id" element={<DepartementDetailsPage />} /> {/* Nouvelle route pour les détails */}

    <Route path="filiere" element={<FiliereListPage />} />
        <Route path="filiere/new" element={<FiliereFormPage />} />

     <Route path="promotions" element={<PromotionListPage />} />
  <Route path="promotions/new" element={<PromotionFormPage />} />
  <Route path="promotions/edit/:id" element={<PromotionFormPage />} />
   <Route path="promotions/details/:id" element={<PromotionDetails />} />
        
        
      <Route path="blocs" element={<BlocListPage />} />
    <Route path="blocs/new" element={<BlocFormPage />} />
    <Route path="blocs/edit/:id" element={<BlocFormPage />} />
    <Route path="blocs/:id" element={<BlocDetailsPage />} />

    <Route path="emploi-du-temps" element={<EmploiDuTempsList />} />
    <Route path="emploi-du-temps/add" element={<EmploiDuTempsCreate />} />
    <Route path="emploi-du-temps/:id" element={<EmploiDuTempsDetails/>} />
   
    
    
  </Routes>
  )
}
