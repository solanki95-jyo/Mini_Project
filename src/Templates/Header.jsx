import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import './Header.css';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg hb shadow-sm sticky-top">
      <div className="container">
        <Link to={'home'} className="navbar-brand">AutoFinance</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to={'home'} className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to={'about'} className="nav-link">About Us</Link>
            </li>
            <li className="nav-item">
              <Link to={'emicalculator'} className="nav-link">EMI Calculator</Link>
            </li>
            <li className="nav-item">
              <Link to={'login'} className="nav-link">Login</Link>
            </li>
            <li className="nav-item">
              <Link to={'contact'} className="nav-link">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
