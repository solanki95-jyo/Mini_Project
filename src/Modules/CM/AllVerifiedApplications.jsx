import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';

function AllVerifiedApplications() {
  const [verifiedEnquiries, setVerifiedEnquiries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const prevSnapshot = useRef([]);

  useEffect(() => {
    fetchVerifiedAndSanctionedEnquiries();

    const interval = setInterval(() => {
      fetchVerifiedAndSanctionedEnquiries(true);
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  const fetchVerifiedAndSanctionedEnquiries = async (isPoll = false) => {
    try {
      const [verifiedRes, sanctionedRes] = await Promise.all([
        axios.get('http://localhost:4444/creditManager/loanStatus/verified'),
        axios.get('http://localhost:4444/creditManager/loanStatus/Sanctioned'),
      ]);

      const combined = [...verifiedRes.data, ...sanctionedRes.data];
      const sorted = combined.sort((a, b) => {
        const order = ['verified', 'sanctioned'];
        return order.indexOf(a.loanStatus) - order.indexOf(b.loanStatus);
      });

      if (isPoll) {
        const prevIds = prevSnapshot.current.map((e) => e.customerId + e.loanStatus).sort();
        const newIds = sorted.map((e) => e.customerId + e.loanStatus).sort();
        const hasChanged = JSON.stringify(prevIds) !== JSON.stringify(newIds);

        if (hasChanged) {
          setVerifiedEnquiries(sorted);
          prevSnapshot.current = sorted;
        }
      } else {
        setVerifiedEnquiries(sorted);
        prevSnapshot.current = sorted;
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const generateSanctionLetter = async (customerId) => {
    try {
      const response = await axios.put(
        `http://localhost:4444/SanctionLetter/${customerId}`,
        {},
        { responseType: 'blob' }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `SanctionLetter_${customerId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      fetchVerifiedAndSanctionedEnquiries();
    } catch (error) {
      console.error('Error generating sanction letter:', error);
    }
  };

  const sendEmailToCustomer = async (customerId) => {
    try {
      await axios.post(`http://localhost:4444/sendEmail/${customerId}`);
      alert('Email sent successfully!');
      fetchVerifiedAndSanctionedEnquiries();
    } catch (error) {
      console.error('Failed to send email:', error);
    }
  };

  const handleConfirmGenerate = async () => {
    if (selectedCustomer) {
      await generateSanctionLetter(selectedCustomer.customerId);
      alert('Sanction Letter generated successfully!');
      setShowModal(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4 text-center">Verified & Sanctioned Applications</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center">
          <thead className="table-dark">
            <tr>
              <th>Customer ID</th>
              <th>Full Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>CIBIL</th>
              <th>Loan Status</th>
              <th>Sanction</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {verifiedEnquiries.length > 0 ? (
              verifiedEnquiries.map((e) => (
                <tr key={e.customerId}>
                  <td>{e.customerId}</td>
                  <td>{e.customerName}</td>
                  <td>{e.customerMobileNumber}</td>
                  <td>{e.customerEmail}</td>
                  <td>
                    Score: {e.cibil?.cibilScore ?? 'N/A'} <br />
                    Status: {e.cibil?.status ?? 'N/A'}
                  </td>
                  <td>
                    <span
                      className={`badge bg-${
                        e.loanStatus === 'verified'
                          ? 'success'
                          : e.loanStatus === 'Sanctioned'
                          ? 'primary'
                          : 'secondary'
                      }`}
                    >
                      {e.loanStatus.charAt(0).toUpperCase() + e.loanStatus.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => {
                        setSelectedCustomer(e);
                        setShowModal(true);
                      }}
                    >
                      📄 Generate
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => sendEmailToCustomer(e.customerId)}
                    >
                      📧 Send
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No verified or sanctioned applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && selectedCustomer && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Sanction Letter</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
                </div>
                <div className="modal-body">
                  <p><strong>ID:</strong> {selectedCustomer.customerId}</p>
                  <p><strong>Name:</strong> {selectedCustomer.customerName}</p>
                  <p><strong>Mobile:</strong> {selectedCustomer.customerMobileNumber}</p>
                  <p><strong>Email:</strong> {selectedCustomer.customerEmail}</p>
                  <p><strong>CIBIL Score:</strong> {selectedCustomer.cibil?.cibilScore}</p>
                  <p><strong>Status:</strong> {selectedCustomer.cibil?.status}</p>
                  <p><strong>Loan Status:</strong> {selectedCustomer.loanStatus}</p>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={handleConfirmGenerate}>
                    Generate Sanction Letter
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}

export default AllVerifiedApplications;
