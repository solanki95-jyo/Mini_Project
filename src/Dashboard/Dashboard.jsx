import React, { useEffect } from 'react';
import Profile from './Profile';
import SideNav from './SideNav';
import { Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import AddEmployee from '../Modules/ADMIN/AddEmployee';
import "./Dashboard.css";
import AddEnquiry from "../Modules/CRM/AddEnquiry";
import ShowEnquiries from "../Modules/CRM/ShowEnquiries";
import ShowAllEmployees from "../Modules/ADMIN/ShowAllEmployees"
import UpdateEmployee from "../Modules/ADMIN/UpdateEmployee"
import UpdateEnquiry from "../Modules/CRM/UpdateEnquiry"
import Enquiries from "../Modules/OE/Enquiries"
import ApplyLoan from "../Modules/CRM/ApplyLoan"
import ApprovedEnquiries from '../Modules/CRM/ApprovedEnquiries';

import LoanApplications from '../Modules/OE/LoanApplications';
import ViewApplication from '../Modules/OE/ViewApplication';

import LoanDisbursement from "../Modules/AH/LoanDisbursement";

import AllVerifiedApplications from '../Modules/CM/AllVerifiedApplications';

function Dashboard() {

  const { userType } = JSON.parse(localStorage.getItem("data"));
  console.log(userType);

  const routes = {
    ADMIN: [
      { path: "addEmployee", element: <AddEmployee /> },
      { path: "showAllEmployees", element: <ShowAllEmployees /> },
      { path: "updateEmployee", element: <UpdateEmployee /> }
    ],
    CRM: [
      { path: "addEnquiry", element: <AddEnquiry /> },
      { path: "showEnquiries", element: <ShowEnquiries /> },
      { path: "updateEnquiry", element: <UpdateEnquiry /> },
      { path: "applyLoan", element: <ApplyLoan /> },
      {path:"approvedEnquiries",element:<ApprovedEnquiries/>}
    ],
    OE: [

      { path: "enquiries", element: <Enquiries /> },
      { path: "loanApplications", element: <LoanApplications /> },
      { path: "viewApplication", element: <ViewApplication /> }
    ],
    AH: [
  { path: "loanDisbursement", element: <LoanDisbursement /> } 

]
,

    CM:[
      {path:"verifieddata",element:<AllVerifiedApplications/>}
    ]

  }


  useEffect(() => { console.log(userType) });

  return (
    <div className="container-fluid ">
      <div className="p-3 mb-2 bg text-white">
        <Profile />
      </div>

      <div className="d-flex" style={{ height: 'calc(100vh - 9rem)' }}>
        <div className="col-md-3 sidebar ">
          <SideNav />
        </div>

        <div className="col-md-9">
          <div className="p-3">
            <Routes>
              {
                routes[userType].map((route, index) => <Route key={index} path={route.path} element={route.element} />)
              }


            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
