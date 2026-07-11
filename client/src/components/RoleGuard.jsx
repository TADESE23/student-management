import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RoleGuard({ allow = [], children }) {
  const { role, loading } = useAuth();

  if (loading) {
    return <p className="text-gray-600 p-4">Checking permissions...</p>;
  }

  if (!allow.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
