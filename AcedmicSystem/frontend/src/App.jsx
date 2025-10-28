





import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

// Pages
import MainContent from "./components/LandingPage/MainContent.jsx";
import Footer from "./components/Footer.jsx";
 import FacultyLogin from "./pages/faculty/FacultyLogin.jsx";
import StudentLogin from "./pages/student/StudentLogin.jsx";
import ViewDetails from "./pages/student/ViewStudentDetail.jsx";
import FacultyProfile from "./pages/faculty/FacultyProfile.jsx";
import SubmitOtr from "./pages/student/SubmitOtr.jsx";
import UploadDocument from "./pages/student/UploadDocuments.jsx";
import VisionMission from "./pages/student/VisionMission.jsx";
import FAQ from "./pages/student/FAQ.jsx";
import About from "./components/About.jsx";
import ContactUs from "./components/ContactUs.jsx";
import SignUp from "./pages/student/SignUp/SignUp.jsx";
import Layout from "./pages/student/profile/Layout.jsx";
import AdminLayout from "./pages/faculty/profile/AdminLayout.jsx";
import Announcements from "./pages/faculty/profile/Announcements";
import Help from "./pages/student/profile/Navbar/NavLinks/Help.jsx";
import UserProfile from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/UserProfile.jsx";
import Navbar from "./pages/student/profile/Navbar/Navbar.jsx";
import Opportunities from "./pages/student/profile/Navbar/Dropdown/Opportunities.jsx"
import Events from "./pages/student/profile/Navbar/Dropdown/Events.jsx"
import IconsProfile from "./pages/student/profile/Navbar/IconsProfile/IconsProfile.jsx"
import NotificationsDropdown from "./pages/student/profile/Navbar/IconsProfile/NotificationsDropdown.jsx";
import LogoSearch from "./pages/student/profile/Navbar/LogoSearch/LogoSearch.jsx";

import SearchBar from "./pages/student/profile/Navbar/LogoSearch/SearchBar.jsx";
import ProfileMenu from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/ProfileMenu.jsx"
import ProfileMenuItem from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/ProfileMenuItem.jsx"
import SettingPage from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/SettingPage.jsx"
// import UserProfile from "./pages/student/profile/Navbar/ProfileMenu/UserProfile.jsx"
import EditProfile from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/EditProfile.jsx"
import UploadDocuments from "./pages/student/profile/Navbar/IconsProfile/ProfileMenu/UploadDocuments.jsx";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  // Check token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAuthenticated(true);
  }, []);

  // Test backend connection
  useEffect(() => {
    axios
      .get("/api/auth")
      .then((response) => console.log("✅ Backend Response:", response.data))
      .catch((error) =>
        console.error("❌ Error connecting to backend:", error.message)
      );
  }, []);

  // Handle Login
  const handleLogin = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setIsAuthenticated(true);
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Routes */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<MainContent />} />

         
            <Route
            path="/AdminLayout"
            element={
              isAuthenticated ? <AdminLayout /> : <Navigate to="/faculty-login" />
            }
          />
          
          <Route
            path="/faculty-login"
            element={<FacultyLogin onLogin={handleLogin} />}
          />
          <Route path="/login" element={<StudentLogin onLogin={handleLogin} />} />
          <Route path="/view-detail" element={<ViewDetails />} />
          <Route path="/upload-documents" element={<UploadDocument />} />
          <Route path="/upload-otr" element={<SubmitOtr />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/signup" element={<SignUp />} />
           {/* Admin Routes */}
          <Route path="/faculty" element={<AdminLayout />}>
               <Route path="announcements" element={<Announcements />} />
          </Route>
          

          {/* Student Section */}
          {/* <Route path="/Layout" element={<Layout />}>
             
              <Route path="help" element={<Help />} />
              <Route path="profile" element={<UserProfile  />} />
              <Route path="Navbar" element={<Navbar/>} />
               <Route path="Opportunities" element={<Opportunities/>} />
               <Route path="Help" element={<Help />} />
               <Route path="Events" element={<Events/>}/>
                <Route path="IconsProfile" element={<IconsProfile/>}/>
                <Route path="LogoSearch " element={<LogoSearch />}/>
                <Route path="SearchBar" element={<SearchBar/>}/>
                <Route path="NotificationsDropdown.jsx" element={<NotificationsDropdown/>}/>
                <Route path="ProfileMenu" element={<ProfileMenu />}/>
                 <Route path="ProfileMenuItem" element={<ProfileMenuItem />}/>
                <Route path="SettingPage " element={<SettingPage />}/>
                <Route path="EditProfile " element={<EditProfile />}/>
                
               

          </Route>
           */}


           {/* Student Section */}
<Route path="/Layout" element={<Layout />}>
  <Route path="help" element={<Help />} />
  <Route path="profile" element={<UserProfile />} />

  {/* Corrected case + no duplicates */}
  <Route path="opportunities" element={<Opportunities />} />
  <Route path="events" element={<Events />} />

  {/* Profile-related routes */}
  <Route path="icons-profile" element={<IconsProfile />} />
  <Route path="logo-search" element={<LogoSearch />} />
  <Route path="search-bar" element={<SearchBar />} />
  <Route path="notifications" element={<NotificationsDropdown />} />
  <Route path="profile-menu" element={<ProfileMenu />} />
  <Route path="profile-menu-item" element={<ProfileMenuItem />} />
  <Route path="settings" element={<SettingPage />} />
  <Route path="edit-profile" element={<EditProfile/>} />
  <Route path="upload-documents" element={<UploadDocuments/>}/>
  <Route path="upload-otr" element={<SubmitOtr/>}/>
  
</Route>


          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;



