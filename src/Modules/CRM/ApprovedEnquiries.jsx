import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ApprovedEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function approvedEnquiries() {
    
    axios.get("http://localhost:1111/enquiryByStatus/approved")
      .then((res) => {
        console.log(res.data);
        setEnquiries(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch enquiries.");
      });
  }

  function applyForm(id){
    navigate("/dashboard/applyLoan", { state: { id: id } });
  }


  useEffect(() => {
    approvedEnquiries();
  }, []);

  return (
    <div className="container mt-1">
      <h2 className="mb-1 text-center">Enquiries List</h2>
      {/* {error && <div className="alert alert-danger">{error}</div>} */}
      <hr />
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
            <th>Apply loan</th>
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
                <td><button className="btn" style={{ backgroundColor: ' #5cb85c'}}>
                  {enq.enquiryStatus}
                </button>
                </td>
                <td>{enq.cibilScore.cibilScore}</td>
                <td><button onClick={()=>{applyForm(enq.customerId)}} className='btn btn-link'>Apply</button></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default ApprovedEnquiries;
