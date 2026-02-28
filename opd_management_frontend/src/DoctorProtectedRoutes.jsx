import React from 'react'
import { Navigate } from 'react-router-dom';

function DoctorProtectedRoutes({children}) {
  const user = JSON.parse(localStorage.getItem("user"));
  if(!user){
    return <Navigate to="/login" replace />;
  }
  return children
}

export default DoctorProtectedRoutes;