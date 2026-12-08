import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PortalSession from "../features/authentication/components/PortalSession";
import ProfilePage from "../features/authentication/pages/ProfilePage";

// Landing
import LandingPage from "../features/landing/pages/LandingPage";
import PortalSelection from "../features/authentication/pages/PortalSelectionPage";

// Authentication
import StudentLogin from "../features/authentication/pages/StudentLoginPage";
import StudentRegister from "../features/authentication/pages/StudentRegisterPage";
import TeacherLogin from "../features/authentication/pages/TeacherLoginPage";
import TeacherRegister from "../features/authentication/pages/TeacherRegisterPage";
import StudentLibraryPage from "../features/student/pages/StudentLibraryPage";
import StudentMindmapPage from "../features/student/pages/StudentMindmapPage";
import StudentDashboardPage from "../features/student/pages/StudentDashboardPage";
import TeacherDashboardPage from "../features/teacher/pages/TeacherDashboardPage";
import MindMapsPage from "../features/student/pages/MindMapsPage";
import ViewMindMapPage from "../features/student/pages/ViewMindMapPage";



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
        <Route path="/student/dashboard" element={<StudentDashboardPage />} />
        {/* Protected Student Routes */}
        <Route element={<PortalSession key="student" role="student" />}>
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
          <Route path="/student/profile" element={<ProfilePage />} />

          {/* Add these when their pages are ready */}
          {/* <Route path="/student/mind-maps" element={<StudentMindMapsPage />} /> */}
          {/* <Route path="/student/mind-maps/:id" element={<StudentMindMapDetailsPage />} /> */}
          {/* <Route path="/student/bookmarks" element={<StudentBookmarksPage />} /> */}
          {/* <Route path="/student/materials" element={<StudentMaterialsPage />} /> */}
        </Route>
        <Route element={<PortalSession key="teacher" role="teacher" />}>
          <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} />
          <Route path="/teacher/profile" element={<ProfilePage />} />
        </Route>
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
