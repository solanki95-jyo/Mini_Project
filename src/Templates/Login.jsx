import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // If already logged in, redirect
  useEffect(() => {
    const userData = localStorage.getItem("data");
    if (userData) {
      navigate("/dashboard");
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!userName || !password || !userType) {
      alert("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:9090/emp/login", {
        userName: userName.trim(),
        password,
        userType,
      });

      const userData = response.data;

      if (!userData || !userData.userName || userData.userType !== userType) {
        alert("Access Denied or Invalid User Role");
        return;
      }

      localStorage.setItem("data", JSON.stringify(userData));
      alert("Login successful!");

      // Redirect based on role if needed
      navigate("/dashboard");
    } catch (error) {
      if (error.response && error.response.data) {
        alert(error.response.data);
      } else {
        alert("Login failed. Server unreachable.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(to right top, #dbeafe, #e0f2fe, #fef9c3)",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1531746790731-6c087fecd65a')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="shadow-lg rounded-4 p-5 w-100"
        style={{
          maxWidth: "420px",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          animation: "fadeIn 0.6s ease-in-out",
        }}
      >
        <h2 className="mb-4 text-center fw-bold text-primary">
          <i className="bi bi-person-circle me-2"></i>Employee Login
        </h2>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">User Type</label>
            <select
              className="form-select form-select-lg"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              required
            >

              <option value="">Select user type</option>
              <option value="Relational_Executive">Relational Executive</option>
              <option value="Operational_Executive">Operational Executive</option>
              <option value="Credit_Manager">Credit Manager</option>
              <option value="Account_Head">Account Head</option>
              <option value="Admin">Admin</option>

            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 btn-lg"
            disabled={loading}
          >
            {loading ? (
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
            ) : (
              <i className="bi bi-box-arrow-in-right me-2"></i>
            )}
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-3 text-muted" style={{ fontSize: "0.9rem" }}>
          © {new Date().getFullYear()} Car Loan Enquiry System
        </p>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Login;
