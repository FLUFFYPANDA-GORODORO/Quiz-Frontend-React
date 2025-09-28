import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Quiz from "./components/student/Quiz";
import QuizResults from "./pages/QuizResults";
import ProtectedRoutes from "./components/ProtectedRoutes";
import ProfilePage from "./components/student/ProfilePage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoutes allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoutes>
          }
        />

        {/* Student Dashboard */}
        <Route
          path="/student"
          element={
            <ProtectedRoutes allowedRoles={["STUDENT"]}>
              <StudentDashboard />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoutes allowedRoles={["STUDENT"]}>
              <ProfilePage />
            </ProtectedRoutes>
          }
        />

        {/* Quiz Page */}
        <Route
          path="/quiz"
          element={
            <ProtectedRoutes allowedRoles={["STUDENT"]}>
              <Quiz />
            </ProtectedRoutes>
          }
        />

        {/* Quiz Results Page */}
        <Route
          path="/quiz-result"
          element={
            <ProtectedRoutes allowedRoles={["STUDENT"]}>
              <QuizResults />
            </ProtectedRoutes>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
