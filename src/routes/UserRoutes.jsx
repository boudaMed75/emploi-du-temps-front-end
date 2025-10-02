import React from 'react'


import { Route, Routes, Navigate } from "react-router-dom";



import { useNavigate } from 'react-router-dom';
import LeaveRequestPage from '../pages/user/UserDemande';

import EmployeeDashboard from '../pages/user/UserDashboard';
import { EmployeeTimetable } from '../pages/user/TimeLinePage';

import DemandeCongePage from '../pages/user/conge/DemandeCongePage';

import DemandeConge from '../pages/user/conge/DemandeConge';
import MesCongePage from '../pages/user/conge/MesConguePage';


import EtudiantDashboard from '../pages/etudinat/etudiantPage';
export default function UserRoutes() {
  return (
    <Routes>
        
    <Route index element={<EtudiantDashboard />} />
    
    
   
  </Routes>
  )
}
