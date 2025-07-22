import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState(null);
  const [cibil, setCibil] = useState(null);

  function getAllEnquiries() {
    axios.get("http://localhost:3333/OeEnquiries")
      .then((res) => {
        console.log(res.data);
        setEnquiries(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch enquiries.");
      });
  }

  function checkCibil(customerId) {
    axios.put("http://localhost:3333/checkcibil/" + customerId)
      .then((res) => {
        console.log(res.data);
        if (res.status === 200) {
          setCibil(res.data);
          getAllEnquiries();
        }

      })
      .catch((err) => {
        console.log(err);
      })
  }

  useEffect(() => {
    getAllEnquiries();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Enquiries List</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Mobile No</th>
            <th>Email</th>
            <th>Pancard No</th>
            <th>Enquiry Status</th>
            <th>Cibil</th>
            <th>Check Cibil</th>

          </tr>
        </thead>
        <tbody>
          {
            enquiries.map((enq, index) => (
              <tr key={index}>
                <td>{enq.firstName}</td>
                <td>{enq.lastName}</td>
                <td>{enq.age}</td>
                <td>{enq.mobileNo}</td>
                <td>{enq.email}</td>
                <td>{enq.pancardNo}</td>
                <td><button className="btn" style={{ backgroundColor: enq.enquiryStatus === 'Rejected' ? ' #dc3545' : enq.enquiryStatus === 'Approved' ? '#5cb85c' : '#E4A11B' }}>
                  {enq.enquiryStatus}
                </button>
                </td>
                <th>{enq.cibilScore?.cibilScore ?? "N/A"}</th>
                <th><button onClick={() => { checkCibil(enq.customerId) }} className='btn btn-link'>Check</button></th>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default Enquiries;
