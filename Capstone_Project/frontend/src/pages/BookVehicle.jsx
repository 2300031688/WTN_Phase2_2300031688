import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./BookVehicle.css";

export default function BookVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/api/vehicles/${id}`)
      .then((res) => setVehicle(res.data))
      .catch(() => setError("Vehicle not found"));
  }, [id]);

  const days =
    startDate && endDate
      ? Math.max(0, (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
      : 0;
  const total = vehicle ? days * vehicle.pricePerDay : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/api/bookings", {
        userId: Number(user.userId),
        vehicleId: Number(id),
        startDate,
        endDate,
      });
      navigate(`/payment/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!vehicle) return <div className="book-loading">Loading...</div>;

  return (
    <div className="book-container">
      <div className="book-card">
        <h2>Book {vehicle.brand} {vehicle.model}</h2>
        <p className="book-price">₹{vehicle.pricePerDay} / day</p>

        {error && <div className="book-error">{error}</div>}

        <form onSubmit={handleSubmit} className="book-form">
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />

          <div className="book-summary">
            <span>Days: {days}</span>
            <span>Total: ₹{total}</span>
          </div>

          <button type="submit" className="book-btn" disabled={loading || days <= 0}>
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
