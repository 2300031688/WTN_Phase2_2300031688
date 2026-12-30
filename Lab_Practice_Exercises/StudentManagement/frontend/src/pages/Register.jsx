import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    universityId: "",
    universityName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/api/auth/register", form);
      localStorage.setItem("fullName", form.fullName);
      localStorage.setItem("universityId", form.universityId);
      localStorage.setItem("universityName", form.universityName);
      localStorage.setItem("phone", form.phone);
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-split">
      <div className="register-brand-panel">
        <div className="register-brand-top">
          <span className="login-brand-icon">🎓</span>
          <span className="login-brand-name">Edu<span>Manage</span></span>
        </div>
        <div className="register-brand-content">
          <h1>Join the Student Management Portal.</h1>
          <p>Register once to manage student profiles, courses and marks with role-based access.</p>
        </div>
        <div className="login-brand-footer">
          <span>© 2026 EduManage • Student Management System</span>
        </div>
      </div>

      <div className="register-right-panel">
        <div className="auth-card">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Get started with EduManage</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Sathvika"
              required
            />

            <label>University Name</label>
            <input
              type="text"
              name="universityName"
              value={form.universityName}
              onChange={handleChange}
              placeholder="KL University"
              required
            />

            <label>University ID / Roll Number</label>
            <input
              type="text"
              name="universityId"
              value={form.universityId}
              onChange={handleChange}
              placeholder="2300031688"
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@kluniversity.in"
              required
            />

            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="9876543210"
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              minLength={6}
            />

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Creating..." : "Register"}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
