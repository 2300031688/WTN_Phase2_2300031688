import { useEffect, useState } from "react";
import api from "../api/axios";
import "./FacultyList.css";

export default function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [form, setForm] = useState({
    facultyId: "", facultyName: "", department: "", email: "", subject: ""
  });
  const [error, setError] = useState("");

  const load = () => api.get("/api/faculty").then(r => setFaculty(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/faculty", form);
      setForm({ facultyId: "", facultyName: "", department: "", email: "", subject: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add faculty");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this faculty record?")) return;
    await api.delete(`/api/faculty/${id}`);
    load();
  };

  return (
    <div className="fl-page">
      <div className="fl-top">
        <h1>Faculty</h1>
        <p>{faculty.length} faculty members</p>
      </div>

      <form onSubmit={handleSubmit} className="fl-form">
        <h2>Add Faculty</h2>
        {error && <div className="fl-error">{error}</div>}
        <div className="fl-grid">
          <div>
            <label>Faculty ID</label>
            <input name="facultyId" value={form.facultyId} onChange={handleChange} placeholder="F101" required />
          </div>
          <div>
            <label>Faculty Name</label>
            <input name="facultyName" value={form.facultyName} onChange={handleChange} placeholder="Dr. Ramesh" required />
          </div>
          <div>
            <label>Department</label>
            <select name="department" value={form.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
              <option value="IT">IT</option>
              <option value="AIML">AIML</option>
            </select>
          </div>
          <div>
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="faculty@kluniversity.in" required />
          </div>
          <div>
            <label>Subject</label>
            <input name="subject" value={form.subject} onChange={handleChange} placeholder="Java Programming" required />
          </div>
        </div>
        <button type="submit" className="fl-submit">Add Faculty</button>
      </form>

      <div className="fl-list">
        {faculty.length === 0 ? (
          <div className="fl-empty">No faculty members yet.</div>
        ) : (
          faculty.map(f => (
            <div className="fl-card" key={f.id}>
              <div>
                <strong>{f.facultyId} — {f.facultyName}</strong>
                <span>{f.department} • {f.subject} • {f.email}</span>
              </div>
              <button className="fl-del" onClick={() => handleDelete(f.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
