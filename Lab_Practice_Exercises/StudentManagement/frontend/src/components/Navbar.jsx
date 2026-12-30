import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProfilePhoto, getInitials } from "../utils/avatar";
import Logo from "./Logo";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const photo = getProfilePhoto();
  const isActive = (p) => location.pathname.startsWith(p) ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar-modern">
      <Link to="/dashboard" className="brand-logo">
        <Logo size={40} />
        <span className="brand-text">Edu<span className="brand-dot">Manage</span></span>
      </Link>
      <div className="navbar-center">
        <Link to="/dashboard" className={isActive("/dashboard")}>Overview</Link>
        <Link to="/students" className={isActive("/students")}>Students</Link>
        <Link to="/courses" className={isActive("/courses")}>Courses</Link>
        <Link to="/marks" className={isActive("/marks")}>Marks</Link>
        <Link to="/faculty" className={isActive("/faculty")}>Faculty</Link>
        <Link to="/fees" className={isActive("/fees")}>Fees</Link>
      </div>
      <div className="navbar-right">
        <Link to="/profile" className="user-pill" title="View Profile">
          {photo ? (
            <img src={photo} alt="avatar" className="user-avatar-img" />
          ) : (
            <div className="user-avatar">{getInitials(user?.email)}</div>
          )}
          <span className="user-email">{user?.email}</span>
        </Link>
        <button className="btn-logout-modern" onClick={() => { logout(); navigate("/login"); }}>
          Logout
        </button>
      </div>
    </nav>
  );
}
