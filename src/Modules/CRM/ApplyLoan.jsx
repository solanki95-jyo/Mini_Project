import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import "./ApplyLoan.css"

function ApplyLoan() {
  const [info, setInfo] = useState();
  const { register, reset, handleSubmit } = useForm();
  const [step, setStep] = useState(1);

  const location = useLocation();
  const id = location.state.id;

  function getCustomerInfo() {
    axios.get("http://localhost:1111/enquiry/" + id)
      .then((res) => {
        setInfo(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getCustomerInfo();
  }, []);

  useEffect(() => {
    if (info) {
      reset({
        customerName: info.firstName,
        customerAge: info.age
      });
    }
  }, [info, reset]);

  function nextStep() {
    setStep(step + 1);
  }

  function prevStep() {
    setStep(step - 1);
  }

  switch (step) {
    case 1: return <Step1 nextStep={nextStep} register={register}/>;
    case 2: return <Step2 nextStep={nextStep} prevStep={prevStep} />;
    case 3: return <Step3 nextStep={nextStep} prevStep={prevStep} />;
    case 4: return <Step4 prevStep={prevStep} />;
    default: return <div>Invalid step</div>; 
  }
}

export default ApplyLoan;

const Step1 = ({ nextStep , register }) => {
  return (
    <>
  <h2 className="mb-4">Basic Info</h2>
  <div className="mb-3">
    <label className="form-label">Customer Name:</label>
    <input type="text" className="form-control" {...register("customerName")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer D.O.B:</label>
    <input type="date" className="form-control" {...register("customerDateOfBirth")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer Age:</label>
    <input type="number" className="form-control" {...register("customerAge")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer Gender:</label>
    <select className="form-select" {...register("customerGender")}>
      <option value="">Select gender</option>
      <option value="female">Female</option>
      <option value="male">Male</option>
      <option value="others">Others</option>
    </select>
  </div>
  <button className="btn btn-next" onClick={nextStep}>Next</button>
</>

  );
}

const Step2 = ({ nextStep, prevStep }) => {
  return (
    <>
      <h2>Contact Details</h2>
      <div className="mb-3">
    <label className="form-label">Customer Mobile No:</label>
    <input type="text" className="form-control" {...register("customerName")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer Name:</label>
    <input type="text" className="form-control" {...register("customerName")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer Name:</label>
    <input type="text" className="form-control" {...register("customerName")} />
  </div>
  <div className="mb-3">
    <label className="form-label">Customer Name:</label>
    <input type="text" className="form-control" {...register("customerName")} />
  </div>
      <button onClick={prevStep}>prev</button>
      <button onClick={nextStep}>next</button>
    </>
  );
}

const Step3 = ({ nextStep, prevStep }) => {
  return (
    <>
      Step 3
      <button onClick={prevStep}>prev</button>
      <button onClick={nextStep}>next</button>
    </>
  );
}

const Step4 = ({ prevStep }) => {
  return (
    <>
      Step 4
      <button onClick={prevStep}>prev</button>
    </>
  );
}
