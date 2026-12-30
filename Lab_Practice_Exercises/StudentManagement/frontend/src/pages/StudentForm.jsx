import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import "./StudentForm.css";

const empty = { studentId: "", studentName: "", department: "", email: "", marks: "" };

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/api/students/${id}`)
      .then(r => setForm(r.data))
      .catch(() => setError("Student not found"));
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (Number(form.marks) < 0 || Number(form.marks) > 100) {
      setError("Marks must be between 0 and 100");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        studentId: Number(form.studentId),
        marks: Number(form.marks),
      };
      if (isEdit) await api.put(`/api/students/${id}`, payload);
      else await api.post("/api/students", payload);
      navigate("/students");
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sf-page">
      <div className="sf-card">
        <h2>{isEdit ? "Edit Student" : "Add New Student"}</h2>
        <p className="sf-sub">Fill in student details</p>
        {error && <div className="sf-error">{error}</div>}

        <form onSubmit={handleSubmit} className="sf-form">
          <label>Student ID (Roll No.)</label>
          <input type="number" name="studentId" value={form.studentId}
            onChange={handleChange} placeholder="2300031688" required />

          <label>Student Name</label>
          <input type="text" name="studentName" value={form.studentName}
            onChange={handleChange} placeholder="Sathvika" required />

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

          <label>Email</label>
          <input type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="student@kluniversity.in" required />

          <label>Marks (0 – 100)</label>
          <input type="number" name="marks" value={form.marks}
            onChange={handleChange} min="0" max="100" placeholder="85" required />

          <div className="sf-actions">
            <button type="button" className="sf-cancel" onClick={() => navigate("/students")}>
              Cancel
            </button>
            <button type="submit" className="sf-submit" disabled={loading}>
              {loading ? "Saving..." : isEdit ? "Update Student" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
