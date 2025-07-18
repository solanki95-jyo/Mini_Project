import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import "./ApplyLoan.css";

function ApplyLoan() {
  const [info, setInfo] = useState();
  const { register, reset, handleSubmit, setValue } = useForm();
  const [step, setStep] = useState(1);

  const location = useLocation();
  const id = location?.state?.id;

  function getCustomerInfo() {
    axios.get(`http://localhost:1111/enquiry/${id}`)
      .then((res) => setInfo(res.data))
      .catch(console.error);
  }

  useEffect(() => {
    getCustomerInfo();
  }, []);

  useEffect(() => {
    if (info) {
      reset({
        customerName: info.firstName + " " + info.lastName,
        customerAge: info.age,
        customerEmail: info.email,
        customerMobileNumber: info.mobileNo,
        pancardNo: info.pancardNo
      });
    }
  }, [info, reset]);

  function nextStep() {
    setStep(prev => prev + 1);
  }

  function prevStep() {
    setStep(prev => prev - 1);
  }

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      const customerData = {
        customerName: data.customerName,
        customerAge: data.customerAge,
        customerDateOfBirth: data.customerDateOfBirth,
        customerGender: data.customerGender,
        pancardNo: data.pancardNo,
        customerMobileNumber: data.customerMobileNumber,
        customerAdditionalMobileNumber: data.customerAdditionalMobileNumber,
        customerEmail: data.customerEmail,
        customerTotalLoanRequired: data.customerTotalLoanRequired,
        requiredTenure: data.requiredTenure,
        customerDownPayment: data.customerDownPayment,
        dependentInformation: data.dependentInformation,
        customerAddress: data.customerAddress,
        accountDetails: data.accountDetails
      };

      formData.append("info", JSON.stringify(customerData));


      formData.append("addressProof", data.allPersonalDocuments?.addressProof?.[0]);
      formData.append("panCard", data.allPersonalDocuments?.panCard?.[0]);
      formData.append("incomeTax", data.allPersonalDocuments?.incomeTax?.[0]);
      formData.append("addharCard", data.allPersonalDocuments?.addharCard?.[0]);
      formData.append("photo", data.allPersonalDocuments?.photo?.[0]);
      formData.append("signature", data.allPersonalDocuments?.signature?.[0]);
      formData.append("bankCheck", data.allPersonalDocuments?.banckCheck?.[0]);
      formData.append("salarySlips", data.allPersonalDocuments?.salarySlips?.[0]);

      const response = await axios.post(
        `http://localhost:1111/customer/${id}`,
        formData
      );
      alert("Submitted successfully:", response.data);
      reset();
    } catch (error) {
      console.error("Submission error:", error.response?.data || error.message);
    }
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {step === 1 && <Step1 nextStep={nextStep} register={register} />}
      {step === 2 && <Step2 nextStep={nextStep} prevStep={prevStep} register={register} />}
      {step === 3 && <Step3 nextStep={nextStep} prevStep={prevStep} register={register} />}
      {step === 4 && <Step4 nextStep={nextStep} prevStep={prevStep} register={register} />}
      {step === 5 && <Step5 nextStep={nextStep} prevStep={prevStep} register={register} />}
      {step === 6 && <Step6 nextStep={nextStep} prevStep={prevStep} register={register} />}
      {step === 7 && <Step7 prevStep={prevStep} register={register} />}
    </form>
  );
}

export default ApplyLoan;

const Step1 = ({ nextStep, register }) => (
  <>
    <h2 className="mb-4">Basic Info</h2>
    <div className="mb-3">
      <label>Customer Name:</label>
      <input type="text" className="form-control" {...register("customerName")} />
    </div>
    <div className="mb-3">
      <label>Customer D.O.B:</label>
      <input type="date" className="form-control" {...register("customerDateOfBirth")} />
    </div>
    <div className="mb-3">
      <label>Customer Age:</label>
      <input type="number" className="form-control" {...register("customerAge")} />
    </div>
    <div className="mb-3">
      <label>Customer Gender:</label>
      <select className="form-select" {...register("customerGender")}>
        <option value="">Select gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        <option value="others">Others</option>
      </select>
    </div>
    <div className="mb-3">
      <label>Pancard No:</label>
      <input type="text" className="form-control" {...register("pancardNo")} />
    </div>
    <div className='d-flex justify-content-end'>
      <button type="button" className="btn btn-next" onClick={nextStep}>Next</button>
    </div>
  </>
);


const Step2 = ({ nextStep, prevStep, register }) => {
  return (
    <>
      <h2>Contact Details</h2>
      <div className="mb-3">
        <label className="form-label">Customer Mobile No:</label>
        <input type="number" className="form-control" {...register("customerMobileNumber")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Additional Mobile No:</label>
        <input type="number" className="form-control" {...register("customerAdditionalMobileNumber")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Customer Email Id:</label>
        <input type="email" className="form-control" {...register("customerEmail")} />
      </div>
      <div className='d-flex justify-content-between'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>prev</button>
        <button type="button" className='btn btn-next' onClick={nextStep}>next</button>
      </div>
    </>
  );
}

const Step3 = ({ nextStep, prevStep, register }) => {
  return (
    <>
      <h2>Loan Information</h2>

      <div className="mb-3">
        <label className="form-label">Customer Total Loan Required:</label>
        <input type="number" step="any" className="form-control" {...register("customerTotalLoanRequired")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Tenure : (in months)</label>
        <input type="number" className="form-control" {...register("requiredTenure")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Down Payment:</label>
        <input type="number" className="form-control" {...register("customerDownPayment")} />
      </div>
       <div className='d-flex justify-content-between'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>prev</button>
        <button type="button" className='btn btn-next' onClick={nextStep}>next</button>
      </div>

    </>
  );
}

const Step4 = ({ prevStep, nextStep, register }) => {
  const documentFields = [
    { name: "addressProof", label: "Address Proof" },
    { name: "panCard", label: "Pan Card" },
    { name: "incomeTax", label: "Income Tax" },
    { name: "addharCard", label: "Aadhar Card" },
    { name: "photo", label: "Photo" },
    { name: "signature", label: "Signature" },
    { name: "bankCheck", label: "Bank Cheque" },
    { name: "salarySlips", label: "Salary Slips" }
  ];

  return (
    <>
      <h2>Personal Documents</h2>
      {documentFields.map(({ name, label }) => (
        <div className="mb-3" key={name}>
          <label className="form-label">{label}:</label>
          <input
            type="file"
            className="form-control"
            {...register(`allPersonalDocuments.${name}`)}
          />
        </div>
      ))}
       <div className='d-flex justify-content-between'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>prev</button>
        <button type="button" className='btn btn-next' onClick={nextStep}>next</button>
      </div>
    </>
  );
};

const Step5 = ({ nextStep, prevStep, register }) => {
  return (
    <>
      <h2>Dependent Information</h2>

      <div className="mb-3">
        <label className="form-label">No. of family members :</label>
        <input type="number" step="any" className="form-control" {...register("dependentInformation.noOfFamilyMembers")} />
      </div>
      <div className="mb-3">
        <label className="form-label">No. of children:</label>
        <input type="number" className="form-control" {...register("dependentInformation.noOfChild")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Marital status: &nbsp;</label>
        <select  {...register("dependentInformation.maritalStatus")}>
          <option value="">select</option>
          <option value="married">Married</option>
          <option value="unmarried">Unmarried</option>
          <option value="widow">widow</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Dependent Members:</label>
        <input type="number" className="form-control" {...register("dependentInformation.dependentMembers")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Family Income:</label>
        <input type="number" step="0.01" className="form-control" {...register("dependentInformation.familyIncome")} />
      </div>
       <div className='d-flex justify-content-between'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>prev</button>
        <button type="button" className='btn btn-next' onClick={nextStep}>next</button>
      </div>
    </>
  );
}

const Step6 = ({ nextStep, prevStep, register }) => {
  return (
    <>
      <h2>Customer Address</h2>
      <div className="row">
       
        <div className="col-md-5">
          <h3>Permanent Address</h3>
          <div className="mb-3">
            <label className="form-label">Area :</label>
            <input type="text" className="form-control" {...register("customerAddress.permanentAddress.areaName")} placeholder="Area" />
          </div>
          <div className="mb-3">
            <label className="form-label">City :</label>
            <input type="text" className="form-control" {...register("customerAddress.permanentAddress.cityName")} />
          </div>
          <div className="mb-3">
            <label className="form-label">District :</label>
            <input type="text" className="form-control" {...register("customerAddress.permanentAddress.district")} />
          </div>
          <div className="mb-3">
            <label className="form-label">State :</label>
            <input type="text" className="form-control" {...register("customerAddress.permanentAddress.state")} />
          </div>
          <div className="mb-3">
            <label className="form-label">Pincode :</label>
            <input type="number" className="form-control" {...register("customerAddress.permanentAddress.pincode")} />
          </div>
          <div className="mb-3">
            <label className="form-label">House Number :</label>
            <input type="number" className="form-control" {...register("customerAddress.permanentAddress.houseNumber")} />
          </div>
          <div className="mb-3">
            <label className="form-label">Street :</label>
            <input type="text" className="form-control" {...register("customerAddress.permanentAddress.streetName")} />
          </div>
        </div>

        
        <div className="col-md-1 d-flex justify-content-center">
          <div className="border-start" style={{ height: "100%", borderWidth: "2px" }}></div>
        </div>

        
        <div className="col-md-6">
          <h3>Local Address</h3>
          <div className="mb-3">
            <label className="form-label">Area :</label>
            <input type="text" className="form-control" {...register("customerAddress.localAddress.areaName")} />
          </div>
          <div className="mb-3">
            <label className="form-label">City :</label>
            <input type="text" className="form-control" {...register("customerAddress.localAddress.cityName")} />
          </div>
          <div className="mb-3">
            <label className="form-label">District :</label>
            <input type="text" className="form-control" {...register("customerAddress.localAddress.district")} />
          </div>
          <div className="mb-3">
            <label className="form-label">State :</label>
            <input type="text" className="form-control" {...register("customerAddress.localAddress.state")} />
          </div>
          <div className="mb-3">
            <label className="form-label">Pincode :</label>
            <input type="number" className="form-control" {...register("customerAddress.localAddress.pincode")} />
          </div>
          <div className="mb-3">
            <label className="form-label">House Number :</label>
            <input type="number" className="form-control" {...register("customerAddress.localAddress.houseNumber")} />
          </div>
          <div className="mb-3">
            <label className="form-label">Street :</label>
            <input type="text" className="form-control" {...register("customerAddress.localAddress.streetName")} />
          </div>
        </div>
      </div>

      <div className='d-flex justify-content-between mt-4'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>Prev</button>
        <button type="button" className='btn btn-next' onClick={nextStep}>Next</button>
      </div>
    </>
  );
}



const Step7 = ({ prevStep, register }) => {
  return (
    <>
      <h2>Account Details</h2>
      <div className="mb-3">
        <label className="form-label">Account Number :</label>
        <input type="number" className="form-control" {...register("accountDetails.accountNumber")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Account Holder's Name :</label>
        <input type="text" className="form-control" {...register("accountDetails.accountHolderName")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Account Type :&nbsp;</label>
        <select {...register("accountDetails.accountType")} >
          <option value="">select</option>
          <option value="current">current</option>
          <option value="savings">savings</option>
        </select>

      </div>
      <div className="mb-3">
        <label className="form-label">Bank Name :</label>
        <input type="text" className="form-control" {...register("accountDetails.bankName")} />
      </div>
      <div className="mb-3">
        <label className="form-label">IFSC code :</label>
        <input type="text" className="form-control" {...register("accountDetails.ifscCode")} />
      </div>
      <div className="mb-3">
        <label className="form-label">Payment Mode :&nbsp;</label>
        <select {...register("accountDetails.paymentMode")}>
          <option value="">select</option>
          <option value="cash">CASH</option>
          <option value="cheque">CHEQUE</option>
          <option value="upi">UPI</option>
          <option value="neft/rtgs">NEFT/RTGS</option>
        </select>
      </div>
      <div className='d-flex justify-content-between'>
        <button type="button" className='btn btn-prev' onClick={prevStep}>Prev</button>
        <button type="submit" className='btn btn-prev'>Submit</button>
      </div>
    </>
  );
}



