





import React, { useState } from "react";
import SelectCourse from "./SelectCourse.jsx";
import SelectBatch from "./SelectBatch.jsx";
import StudentDetails from "./StudentDetails.jsx";

const FacultyProfile = () => {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [filterApplied, setFilterApplied] = useState(false); // Track if filtering is applied




  


  const handleSubmit = () => {
    setFilterApplied(true); // Trigger filtering when submit is clicked
  };
  console.log("Loading Faculty Profile Page..");
  return (
    <div className="font-sans min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 shadow-md rounded-lg w-full max-w-lg">
        {/* Selection Section */}
        <div className="flex flex-col items-center space-y-4">
          {/* Course Selection */}
          <div className="w-full">
            <SelectCourse selectedCourses={selectedCourses} setSelectedCourses={setSelectedCourses} />
          </div>

          {/* Batch Selection */}
          <div className="w-full">
            <SelectBatch selectedBatch={selectedBatch} setSelectedBatch={setSelectedBatch} />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Student Details Section */}
      {filterApplied && (
        <div className="mt-6 max-h-[400px] w-full max-w-2xl">
          <StudentDetails selectedCourses={selectedCourses} selectedBatch={selectedBatch} />
        </div>
      )}
    </div>
  );
};

export default FacultyProfile;



















