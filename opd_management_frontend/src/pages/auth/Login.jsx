import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoginValidationSchema } from "./ValidationSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCheckCircle } from "react-icons/fa";

function Login({ baseURL }) {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const initialValues = {
        email: "",
        password: "",
    };

    useEffect(() => {
        axios
            .get(baseURL + "/Users")
            .then((res) => setUsers(res.data))
            .catch((err) => console.log(err));
    }, [baseURL]);

    const { handleChange, handleSubmit, handleBlur, values, errors, touched } =
        useFormik({
            initialValues,
            validationSchema: LoginValidationSchema,
            onSubmit: (values) => {
                localStorage.setItem("user", JSON.stringify(values));
                toast.success("Welcome back");
                navigate("/", { replace: true });
            },
        });

    return (
        <section className="vh-100">
            <div className="container-fluid">
                <div className="row">

                    {/* LEFT SIDE */}
                    <div className="col-sm-6 px-0 col-12 d-sm-block position-relative">
                        <img
                            src="/assets/auth2.jpg"
                            alt="Login"
                            className="w-100 vh-100 img-fluid"
                            style={{ objectFit: "cover", objectPosition: "left" }}
                        />
                        {/* Overlay */}
                        <div className="image-overlay d-flex flex-column justify-content-center px-5">

                            <h1 className="text-white fw-bold mb-3">
                                Smart OPD Management
                            </h1>

                            <p className="text-light mb-4">
                                Manage appointments, patients, billing and records
                                efficiently with our secure system.
                            </p>

                            <ul className="text-light small list-unstyled">
                                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2"/> Digital Patient Records</li>
                                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2"/> Easy Appointment Scheduling</li>
                                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2"/> Secure Data Management</li>
                                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2"/> Real-time Reporting</li>
                            </ul>

                        </div>
                    </div>


                    {/* RIGHT SIDE IMAGE */}
                    <div className="col-sm-6 col-12 text-black">

                        <div className="d-flex flex-column align-items-center my-5 ms-xl-4">

                            {/*  SLOGAN ABOVE CARD */}
                            <div className="text-center mb-4 mt-0">
                                <h2 className="fw-bold gradient-text animate-text">
                                    Caring Beyond Prescriptions
                                </h2>
                                <p className="text-muted">
                                    Smart & secure OPD management system
                                </p>
                            </div>

                            {/*  LOGIN CARD */}
                            <form
                                className="shadow-lg p-4 py-2 bg-white d-flex flex-column justify-content-center"
                                style={{ width: "60%", height: "450px" }}
                                onSubmit={handleSubmit}
                            >

                                <h5 className="fw-normal mb-4 text-center">
                                    Login to your account
                                </h5>

                                {/* EMAIL */}
                                <div className="mb-4">
                                    <label className="form-label">Email address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control form-control-md"
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.email}
                                    />
                                    {errors.email && touched.email && (
                                        <small className="text-danger">{errors.email}</small>
                                    )}
                                </div>

                                {/* PASSWORD */}
                                <div className="mb-4">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control form-control-md"
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.password}
                                    />
                                    {errors.password && touched.password && (
                                        <small className="text-danger">{errors.password}</small>
                                    )}
                                </div>

                                {/* BUTTON */}
                                <div className="d-grid mb-3">
                                    <button className="btn btn-info btn-md rounded-pill " type="submit">
                                        Login
                                    </button>
                                </div>

                                {/* LINKS */}
                                <p className="text-center small mb-2">
                                    <a href="#!" className="text-muted">Forgot password?</a>
                                </p>

                                <p className="text-center">
                                    Don't have an account?{" "}
                                    <Link to="/signup" className="link-info fw-semibold">
                                        Signup
                                    </Link>
                                </p>

                            </form>

                        </div>
                    </div>


                </div>
            </div>
        </section>
    );
}

export default Login;
