import React, { useState } from "react";

/* ---------------- DEMO DATA ---------------- */

const demoQueue = [
  {
    appointmentId: "APT1001",
    tokenNo: 1,
    time: "09:00 AM",
    status: "Waiting",
    patient: {
      id: "P001",
      name: "Rahul Sharma",
      age: 32,
      gender: "Male",
      mobile: "9876543210",
    },
    reason: "Fever & Cold",
  },
  {
    appointmentId: "APT1002",
    tokenNo: 2,
    time: "09:20 AM",
    status: "In Progress",
    patient: {
      id: "P002",
      name: "Priya Mehta",
      age: 26,
      gender: "Female",
      mobile: "9876500001",
    },
    reason: "Headache",
  },
  {
    appointmentId: "APT1003",
    tokenNo: 3,
    time: "09:45 AM",
    status: "Completed",
    patient: {
      id: "P003",
      name: "Amit Verma",
      age: 45,
      gender: "Male",
      mobile: "9876512345",
    },
    reason: "Diabetes Follow-up",
  },
];

const demoPatients = [
  {
    id: "P001",
    name: "Rahul Sharma",
    age: 32,
    gender: "Male",
    mobile: "9876543210",
    bloodGroup: "O+",
    lastVisit: "2026-02-14",
    totalVisits: 5,
  },
  {
    id: "P002",
    name: "Priya Mehta",
    age: 26,
    gender: "Female",
    mobile: "9876500001",
    bloodGroup: "A+",
    lastVisit: "2026-02-16",
    totalVisits: 3,
  },
  {
    id: "P003",
    name: "Amit Verma",
    age: 45,
    gender: "Male",
    mobile: "9876512345",
    bloodGroup: "B+",
    lastVisit: "2026-02-16",
    totalVisits: 12,
  },
  {
    id: "P004",
    name: "Sneha Patel",
    age: 29,
    gender: "Female",
    mobile: "9876522222",
    bloodGroup: "AB+",
    lastVisit: "2026-01-30",
    totalVisits: 2,
  },
];

/* ---------------- COMPONENT ---------------- */

function TodaysQueue() {
  const [queue, setQueue] = useState(demoQueue);
  const [patients] = useState(demoPatients);
  const [search, setSearch] = useState("");

  /* ----- Update Queue Status ----- */
  const updateStatus = (id, newStatus) => {
    const updated = queue.map((item) =>
      item.appointmentId === id
        ? { ...item, status: newStatus }
        : item
    );
    setQueue(updated);
  };

  /* ----- Filter Patients ----- */
  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const getBadgeColor = (status) => {
    if (status === "Waiting") return "warning";
    if (status === "In Progress") return "primary";
    if (status === "Completed") return "success";
    return "secondary";
  };

  return (
    <div className="container-fluid p-4">
      {/* <h3 className="text-center mb-4 fw-bold">
        Doctor Dashboard
      </h3> */}

      <div className="row">

        {/* ---------------- TODAY QUEUE ---------------- */}
        <div className="col-12 mb-4">
          <div className="card shadow">
            <div className="card-header text-white fw-semibold" style={{backgroundColor: "#0d87d8ed"}}>
              Today’s Queue
            </div>
            <div className="card-body table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Token</th>
                    <th>Name</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {queue.map((item) => (
                    <tr key={item.appointmentId}>
                      <td>{item.tokenNo}</td>
                      <td>{item.patient.name}</td>
                      <td>{item.time}</td>
                      <td>
                        <span
                          className={`badge bg-${getBadgeColor(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        {item.status !== "Completed" && (
                          <>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() =>
                                updateStatus(
                                  item.appointmentId,
                                  "In Progress"
                                )
                              }
                            >
                              Start
                            </button>
                            <button
                              className="btn btn-sm btn-outline-success"
                              onClick={() =>
                                updateStatus(
                                  item.appointmentId,
                                  "Completed"
                                )
                              }
                            >
                              Complete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        

      </div>
    </div>
  );
}

export default TodaysQueue;
