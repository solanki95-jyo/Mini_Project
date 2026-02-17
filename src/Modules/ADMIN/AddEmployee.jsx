import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
//import { BsCheckCircleFill, BsXCircleFill } from 'react-icons/bs';

const AddEmployee = () => {
  const EmployeeType = {
    RELATIONAL_EXECUTIVE: 'Relational_Executive',
    OPERATIONAL_EXECUTIVE: 'Operational_Executive',
    CREDIT_MANAGER: 'Credit_Manager',
    ACCOUNT_HEAD: 'Account_Head',
    ADMIN: 'Admin'
  };

  const [employee, setEmployee] = useState({
    empFirstName: '',
    empLastName: '',
    empEmail: '',
    empSalary: '',
    empAge: '',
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
  const [usernameError, setUsernameError] = useState('');
  const [usernameAvailable, setUsernameAvailable] = useState(null);
  const [lastCheckedUsername, setLastCheckedUsername] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const empImageRef = useRef();
  const empPancardRef = useRef();
  const debounceTimer = useRef(null);

  const checkUsernameExists = async (userName) => {
    try {
      const res = await axios.get(`http://localhost:9090/emp/checkUsername/${userName}`);
      return res.data === true;
    } catch (err) {
      console.error("Error checking username:", err);
      return false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee(prev => ({ ...prev, [name]: value }));

    if (name === 'userName') {
      setUsernameAvailable(null);
      setUsernameError('');
      if (debounceTimer.current) clearTimeout(debounceTimer.current);

      debounceTimer.current = setTimeout(async () => {
        if (value.trim() !== '' && value !== lastCheckedUsername) {
          const exists = await checkUsernameExists(value);
          setLastCheckedUsername(value);
          if (exists) {
            setUsernameAvailable(false);
            setUsernameError('Username already exists. Please choose a different one.');
          } else {
            setUsernameAvailable(true);
            setUsernameError('');
          }
        }
      }, 500);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const { name } = e.target;
    if (file) {
      if (name === 'empImage') {
        setPreviewImage(URL.createObjectURL(file));
      } else if (name === 'empPancard') {
        if (file.type === "application/pdf") {
          setPreviewPancard(null);
        } else {
          setPreviewPancard(URL.createObjectURL(file));
        }
      }
      setEmployee(prev => ({ ...prev, [name]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (!employee.empImage || !employee.empPancard) {
      alert("Please upload both employee image and PAN card.");
      setIsSubmitting(false);
      return;
    }

    try {
      const exists = await checkUsernameExists(employee.userName);
      if (exists) {
        setUsernameError("Username already exists. Please choose a different one.");
        setUsernameAvailable(false);
        setIsSubmitting(false);
        return;
      }

      const formData = new FormData();
      const employeeInfo = {
        empFirstName: employee.empFirstName,
        empLastName: employee.empLastName,
        empEmail: employee.empEmail,
        empSalary: employee.empSalary,
        empAge: employee.empAge,
        userType: employee.userType,
        userName: employee.userName,
        password: employee.password,
        dateOfBirth: employee.dateOfBirth
      };

      formData.append("info", JSON.stringify(employeeInfo));
      formData.append("image", employee.empImage);
      formData.append("pancard", employee.empPancard);

      await axios.post(`http://localhost:9090/emp/saveEmployee`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Employee added successfully!");
      setEmployee({
        empFirstName: '', empLastName: '', empEmail: '', empSalary: '', empAge: '',
        userType: EmployeeType.RELATIONAL_EXECUTIVE,
        userName: '', password: '', dateOfBirth: '',
        empImage: null, empPancard: null
      });
      setPreviewImage(null);
      setPreviewPancard(null);
      setUsernameAvailable(null);
      setUsernameError('');
      empImageRef.current.value = null;
      empPancardRef.current.value = null;
    } catch (error) {
      console.error("Error adding employee:", error);
      alert(`Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`container mt-5 ${darkMode ? 'bg-dark text-light' : ''}`}>
      <div className="d-flex justify-content-end mb-3">
        <div className="form-check form-switch">
          <input className="form-check-input" type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} id="darkModeToggle" />
          <label className="form-check-label" htmlFor="darkModeToggle">Dark Mode</label>
        </div>
      </div>
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h2 className="mb-0">Add New Employee</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {["empFirstName", "empLastName", "empEmail", "dateOfBirth", "empSalary", "empAge"].map((field, index) => (
                <div className="col-md-6" key={index}>
                  <div className="form-floating mb-3">
                    <input
                      type={field === 'empEmail' ? 'email' : field === 'dateOfBirth' ? 'date' : 'text'}
                      className="form-control"
                      name={field}
                      value={employee[field]}
                      onChange={handleChange}
                      required
                    />
                    <label className="text-dark fw-semibold">
                      {field.replace('emp', '').replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                  </div>
                </div>
              ))}

              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <select className="form-select" name="userType" value={employee.userType} onChange={handleChange} required>
                    {Object.entries(EmployeeType).map(([key, value]) => (
                      <option key={key} value={value}>{value.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                  <label className="text-dark fw-semibold">Employee Type</label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating mb-3 position-relative">
                  <input
                    type="text"
                    className={`form-control ${usernameError ? 'is-invalid' : usernameAvailable ? 'is-valid' : ''}`}
                    name="userName"
                    value={employee.userName}
                    onChange={handleChange}
                    required
                  />
                  <label className="text-dark fw-semibold">Username</label>
                  {usernameError && <div className="invalid-feedback">{usernameError}</div>}
                  {usernameAvailable && <div className="valid-feedback">Username is available</div>}
                  <div className="position-absolute end-0 top-50 translate-middle-y me-3">
                    {usernameAvailable === true && <BsCheckCircleFill className="text-success" size={20} />}
                    {usernameAvailable === false && <BsXCircleFill className="text-danger" size={20} />}
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={employee.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                  />
                  <label className="text-dark fw-semibold">Password</label>
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label text-dark fw-semibold">Employee Image</label>
                <input
                  type="file"
                  className="form-control"
                  name="empImage"
                  onChange={handleFileChange}
                  ref={empImageRef}
                  accept="image/*"
                  required
                />
                {previewImage && <img src={previewImage} alt="Image Preview" className="mt-2 img-thumbnail" width="150" />}
              </div>

              <div className="col-md-6">
                <label className="form-label text-dark fw-semibold">PAN Card (Image or PDF)</label>
                <input
                  type="file"
                  className="form-control"
                  name="empPancard"
                  onChange={handleFileChange}
                  ref={empPancardRef}
                  accept="image/*,.pdf"
                  required
                />
                {employee.empPancard?.type === "application/pdf" ? (
                  <p className="text-muted mt-2">PDF file selected</p>
                ) : previewPancard && (
                  <img src={previewPancard} alt="PAN Preview" className="mt-2 img-thumbnail" width="150" />
                )}
              </div>
            </div>

            <div className="d-grid mt-4">
              <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Adding...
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
