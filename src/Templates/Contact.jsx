import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Contact.css'; 

function Contact() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Contact Us</h2>

      <Row className="mb-5">
        <Col md={6} className="mx-auto">
          <h4>Customer Care</h4>
          <p>
            Our dedicated customer care team is here to assist you with any inquiries or concerns you may have regarding our car loan services. 
            We strive to provide you with the best support possible.
          </p>
          <p>
            You can reach us through the following channels:
          </p>
          <ul>
            <li><strong>Phone:</strong> 1-800-123-4567</li>
            <li><strong>Email:</strong> support@autofinance.com</li>
            <li><strong>Operating Hours:</strong> Monday to Friday, 9 AM - 6 PM</li>
          </ul>
        </Col>
      </Row>

    </Container>
  );
}

export default Contact;
