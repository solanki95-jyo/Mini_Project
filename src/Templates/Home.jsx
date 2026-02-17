import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-banner">
        <h1>Welcome to Car Loan Management System</h1>
        <p>
          Simplify car loan applications, track approvals, and manage customer
          records efficiently.
        </p>
        <button className="btn-primary">Apply for Loan</button>
      </div>

      <div className="home-cards">
        <div className="card">
          <h2>Apply for Car Loan</h2>
          <p>Submit new car loan applications quickly and easily online.</p>
        </div>
        <div className="card">
          <h2>Track Loan Status</h2>
          <p>Check application status and monitor approval progress.</p>
        </div>
        <div className="card">
          <h2>Generate Sanction Letter</h2>
          <p>Automatically generate sanction letters and EMI details for customers.</p>
        </div>
      </div>
    </div>
  );
}
