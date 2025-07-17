import React, { useState } from 'react';
import { Button, Form, Container, Card } from 'react-bootstrap';

function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [emi, setEmi] = useState(null);

  const calculateEmi = () => {
    const principal = parseFloat(loanAmount);
    const calculatedInterest = parseFloat(interestRate) / (12 * 100);
    const calculatedTenure = parseFloat(tenure) * 12;

    const emiValue = (principal * calculatedInterest * Math.pow(1 + calculatedInterest, calculatedTenure)) /
      (Math.pow(1 + calculatedInterest, calculatedTenure) - 1);

    setEmi(emiValue.toFixed(2));
  };

  return (
    <Container className="mt-4 d-flex justify-content-center">
      <Card className="shadow p-4" style={{ width: '100%', maxWidth: '500px' }}>
        <h1 className="text-center">EMI Calculator</h1>
        <Form>
          <Form.Group controlId="loanAmount">
            <Form.Label>Loan Amount:</Form.Label>
            <Form.Control
              type="number"
              step="any"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="Enter loan amount"
            />
          </Form.Group>

          <Form.Group controlId="interestRate" className="mt-3">
            <Form.Label>Interest Rate (% p.a):</Form.Label>
            <Form.Control
              type="number"
              step="any"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Enter interest rate"
            />
          </Form.Group>

          <Form.Group controlId="tenure" className="mt-3">
            <Form.Label>Tenure (years):</Form.Label>
            <Form.Control
              type="number"
              step="any"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure in years"
            />
          </Form.Group>

          <div className="d-flex justify-content-center mt-4">
            <Button
              variant="primary"
              className="w-50"
              onClick={calculateEmi}
              style={{
                backgroundColor: '#001f3f',
                borderColor: '#001f3f',
              }}
            >
              Calculate EMI
            </Button>
          </div>
        </Form>

        {emi !== null && (
          <div className="mt-4 text-center">
            <h2>Your Monthly EMI: ₹{emi}</h2>
          </div>
        )}
      </Card>
    </Container>
  );
}

export default EmiCalculator;
