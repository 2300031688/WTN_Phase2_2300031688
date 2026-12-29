import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { getProfilePhoto, setProfilePhoto, getInitials } from "../utils/avatar";
import "./Profile.css";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    fullName: "",
    email: user?.email || "",
    phone: "",
    role: user?.role || "",
    id: user?.userId || "",
  });
  const [photo, setPhoto] = useState(getProfilePhoto());
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photoMsg, setPhotoMsg] = useState("");

  useEffect(() => {
    if (!user) return;

    api.get(`/api/users/${user.userId}`)
      .then((res) => {
        setProfile({
          fullName: res.data.fullName || "",
          email: res.data.email || user.email,
          phone: res.data.phone || "",
          role: res.data.role || user.role,
          id: res.data.id || user.userId,
        });
      })
      .catch(() => {
        const saved = JSON.parse(localStorage.getItem("userProfile") || "{}");
        setProfile({
          fullName: saved.fullName || "",
          email: user.email || "",
          phone: saved.phone || "",
          role: user.role || "",
          id: user.userId || "",
        });
      })
      .finally(() => setLoading(false));

    api.get(`/api/bookings/user/${user.userId}`)
      .then((res) => setBookings(res.data))
      .catch(() => setBookings([]));
  }, [user]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setPhotoMsg("Image must be under 2 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setPhoto(dataUrl);
      setProfilePhoto(dataUrl);
      setPhotoMsg("Photo updated!");
      setTimeout(() => setPhotoMsg(""), 2500);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhoto("");
    setProfilePhoto("");
    setPhotoMsg("Photo removed");
    setTimeout(() => setPhotoMsg(""), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  const totalSpent = bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0);
  const paidCount = bookings.filter((b) => b.status === "PAID").length;
  const initials = getInitials(profile.fullName || profile.email);

  return (
    <div className="profile-page">
      <div className="profile-header-card">
        <div className="profile-banner"></div>
        <div className="profile-header-body">
          <div className="profile-avatar-wrap">
            {photo ? (
              <img src={photo} alt="Profile" className="profile-avatar-img" />
            ) : (
              <div className="profile-avatar-big">{initials}</div>
            )}
            <button
              type="button"
              className="profile-avatar-edit"
              title="Change photo"
              onClick={() => fileInputRef.current?.click()}
            >
              📷
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="profile-file-input"
              onChange={handlePhotoChange}
            />
          </div>

          <div className="profile-title">
            <h1>{profile.fullName || "User"}</h1>
            <p>{profile.email}</p>
            <span className={`profile-role-badge ${profile.role === "ADMIN" ? "admin" : ""}`}>
              {profile.role || "USER"}
            </span>
            {photoMsg && <span className="profile-photo-msg">{photoMsg}</span>}
          </div>

          <div className="profile-header-actions">
            {photo && (
              <button className="profile-remove-photo" onClick={handleRemovePhoto}>
                Remove photo
              </button>
            )}
            <button className="profile-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h2>Account Details</h2>
          {loading ? (
            <p className="profile-loading">Loading...</p>
          ) : (
            <div className="profile-detail-list">
              <div className="profile-detail-row">
                <span>User ID</span>
                <strong>#{profile.id}</strong>
              </div>
              <div className="profile-detail-row">
                <span>Full Name</span>
                <strong>{profile.fullName || "—"}</strong>
              </div>
              <div className="profile-detail-row">
                <span>Email</span>
                <strong>{profile.email}</strong>
              </div>
              <div className="profile-detail-row">
                <span>Phone</span>
                <strong>{profile.phone || "—"}</strong>
              </div>
              <div className="profile-detail-row">
                <span>Role</span>
                <strong>{profile.role}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="profile-card">
          <h2>Rental Summary</h2>
          <div className="profile-stats-grid">
            <div className="profile-stat">
              <span>Total Bookings</span>
              <strong>{bookings.length}</strong>
            </div>
            <div className="profile-stat">
              <span>Paid Bookings</span>
              <strong>{paidCount}</strong>
            </div>
            <div className="profile-stat">
              <span>Total Spent</span>
              <strong>₹{totalSpent}</strong>
            </div>
          </div>
          <button
            className="profile-action-btn"
            onClick={() => navigate("/my-bookings")}
          >
            View My Bookings →
          </button>
        </div>
      </div>
    </div>
  );
}
