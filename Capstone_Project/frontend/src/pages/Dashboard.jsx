import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [fullName, setFullName] = useState(
    user?.fullName ||
    localStorage.getItem("fullName") ||
    JSON.parse(localStorage.getItem("userProfile") || "{}").fullName ||
    ""
  );

  useEffect(() => {
    api.get("/api/vehicles").then(res => setVehicles(res.data)).catch(() => {});
    if (user?.userId) {
      api.get(`/api/bookings/user/${user.userId}`).then(res => setBookings(res.data)).catch(() => {});
      // Fetch latest user name from backend if not present
      if (!fullName) {
        api.get(`/api/users/${user.userId}`)
          .then(res => {
            if (res.data?.fullName) {
              setFullName(res.data.fullName);
              localStorage.setItem("fullName", res.data.fullName);
            }
          })
          .catch(() => {});
      }
    }
  }, [user, fullName]);

  const availableCount = vehicles.filter(v => v.available).length;
  const totalRevenue = bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0);

  const displayName =
    fullName ||
    user?.fullName ||
    user?.email?.split("@")[0] ||
    "User";

  return (
    <div className="dash-modern">
      <div className="dash-header">
        <div>
          <h1>Welcome in, <span className="dash-accent">{displayName}</span> 👋</h1>
          <p>Here's your vehicle rental overview and active fleet.</p>
        </div>
        <Link to="/vehicles" className="dash-cta-btn">+ Rent a Car</Link>
      </div>

      <div className="dash-stats">
        <div className="stat-card">
          <div className="stat-top">
            <span>Total Fleet</span>
            <span className="stat-icon">🚗</span>
          </div>
          <div className="stat-value">{vehicles.length}</div>
          <div className="stat-sub">Registered vehicles</div>
        </div>

        <div className="stat-card stat-green">
          <div className="stat-top">
            <span>Available Now</span>
            <span className="stat-icon">✅</span>
          </div>
          <div className="stat-value">{availableCount}</div>
          <div className="stat-sub">Ready to book</div>
        </div>

        <div className="stat-card stat-purple">
          <div className="stat-top">
            <span>My Bookings</span>
            <span className="stat-icon">📅</span>
          </div>
          <div className="stat-value">{bookings.length}</div>
          <div className="stat-sub">Total reservations</div>
        </div>

        <div className="stat-card stat-orange">
          <div className="stat-top">
            <span>Total Spent</span>
            <span className="stat-icon">💳</span>
          </div>
          <div className="stat-value">₹{totalRevenue}</div>
          <div className="stat-sub">Across all bookings</div>
        </div>
      </div>

      <div className="dash-grid-main">
        <div className="dash-panel">
          <div className="panel-header">
            <h3>Rental Activity</h3>
            <span className="panel-badge">Live</span>
          </div>
          <div className="chart-bars">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 50].map((h, i) => (
              <div key={i} className="chart-bar-wrap">
                <div className="chart-bar" style={{ height: `${h}%` }} />
                <span>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-panel featured-panel">
          <div className="panel-header">
            <h3>Featured Cars</h3>
            <Link to="/vehicles" className="view-all">View All →</Link>
          </div>
          <div className="featured-list">
            {vehicles.slice(0, 2).map(v => (
              <Link to={`/book/${v.id}`} key={v.id} className="featured-item">
                <img src={v.imageUrl || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400"} alt={v.model} />
                <div>
                  <strong>{v.brand} {v.model}</strong>
                  <span>₹{v.pricePerDay}/day • {v.available ? "Available" : "Booked"}</span>
                </div>
              </Link>
            ))}
            {vehicles.length === 0 && <p className="empty-note">No cars added yet. Add from Admin panel.</p>}
          </div>
        </div>
      </div>

      <div className="dash-quick-links">
        <Link to="/vehicles" className="quick-card">
          <div className="quick-icon">🔍</div>
          <div>
            <h4>Browse Cars</h4>
            <p>Search & filter available vehicles</p>
          </div>
        </Link>
        <Link to="/my-bookings" className="quick-card">
          <div className="quick-icon">📋</div>
          <div>
            <h4>My Bookings</h4>
            <p>Track, pay or cancel reservations</p>
          </div>
        </Link>
        {user?.role === "ADMIN" && (
          <Link to="/admin" className="quick-card admin-quick">
            <div className="quick-icon">⚙️</div>
            <div>
              <h4>Admin Panel</h4>
              <p>Manage fleet & vehicles</p>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
