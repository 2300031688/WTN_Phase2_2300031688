import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import api from "../api/axios";
import "./Payment.css";

export default function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [method, setMethod] = useState("UPI");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  // Fetch booking amount so QR encodes the real amount
  useState(() => {
    api.get(`/api/bookings/${bookingId}`)
      .then((res) => {
        if (res.data?.totalAmount) setAmount(res.data.totalAmount);
      })
      .catch(() => {});
  });

  const upiId = "driveonrentals@upi";
  const payeeName = "DriveOn Rentals";
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount || "0"}&cu=INR&tn=Booking-${bookingId}`;

  const handlePay = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/api/payments", {
        bookingId: Number(bookingId),
        method,
      });
      setSuccess(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="payment-container">
        <div className="payment-card payment-success">
          <div className="payment-success-icon">✅</div>
          <h2>Payment Successful!</h2>
          <p>Transaction Ref: <strong>{success.transactionRef}</strong></p>
          <p>Amount Paid: <strong>₹{success.amount}</strong></p>
          <p>Method: <strong>{success.method}</strong></p>
          <button className="payment-btn" onClick={() => navigate("/my-bookings")}>
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>Complete Payment</h2>
        <p className="payment-subtitle">Booking #{bookingId}</p>

        {error && <div className="payment-error">{error}</div>}

        <form onSubmit={handlePay} className="payment-form">
          <label>Payment Method</label>
          <div className="payment-methods">
            {["UPI", "CARD", "NETBANKING"].map((m) => (
              <button
                type="button"
                key={m}
                className={`pay-method-btn ${method === m ? "active" : ""}`}
                onClick={() => setMethod(m)}
              >
                {m === "UPI" ? "📱 UPI / QR" : m === "CARD" ? "💳 Card" : "🏦 Net Banking"}
              </button>
            ))}
          </div>

          {/* Show QR code when UPI is selected */}
          {method === "UPI" && (
            <div className="qr-box">
              <p className="qr-title">Scan QR to Pay with any UPI App</p>
              <div className="qr-frame">
                <QRCodeSVG
                  value={upiLink}
                  size={190}
                  bgColor="#ffffff"
                  fgColor="#0f172a"
                  level="H"
                  includeMargin={true}
                />
              </div>
              <div className="qr-details">
                <span>Payee: <strong>{payeeName}</strong></span>
                <span>UPI ID: <strong>{upiId}</strong></span>
                {amount && <span>Amount: <strong>₹{amount}</strong></span>}
              </div>
              <p className="qr-hint">Scan with GPay, PhonePe, Paytm or any UPI app</p>
            </div>
          )}

          <button type="submit" className="payment-btn" disabled={loading}>
            {loading ? "Processing..." : "Confirm Payment"}
          </button>
        </form>
      </div>
    </div>
  );
}
