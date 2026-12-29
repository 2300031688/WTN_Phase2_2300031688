import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", phone: "" });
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
      login(res.data);
      localStorage.setItem("userProfile", JSON.stringify({
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
      }));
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
          <span className="login-brand-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 11L6.5 6.5C6.8 5.6 7.6 5 8.6 5H15.4C16.4 5 17.2 5.6 17.5 6.5L19 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="11" width="18" height="6" rx="2" stroke="white" strokeWidth="2"/>
              <circle cx="7.5" cy="17" r="1.8" fill="#0f172a" stroke="white" strokeWidth="1.5"/>
              <circle cx="16.5" cy="17" r="1.8" fill="#0f172a" stroke="white" strokeWidth="1.5"/>
            </svg>
          </span>
          <span className="login-brand-name">DriveOn<span>Rentals</span></span>
        </div>
        <div className="register-brand-content">
          <h1>Join thousands of happy renters.</h1>
          <p>Create your free account and start booking cars, SUVs, and bikes in minutes.</p>
        </div>
        <div className="login-brand-footer">
          <span>© 2026 DriveOn Rentals • Vehicle Rental Management System</span>
        </div>
      </div>

      <div className="register-right-panel">
        <div className="auth-card">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Get started with DriveOn Rentals</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <label>Full Name</label>
            <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="John Doe" required />
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
            <label>Phone</label>
            <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" required />
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required minLength={6} />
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
