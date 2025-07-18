import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

function LoanApplications() {

  const [enquiries, setEnquiries] = useState([]);
  const navigate = useNavigate();
  

  const getAllApplications = () => {
    axios.get("http://localhost:3333/OeEnquiries/submitted")
      .then((res) => {
        console.log(res.data);
        setEnquiries(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  const handleView = (id)=>{
    
      navigate("/dashboard/viewApplication",{state:{id:id}});
  }

  useEffect(() => {
    getAllApplications();
  }, []);

  return (
    <div className="container mt-5">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Customer Id</th>
            <th>Name</th>
            <th>Loan Status</th>
            <th>View Application</th>
          </tr>
        </thead>
        <tbody>
          {
            enquiries.map((enq, index) => (
              <tr key={index}>
                <td>{enq.customerId}</td>
                <td>{enq.customerName}</td>
                <td>{enq.loanStatus}</td>
                <td><button onClick={()=>{handleView(enq.customerId)}} className='btn' style={{backgroundColor:"#001f3f",color:"white",border:"none"}}>View</button></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default LoanApplications;
