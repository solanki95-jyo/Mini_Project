import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ViewApplication() {
  const location = useLocation();
  const id = location?.state?.id || null;

  const navigate = useNavigate();

  const [application, setApplication] = useState({});

  function getApplication() {
    console.log(id);
    axios.get(`http://localhost:3333/application/${id}`)
      .then((res) => {
        console.log(res.data);
        setApplication(res.data);
      })
      .catch((error) => {
        console.error('Error fetching application:', error);
      });
  }

  useEffect(() => {
    getApplication();
  }, []);

  const handleClick = (status) => {
    axios.put(`http://localhost:3333/verification/${id}/${status}`)
    .then((res)=>{
      if(res.status===200){
        alert("status updated");
      navigate("/dashboard/loanApplications");
      }
      
    })
    .catch((err)=>{console.log(err)})
  };

  

  return (
    <div>
      <h4>Customer Name: {application.customerName}</h4>
      <p>Age: {application.customerAge}</p>
      <p>Mobile Number: {application.customerMobileNumber}</p>
      <p>Alternate Mobile Number: {application.customerAdditionalMobileNumber}</p>
      <p>Pancard No: {application.pancardNo}</p>
      <p>Email: {application.customerEmail}</p>
      <p>D.O.B: {application.customerDateOfBirth}</p>
      <p>Required Loan: {application.customerTotalLoanRequired}</p>
      <p>Required Tenure: {application.requiredTenure}</p>
      <p>Down Payment: {application.customerDownPayment}</p>
      <p>Loan Status: {application.loanStatus}</p>

      <h4>Dependent Information</h4>
      <p>No. of family members: {application.dependentInformation?.noOfFamilyMembers}</p>
      <p>No. of children: {application.dependentInformation?.noOfChild}</p>
      <p>Marital Status: {application.dependentInformation?.maritalStatus}</p>
      <p>Dependent Members: {application.dependentInformation?.dependentMembers}</p>
      <p>Family Income: Rs. {application.dependentInformation?.familyIncome}</p>

      <h4>Customer Address</h4>
      <h3>Permanent Address</h3>
      <p>Area: {application.customerAddress?.permanentAddress?.areaName}</p>
      <p>City: {application.customerAddress?.permanentAddress?.cityName}</p>
      <p>House Number: {application.customerAddress?.permanentAddress?.houseNumber}</p>
      <p>Street No: {application.customerAddress?.permanentAddress?.streetName}</p>
      <p>State: {application.customerAddress?.permanentAddress?.state}</p>
      <p>District: {application.customerAddress?.permanentAddress?.district}</p>
      <p>Pincode: {application.customerAddress?.permanentAddress?.pincode}</p>

      <h3>Local Address</h3>
      <p>Area: {application.customerAddress?.localAddress?.areaName}</p>
      <p>City: {application.customerAddress?.localAddress?.cityName}</p>
      <p>House Number: {application.customerAddress?.localAddress?.houseNumber}</p>
      <p>Street No: {application.customerAddress?.localAddress?.streetName}</p>
      <p>State: {application.customerAddress?.localAddress?.state}</p>
      <p>District: {application.customerAddress?.localAddress?.district}</p>
      <p>Pincode: {application.customerAddress?.localAddress?.pincode}</p>

      <h3>All Personal Documents</h3>
      {application.allPersonalDocuments && (
        <>
          {Object.entries(application.allPersonalDocuments).map(([key, value]) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <p style={{ marginRight: '10px' }}>{key.replace(/([A-Z])/g, ' $1').trim()}:</p>
              <input type="checkbox" checked={!!value} readOnly />
            </div>
          ))}
        </>
      )}

      {/* Buttons for Verify and Reject */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button onClick={()=>{handleClick("verified")}} style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', borderRadius: '5px' }}>
          Verify
        </button>
        <button onClick={()=>{handleClick("rejected")}} style={{ padding: '10px 20px', backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '5px' }}>
          Reject
        </button>
      </div>
    </div>
  );
}

export default ViewApplication;
