import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./MyBookings.css";

const CANCEL_REASONS = [
  "Medical emergency",
  "Personal emergency",
  "Changed my travel plans",
  "Found a better price elsewhere",
  "Booked by mistake",
  "Other"
];

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [cancelTarget, setCancelTarget] = useState(null);
  const [selectedReason, setSelectedReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const load = () => {
    if (!user) return;
    api.get(`/api/bookings/user/${user.userId}`)
      .then((res) => setBookings(res.data))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [user]);

  const openCancelModal = (booking) => {
    setCancelTarget(booking);
    setSelectedReason("");
    setCustomReason("");
    setCancelError("");
  };

  const closeCancelModal = () => {
    setCancelTarget(null);
    setCancelError("");
  };

  const confirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    setCancelError("");
    try {
      const reason =
        selectedReason === "Other"
          ? customReason.trim()
          : selectedReason || "";
      const query = reason ? `?reason=${encodeURIComponent(reason)}` : "";
      await api.put(`/api/bookings/${cancelTarget.id}/cancel${query}`);
      closeCancelModal();
      load();
    } catch (err) {
      setCancelError(
        err.response?.data?.message || "Failed to cancel booking. Try again."
      );
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <div className="myb-loading">Loading...</div>;

  return (
    <div className="myb-container">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="myb-empty">
          <p>No bookings yet.</p>
          <button onClick={() => navigate("/vehicles")}>Browse Vehicles</button>
        </div>
      ) : (
        <div className="myb-list">
          {bookings.map((b) => {
            const canCancel =
              b.status === "BOOKED" || b.status === "PAID";

            return (
              <div className="myb-card" key={b.id}>
                <div className="myb-info">
                  <h3>Booking #{b.id}</h3>
                  <p>Vehicle ID: {b.vehicleId}</p>
                  <p>{b.startDate} → {b.endDate}</p>
                  <p className="myb-amount">₹{b.totalAmount}</p>

                  {b.status === "CANCELLED" && b.cancelReason && (
                    <p className="myb-reason">
                      Cancel reason: {b.cancelReason}
                    </p>
                  )}
                </div>

                <div className="myb-actions">
                  <span className={`myb-status myb-${b.status?.toLowerCase()}`}>
                    {b.status}
                  </span>

                  {canCancel && (
                    <>
                      {b.status === "BOOKED" && (
                        <button
                          className="myb-pay"
                          onClick={() => navigate(`/payment/${b.id}`)}
                        >
                          Pay Now
                        </button>
                      )}
                      <button
                        className="myb-cancel"
                        onClick={() => openCancelModal(b)}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Modal */}
      {cancelTarget && (
        <div className="cancel-modal-backdrop" onClick={closeCancelModal}>
          <div className="cancel-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cancel-modal-header">
              <h2>Cancel Booking #{cancelTarget.id}?</h2>
              <button className="cancel-modal-close" onClick={closeCancelModal}>✕</button>
            </div>

            <p className="cancel-modal-sub">
              This will free up the vehicle immediately. Please tell us why you're cancelling (optional).
            </p>

            {cancelError && <div className="cancel-modal-error">{cancelError}</div>}

            <div className="cancel-reasons">
              {CANCEL_REASONS.map((r) => (
                <label
                  key={r}
                  className={`cancel-reason-option ${selectedReason === r ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="cancelReason"
                    value={r}
                    checked={selectedReason === r}
                    onChange={(e) => setSelectedReason(e.target.value)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>

            {selectedReason === "Other" && (
              <textarea
                className="cancel-custom-input"
                placeholder="Tell us more (optional)..."
                rows={3}
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
              />
            )}

            <div className="cancel-modal-footer">
              <button
                className="cancel-modal-keep"
                onClick={closeCancelModal}
                disabled={cancelling}
              >
                Keep Booking
              </button>
              <button
                className="cancel-modal-confirm"
                onClick={confirmCancel}
                disabled={cancelling}
              >
                {cancelling ? "Cancelling..." : "Confirm Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
