import { useFormik } from "formik";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SignupValidationSchema } from "./ValidationSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCheckCircle } from "react-icons/fa";

function Signup({ baseURL }) {

  const [step, setStep] = useState(1);

  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    mobileno: "",
    age: "",
    password: "",
    cPassword: "",
    address: "",
    specialization: "",
    qualification: "",
    clinic_name: ""
  })
  // const initialValues = {
  //   name: "",
  //   email: "",
  //   mobileno: "",
  //   age: "",
  //   password: "",
  //   cPassword: "",
  //   address: "",
  //   specialization: "",
  //   qualification: "",
  //   clinic_name: ""
  // };

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(values)
    axios.post(baseURL + "/doctor/register", values)
      .then((res) => {
        console.log(res.data)
        navigate("/")
      })
      .catch(() => toast.error("Signup failed"));
  }

  // const { handleChange, handleSubmit, handleBlur, values, errors, touched, validateForm } =
  //   useFormik({
  //     initialValues,
  //     validationSchema: SignupValidationSchema,
  //     onSubmit: (values) => {
  //       console.log(values)
  //       axios.post(baseURL + "/doctor/register", values)
  //         .then((res) => {
  //           console.log(res.data)
  //           navigate("/")
  //         })
  //         .catch(() => toast.error("Signup failed"));
  //     },
  //   });

  return (
    <section className="vh-100">
      <div className="container-fluid">
        <div className="row">

          {/* LEFT SIDE - FORM */}
          <div className="col-sm-6 px-0 d-none d-sm-block position-relative">

            <img
              src="/assets/auth2.jpg"
              alt="Signup"
              className="w-100 vh-100"
              style={{ objectFit: "cover" }}
            />

            <div className="image-overlay d-flex flex-column justify-content-center px-5">

              <h1 className="text-white fw-bold mb-3">
                Smart OPD Management
              </h1>

              <p className="text-light mb-4">
                Manage appointments, patients, billing and records
                efficiently with our secure system.
              </p>

              <ul className="text-light small list-unstyled">
                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2" /> Digital Patient Records</li>
                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2" /> Easy Appointment Scheduling</li>
                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2" /> Secure Data Management</li>
                <li className="fs-6"><FaCheckCircle className="list-icons m-1 mb-2" /> Real-time Reporting</li>
              </ul>


            </div>

          </div>


          <div className="col-md-6 d-flex align-items-center justify-content-center bg-light">

            <form
              className="shadow-lg p-4 bg-white w-75"
            // style={{ maxWidth: "450px", width: "100%", borderRadius: "20px" }}
            // onSubmit={handleSubmit}
            >

              <div className="text-center mb-3">
                <h3 className="fw-bold">Create Account</h3>
                {/* <p className="text-muted small">
                  Join our OPD Management System
                </p> */}

                <div className="d-flex justify-content-center align-items-center mb-2 container">
                  <div className="text-center">
                    <div className={`step-circle ${step >= 1 ? "active" : ""}`}>1</div>
                    <small>Basic Info</small>
                  </div>

                  <div className="step-line ms-3"></div>

                  <div className="text-center">
                    <div className={`step-circle ${step >= 2 ? "active" : ""}`}>2</div>
                    <small>Professional Info</small>
                  </div>
                </div>
              </div>
              {
                step == 1 ? (
                  <>

                    {/* NAME */}
                    <div className="mb-3">
                      <label className="form-label small">Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-md"
                        placeholder='Enter your Name'
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.name}
                      />
                      {/* {errors.name && ( */}
                        {/* // <small className="text-danger">{errors.name}</small> */}
                      {/* )} */}
                    </div>

                    {/* EMAIL */}
                    <div className="mb-3">
                      <label className="form-label small">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-md"
                        placeholder='Enter your Email'
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.email}
                      />
                      {/* {errors.email && ( */}
                        {/* // <small className="text-danger">{errors.email}</small> */}
                      {/* )} */}
                    </div>

                    {/* AGE */}
                    <div className="mb-3">
                      <label className="form-label small">Age</label>
                      <input
                        type="number"
                        name="age"
                        className="form-control form-control-md"
                        placeholder='Enter your Age'
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.age}
                      />
                      {/* {errors.age && ( */}
                        {/* // <small className="text-danger">{errors.age}</small> */}
                      {/* )} */}
                    </div>

                    {/* MOBILE */}
                    <div className="mb-3">
                      <label className="form-label small">Mobile Number</label>
                      <input
                        type="tel"
                        name="mobileno"
                        className="form-control form-control-md"
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.mobileno}
                      />
                      {/* {errors.mobileno && ( */}
                        {/* // <small className="text-danger">{errors.mobileno}</small> */}
                      {/* )} */}
                    </div>

                    {/* ADDRESS */}
                    <div className="mb-3">
                      <label className="form-label small">Address</label>
                      <input
                        type="text"
                        name="address"
                        className="form-control form-control-md"
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.address}
                      />
                      {/* {errors.address && ( */}
                        {/* // <small className="text-danger">{errors.address}</small> */}
                      {/* )} */}
                    </div>

                    <div className="d-grid mt-4">
                      <button
                        type="button"
                        onClick={() => {
                          // const errors = await validateForm()
                          // if (
                          //   !errors.name &&
                          //   !errors.email &&
                          //   !errors.mobileno &&
                          //   !errors.address
                          // ) 
                          // {
                          //   setStep(2)
                          // }
                          setStep(2)
                        }
                        }
                        className="btn btn-info rounded-pill"
                      >
                        Next
                      </button>
                    </div>
                  </>
                ) : step === 2 && (
                  <>

                    {/* CLINIC NAME */}
                    <div className="mb-3">
                      <label className="form-label small">Clinic Name</label>
                      <input
                        type="text"
                        name="clinic_name"
                        className="form-control form-control-md"
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.clinic_name}
                      />
                      {/* {errors.clinic_name && ( */}
                        {/* // <small className="text-danger">{errors.clinic_name}</small> */}
                      {/* )} */}
                    </div>

                    <div className="d-flex w-100">
                      {/* Specialization */}
                      <div className="mb-3 w-100 me-2">
                        <label className="form-label small">Specialization</label>
                        <input
                          type="text"
                          name="specialization"
                          className="form-control form-control-md"
                          onChange={handleChange}
                          // onBlur={handleBlur}
                          value={values.specialization}
                        />
                        {/* {errors.specialization && ( */}
                          {/* // <small className="text-danger">{errors.specialization}</small> */}
                        {/* )} */}
                      </div>

                      {/* Qualification */}
                      <div className="mb-3 w-100 ms-2 ">
                        <label className="form-label small">Qualification</label>
                        <input
                          type="text"
                          name="qualification"
                          className="form-control form-control-md"
                          onChange={handleChange}
                          // onBlur={handleBlur}
                          value={values.qualification}
                        />
                        {/* {errors.qualification && ( */}
                          {/* // <small className="text-danger">{errors.qualification}</small> */}
                        {/* )} */}
                      </div>
                    </div>

                    {/* PASSWORD */}
                    <div className="mb-3">
                      <label className="form-label small">Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control form-control-md"
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.password}
                      />
                      {/* {errors.password && ( */}
                        {/* // <small className="text-danger">{errors.password}</small> */}
                      {/* )} */}
                    </div>

                    {/*CONFIRM PASSWORD */}
                    <div className="mb-3">
                      <label className="form-label small">Confirm Password</label>
                      <input
                        type="password"
                        name="cPassword"
                        className="form-control form-control-md"
                        onChange={handleChange}
                        // onBlur={handleBlur}
                        value={values.cPassword}
                      />
                      {/* {errors.cPassword && ( */}
                        {/* // <small className="text-danger">{errors.cPassword}</small> */}
                      {/* )} */}
                    </div>

                    <div className="d-flex mt-4 w-100">
                      <button
                        type="button"
                        onClick={() => {
                          setStep(1)
                        }}
                        className="btn btn-warning rounded-pill w-100 mx-2"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        // onClick={() => {
                        //   console.log(values)
                        // }}
                        className="btn btn-info rounded-pill w-100 mx-2"
                      >
                        Create
                      </button>
                    </div>
                  </>
                )
              }



              <p className="text-center mt-3 mb-0">
                Already have an account?{" "}
                <Link to="/login" className="fw-semibold text-primary">
                  Login
                </Link>
              </p>

            </form>
          </div>



        </div>
      </div>

      {/* CUSTOM STYLES */}
      <style>
        {`
        .h-custom-2 {
          height: 100%;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background: linear-gradient(
            rgba(13, 110, 253, 0.75),
            rgba(99, 118, 147, 0.75)
          );
        }

        @media (min-width: 1025px) {
          .h-custom-2 {
            height: 100%;
          }
        }
      `}
      </style>

    </section>
  );
}

export default Signup;
