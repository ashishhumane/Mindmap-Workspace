import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Landing
import LandingPage from "../features/landing/pages/LandingPage";
import PortalSelection from "../features/authentication/pages/PortalSelectionPage";

// Authentication
import StudentLogin from "../features/authentication/pages/StudentLoginPage";
import StudentRegister from "../features/authentication/pages/StudentRegisterPage";
import TeacherLogin from "../features/authentication/pages/TeacherLoginPage";
import TeacherRegister from "../features/authentication/pages/TeacherRegisterPage";
import StudentDashboardPage from "../features/students/pages/StudentDashboardPage";
import TeacherDashboardPage from "../features/teacher/pages/TeacherDashboardPage";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<LandingPage />} />
        {/* Portal Selection */}
        <Route path="/portal-selection" element={<PortalSelection />} />
        {/* Student Authentication */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentRegister />} />
        {/* Teacher Authentication */}
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route path="/teacher/register" element={<TeacherRegister />} />
        
        <Route path="/student/dashboard" element={<StudentDashboardPage />} />;

        <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
