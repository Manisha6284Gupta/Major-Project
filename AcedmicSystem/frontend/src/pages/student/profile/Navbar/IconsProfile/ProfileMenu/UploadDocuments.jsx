


// import React, { useState } from "react";
// import { FaFileUpload, FaEye, FaTrash } from "react-icons/fa";

// function UploadDocuments() {
//   const [files, setFiles] = useState({
//     bank: null,
//     feeReceipt: null,
//     freeshipCardNo: null,
//     studentUndertaking: null,
//     applicationForm: null,
//     affidavit: null,
//     collegeIDCard: null,
//     incomeCert: null,
//     itr: null,
//     fatherAadhaar: null,
//     motherAadhaar: null,
//   });

//   const handleFileChange = (e, key) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFiles((prev) => ({ ...prev, [key]: file }));
//     }
//   };

//   const handleRemove = (key) => {
//     setFiles((prev) => ({ ...prev, [key]: null }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Uploading documents:", files);
//     // Add axios upload logic here
//   };

//   const documentList = [
//     { key: "bank", label: "Bank Passbook (First Page)" },
//     { key: "feeReceipt", label: "Fee Receipt" },
//     { key: "freeshipCardNo", label: "Freeship Card Number" },
//     { key: "studentUndertaking", label: "Student Undertaking" },
//     { key: "applicationForm", label: "Application Form" },
//     { key: "affidavit", label: "Affidavit" },
//     { key: "collegeIDCard", label: "College ID Card" },
//     { key: "incomeCert", label: "Income Certificate" },
//     { key: "itr", label: "ITR (If applicable)" },
//     { key: "fatherAadhaar", label: "Father's Aadhaar Card" },
//     { key: "motherAadhaar", label: "Mother's Aadhaar Card" },
//   ];

//   return (
//     <div className="max-w-4xl mx-auto p-4 bg-white shadow rounded-lg mt-6">
//       <h1 className="text-xl font-semibold text-center mb-4 text-blue-600">
//         Upload Your Documents
//       </h1>

//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-3"
//       >
//         {documentList.map(({ key, label }) => (
//           <div
//             key={key}
//             className="bg-gray-50 p-3 rounded-md shadow-sm flex flex-col hover:shadow transition"
//           >
//             <label className="font-medium text-gray-700 text-sm mb-2">
//               {label}
//             </label>

//             <div className="flex items-center gap-2">
//               <input
//                 type="file"
//                 accept=".pdf,.jpg,.jpeg,.png"
//                 onChange={(e) => handleFileChange(e, key)}
//                 className="block w-full text-xs text-gray-700 border border-gray-300 rounded-md cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-400 py-1"
//               />

//               {files[key] && (
//                 <div className="flex items-center gap-1">
//                   <a
//                     href={URL.createObjectURL(files[key])}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800"
//                   >
//                     <FaEye size={14} title="Preview" />
//                   </a>
//                   <button
//                     type="button"
//                     onClick={() => handleRemove(key)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <FaTrash size={14} title="Remove" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         {/* Submit Button */}
//         <div className="md:col-span-2">
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2 text-sm font-medium mt-3"
//           >
//             <FaFileUpload size={16} /> Upload All Documents
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default UploadDocuments;




// import React, { useState } from "react";
// import { FaFileUpload, FaEye, FaTrash } from "react-icons/fa";
// import axios from "axios";

// function UploadDocuments() {
//   const [files, setFiles] = useState({
//     bank: null,
//     feeReceipt: null,
//     freeshipCardNo: null,
//     studentUndertaking: null,
//     applicationForm: null,
//     affidavit: null,
//     collegeIDCard: null,
//     incomeCert: null,
//     itr: null,
//     fatherAadhaar: null,
//     motherAadhaar: null,
//   });

//   const [uploading, setUploading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [progress, setProgress] = useState(0);

//   const documentList = [
//     { key: "bank", label: "Bank Passbook (First Page)" },
//     { key: "feeReceipt", label: "Fee Receipt" },
//     { key: "freeshipCardNo", label: "Freeship Card Number" },
//     { key: "studentUndertaking", label: "Student Undertaking" },
//     { key: "applicationForm", label: "Application Form" },
//     { key: "affidavit", label: "Affidavit" },
//     { key: "collegeIDCard", label: "College ID Card" },
//     { key: "incomeCert", label: "Income Certificate" },
//     { key: "itr", label: "ITR (If applicable)" },
//     { key: "fatherAadhaar", label: "Father's Aadhaar Card" },
//     { key: "motherAadhaar", label: "Mother's Aadhaar Card" },
//   ];

//   // Handle file selection
//   const handleFileChange = (e, key) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFiles((prev) => ({ ...prev, [key]: file }));
//     }
//   };

//   // Remove selected file
//   const handleRemove = (key) => {
//     setFiles((prev) => ({ ...prev, [key]: null }));
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setProgress(0);

//     // Check if at least one file is selected
//     const hasFile = Object.values(files).some((file) => file !== null);
//     if (!hasFile) {
//       setMessage("⚠️ Please select at least one document before uploading.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("userId", "USER_ID_PLACEHOLDER"); // Replace with actual user ID (from context or auth)

//     Object.keys(files).forEach((key) => {
//       if (files[key]) {
//         formData.append(key, files[key]);
//       }
//     });

//     try {
//       setUploading(true);

//       const response = await axios.post(
//         "http://localhost:5000/api/uploads/upload",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//           onUploadProgress: (progressEvent) => {
//             const percent = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setProgress(percent);
//           },
//           withCredentials: true,
//         }
//       );

//       setMessage("✅ Documents uploaded successfully!");
//       console.log(response.data);
//       setFiles({
//         bank: null,
//         feeReceipt: null,
//         freeshipCardNo: null,
//         studentUndertaking: null,
//         applicationForm: null,
//         affidavit: null,
//         collegeIDCard: null,
//         incomeCert: null,
//         itr: null,
//         fatherAadhaar: null,
//         motherAadhaar: null,
//       });
//     } catch (error) {
//       console.error(error);
//       setMessage("❌ Upload failed! Please try again.");
//     } finally {
//       setUploading(false);
//       setProgress(0);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
//       <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
//         Upload Your Documents
//       </h1>

//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4"
//       >
//         {documentList.map(({ key, label }) => (
//           <div
//             key={key}
//             className="bg-gray-50 p-3 rounded-md shadow-sm flex flex-col hover:shadow transition"
//           >
//             <label
//               htmlFor={key}
//               className="font-medium text-gray-700 text-sm mb-2"
//             >
//               {label}
//             </label>

//             <div className="flex items-center gap-2">
//               <input
//                 id={key}
//                 type="file"
//                 accept=".pdf,.jpg,.jpeg,.png"
//                 onChange={(e) => handleFileChange(e, key)}
//                 className="block w-full text-xs text-gray-700 border border-gray-300 rounded-md cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-400 py-1"
//               />

//               {files[key] && (
//                 <div className="flex items-center gap-2">
//                   <a
//                     href={URL.createObjectURL(files[key])}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800"
//                   >
//                     <FaEye size={14} title="Preview" />
//                   </a>
//                   <button
//                     type="button"
//                     onClick={() => handleRemove(key)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <FaTrash size={14} title="Remove" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         {/* Upload Button */}
//         <div className="md:col-span-2">
//           <button
//             type="submit"
//             disabled={uploading}
//             className={`w-full py-2 rounded-md flex items-center justify-center gap-2 text-sm font-semibold text-white transition ${
//               uploading
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             <FaFileUpload size={16} />
//             {uploading ? "Uploading..." : "Upload All Documents"}
//           </button>
//         </div>
//       </form>

//       {/* Upload Progress Bar */}
//       {uploading && (
//         <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
//           <div
//             className="bg-blue-600 h-2.5 rounded-full transition-all"
//             style={{ width: `${progress}%` }}
//           ></div>
//         </div>
//       )}

//       {/* Feedback Message */}
//       {message && (
//         <p
//           className={`mt-4 text-center text-sm font-medium ${
//             message.includes("✅")
//               ? "text-green-600"
//               : message.includes("⚠️")
//               ? "text-yellow-600"
//               : "text-red-600"
//           }`}
//         >
//           {message}
//         </p>
//       )}
//     </div>
//   );
// }

// export default UploadDocuments;
















// import React, { useState } from "react";
// import { FaFileUpload, FaEye, FaTrash } from "react-icons/fa";
// import axios from "axios";

// function UploadDocuments() {
//   const [files, setFiles] = useState({
//     bank: null,
//     feeReceipt: null,
//     freeshipCardNo: null,
//     studentUndertaking: null,
//     applicationForm: null,
//     affidavit: null,
//     collegeIDCard: null,
//     incomeCert: null,
//     itr: null,
//     fatherAadhaar: null,
//     motherAadhaar: null,
//   });

//   const [uploading, setUploading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [progress, setProgress] = useState(0);

//   const documentList = [
//     { key: "bank", label: "Bank Passbook (First Page)" },
//     { key: "feeReceipt", label: "Fee Receipt" },
//     { key: "freeshipCardNo", label: "Freeship Card Number" },
//     { key: "studentUndertaking", label: "Student Undertaking" },
//     { key: "applicationForm", label: "Application Form" },
//     { key: "affidavit", label: "Affidavit" },
//     { key: "collegeIDCard", label: "College ID Card" },
//     { key: "incomeCert", label: "Income Certificate" },
//     { key: "itr", label: "ITR (If applicable)" },
//     { key: "fatherAadhaar", label: "Father's Aadhaar Card" },
//     { key: "motherAadhaar", label: "Mother's Aadhaar Card" },
//   ];

//   // Handle file selection
//   const handleFileChange = (e, key) => {
//     const file = e.target.files[0];
//     if (file) setFiles((prev) => ({ ...prev, [key]: file }));
//   };

//   // Remove selected file
//   const handleRemove = (key) => {
//     setFiles((prev) => ({ ...prev, [key]: null }));
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setProgress(0);

//     const hasFile = Object.values(files).some((file) => file !== null);
//     if (!hasFile) {
//       setMessage("⚠️ Please select at least one document before uploading.");
//       return;
//     }

//     const formData = new FormData();
//     Object.keys(files).forEach((key) => {
//       if (files[key]) formData.append(key, files[key]);
//     });

//     try {
//       setUploading(true);
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setMessage("❌ Please log in first.");
//         setUploading(false);
//         return;
//       }

//       const response = await axios.post(
//         "http://localhost:5000/api/uploads/upload",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//           onUploadProgress: (progressEvent) => {
//             const percent = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setProgress(percent);
//           },
//         }
//       );

//       setMessage("✅ Documents uploaded successfully!");
//       console.log("Server Response:", response.data);

//       // Reset form
//       setFiles({
//         bank: null,
//         feeReceipt: null,
//         freeshipCardNo: null,
//         studentUndertaking: null,
//         applicationForm: null,
//         affidavit: null,
//         collegeIDCard: null,
//         incomeCert: null,
//         itr: null,
//         fatherAadhaar: null,
//         motherAadhaar: null,
//       });
//     } catch (error) {
//       console.error("Upload error:", error);
//       setMessage(
//         error.response?.data?.message ||
//           "❌ Upload failed! Please try again."
//       );
//     } finally {
//       setUploading(false);
//       setProgress(0);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
//       <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
//         Upload Your Documents
//       </h1>

//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4"
//       >
//         {documentList.map(({ key, label }) => (
//           <div
//             key={key}
//             className="bg-gray-50 p-3 rounded-md shadow-sm flex flex-col hover:shadow transition"
//           >
//             <label
//               htmlFor={key}
//               className="font-medium text-gray-700 text-sm mb-2"
//             >
//               {label}
//             </label>

//             <div className="flex items-center gap-2">
//               <input
//                 id={key}
//                 type="file"
//                 accept=".pdf,.jpg,.jpeg,.png"
//                 onChange={(e) => handleFileChange(e, key)}
//                 className="block w-full text-xs text-gray-700 border border-gray-300 rounded-md cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-400 py-1"
//               />

//               {files[key] && (
//                 <div className="flex items-center gap-2">
//                   <a
//                     href={URL.createObjectURL(files[key])}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800"
//                   >
//                     <FaEye size={14} title="Preview" />
//                   </a>
//                   <button
//                     type="button"
//                     onClick={() => handleRemove(key)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <FaTrash size={14} title="Remove" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         <div className="md:col-span-2">
//           <button
//             type="submit"
//             disabled={uploading}
//             className={`w-full py-2 rounded-md flex items-center justify-center gap-2 text-sm font-semibold text-white transition ${
//               uploading
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             <FaFileUpload size={16} />
//             {uploading ? "Uploading..." : "Upload All Documents"}
//           </button>
//         </div>
//       </form>

//       {uploading && (
//         <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
//           <div
//             className="bg-blue-600 h-2.5 rounded-full transition-all"
//             style={{ width: `${progress}%` }}
//           ></div>
//         </div>
//       )}

//       {message && (
//         <p
//           className={`mt-4 text-center text-sm font-medium ${
//             message.includes("✅")
//               ? "text-green-600"
//               : message.includes("⚠️")
//               ? "text-yellow-600"
//               : "text-red-600"
//           }`}
//         >
//           {message}
//         </p>
//       )}
//     </div>
//   );
// }

// export default UploadDocuments;



// import React, { useState } from "react";
// import { FaFileUpload, FaEye, FaTrash } from "react-icons/fa";
// import axios from "axios";

// function UploadDocuments() {
//   const [files, setFiles] = useState({
//     bank: null,
//     feeReceipt: null,
//     freeshipCardNo: null,
//     studentUndertaking: null,
//     applicationForm: null,
//     affidavit: null,
//     collegeIDCard: null,
//     incomeCert: null,
//     itr: null,
//     fatherAadhaar: null,
//     motherAadhaar: null,
//   });

//   const [progress, setProgress] = useState(0);
//   const [uploading, setUploading] = useState(false);
//   const [message, setMessage] = useState("");

//   // Handle file selection
//   const handleFileChange = (e) => {
//     const { name, files } = e.target;
//     setFiles((prev) => ({
//       ...prev,
//       [name]: files[0],
//     }));
//   };

//   // Handle upload submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const studentId = localStorage.getItem("studentId"); // stored after login
//       const token = localStorage.getItem("token"); // optional (if using auth)
//       if (!studentId) {
//         setMessage("Student ID not found in localStorage. Please log in again.");
//         return;
//       }

//       const formData = new FormData();
//       Object.entries(files).forEach(([key, file]) => {
//         if (file) formData.append(key, file);
//       });

//       setUploading(true);
//       setMessage("");

//       const response = await axios.post(
//         `http://localhost:5000/api/uploads/upload-documents/${studentId}`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//           onUploadProgress: (progressEvent) => {
//             const percent = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setProgress(percent);
//           },
//         }
//       );

//       setMessage(response.data.message || "Documents uploaded successfully!");
//       setUploading(false);
//       setProgress(0);
//     } catch (error) {
//       console.error("Upload error: ", error);
//       setMessage(
//         error.response?.data?.message ||
//           "Upload failed. Please check your server route or try again."
//       );
//       setUploading(false);
//     }
//   };

//   // Handle removing a file before upload
//   const handleRemoveFile = (name) => {
//     setFiles((prev) => ({
//       ...prev,
//       [name]: null,
//     }));
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-6">
//       <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
//         Upload Documents
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {Object.keys(files).map((key) => (
//           <div
//             key={key}
//             className="flex items-center justify-between border p-3 rounded-lg"
//           >
//             <label className="font-semibold capitalize">
//               {key.replace(/([A-Z])/g, " $1")}
//             </label>

//             <div className="flex items-center gap-3">
//               <input
//                 type="file"
//                 name={key}
//                 onChange={handleFileChange}
//                 className="border p-1 rounded"
//               />

//               {files[key] && (
//                 <>
//                   <a
//                     href={URL.createObjectURL(files[key])}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600"
//                   >
//                     <FaEye />
//                   </a>
//                   <button
//                     type="button"
//                     onClick={() => handleRemoveFile(key)}
//                     className="text-red-500"
//                   >
//                     <FaTrash />
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         ))}

//         <button
//           type="submit"
//           disabled={uploading}
//           className={`w-full py-2 mt-4 text-white font-semibold rounded-lg transition ${
//             uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {uploading ? "Uploading..." : "Upload Documents"}
//         </button>
//       </form>

//       {progress > 0 && (
//         <div className="mt-4">
//           <div className="w-full bg-gray-200 rounded-full h-2.5">
//             <div
//               className="bg-blue-600 h-2.5 rounded-full"
//               style={{ width: `${progress}%` }}
//             ></div>
//           </div>
//           <p className="text-sm text-gray-700 mt-1">{progress}% uploaded</p>
//         </div>
//       )}

//       {message && (
//         <p
//           className={`mt-4 text-center font-semibold ${
//             message.toLowerCase().includes("success")
//               ? "text-green-600"
//               : "text-red-600"
//           }`}
//         >
//           {message}
//         </p>
//       )}
//     </div>
//   );
// }

// export default UploadDocuments;




// import React, { useState } from "react";
// import { FaFileUpload, FaEye, FaTrash } from "react-icons/fa";
// import axios from "axios";

// function UploadDocuments() {
//   const [files, setFiles] = useState({
//     bank: null,
//     feeReceipt: null,
//     freeshipCardNo: null,
//     studentUndertaking: null,
//     applicationForm: null,
//     affidavit: null,
//     collegeIDCard: null,
//     incomeCert: null,
//     itr: null,
//     fatherAadhaar: null,
//     motherAadhaar: null,
//   });
//   const [uploading, setUploading] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [message, setMessage] = useState("");

//   const documentList = [
//     { key: "bank", label: "Bank Passbook" },
//     { key: "feeReceipt", label: "Fee Receipt" },
//     { key: "freeshipCardNo", label: "Freeship Card No." },
//     { key: "studentUndertaking", label: "Student Undertaking" },
//     { key: "applicationForm", label: "Application Form" },
//     { key: "affidavit", label: "Affidavit" },
//     { key: "collegeIDCard", label: "College ID Card" },
//     { key: "incomeCert", label: "Income Certificate" },
//     { key: "itr", label: "ITR (if any)" },
//     { key: "fatherAadhaar", label: "Father Aadhaar" },
//     { key: "motherAadhaar", label: "Mother Aadhaar" },
//   ];

//   const handleFileChange = (e, key) => {
//     setFiles((prev) => ({ ...prev, [key]: e.target.files[0] }));
//   };

//   const handleRemove = (key) => {
//     setFiles((prev) => ({ ...prev, [key]: null }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setProgress(0);

//     const hasFile = Object.values(files).some((f) => f !== null);
//     if (!hasFile) {
//       setMessage("Select at least one document to upload");
//       return;
//     }

//     const formData = new FormData();
//     Object.keys(files).forEach((key) => {
//       if (files[key]) formData.append(key, files[key]);
//     });

//     const studentId = JSON.parse(localStorage.getItem("user"))?._id;
//     const token = localStorage.getItem("token");

//     if (!studentId || !token) {
//       setMessage("Login required!");
//       return;
//     }



//     try {
//       setUploading(true);

//       // const response = await axios.post(
//       //   `http://localhost:5000/api/uploads/upload-documents/${studentId}`,
//       //   formData,
//       //   {
//       //     headers: {
//       //       Authorization: `Bearer ${token}`,
//       //       "Content-Type": "multipart/form-data",
//       //     },
//       //     onUploadProgress: (e) => {
//       //       const percent = Math.round((e.loaded * 100) / e.total);
//       //       setProgress(percent);
//       //     },
//       //   }
//       // );



//       const response = await axios.post(
//   `http://localhost:5000/api/uploads/documents`, // ✅ updated URL
//   formData,
//   {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "multipart/form-data",
//     },
//     onUploadProgress: (e) => {
//       const percent = Math.round((e.loaded * 100) / e.total);
//       setProgress(percent);
//     },
//   }
// );

//       setMessage("✅ Documents uploaded successfully!");
//       console.log(response.data);

//       // Reset form
//       setFiles({
//         bank: null,
//         feeReceipt: null,
//         freeshipCardNo: null,
//         studentUndertaking: null,
//         applicationForm: null,
//         affidavit: null,
//         collegeIDCard: null,
//         incomeCert: null,
//         itr: null,
//         fatherAadhaar: null,
//         motherAadhaar: null,
//       });
//       setProgress(0);
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ Upload failed. Try again.");
//       setUploading(false);
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
//       <h1 className="text-2xl font-bold text-center mb-6">Upload Documents</h1>
//       <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
//         {documentList.map(({ key, label }) => (
//           <div key={key} className="p-2 border rounded flex flex-col">
//             <label className="mb-1">{label}</label>
//             <input
//               type="file"
//               onChange={(e) => handleFileChange(e, key)}
//               className="mb-2"
//             />
//             {files[key] && (
//               <div className="flex gap-2">
//                 <a
//                   href={URL.createObjectURL(files[key])}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-blue-600"
//                 >
//                   <FaEye />
//                 </a>
//                 <button type="button" onClick={() => handleRemove(key)}>
//                   <FaTrash />
//                 </button>
//               </div>
//             )}
//           </div>
//         ))}
//         <div className="md:col-span-2">
//           <button
//             type="submit"
//             disabled={uploading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
//           >
//             {uploading ? "Uploading..." : "Upload All"}
//           </button>
//         </div>
//       </form>
//       {progress > 0 && (
//         <div className="mt-2 w-full bg-gray-200 h-2 rounded">
//           <div
//             className="bg-blue-600 h-2 rounded"
//             style={{ width: `${progress}%` }}
//           ></div>
//         </div>
//       )}
//       {message && <p className="mt-2 text-center">{message}</p>}
//     </div>
//   );
// }

// export default UploadDocuments;



import React, { useState } from "react";
import { FaEye, FaTrash } from "react-icons/fa";
import axios from "axios";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FORMATS = ["pdf", "jpg", "jpeg", "png"];

function UploadDocuments() {
  const [files, setFiles] = useState({});
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  const documentList = [
    { key: "bank", label: "Bank Passbook" },
    { key: "feeReceipt", label: "Fee Receipt" },
    { key: "freeshipCardNo", label: "Freeship Card No." },
    { key: "studentUndertaking", label: "Student Undertaking" },
    { key: "applicationForm", label: "Application Form" },
    { key: "affidavit", label: "Affidavit" },
    { key: "collegeIDCard", label: "College ID Card" },
    { key: "incomeCert", label: "Income Certificate" },
    { key: "itr", label: "ITR (if any)" },
    { key: "fatherAadhaar", label: "Father Aadhaar" },
    { key: "motherAadhaar", label: "Mother Aadhaar" },
  ];

  const handleFileChange = (e, key) => {
    const file = e.target.files[0];
    if (!file) return;

    const ext = file.name.split(".").pop().toLowerCase();
    if (!ALLOWED_FORMATS.includes(ext)) {
      alert("Invalid file type! Only PDF or image allowed.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      alert("File size exceeds 5MB limit!");
      return;
    }

    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleRemove = (key) => {
    setFiles((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setProgress(0);

    if (!Object.keys(files).length) {
      setMessage("Select at least one document to upload");
      return;
    }

    const formData = new FormData();
    Object.entries(files).forEach(([key, file]) => {
      formData.append(key, file);
    });

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Login required!");
      return;
    }

    try {
      setUploading(true);
      const response = await axios.post(
        "http://localhost:5000/api/uploads/documents",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (e) => {
            const percent = Math.round((e.loaded * 100) / e.total);
            setProgress(percent);
          },
        }
      );

      setMessage("✅ Documents uploaded successfully!");
      console.log(response.data);
      setFiles({});
      setProgress(0);
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h1 className="text-2xl font-bold text-center mb-6">Upload Documents</h1>
      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
        {documentList.map(({ key, label }) => (
          <div key={key} className="p-2 border rounded flex flex-col">
            <label className="mb-1 font-medium">{label}</label>
            <input
              type="file"
              onChange={(e) => handleFileChange(e, key)}
              className="mb-2"
            />
            {files[key] && (
              <div className="flex gap-2 items-center">
                <a
                  href={URL.createObjectURL(files[key])}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  <FaEye />
                </a>
                <button
                  type="button"
                  onClick={() => handleRemove(key)}
                  className="text-red-600 hover:text-red-800"
                >
                  <FaTrash />
                </button>
                <span className="text-sm text-gray-600">{files[key].name}</span>
              </div>
            )}
          </div>
        ))}

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={uploading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            {uploading ? "Uploading..." : "Upload All"}
          </button>
        </div>
      </form>

      {progress > 0 && (
        <div className="mt-2 w-full bg-gray-200 h-2 rounded">
          <div
            className="bg-blue-600 h-2 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {message && (
        <p
          className={`mt-2 text-center font-medium ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default UploadDocuments;
