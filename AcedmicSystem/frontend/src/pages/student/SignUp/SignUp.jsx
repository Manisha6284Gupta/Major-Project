



// src/components/SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentInfoForm from "./StudentInfoForm";
import ParentInfoForm from "./ParentInfoForm";
 import CertificatesForm from "./CertificatesForm";
import ProgressBar from "./ProgressBar";
import axios from "axios";

function SignUp() {
  const [step, setStep] = useState(1);
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // Student Info
    fullName: "",
    rollNo: "",
    email: "",
    phone: "",
    dateofbirth: "",
    gender: "",
    category: "",
    course: "",
    branch: "",
    session: "",
    address: "",
    username: "",
    password: "",
    applicationNumber: "",

    // Parent Info
    fatherName: "",
    motherName: "",
    parentContact: "",
    parentOccupation: "",
    parentIncome: "",

    // Certificates
    aadhaar: null,
    casteCert: null,
    residenceCert: null,
    dmc: null,
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // ================= VERIFY STUDENT =================
  const verifyStudent = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/verify-student", {
        rollNo: formData.rollNo,
        password: formData.password,
      });

      if (res.data.success) {
        const student = res.data.student;
        alert("✅ Student verified successfully!");

        const fieldsToFill = {
          fullName: student.fullName || "",
          rollNo: student.rollNo || "",
          email: student.email || "",
          phone: student.phone || "",
          dateofbirth: student.dateofbirth
            ? new Date(student.dateofbirth).toISOString().split("T")[0]
            : "",
          gender: student.gender || "",
          address: student.address || "",
          fatherName: student.fatherName || "",
          motherName: student.motherName || "",
          category: student.category || "",
          course: student.course || "",
          branch: student.branch || "",
          session: student.session || "",
          applicationNumber: student.applicationNumber || "",
          password: formData.password,
          username: formData.username,
        };

        setFormData((prev) => ({ ...prev, ...fieldsToFill }));
        setVerified(true);

        // 🧠 Debug log
        console.log("✅ Student verified and data filled:", fieldsToFill);
      } else {
        alert(res.data.message || "❌ Invalid Roll No or Password");
      }
    } catch (err) {
      console.error("Error verifying student:", err);
      alert("⚠️ Error verifying student. Please try again.");
    }
  };

  // ================= FINAL SUBMIT =================
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const form = new FormData();
  //     Object.entries(formData).forEach(([key, value]) => {
  //       if (value !== null && value !== "") form.append(key, value);
  //     });

  //     const response = await fetch("http://localhost:5000/api/students/register", {
  //       method: "POST",
  //       body: form,
  //     });

  //     const result = await response.json();
  //     console.log("Registration result:", result);

  //     if (!response.ok) {
  //       alert("❌ Error: " + (result.error || "Something went wrong"));
  //       return;
  //     }

  //     alert("✅ Registration successful!");
  //     navigate(`/Layout/${result.student?._id || formData.rollNo}`);
  //   } catch (err) {
  //     console.error("Submit Error:", err);
  //     alert("⚠️ Failed to connect to server!");
  //   }
  // };


const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== "") form.append(key, value);
    });

    const response = await fetch("http://localhost:5000/api/students/register", {
      method: "POST",
      body: form,
    });

    const result = await response.json();
    console.log("Registration result:", result);

    if (!response.ok) {
      alert("❌ Error: " + (result.error || "Something went wrong"));
      return;
    }

    // ✅ Registration successful
    alert("✅ Registration successful!");

    // Check for pending documents
    const requiredDocs = ["aadhaar", "casteCert", "residenceCert", "dmc", "photo","bank","feeReceipt","freeshipCardNo"];
    const pendingDocs = requiredDocs.filter((doc) => !formData[doc]);
    
    if (pendingDocs.length > 0) {
      alert(
        "⚠️ Registration completed, but the following documents are pending"
      );
    }

    // Navigate to profile or dashboard
    navigate(`/Layout/${result.student?._id || formData.rollNo}`);
  } catch (err) {
    console.error("Submit Error:", err);
    alert("⚠️ Failed to connect to server!");
  }
};







  return (


    <div className="max-w-2xl mx-auto mt-5 mb-5 bg-white shadow-lg rounded-xl p-6">
      <ProgressBar step={step} />

      {step === 1 && (
        <StudentInfoForm
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
          verifyStudent={verifyStudent}
          verified={verified}
        />
      )}

      {step === 2 && (
        <ParentInfoForm
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {step === 3 && (
        <CertificatesForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          prevStep={prevStep}
        />
      )}
    </div>
  );
}

export default SignUp;



