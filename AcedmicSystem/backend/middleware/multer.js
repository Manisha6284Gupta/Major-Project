// // // middlewares/multer.js
// // import multer from "multer";
// // import { CloudinaryStorage } from "multer-storage-cloudinary";
// // import cloudinary from "../config/cloudinary.js";

// // const allowedFormats = ["pdf", "jpg", "jpeg", "png"];

// // const storage = new CloudinaryStorage({
// //   cloudinary,
// //   params: async (req, file) => {
// //     const ext = file.originalname.split(".").pop().toLowerCase();
// //     if (!allowedFormats.includes(ext)) {
// //       throw new Error("Invalid file type — only PDF or image allowed");
// //     }

// //     return {
// //       folder: "scholarship_documents",
// //       resource_type: ext === "pdf" ? "raw" : "image",
// //       public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
// //     };
// //   },
// // });

// // export const uploadDocuments = multer({
// //   storage,
// //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
// // }).fields([
// //   { name: "bank", maxCount: 1 },
// //   { name: "feeReceipt", maxCount: 1 },
// //   { name: "freeshipCardNo", maxCount: 1 },
// //   { name: "studentUndertaking", maxCount: 1 },
// //   { name: "applicationForm", maxCount: 1 },
// //   { name: "affidavit", maxCount: 1 },
// //   { name: "collegeIDCard", maxCount: 1 },
// //   { name: "incomeCert", maxCount: 1 },
// //   { name: "itr", maxCount: 1 },
// //   { name: "fatherAadhaar", maxCount: 1 },
// //   { name: "motherAadhaar", maxCount: 1 },
// // ]);



// // import multer from "multer";
// // import path from "path";

// // // Create storage engine
// // const storage = multer.diskStorage({
// //   destination: (req, file, cb) => {
// //     cb(null, "uploads/"); // files will be stored in "uploads" folder
// //   },
// //   filename: (req, file, cb) => {
// //     const ext = path.extname(file.originalname);
// //     const name = file.fieldname + "-" + Date.now() + ext;
// //     cb(null, name);
// //   },
// // });

// // // File filter
// // const allowedFormats = ["pdf", "jpg", "jpeg", "png"];
// // const fileFilter = (req, file, cb) => {
// //   const ext = file.originalname.split(".").pop().toLowerCase();
// //   if (allowedFormats.includes(ext)) cb(null, true);
// //   else cb(new Error("Only PDF or images are allowed"));
// // };

// // export const uploadDocuments = multer({
// //   storage,
// //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
// //   fileFilter,
// // }).fields([
// //   { name: "bank", maxCount: 1 },
// //   { name: "feeReceipt", maxCount: 1 },
// //   { name: "freeshipCardNo", maxCount: 1 },
// //   { name: "studentUndertaking", maxCount: 1 },
// //   { name: "applicationForm", maxCount: 1 },
// //   { name: "affidavit", maxCount: 1 },
// //   { name: "collegeIDCard", maxCount: 1 },
// //   { name: "incomeCert", maxCount: 1 },
// //   { name: "itr", maxCount: 1 },
// //   { name: "fatherAadhaar", maxCount: 1 },
// //   { name: "motherAadhaar", maxCount: 1 },
// // ]);



// import multer from "multer";
// import path from "path";

// // Create storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // store in uploads folder
//   },
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + "-" + Date.now() + ext);
//   },
// });

// const allowedFormats = ["pdf", "jpg", "jpeg", "png"];
// const fileFilter = (req, file, cb) => {
//   const ext = file.originalname.split(".").pop().toLowerCase();
//   if (allowedFormats.includes(ext)) cb(null, true);
//   else cb(new Error("Only PDF or images are allowed"));
// };

// export const uploadDocuments = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024 },
//   fileFilter,
// }).fields([
//   { name: "bank", maxCount: 1 },
//   { name: "feeReceipt", maxCount: 1 },
//   { name: "freeshipCardNo", maxCount: 1 },
//   { name: "studentUndertaking", maxCount: 1 },
//   { name: "applicationForm", maxCount: 1 },
//   { name: "affidavit", maxCount: 1 },
//   { name: "collegeIDCard", maxCount: 1 },
//   { name: "incomeCert", maxCount: 1 },
//   { name: "itr", maxCount: 1 },
//   { name: "fatherAadhaar", maxCount: 1 },
//   { name: "motherAadhaar", maxCount: 1 },
// ]);



// middleware/multer.js
import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure uploads folder exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

// File type validation
const allowed = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];
const fileFilter = (req, file, cb) => {
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Invalid file type — only PDF, JPG, PNG allowed"));
};

// Define document fields (these match your frontend keys)
export const uploadDocuments = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).fields([
  { name: "bank", maxCount: 1 },
  { name: "feeReceipt", maxCount: 1 },
  { name: "freeshipCardNo", maxCount: 1 },
  { name: "studentUndertaking", maxCount: 1 },
  { name: "applicationForm", maxCount: 1 },
  { name: "affidavit", maxCount: 1 },
  { name: "collegeIDCard", maxCount: 1 },
  { name: "incomeCert", maxCount: 1 },
  { name: "itr", maxCount: 1 },
  { name: "fatherAadhaar", maxCount: 1 },
  { name: "motherAadhaar", maxCount: 1 },
]);
