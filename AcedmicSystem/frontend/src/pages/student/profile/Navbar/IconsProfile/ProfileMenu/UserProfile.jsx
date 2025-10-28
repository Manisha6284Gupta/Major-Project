




import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaDownload, FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const SERVER_URL = "http://localhost:5000";

const registrationDocsList = [
  { key: "aadhaar", label: "Aadhaar" },
  { key: "casteCert", label: "Caste Certificate" },
  { key: "residenceCert", label: "Residence Certificate" },
  { key: "dmc", label: "DMC" },
  { key: "photo", label: "Photo" },
];

const postRegistrationDocsList = [
  { key: "bank", label: "Bank Document" },
  { key: "feeReceipt", label: "Fee Receipt" },
  { key: "freeshipCardNo", label: "Freeship Card" },
  { key: "studentUndertaking", label: "Student Undertaking" },
  { key: "applicationForm", label: "Application Form" },
  { key: "affidavit", label: "Affidavit" },
  { key: "collegeIDCard", label: "College ID Card" },
  { key: "incomeCert", label: "Income Certificate" },
  { key: "itr", label: "ITR" },
  { key: "fatherAadhaar", label: "Father Aadhaar" },
  { key: "motherAadhaar", label: "Mother Aadhaar" },
];

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No authentication token found");

        const res = await axios.get(`${SERVER_URL}/api/students/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.response?.data?.error || err.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading profile...</p>;
  if (error) return <p className="text-red-600 text-center mt-10">{error}</p>;

  const downloadProfile = () => {
    if (!user) return;
    const data = JSON.stringify(user, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${user.fullName || "student"}_profile.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getFileIcon = (fileUrl) => {
    return /\.(pdf)$/i.test(fileUrl)
      ? "https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg"
      : fileUrl;
  };

  const renderDocumentCard = (key, label, isArray = false) => {
    const files = isArray
      ? user?.[key] || []
      : user?.documents?.[key]
      ? [user.documents[key]]
      : [];

    if (!files.length) {
      return (
        <div
          key={key}
          className="border rounded p-4 flex flex-col items-center justify-center text-gray-500"
        >
          <p className="font-medium mb-2 text-center">{label}</p>
          <p className="text-sm">Not Uploaded</p>
        </div>
      );
    }

    return files.map((file, index) => {
      const fileURL = file.replace(/\\/g, "/");
      return (
        <div
          key={`${key}-${index}`}
          className="border rounded p-4 flex flex-col items-center justify-center"
        >
          <p className="font-medium mb-2 text-center">{label}</p>
          <div className="flex gap-2 mt-2">
            <a
              href={fileURL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center gap-1"
            >
              <FaEye /> View
            </a>
            <a
              href={fileURL}
              download
              className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 flex items-center gap-1"
            >
              <FaDownload /> Download
            </a>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="max-w-6xl mx-auto mt-6 space-y-6 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-md space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <img
            src={user?.photo?.[0] || "https://via.placeholder.com/100"}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
          />
          <div>
            <h1 className="text-xl font-semibold">{user?.fullName || "N/A"}</h1>
            <p className="text-gray-500 text-sm">{user?.email || "N/A"}</p>
            <p className="text-gray-500 text-sm">{user?.rollNo || "N/A"}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link
            to="/Layout/edit-profile"
            className="bg-blue-600 text-white px-2 py-0.5 text-xs rounded hover:bg-blue-700 transition"
          >
            Edit Profile
          </Link>
          <button
            onClick={downloadProfile}
            className="bg-green-600 text-white px-2 py-0.5 text-xs rounded hover:bg-green-700 transition flex items-center"
          >
            <FaDownload className="mr-1 text-sm" /> Download
          </button>
        </div>
      </div>

      {/* Personal Info */}
      <div className="p-4 bg-white rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {Object.entries({
          "Full Name": user.fullName,
          "Roll No": user.rollNo,
          Email: user.email,
          Phone: user.phone,
          "Date of Birth": user.dateofbirth ? new Date(user.dateofbirth).toLocaleDateString("en-GB") : "N/A",
          Gender: user.gender,
          Category: user.category,
          Course: user.course,
          Branch: user.branch,
          "Scholarship Application Number": user.applicationNumber,
          "Father's Name": user.fatherName,
          "Mother's Name": user.motherName,
          "Parent Contact": user.parentContact,
          "Parent Occupation": user.parentOccupation,
          "Annual Income": user.parentIncome ? `₹${user.parentIncome}` : "N/A",
          Address: user.address,
        }).map(([label, value], idx) => (
          <InfoItem key={idx} label={label} value={value} fullWidth={label === "Address"} />
        ))}
      </div>

      {/* Uploaded Documents */}
      <div className="p-4 bg-white rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-4 text-center">Uploaded Documents</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {registrationDocsList.map(doc => renderDocumentCard(doc.key, doc.label, true))}
          {postRegistrationDocsList.map(doc => renderDocumentCard(doc.key, doc.label, false))}
        </div>
      </div>
    </div>
  );
}

const InfoItem = ({ label, value, fullWidth }) => (
  <div
    className={`flex justify-between items-center p-2 bg-gray-50 rounded shadow-sm ${
      fullWidth ? "md:col-span-2" : ""
    }`}
  >
    <span className="font-medium text-gray-700">{label}:</span>
    <span className="text-gray-900">{value || "N/A"}</span>
  </div>
);

export default UserProfile;
