import React from 'react'


import { Route,Routes,Navigate } from 'react-router-dom'


import PointagePage from '../pages/manger/Absene'

export default function MangerRoutes() {

    return(
        <Routes>
         
        <Route index element={<PointagePage />} />
        <Route path="pointage" element={<PointagePage />} />
        
   
   </Routes>
    )

}
