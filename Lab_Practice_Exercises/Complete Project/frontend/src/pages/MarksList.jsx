import { useEffect, useState } from "react";
import api from "../api/axios";
import "./MarksList.css";

export default function MarksList() {
  const [marks, setMarks] = useState([]);
  const [form, setForm] = useState({ studentId: "", courseId: "", internalMarks: "", externalMarks: "" });
  const [error, setError] = useState("");

  const load = () => api.get("/api/marks").then(r => setMarks(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/marks", {
        studentId: Number(form.studentId),
        courseId: Number(form.courseId),
        internalMarks: Number(form.internalMarks),
        externalMarks: Number(form.externalMarks),
      });
      setForm({ studentId: "", courseId: "", internalMarks: "", externalMarks: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save marks");
    }
  };

  return (
    <div className="ml-page">
      <div className="ml-top">
        <h1>Marks</h1>
        <p>{marks.length} mark entries</p>
      </div>

      <form onSubmit={handleSubmit} className="ml-form">
        <h2>Add Marks</h2>
        {error && <div className="ml-error">{error}</div>}
        <div className="ml-form-grid">
          <div>
            <label>Student ID</label>
            <input type="number" name="studentId" value={form.studentId} onChange={handleChange} required />
          </div>
          <div>
            <label>Course ID</label>
            <input type="number" name="courseId" value={form.courseId} onChange={handleChange} required />
          </div>
          <div>
            <label>Internal Marks</label>
            <input type="number" name="internalMarks" value={form.internalMarks} onChange={handleChange} required />
          </div>
          <div>
            <label>External Marks</label>
            <input type="number" name="externalMarks" value={form.externalMarks} onChange={handleChange} required />
          </div>
        </div>
        <button type="submit" className="ml-submit">Save Marks</button>
      </form>

      <div className="ml-list">
        {marks.length === 0 ? (
          <div className="ml-empty">No marks yet.</div>
        ) : (
          marks.map(m => (
            <div className="ml-card" key={m.id}>
              <div>
                <strong>Student #{m.studentId} • Course #{m.courseId}</strong>
                <span>Internal: {m.internalMarks} • External: {m.externalMarks}</span>
              </div>
              <div className="ml-total">{m.total}%</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
