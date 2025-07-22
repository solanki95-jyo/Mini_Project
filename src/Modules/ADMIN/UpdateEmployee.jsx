import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateEmployee = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const emp = state?.employeeData;

  const [formData, setFormData] = useState({
    empId: "",
    empFirstName: "",
    empLastName: "",
    empEmail: "",
    empSalary: "",
    empAge: "",
    userType: "",
    userName: "",
    password: "",
    dateOfBirth: ""
  });

  const [empImage, setEmpImage] = useState(null);
  const [empPancard, setEmpPancard] = useState(null);
  const [usernameAvailable, setUsernameAvailable] = useState(true);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [originalUsername, setOriginalUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usernameTimerRef = useRef(null);

  useEffect(() => {
    if (emp) {
      setFormData({
        empId: emp.empId,
        empFirstName: emp.empFirstName,
        empLastName: emp.empLastName,
        empEmail: emp.empEmail,
        empSalary: emp.empSalary,
        empAge: emp.empAge,
        userType: emp.userType,
        userName: emp.userName,
        password: emp.password || "",
        dateOfBirth: emp.dateOfBirth
      });
      setOriginalUsername(emp.userName);
    }
  }, [emp]);

  const checkUsernameExists = async (userName) => {
    try {
      const res = await axios.get(`http://localhost:9090/emp/checkUsername/${userName}`);
      return res.data; // true = exists
    } catch (err) {
      console.error("Username check failed", err);
      return false;
    }
  };

  const checkUsernameAvailability = async (userName) => {
    if (!userName || userName === originalUsername) {
      setUsernameAvailable(true);
      setUsernameError("");
      return;
    }
    setCheckingUsername(true);
    try {
      const exists = await checkUsernameExists(userName);
      if (exists) {
        setUsernameAvailable(false);
        setUsernameError("❌ Username already exists. Please choose a different one.");
      } else {
        setUsernameAvailable(true);
        setUsernameError("✅ Username is available.");
      }
    } catch (error) {
      console.error("Username check failed", error);
      setUsernameAvailable(true);
      setUsernameError("");
    }
    setCheckingUsername(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const trimmed = value.trim();
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "userName") {
      if (usernameTimerRef.current) clearTimeout(usernameTimerRef.current);
      usernameTimerRef.current = setTimeout(() => {
        checkUsernameAvailability(trimmed);
      }, 500);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const exists = await checkUsernameExists(formData.userName);
    if (exists && formData.userName !== originalUsername) {
      setUsernameAvailable(false);
      setUsernameError("❌ Username already exists. Please choose a different one.");
      setIsSubmitting(false);
      return;
    } else {
      setUsernameAvailable(true);
      setUsernameError("");
    }

    const form = new FormData();
    form.append("info", JSON.stringify(formData));
    if (empImage) form.append("image", empImage);
    if (empPancard) form.append("pancard", empPancard);

    try {
      await axios.put(
        `http://localhost:9090/emp/updateEmployee/${formData.empId}`,
        form,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert("✅ Employee updated successfully!");
      navigate("/dashboard/showAllEmployees");
    } catch (error) {
      console.error("Update failed:", error);
      alert("❌ Error updating employee.");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="container mt-4">
      <h3>Update Employee</h3>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>First Name</label>
            <input
              type="text"
              name="empFirstName"
              value={formData.empFirstName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Last Name</label>
            <input
              type="text"
              name="empLastName"
              value={formData.empLastName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Email</label>
            <input
              type="email"
              name="empEmail"
              value={formData.empEmail}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Salary</label>
            <input
              type="number"
              name="empSalary"
              value={formData.empSalary}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Age</label>
            <input
              type="number"
              name="empAge"
              value={formData.empAge}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>User Type</label>
            <select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="">Select</option>
              <option value="Relational_Executive">Relational Executive</option>
              <option value="Operational_Executive">Operational Executive</option>
              <option value="Credit_Manager">Credit Manager</option>
              <option value="Account_Head">Account Head</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <label>Username</label>
            <div className="input-group">
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                className={`form-control ${!usernameAvailable ? "is-invalid" : ""}`}
                required
              />
              {checkingUsername && (
                <span className="input-group-text">
                  <div className="spinner-border spinner-border-sm text-primary" role="status"></div>
                </span>
              )}
            </div>
          </div>
          {usernameError && (
            <div className={`mb-2 ${usernameAvailable ? "text-success" : "text-danger"}`}>
              {usernameError}
            </div>
          )}
          <div className="col-md-6 mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Upload New Image (optional)</label>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="form-control"
              onChange={(e) => setEmpImage(e.target.files[0])}
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Upload New PAN Card (optional)</label>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="form-control"
              onChange={(e) => setEmpPancard(e.target.files[0])}
            />
          </div>
        </div>

        <button className="btn btn-success" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Updating...
            </>
          ) : (
            "Update Employee"
          )}
        </button>
      </form>
    </div>
  );
};

export default UpdateEmployee;
