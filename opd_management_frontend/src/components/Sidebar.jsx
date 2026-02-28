import React from 'react'
import { FaBriefcaseMedical, FaClinicMedical, FaUserInjured } from 'react-icons/fa';
import { ImUserPlus } from 'react-icons/im';
import { IoPeople } from 'react-icons/io5';
import { LuTestTubeDiagonal, LuUserCog } from 'react-icons/lu';
import { MdOutlineDashboardCustomize } from 'react-icons/md';
import { Link, useNavigate } from 'react-router-dom'

function Sidebar() {
    const navigate = useNavigate()
    function handleLogout() {
        localStorage.removeItem("user");
        navigate("/login")
    }
    return (
        <div>
            {/* <!--Main Navigation--> */}
            <header>
                {/* <!-- Sidebar --> */}
                <nav id="sidebarMenu" class="collapse d-lg-block sidebar collapse bg-blue shadow-lg">
                    <div class="position-sticky">
                        <div class="list-group list-group-flush mx-3 mt-4">
                            <Link
                                to="/"
                                class="list-group-item bg-blue text-white py-2"
                                aria-current="true">
                                <MdOutlineDashboardCustomize className='fs-4 my-auto m-1' /><span>Dashboard</span>
                            </Link>
                            <Link to="/todays-queue" class="list-group-item bg-blue text-white py-2">
                                <IoPeople className='fs-5 my-auto m-1 mb-2' />
                                <span>Today’s Queue</span>
                            </Link>
                            <Link to="/patients" class="list-group-item bg-blue text-white py-2">
                                <FaUserInjured className='fs-5 my-auto m-1 mb-2' />
                                <span>Patients</span>
                            </Link>
                            <Link to="/receptionists" class="list-group-item bg-blue text-white py-2">
                                <LuUserCog className='fs-5 my-auto m-1 mb-2' />
                                <span>Reception</span>
                            </Link>
                            <Link to="/receptionists" class="list-group-item bg-blue text-white py-2">
                                <FaBriefcaseMedical className='fs-5 my-auto mb-2 m-1' />
                                <span>Medicine</span>
                            </Link>
                            <Link to="/receptionists" class="list-group-item bg-blue text-white py-2">
                                <ImUserPlus className='fs-5 my-auto m-1 mb-2' />
                                <span>Refferral-Center</span>
                            </Link>
                            <Link to="/receptionists" class="list-group-item bg-blue text-white py-2">
                                <LuTestTubeDiagonal className='fs-5 my-auto m-1 mb-2' />
                                <span>Tests</span>
                            </Link>
                        </div>
                    </div>
                </nav>
                {/* <!-- Sidebar --> */}

                {/* <!-- Navbar --> */}
                <nav id="main-navbar" class="navbar navbar-expand-lg bg-blue sticky-top shadow-lg" style={{ backgroundColor: "rgb(60, 194, 252)" }}>
                    {/* <!-- Container wrapper --> */}
                    <div class="container-fluid">
                        {/* <!-- Toggle button --> */}
                        <button data-mdb-button-init
                            class="navbar-toggler"
                            type="button"
                            data-mdb-collapse-init
                            data-mdb-target="#sidebarMenu"
                            aria-controls="sidebarMenu"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <i class="fas fa-bars"></i>
                        </button>

                        {/* <!-- Brand --> */}
                        <Link class="navbar-brand text-white" to="/">
                            <h4>OPD</h4>
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="btn btn-outline-danger fw-bold border border-2 border-danger">
                            Logout
                        </button>
                    </div>
                    {/* <!-- Container wrapper --> */}
                </nav>
                {/* <!-- Navbar --> */}
            </header>
            {/* <!--Main Navigation--> */}

            {/* <!--Main layout--> */}
            <main>
                <div class="container pt-5"></div>
            </main>
            {/* <!--Main layout--> */}
        </div>
    )
}

export default Sidebar