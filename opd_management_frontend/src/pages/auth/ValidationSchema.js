import React from 'react'
import { object, ref, string } from 'yup'

export const SignupValidationSchema = object({
    name: string().trim().required("Name is required").min(2),
    email: string().trim().required("Invalid Email", "/[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/"),
    mobile: string().trim().required().matches(/^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/, "Invalid Indian Mobile No."),
    address: string().trim().required("Address is required"),
    specialization: string().trim().required("Specialization is required"),
    qualification: string().trim().required("Qualification is required"),
    clinic_name: string().trim().required("Clinic Name is required"),
    password: string().trim().required("Password is required").min(8),
    cPassword: string().trim().required("Confirm password is required").oneOf([ref('password'), null], "Password must match")
}) 
  
export const LoginValidationSchema = object({
    email: string().trim().required("Invalid Email", "/[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/"),
    password: string().trim().required()
}) 
