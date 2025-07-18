import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function LoanDisbursement() {
  const [sanctionLetters, setSanctionLetters] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAcceptedSanctionLetters();
  }, []);

  const fetchAcceptedSanctionLetters = async () => {
    try {
      const response = await fetch("http://localhost:7777/ah/getalldata");

      if (!response.ok) {
        throw new Error("Failed to fetch sanction letters");
      }

      const data = await response.json();

      // ✅ Only filter status === "Accepted" (case-insensitive)
      const acceptedLetters = data.filter(
        (letter) =>
          letter.status &&
          letter.status.toLowerCase() === "accepted"
      );

      setSanctionLetters(acceptedLetters);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDisbursement = (sanctionId) => {
    setMessage(`Loan Disbursed for Sanction ID: ${sanctionId}`);

    const updatedLetters = sanctionLetters.map((letter) =>
      letter.sanctionId === sanctionId
        ? { ...letter, isDisbursed: true }
        : letter
    );

    setSanctionLetters(updatedLetters);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Loan Disbursement</h2>

      {message && <Alert variant="info">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
          <p>Loading data...</p>
        </div>
      ) : sanctionLetters.length === 0 ? (
        <p>No accepted sanction letters available.</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Applicant Name</th>
              <th>Status</th>
              <th>Loan Disburse</th>
            </tr>
          </thead>
          <tbody>
            {sanctionLetters.map((letter) => (
              <tr key={letter.sanctionId}>
                <td>{letter.customerId}</td>
                <td>{letter.applicantName}</td>
                <td>{letter.status}</td>
                <td>
                  {letter.isDisbursed ? (
                    <Button variant="secondary" disabled>
                      Paid
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      onClick={() => handleDisbursement(letter.sanctionId)}
                    >
                      Pay
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default LoanDisbursement;
