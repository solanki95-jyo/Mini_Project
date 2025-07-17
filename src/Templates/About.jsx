import React from 'react';
import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './About.css'; 

function About() {
  return (
    <>
      <header className="about-header mb-5">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3 text-light" style={{
                background: 'linear-gradient(to right, #fff, #aaa)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                animation: 'fadeInDown 0.8s ease'
            }}>About AutoFinance</h1>
            <p className="fs-3 text-light mb-0" style={{
                textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                animation: 'fadeIn 1s ease 0.3s both'
            }}>Your trusted partner for car financing solutions since 2010</p>
        </div>
      </header>

      <main className="container mb-5">
        <section className="row g-4 mb-5">
          <div className="col-md-6">
            <h2 className="mb-4 text-dark">Our Story</h2>
            <p className="text-muted mb-4">Founded in 2010, we've helped over 50,000 customers finance their dream vehicles</p>
            <p>We're committed to making car ownership accessible through:</p>
            <ul className="list-unstyled">
              <li className="mb-2"><i className="bi bi-check-circle-fill  me-2"></i>Lowest interest rates in the market</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill  me-2"></i>Instant approval process</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill  me-2"></i>Flexible repayment options</li>
            </ul>
          </div>
          <div className="col-md-6 d-flex align-items-center">
            <div className="p-4 bg-light rounded">
              <i className="bi bi-car-front display-1 "></i>
              <p className="mt-3">We help you drive your dream car with easy financing solutions.</p>
            </div>
          </div>
        </section>

        <section className="mb-5">
          <div className="text-center mb-5">
            <h2 className="text-dark">Why AutoFinance?</h2>
            <p className="text-muted">Award-winning service with industry-leading approval rates</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm">
                <div className="card-body text-center">
                  <i className="bi bi-speedometer2 display-4  mb-3"></i>
                  <h3>Fast Approval</h3>
                  <p>Get approval in as little as 15 minutes with our streamlined process.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm">
                <div className="card-body text-center">
                  <i className="bi bi-currency-dollar display-4  mb-3"></i>
                  <h3>Low Rates</h3>
                  <p>Starting from just 5.99% APR - the most competitive rates available.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm">
                <div className="card-body text-center">
                  <i className="bi bi-clock-history display-4 mb-3"></i>
                  <h3>Flexible Terms</h3>
                  <p>Choose repayment periods from 1 to 7 years to fit your budget.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;
