import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const ShowAllEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('http://localhost:9090/emp/getAllEmployees');
        setEmployees(response.data);
      } catch (err) {
        console.error("Error fetching employees:", err);
        setError("Failed to fetch employee data.");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const getImageUrl = (base64) => base64 ? `data:image/jpeg;base64,${base64}` : null;

  const handleUpdate = (emp) => {
    navigate('/dashboard/updateEmployee', { state: { employeeData: emp } });
  };

  return (
    <div className="container py-5" style={{ fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f8f9fa' }}>
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-header bg-primary text-white rounded-top-4">
          <h3 className="mb-0">👥 Employee Directory</h3>
        </div>

        <div className="card-body">
          {loading && <div className="alert alert-info">Loading employees...</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          {!loading && !error && employees.length > 0 && (
            <div className="table-responsive">
              <table className="table table-hover table-bordered align-middle">
                <thead className="table-light">
                  <tr className="text-center">
                    <th>ID</th>
                    <th>👤 Name</th>
                    <th>📧 Email</th>
                    <th>💰 Salary</th>
                    <th>🎂 Age</th>
                    <th>🧑‍💼 Type</th>
                    <th>👨‍💻 Username</th>
                    <th>📅 DOB</th>
                    <th>🖼️ Photo</th>
                    <th>🪪 PAN</th>
                    <th>⚙️ Action</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr key={emp.empId} className="text-center">
                      <td>{emp.empId}</td>
                      <td>{emp.empFirstName} {emp.empLastName}</td>
                      <td>{emp.empEmail}</td>
                      <td><span className="badge bg-success">₹{emp.empSalary}</span></td>
                      <td>{emp.empAge}</td>
                      <td><span className="badge bg-info text-dark">{emp.userType}</span></td>
                      <td>{emp.userName}</td>
                      <td>{emp.dateOfBirth}</td>
                      <td>
                        {emp.empImage ? (
                          <img
                            src={getImageUrl(emp.empImage)}
                            alt="Employee"
                            className="rounded-circle border"
                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                          />
                        ) : (
                          <span className="text-muted">N/A</span>
                        )}
                      </td>
                      <td>
                        {emp.empPancard ? (
                          <img
                            src={getImageUrl(emp.empPancard)}
                            alt="PAN"
                            className="border rounded"
                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                          />
                        ) : (
                          <span className="text-muted">N/A</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleUpdate(emp)}
                        >
                          ✏️ Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && !error && employees.length === 0 && (
            <div className="alert alert-warning">No employees found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowAllEmployees;
