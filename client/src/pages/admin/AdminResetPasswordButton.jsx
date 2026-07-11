import React, { useState } from "react";
import axios from "axios";

export default function AdminResetPasswordButton({ userId, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!window.confirm("Are you sure you want to reset the password?")) return;

    try {
      setLoading(true);
      await axios.put(
        `http://localhost:5500/api/reset-password/${userId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      alert("Password reset to default successfully!");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleReset}
      disabled={loading}
      className="bg-red-600 text-white px-2 py-1 rounded text-sm"
    >
      {loading ? "Resetting..." : "Reset Password"}
    </button>
  );
}
