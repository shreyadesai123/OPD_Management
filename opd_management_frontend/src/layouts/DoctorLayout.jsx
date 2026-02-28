import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DoctorLayout() {

  
  return (
    <>
      {/* Sidebar + Navbar */}
      <Sidebar />

      {/* Page Content */}
      <main>
        <div className="container-fluid">
          <Outlet />
        </div>
      </main>
    </>
  );
}

export default DoctorLayout;
