import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const AddEmployee = () => {
  
  const EmployeeType = {
    RELATIONAL_EXECUTIVE: 'Relational_Executive',
    OPERATIONAL_EXECUTIVE: 'Operational_Executive',
    CREDIT_MANAGER: 'Credit_Manager',
    ACCOUNT_HEAD: 'Account_Head'
  };

  const [employee, setEmployee] = useState({
    empFirstName: '',
    empLastName: '',
    empEmail: '',
    empSalary: 0,
    empAge: 0,
    userType: EmployeeType.RELATIONAL_EXECUTIVE,
    userName: '',
    password: '',
    dateOfBirth: '',
    empImage: null,
    empPancard: null
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [previewPancard, setPreviewPancard] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (e.target.name === 'empImage') {
          setPreviewImage(reader.result);
        } else {
          setPreviewPancard(reader.result);
        }
      };
      reader.readAsDataURL(file);

      
      const fileReader = new FileReader();
      fileReader.onload = (event) => {
        const arrayBuffer = event.target.result;
        setEmployee(prev => ({
          ...prev,
          [e.target.name]: new Uint8Array(arrayBuffer)
        }));
      };
      fileReader.readAsArrayBuffer(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await axios.post('/api/employees', employee);
      console.log('Employee added successfully:', response.data);
      alert('Employee added successfully!');
      setEmployee({
        empFirstName: '',
        empLastName: '',
        empEmail: '',
        empSalary: 0,
        empAge: 0,
        userType: EmployeeType.RELATIONAL_EXECUTIVE,
        userName: '',
        password: '',
        dateOfBirth: '',
        empImage: null,
        empPancard: null
      });
      setPreviewImage(null);
      setPreviewPancard(null);
    } catch (error) {
      console.error('Error adding employee:', error);
      alert(`Error adding employee: ${error.response?.data?.message || error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg text-white">
          <h2 className="mb-0">Add New Employee</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              
              {/* Personal Information */}
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="empFirstName"
                    name="empFirstName"
                    value={employee.empFirstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                  />
                  <label htmlFor="empFirstName">First Name</label>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="empLastName"
                    name="empLastName"
                    value={employee.empLastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                  />
                  <label htmlFor="empLastName">Last Name</label>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="empEmail"
                    name="empEmail"
                    value={employee.empEmail}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                  />
                  <label htmlFor="empEmail">Email</label>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="date"
                    className="form-control"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={employee.dateOfBirth}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="dateOfBirth">Date of Birth</label>
                </div>
              </div>

              {/* Work Information */}
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <select
                    className="form-select"
                    id="userType"
                    name="userType"
                    value={employee.userType}
                    onChange={handleChange}
                    required
                  >
                    <option value={EmployeeType.RELATIONAL_EXECUTIVE}>Relational Executive</option>
                    <option value={EmployeeType.OPERATIONAL_EXECUTIVE}>Operational Executive</option>
                    <option value={EmployeeType.CREDIT_MANAGER}>Credit Manager</option>
                    <option value={EmployeeType.ACCOUNT_HEAD}>Account Head</option>
                  </select>
                  <label htmlFor="userType">Employee Type</label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="number"
                    className="form-control"
                    id="empSalary"
                    name="empSalary"
                    value={employee.empSalary}
                    onChange={handleChange}
                    step="0.01"
                    placeholder="Salary"
                    required
                  />
                  <label htmlFor="empSalary">Salary</label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="number"
                    className="form-control"
                    id="empAge"
                    name="empAge"
                    value={employee.empAge}
                    onChange={handleChange}
                    min="18"
                    placeholder="Age"
                    required
                  />
                  <label htmlFor="empAge">Age</label>
                </div>
              </div>

              {/* Authentication */}
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="userName"
                    name="userName"
                    value={employee.userName}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                  />
                  <label htmlFor="userName">Username</label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={employee.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                    minLength="8"
                  />
                  <label htmlFor="password">Password</label>
                </div>
              </div>

              {/* File Uploads */}
              <div className="col-md-6">
                <div className="mb-3">
                  <label htmlFor="empImage" className="form-label">Employee Image</label>
                  <input
                    type="file"
                    className="form-control"
                    id="empImage"
                    name="empImage"
                    onChange={handleFileChange}
                    accept="image/*"
                    required
                  />
                  {previewImage && (
                    <div className="mt-2">
                      <img src={previewImage} alt="Employee Preview" className="img-fluid rounded" />
                    </div>
                  )}
                </div>
              </div>

              <div className="col-md-6">
                <div className="mb-3">
                  <label htmlFor="empPancard" className="form-label">PAN Card</label>
                  <input
                    type="file"
                    className="form-control"
                    id="empPancard"
                    name="empPancard"
                    onChange={handleFileChange}
                    accept="image/*,.pdf"
                    required
                  />
                  {previewPancard && (
                    <div className="mt-2">
                      <img src={previewPancard} alt="PAN Card Preview" className="img-fluid rounded" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="d-grid gap-2 mt-4">
              <button 
                type="submit" 
                className="btn bg btn-lg text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Adding Employee...
                  </>
                ) : 'Add Employee'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
