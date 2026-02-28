import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Bounce, ToastContainer } from 'react-toastify'
import DoctorLayout from './layouts/DoctorLayout'
import Dashboard from './pages/doctor/Dashboard'
import ReceptionLayout from './layouts/ReceptionLayout'
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import ReceptionDashboard from './pages/reception/ReceptionDashboard'
import DoctorProtectedRoutes from './DoctorProtectedRoutes'
import Patients from './pages/doctor/Patients'
import Receptionist from './pages/doctor/Receptionist'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import AddReceptionist from './pages/doctor/AddReceptionist'
import TodaysQueue from './pages/doctor/TodaysQueue'

function App() {
  const baseURL = import.meta.env.VITE_BASE_URL;

  return (
    <BrowserRouter>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <Routes>

        {/* routes for doctor panel components */}
        <Route path='/' element={
          // <DoctorProtectedRoutes>
            <DoctorLayout />
          // </DoctorProtectedRoutes>
        }>
          <Route index element={<Dashboard />} />
          <Route path='/patients' element={<Patients />} />
          <Route path='/todays-queue' element={<TodaysQueue />} />
          <Route path='/add-receptionist' element={<AddReceptionist />} />
          <Route path='/receptionists' element={<Receptionist />} />
        </Route>
        
        {/* auth components routes for doctor panel */}
        <Route path='/login' element={<Login baseURL={baseURL} />} />
        <Route path='/signup' element={<Signup baseURL={baseURL} />} />

        {/* routes for admin panel components */}
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

        {/* routes for reception panel components */}
        <Route element={<ReceptionLayout />}>
          <Route index element={<ReceptionDashboard />} />
        </Route>


      </Routes>
    </BrowserRouter>
  )
}

export default App