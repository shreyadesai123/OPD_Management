import React from 'react'
import { Link } from 'react-router-dom';

function Receptionist() {
  const receptionistData = [
    {
      id: 1,
      name: "Anjali Sharma",
      email: "anjali.sharma@hospital.com",
      address: "MG Road, Ahmedabad",
      shift: "Morning (8AM - 4PM)",
      mobile: "9876543210"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya.patel@hospital.com",
      address: "Satellite, Ahmedabad",
      shift: "Evening (2PM - 10PM)",
      mobile: "9123456780"
    },
    {
      id: 3,
      name: "Riya Mehta",
      email: "riya.mehta@hospital.com",
      address: "Navrangpura, Ahmedabad",
      shift: "Night (10PM - 6AM)",
      mobile: "9988776655"
    }
  ];
  return (
    <div className='container'>
      <div className="d-flex justify-content-between mb-4">
        <h3>Receptionists</h3>
        <Link to={"/add-receptionist"} className='btn text-white px-4 py-2' style={{ backgroundColor: "rgb(0, 179, 255)" }}>
          Add
        </Link>
      </div>
      <div className="shadow-lg">
        <table class="table table-striped container my-4 shadow-lg">
          <thead style={{ backgroundColor: "rgb(0, 179, 255)" }}>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Address</th>
              <th scope="col">Shift</th>
              <th scope="col">Mobile No.</th>
            </tr>
          </thead>
          <tbody>
            {
              receptionistData.map((receptionist, index) => (
                <tr key={index}>
                  <th scope="col">{index + 1}</th>
                  <th scope="col">{receptionist.name}</th>
                  <th scope="col">{receptionist.email}</th>
                  <th scope="col">{receptionist.address}</th>
                  <th scope="col">{receptionist.shift}</th>
                  <th scope="col">{receptionist.mobile}</th>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Receptionist