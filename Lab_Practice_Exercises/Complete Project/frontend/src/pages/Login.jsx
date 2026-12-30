import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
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
      login(res.data);
      navigate("/dashboard");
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
          <Logo size={42} />
          <span className="login-brand-name">Edu<span>Manage</span></span>
        </div>
        <div className="login-brand-content">
          <h1>Manage students, courses & marks.</h1>
          <p>Centralized academic portal for students, faculty and administrators.</p>
          <div className="login-brand-features">
            <div className="brand-feature">
              <div><strong>Student Profiles</strong><small>Registration, department & details</small></div>
            </div>
            <div className="brand-feature">
              <div><strong>Course Management</strong><small>Assign & track courses</small></div>
            </div>
            <div className="brand-feature">
              <div><strong>Marks & Results</strong><small>Internal and external marks</small></div>
            </div>
          </div>
        </div>
        <div className="login-brand-footer">
          <span>© 2026 EduManage • Student Management System</span>
        </div>
      </div>
      <div className="login-right-panel">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Login to your EduManage account</p>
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
