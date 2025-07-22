import React from 'react';
import { Link } from "react-router-dom";


function SideNav() {

  const { userType } = JSON.parse(localStorage.getItem("data"));

  const links = {
    ADMIN: [
      { to: "/dashboard/addEmployee", name: "Add Employee" },
      { to: "/dashboard/showAllEmployees", name: "Show All Employees" },
      // {to:"/dashboard/updateEmployees",name:"Update Employee"}
    ],
    CRM: [
      { to: "/dashboard/addEnquiry", name: "Add Enquiry" },
      { to: "/dashboard/showEnquiries", name: "Show Enquiries" },
      { to: "/dashboard/updateEnquiry" },
      // {to:"/dashboard/applyLoan",name:"Apply Loan"},
      { to: "/dashboard/approvedEnquiries", name: "Approved Enquirires" }
    ],
    OE: [

      { to: "/dashboard/enquiries", name: "Enquiries" },
      { to: "/dashboard/loanApplications", name: "Loan Applications" }
    ],


    AH: [
      { to: "/dashboard/loanDisbursement", name: "Loan Disbursement" }
    ]
    ,

    CM: [
      { to: "/dashboard/verifieddata", name: "AllVerifiedApplications" }
    ]
  }

  return (
    <div className="d-flex flex-column p-3">
      {
        links[userType].map((link, index) => link.name ? <Link key={index} to={link.to} className="btn bg mb-2 text-center">{link.name}</Link> : null)
      }
    </div>
  );
}

export default SideNav;
