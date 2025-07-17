import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function UpdateEnquiry() {
  const location = useLocation();
  const id = location.state;

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  useEffect(() => {
    axios.get(`http://localhost:1111/enquiry/${id}`)
      .then((res) => {
        reset(res.data); 
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to fetch enquiry data.");
      });
  }, [id, reset]);

  function submitForm(info) {
    axios.put(`http://localhost:1111/enquiry/${id}`, info)
      .then((res) => {
        if (res.status === 202 || res.status === 200) {
          alert("Enquiry updated successfully");
          navigate("/dashboard/showEnquiries");
        }
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to update enquiry.");
      });
  }

  return (
    <div className="container mt-1">
      <div style={{ backgroundColor: "#001f3f", color: "white", borderRadius: "0.2rem" }} className='p-2'>
        <h2 className="m-3">Update Enquiry</h2>
      </div>

      <form onSubmit={handleSubmit(submitForm)} className="border p-4 rounded bg-light">
        <div className="mb-3">
          <label className="form-label">First Name</label>
          <input
            type="text"
            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName && <div className="invalid-feedback">{errors.firstName.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
            {...register("lastName", { required: "Last name is required" })}
          />
          {errors.lastName && <div className="invalid-feedback">{errors.lastName.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className={`form-control ${errors.age ? 'is-invalid' : ''}`}
            {...register("age", { required: "Age is required" })}
          />
          {errors.age && <div className="invalid-feedback">{errors.age.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Mobile No</label>
          <input
            type="number"
            className={`form-control ${errors.mobileNo ? 'is-invalid' : ''}`}
            {...register("mobileNo", { required: "Mobile number is required" })}
          />
          {errors.mobileNo && <div className="invalid-feedback">{errors.mobileNo.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Pancard No</label>
          <input
            type="text"
            className={`form-control ${errors.pancardNo ? 'is-invalid' : ''}`}
            {...register("pancardNo", { required: "Pancard No is required" })}
          />
          {errors.pancardNo && <div className="invalid-feedback">{errors.pancardNo.message}</div>}
        </div>

        <button type="submit" style={{ background: "#001f3f", color: "white", margin: "0 20rem" }} className='btn'>
          Submit
        </button>
      </form>
    </div>
  );
}

export default UpdateEnquiry;
