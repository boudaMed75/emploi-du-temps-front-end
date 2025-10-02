import { useState , useEffect} from 'react'


import { DashboardLayout } from './componant/DashboardLayout'
import { DashboardPage } from './componant/DashbordPage'
import { Outlet } from "react-router-dom"

import { useDispatch } from 'react-redux';
import { fetchEmploye } from './features/employe/employeSlice';
import { Toaster } from "@/components/ui/sonner";
function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchEmploye());
  
  }, [dispatch]);
  const [count, setCount] = useState(0)

  return (
    <>
       <DashboardLayout>
       <Toaster position="top-right" />
      <Outlet />
    </DashboardLayout>
    </>
  )
}

export default App
