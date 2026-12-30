import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import api from "../api/axios";
import "./FeeList.css";

const empty = { studentId: "", studentName: "", courseName: "", totalFee: "", paidAmount: "" };

export default function FeeList() {
  const [fees, setFees] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [qrFee, setQrFee] = useState(null);
  const [payAmount, setPayAmount] = useState("");

  const load = () => api.get("/api/fees").then(r => setFees(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/fees", {
        studentId: Number(form.studentId),
        studentName: form.studentName,
        courseName: form.courseName,
        totalFee: Number(form.totalFee),
        paidAmount: Number(form.paidAmount || 0),
      });
      setForm(empty);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add fee record");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this fee record?")) return;
    await api.delete(`/api/fees/${id}`);
    load();
  };

  const openQR = (fee) => {
    setQrFee(fee);
    setPayAmount(String(fee.dueAmount || 0));
  };

  const handleQRPay = async () => {
    if (!qrFee) return;
    await api.put(`/api/fees/${qrFee.id}/pay?amount=${Number(payAmount)}`);
    setQrFee(null);
    load();
  };

  const upiLink = (fee) =>
    `upi://pay?pa=edumanage@upi&pn=EduManage%20University&am=${fee.dueAmount}&cu=INR&tn=Fee-${fee.id}`;

  return (
    <div className="fee-page">
      <div className="fee-top">
        <h1>Fees</h1>
        <p>{fees.length} fee records</p>
      </div>

      <form onSubmit={handleSubmit} className="fee-form">
        <h2>Add Fee Record</h2>
        {error && <div className="fee-error">{error}</div>}
        <div className="fee-grid">
          <div>
            <label>Student ID</label>
            <input type="number" name="studentId" value={form.studentId} onChange={handleChange} required />
          </div>
          <div>
            <label>Student Name</label>
            <input name="studentName" value={form.studentName} onChange={handleChange} required />
          </div>
          <div>
            <label>Course / Semester</label>
            <input name="courseName" value={form.courseName} onChange={handleChange} placeholder="B.Tech CSE - Sem 5" required />
          </div>
          <div>
            <label>Total Fee (₹)</label>
            <input type="number" name="totalFee" value={form.totalFee} onChange={handleChange} required />
          </div>
          <div>
            <label>Paid Amount (₹)</label>
            <input type="number" name="paidAmount" value={form.paidAmount} onChange={handleChange} />
          </div>
        </div>
        <button type="submit" className="fee-submit">Add Fee</button>
      </form>

      <div className="fee-list">
        {fees.length === 0 ? (
          <div className="fee-empty">No fee records yet.</div>
        ) : (
          fees.map(f => (
            <div className="fee-card" key={f.id}>
              <div className="fee-info">
                <strong>#{f.studentId} — {f.studentName}</strong>
                <span>{f.courseName}</span>
                <div className="fee-amounts">
                  <span>Total: ₹{f.totalFee}</span>
                  <span>Paid: ₹{f.paidAmount}</span>
                  <span>Due: ₹{f.dueAmount}</span>
                </div>
              </div>
              <div className="fee-actions">
                <span className={`fee-badge fee-${f.status?.toLowerCase()}`}>{f.status}</span>
                {f.dueAmount > 0 && (
                  <button className="fee-qr-btn" onClick={() => openQR(f)}>Pay via QR</button>
                )}
                <button className="fee-del" onClick={() => handleDelete(f.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      {qrFee && (
        <div className="fee-qr-backdrop" onClick={() => setQrFee(null)}>
          <div className="fee-qr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fee-qr-head">
              <h2>Pay Fee — QR</h2>
              <button className="fee-qr-close" onClick={() => setQrFee(null)}>✕</button>
            </div>
            <p className="fee-qr-sub">
              {qrFee.studentName} • Due: <strong>₹{qrFee.dueAmount}</strong>
            </p>

            <div className="fee-qr-frame">
              <QRCodeSVG
                value={upiLink(qrFee)}
                size={190}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="H"
                includeMargin={true}
              />
            </div>
            <p className="fee-qr-upi">UPI ID: edumanage@upi</p>
            <p className="fee-qr-hint">Scan with GPay / PhonePe / Paytm</p>

            <label className="fee-qr-label">Amount paying now</label>
            <input
              type="number"
              className="fee-qr-input"
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              max={qrFee.dueAmount}
            />

            <div className="fee-qr-actions">
              <button className="fee-qr-cancel" onClick={() => setQrFee(null)}>Cancel</button>
              <button className="fee-qr-confirm" onClick={handleQRPay}>Confirm Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
