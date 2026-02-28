import React, { useState } from 'react'
import { toast } from 'react-toastify';

function AddReceptionist() {
    const [data, setData] = useState({
        name: "",
        email: "",
        mobile: "",
        gender: "",
        shift: "",
        address: "",
        password: ""
    })

    function handleChange(e){
        setData({...data, [e.target.id]: e.target.value})
    }

    function handleSubmit(e)
    {
        e.preventDefault();
        if(name == "" || email == "" || mobile == "" || gender == "" || shift == "" || address == "" || password == "")
        {
            toast.warning("All fields are required")
        }


    }
    return (
        <div className='container mx-auto'>
            <form class="row g-3 border border-muted shadow-lg p-3 py-1 mb-3 mx-auto">
            <h5 className='text-center mb-2'>Add Receptionist</h5>
                <div class="col-md-4">
                    <label for="name" class="form-label pt-0 mt-0 fw-bold small">Name</label>
                    <input onChange={handleChange} type="text" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="name" placeholder='Enter your Name' />
                </div>
                <div class="col-md-4">
                    <label for="email" class="form-label pt-0 mt-0 fw-bold small">Email</label>
                    <input onChange={handleChange} type="email" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="email" placeholder='Enter your Email' />
                </div>
                <div class="col-12 col-md-4">
                    <label for="mobile_no" class="form-label pt-0 mt-0 fw-bold small">Mobile No</label>
                    <input onChange={handleChange} type="text" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="mobile_no" placeholder='Enter your Mobile No.' />
                </div>
                    <div class="col-12 col-md-4">
                        <label for="address" class="form-label pt-0 mt-0 fw-bold small">Address</label>
                        <textarea type="text" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="address" placeholder='Enter your Address' />
                    </div>
                <div class="col-md-4">
                    <label for="gender" class="form-label pt-0 mt-0 fw-bold small">Gender</label>
                    <div className="d-flex align-items-center">
                        <input onChange={handleChange} type="radio" value="male" id="gender" className='mb-2 mx-1' />
                        <label for="gender" class="form-label pt-0 mt-0 fw-bold small me-3">Male</label>
                        <input onChange={handleChange} type="radio" value="female" id="gender" className='mb-2 mx-1' />
                        <label for="gender" class="form-label pt-0 mt-0 fw-bold small me-3">Female</label>
                        <input onChange={handleChange} type="radio" value="other" id="gender" className='mb-2 mx-1' />
                        <label for="gender" class="form-label pt-0 mt-0 fw-bold small me-3">Other</label>
                    </div>
                </div>

                <div class="col-12">
                    <label for="shift" class="form-label pt-0 mt-0 fw-bold small">Shift</label>
                    <div className="time-range">

                        {/* Start Time */}
                        <div className="time-box">
                            <input onChange={handleChange} type="number" 
                            className='form-control-md'
                            placeholder="HH" min="1" max="12" />
                            {/* <span>:</span> */}
                            <span className='fs-5'>:</span>
                            <input onChange={handleChange} type="number"
                            className='form-control-md'
                            placeholder="MM" min="0" max="59" />
                            <select className='form-control-md'>
                                <option>AM</option>
                                <option>PM</option>
                            </select>
                        </div>

                        <span className="mx-3 small">TO</span>

                        {/* End Time */}
                        <div className="time-box">
                            <input onChange={handleChange} type="number"
                            className='form-control-md'
                             placeholder="HH" min="1" max="12" />
                            <span className='fs-5'>:</span>
                            <input onChange={handleChange} type="number"
                            className='form-control-md'
                             placeholder="MM" min="0" max="59" />
                            <select className='form-control-md'>
                                <option>AM</option>
                                <option>PM</option>
                            </select>
                        </div>

                    </div>

                </div>

                <div class="col-12 col-md-6">
                    <label for="password" class="form-label pt-0 mt-0 fw-bold small">Password</label>
                    <input onChange={handleChange} type="password" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="passowrd" placeholder='Enter your Password' />
                </div>

                <div class="col-12 col-md-6">
                    <label for="password" class="form-label pt-0 mt-0 fw-bold small">Confirm Password</label>
                    <input onChange={handleChange} type="password" class="form-control form-control-md border border-secondary shadow-md rounded-3" id="passowrd" placeholder='Re-enter your Password' />
                </div>

                <div class="col-12 text-end">
                    <button type="submit" 
                    onClick={handleSubmit}
                    class="btn bg-blue btn-sm text-white mt-3 px-5 me-4 mb-3">Add</button>
                </div>
            </form>
        </div>
    )
}

export default AddReceptionist