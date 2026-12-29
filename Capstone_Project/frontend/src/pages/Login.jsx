import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const res = await api.post("/api/auth/login", form);
      // Try to fetch full user details to get fullName
      try {
        const profileRes = await api.get(`/api/users/${res.data.userId}`);
        if (profileRes.data?.fullName) {
          localStorage.setItem("fullName", profileRes.data.fullName);
          localStorage.setItem("userProfile", JSON.stringify({
            fullName: profileRes.data.fullName,
            phone: profileRes.data.phone || "",
            email: profileRes.data.email || res.data.email,
          }));
          res.data.fullName = profileRes.data.fullName;
        }
      } catch {
        const saved = JSON.parse(localStorage.getItem("userProfile") || "{}");
        if (saved.fullName) res.data.fullName = saved.fullName;
      }
      login(res.data);
      navigate(res.data.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-split">
      <div className="login-brand-panel">
        <div className="login-brand-top">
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

        <div className="login-brand-content">
          <h1>Find your perfect ride, anywhere.</h1>
          <p>Premium cars, SUVs, and bikes at the best daily rates. Instant booking and transparent pricing.</p>
          <div className="login-brand-features">
            <div className="brand-feature">
              <span>⚡</span>
              <div>
                <strong>Instant Booking</strong>
                <small>Book any vehicle in seconds</small>
              </div>
            </div>
            <div className="brand-feature">
              <span>🛡️</span>
              <div>
                <strong>Verified Fleet</strong>
                <small>Well-maintained & insured cars</small>
              </div>
            </div>
            <div className="brand-feature">
              <span>💰</span>
              <div>
                <strong>Best Daily Rates</strong>
                <small>Starting from ₹800/day</small>
              </div>
            </div>
          </div>
        </div>

        <div className="login-brand-footer">
          <span>© 2026 DriveOn Rentals • Vehicle Rental Management System</span>
        </div>
      </div>

      <div className="login-right-panel">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Login to your DriveOn Rentals account</p>
          {error && <div className="login-error">{error}</div>}
          <form onSubmit={handleSubmit} className="login-form">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="login-footer">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
