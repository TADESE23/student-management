import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) {
    return <p className="text-gray-600 p-4">Checking authentication...</p>;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
