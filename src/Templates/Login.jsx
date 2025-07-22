import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data); 
    localStorage.setItem("data",JSON.stringify(data));
    navigate(`/dashboard`);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow p-3 mb-5 bg-white rounded" style={{ width: '400px' }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              id="username"
              {...register('username', { required: true })} 
            />
            {errors.username && <span className="text-danger">Username is required</span>}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              {...register('password', { required: true })} 
            />
            {errors.password && <span className="text-danger">Password is required</span>}
          </div>

          <div className="mb-3">
            <label htmlFor="userType" className="form-label">User  Type</label>
            <select
              className="form-select"
              id="userType"
              {...register('userType')} 
            >
              <option value="ADMIN">ADMIN</option>
              <option value="CRM">CRM</option>
              <option value="OE">OE</option>
              <option value="AH">AH</option>
              <option value="CM">CM</option>

            </select>
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: '#001f3f', color: 'white' }} 
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
