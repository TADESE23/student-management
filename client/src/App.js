import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleGuard from "./components/RoleGuard";
import { useAuth } from "./context/AuthContext";
import ChangePasswordPage from "./pages/ChangePasswordPage";

// Auth pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageInstructors from "./pages/admin/ManageInstructors";
import ManageDepartments from "./pages/admin/ManageDepartments";
import AssignCourse from "./pages/admin/AssignCourse";
import ManageCourses from "./pages/admin/ManageCourses";
import AdminEnrollments from "./pages/admin/AdminEnrollments";
import AdminUsersPage from "./pages/admin/AdminUsersPage"; // ✅ Reset Passwords page

// Instructor
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import MyCourses from "./pages/instructor/MyCourses";
import CourseWorkspace from "./pages/instructor/CourseWorkspace";

// Student
import StudentDashboard from "./pages/student/StudentDashboard";
import MyEnrollments from "./pages/student/MyEnrollments";
import MyAssignments from "./pages/student/MyAssignments";
import SubmitAssignment from "./pages/student/SubmitAssignment";
import MyGrades from "./pages/student/MyGrades";

export default function App() {
  const { token, role, loading } = useAuth();

  if (loading)
    return <p className="p-4 text-gray-600">Loading application...</p>;

  return (
    <>
      {token && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Root redirect */}
        <Route
          path="/"
          element={
            token ? (
              role === "admin" ? (
                <Navigate to="/admin" replace />
              ) : role === "instructor" ? (
                <Navigate to="/instructor" replace />
              ) : role === "student" ? (
                <Navigate to="/student" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ==================== ADMIN ==================== */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/students"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <ManageStudents />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/instructors"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <ManageInstructors />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/departments"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <ManageDepartments />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/assign-course"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <AssignCourse />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <ManageCourses />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/enrollments"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <AdminEnrollments />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        {/* ✅ New Reset Passwords Route */}
        <Route
          path="/admin/reset-passwords"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["admin"]}>
                <Layout>
                  <AdminUsersPage />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />

        {/* ==================== INSTRUCTOR ==================== */}
        <Route
          path="/instructor"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["instructor"]}>
                <InstructorDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/courses"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["instructor"]}>
                <MyCourses />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/courses/:id"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["instructor"]}>
                <CourseWorkspace />
              </RoleGuard>
            </ProtectedRoute>
          }
        />

        {/* ==================== STUDENT ==================== */}
        <Route
          path="/student"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["student"]}>
                <Layout>
                  <StudentDashboard />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/enrollments"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["student"]}>
                <Layout>
                  <MyEnrollments />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/assignments"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["student"]}>
                <Layout>
                  <MyAssignments />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/assignments/:assignmentId/submit"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["student"]}>
                <Layout>
                  <SubmitAssignment />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/grades"
          element={
            <ProtectedRoute>
              <RoleGuard allow={["student"]}>
                <Layout>
                  <MyGrades />
                </Layout>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePasswordPage />
            </ProtectedRoute>
          }
        />

        {/* ==================== CATCH-ALL 404 ==================== */}
        <Route path="*" element={<p className="p-4">Page not found</p>} />
      </Routes>
    </>
  );
}
