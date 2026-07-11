import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login as apiLogin } from "../api/users";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [blockedUntil, setBlockedUntil] = useState(null);
  const [lastTypedAt, setLastTypedAt] = useState(Date.now());

  // High-security input validation
  const onChange = (e) => {
    const { name, value } = e.target;

    const dangerousPattern =
      /<script.*?>.*?<\/script>|javascript:|on\w+=|&#|%3C|%3E|document\.|window\.|eval\(|alert\(/gi;
    if (dangerousPattern.test(value)) {
      setErr("Malicious input detected. You are temporarily blocked.");
      setBlockedUntil(Date.now() + 10 * 60 * 1000); // 10-minute block
      return;
    }

    const now = Date.now();
    if (now - lastTypedAt < 50) {
      setErr("Suspicious behavior detected. Please slow down.");
      setBlockedUntil(Date.now() + 3 * 60 * 1000); // 3-minute block
      return;
    }
    setLastTypedAt(now);

    setForm({ ...form, [name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    if (blockedUntil && Date.now() < blockedUntil) {
      const remaining = Math.ceil((blockedUntil - Date.now()) / 1000);
      setErr(`Access blocked. Try again in ${remaining} seconds.`);
      return;
    }

    if (!form.username || !form.password) {
      setErr("Username and password are required");
      return;
    }

    try {
      const { data } = await apiLogin(form);

      if (data.must_change_password) {
        navigate("/change-password", { state: { user_id: data.user_id } });
        return;
      }

      const { token, user } = data;

      login({
        token,
        role: user.role,
        user_id: user.user_id,
        username: user.username,
      });
      localStorage.setItem("token", token);

      if (user.role === "admin") navigate("/admin");
      else if (user.role === "instructor") navigate("/instructor");
      else navigate("/student");
    } catch (e) {
      console.error("Login error:", e?.response?.data || e);
      setErr(e?.response?.data?.msg || "Login failed");

      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      const blockMinutes = Math.min(30, Math.pow(2, newAttempts)); // max 30 mins
      setBlockedUntil(Date.now() + blockMinutes * 60 * 1000);
      setErr(`Too many failed attempts. Blocked for ${blockMinutes} minutes.`);
    }
  };

  useEffect(() => {
    if (blockedUntil && Date.now() >= blockedUntil) {
      setAttempts(0);
      setBlockedUntil(null);
      setErr("");
    }
  }, [blockedUntil]);

  return (
    <div className="login-container">
      <div className="login-card animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
          <p className="text-gray-500">Please enter your details to sign in</p>
        </div>

        {err && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 border border-red-100 text-sm animate-fade-in">
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">Username</label>
            <input
              name="username"
              placeholder="Enter your username"
              className="premium-input w-full"
              value={form.username}
              onChange={onChange}
              disabled={blockedUntil && Date.now() < blockedUntil}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              className="premium-input w-full"
              value={form.password}
              onChange={onChange}
              disabled={blockedUntil && Date.now() < blockedUntil}
            />
          </div>
          <button
            type="submit"
            className="premium-button w-full mt-2"
            disabled={blockedUntil && Date.now() < blockedUntil}
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="premium-link">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
