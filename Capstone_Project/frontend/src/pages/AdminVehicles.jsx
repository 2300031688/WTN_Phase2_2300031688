import { useEffect, useState } from "react";
import api from "../api/axios";
import "./AdminVehicles.css";

const empty = {
  brand: "",
  model: "",
  vehicleNumber: "",
  type: "CAR",
  pricePerDay: "",
  imageUrl: "",
};

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    api.get("/api/vehicles").then((res) => setVehicles(res.data));
  };
  useEffect(() => { load(); }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = { ...form, pricePerDay: Number(form.pricePerDay) };
      if (editingId) {
        await api.put(`/api/vehicles/${editingId}`, payload);
      } else {
        await api.post("/api/vehicles", payload);
      }
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (v) => {
    setForm({
      brand: v.brand,
      model: v.model,
      vehicleNumber: v.vehicleNumber,
      type: v.type,
      pricePerDay: v.pricePerDay,
      imageUrl: v.imageUrl || "",
    });
    setEditingId(v.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    await api.delete(`/api/vehicles/${id}`);
    load();
  };

  return (
    <div className="admin-container">
      <h1>Admin – Vehicle Management</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <h2>{editingId ? "Edit Vehicle" : "Add New Vehicle"}</h2>
        {error && <div className="admin-error">{error}</div>}
        <div className="admin-form-grid">
          <div>
            <label>Brand</label>
            <input name="brand" value={form.brand} onChange={handleChange} required />
          </div>
          <div>
            <label>Model</label>
            <input name="model" value={form.model} onChange={handleChange} required />
          </div>
          <div>
            <label>Vehicle Number</label>
            <input name="vehicleNumber" value={form.vehicleNumber} onChange={handleChange} required />
          </div>
          <div>
            <label>Type</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="CAR">CAR</option>
              <option value="BIKE">BIKE</option>
              <option value="SUV">SUV</option>
            </select>
          </div>
          <div>
            <label>Price / Day (₹)</label>
            <input type="number" name="pricePerDay" value={form.pricePerDay} onChange={handleChange} required />
          </div>
          <div>
            <label>Image URL (optional)</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} />
          </div>
        </div>
        <button type="submit" className="admin-btn">
          {editingId ? "Update Vehicle" : "Add Vehicle"}
        </button>
        {editingId && (
          <button type="button" className="admin-cancel-btn" onClick={() => { setForm(empty); setEditingId(null); }}>
            Cancel
          </button>
        )}
      </form>

      <div className="admin-list">
        <h2>Existing Vehicles ({vehicles.length})</h2>
        <div className="admin-table">
          {vehicles.map((v) => (
            <div className="admin-row" key={v.id}>
              <div className="admin-row-main">
                <strong>{v.brand} {v.model}</strong>
                <span>{v.vehicleNumber}</span>
                <span>{v.type}</span>
                <span>₹{v.pricePerDay}/day</span>
              </div>
              <div className="admin-row-actions">
                <button className="admin-edit" onClick={() => handleEdit(v)}>Edit</button>
                <button className="admin-del" onClick={() => handleDelete(v.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
