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
    id: user?.userId || "",
    fullName: localStorage.getItem("fullName") || "",
    universityName: localStorage.getItem("universityName") || "",
    universityId: localStorage.getItem("universityId") || "",
    email: user?.email || "",
    phone: localStorage.getItem("phone") || "",
    role: user?.role || "USER",
  });
  const [photo, setPhoto] = useState(getProfilePhoto());
  const [photoMsg, setPhotoMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ students: 0, courses: 0, marks: 0 });

  useEffect(() => {
    if (!user) return;

    api.get(`/api/users/${user.userId}`)
      .then((res) => {
        const d = res.data;
        setProfile({
          id: d.id,
          fullName: d.fullName || "",
          universityName: d.universityName || "",
          universityId: d.universityId || "",
          email: d.email || user.email,
          phone: d.phone || "",
          role: d.role || "USER",
        });
        if (d.fullName) localStorage.setItem("fullName", d.fullName);
        if (d.universityName) localStorage.setItem("universityName", d.universityName);
        if (d.universityId) localStorage.setItem("universityId", d.universityId);
        if (d.phone) localStorage.setItem("phone", d.phone);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    api.get("/api/students").then(r => setStats(s => ({ ...s, students: r.data.length }))).catch(() => {});
    api.get("/api/courses").then(r => setStats(s => ({ ...s, courses: r.data.length }))).catch(() => {});
    api.get("/api/marks").then(r => setStats(s => ({ ...s, marks: r.data.length }))).catch(() => {});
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

  const initials = getInitials(profile.fullName || profile.email);

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-banner"></div>
        <div className="profile-body">
          <div className="profile-avatar-wrap">
            {photo ? (
              <img src={photo} alt="Profile" className="profile-avatar-img" />
            ) : (
              <div className="profile-avatar">{initials}</div>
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
            <span className={`profile-badge ${profile.role === "ADMIN" ? "admin" : ""}`}>
              {profile.role}
            </span>
            {photoMsg && <span className="profile-photo-msg">{photoMsg}</span>}
          </div>

          <div className="profile-header-actions">
            {photo && (
              <button className="profile-remove-photo" onClick={handleRemovePhoto}>
                Remove photo
              </button>
            )}
            <button className="profile-logout" onClick={() => { logout(); navigate("/login"); }}>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h2>Registration Details</h2>
          {loading ? (
            <p className="profile-loading">Loading...</p>
          ) : (
            <div className="profile-list">
              <div className="profile-row"><span>User ID</span><strong>#{profile.id}</strong></div>
              <div className="profile-row"><span>Full Name</span><strong>{profile.fullName || "—"}</strong></div>
              <div className="profile-row"><span>University Name</span><strong>{profile.universityName || "—"}</strong></div>
              <div className="profile-row"><span>University ID / Roll No.</span><strong>{profile.universityId || "—"}</strong></div>
              <div className="profile-row"><span>Email</span><strong>{profile.email}</strong></div>
              <div className="profile-row"><span>Phone</span><strong>{profile.phone || "—"}</strong></div>
              <div className="profile-row"><span>Role</span><strong>{profile.role}</strong></div>
            </div>
          )}
        </div>

        <div className="profile-card">
          <h2>Portal Summary</h2>
          <div className="profile-stats">
            <div className="profile-stat"><span>Students</span><strong>{stats.students}</strong></div>
            <div className="profile-stat"><span>Courses</span><strong>{stats.courses}</strong></div>
            <div className="profile-stat"><span>Marks</span><strong>{stats.marks}</strong></div>
          </div>
          <button className="profile-action" onClick={() => navigate("/students")}>
            Manage Students →
          </button>
        </div>
      </div>
    </div>
  );
}
