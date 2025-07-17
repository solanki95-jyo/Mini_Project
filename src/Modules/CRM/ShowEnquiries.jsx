import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ShowEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function getAllEnquiries(status=null) {
    let url="http://localhost:1111/enquiry";
    if(status!==null){
      url = `http://localhost:1111/enquiryByStatus/${status}`
    }
    axios.get(url)
      .then((res) => {
        console.log(res.data);
        setEnquiries(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch enquiries.");
      });
  }

  function updateEnquiry(id) {
    console.log(id);
    navigate("/dashboard/updateEnquiry", { state: id });
  }

  function deleteEnquiry(id) {
    axios.delete(`http://localhost:1111/enquiry/${id}`)
      .then((res) => {
        alert(res.data);
        getAllEnquiries();
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to delete enquiries.");
      });
  }


  useEffect(() => {
    getAllEnquiries();
  }, []);

  return (
    <div className="container mt-1">
      <div className="btnDiv">
        <button className="btn statusBtn" onClick={()=>{getAllEnquiries("approved")}}>Approved</button>
        <button className="btn statusBtn" onClick={()=>{getAllEnquiries("rejected")}}>Rejected</button>
        <button className="btn statusBtn" onClick={()=>{getAllEnquiries("pending")}}>Pending</button>
      </div>
      <h2 className="mb-1 text-center">Enquiries List</h2>
      {error && <div className="alert alert-danger">{error}</div>}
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
            <th>Update</th>
            <th>Delete</th>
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
                <td>{enq.cibilScore?.cibilScore ?? "N/A"}</td>
                <td><button onClick={() => { updateEnquiry(enq.customerId) }} className='btn' style={{ paddingLeft: "1rem" }}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
                  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                </svg></button></td>
                <td><button onClick={() => { deleteEnquiry(enq.customerId) }} className='btn'><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                </svg></button></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default ShowEnquiries;
