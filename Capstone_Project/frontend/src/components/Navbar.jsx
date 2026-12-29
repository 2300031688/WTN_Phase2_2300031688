import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProfilePhoto, getInitials } from "../utils/avatar";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const photo = getProfilePhoto();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar-modern">
      <div className="navbar-left">
        <Link to={user ? "/dashboard" : "/login"} className="brand-logo">
          <span className="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 11L6.5 6.5C6.8 5.6 7.6 5 8.6 5H15.4C16.4 5 17.2 5.6 17.5 6.5L19 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="11" width="18" height="6" rx="2" stroke="white" strokeWidth="2"/>
              <circle cx="7.5" cy="17" r="1.8" fill="#0f172a" stroke="white" strokeWidth="1.5"/>
              <circle cx="16.5" cy="17" r="1.8" fill="#0f172a" stroke="white" strokeWidth="1.5"/>
              <path d="M5 14H19" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
            </svg>
          </span>
          <span className="brand-text">
            DriveOn<span className="brand-dot">Rentals</span>
          </span>
        </Link>
      </div>

      <div className="navbar-center">
        {user ? (
          <>
            <Link to="/dashboard" className={isActive("/dashboard")}>Overview</Link>
            <Link to="/vehicles" className={isActive("/vehicles")}>Cars</Link>
            <Link to="/my-bookings" className={isActive("/my-bookings")}>My Bookings</Link>
            {user.role === "ADMIN" && (
              <Link to="/admin" className={isActive("/admin")}>Admin</Link>
            )}
          </>
        ) : (
          <>
            <Link to="/login" className={isActive("/login")}>Login</Link>
            <Link to="/register" className={isActive("/register")}>Register</Link>
          </>
        )}
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <Link to="/profile" className="user-pill" title="View Profile">
              {photo ? (
                <img src={photo} alt="avatar" className="user-avatar-img" />
              ) : (
                <div className="user-avatar">
                  {getInitials(user.email)}
                </div>
              )}
              <span className="user-email">{user.email}</span>
            </Link>
            <button className="btn-logout-modern" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/register" className="btn-cta-nav">Get Started</Link>
        )}
      </div>
    </nav>
  );
}
