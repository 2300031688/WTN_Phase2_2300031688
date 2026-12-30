import { useEffect, useState } from "react";
import api from "../api/axios";
import "./CourseList.css";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    courseCode: "", courseName: "", department: "", credits: "",
  });
  const [error, setError] = useState("");

  const load = () => api.get("/api/courses").then(r => setCourses(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/courses", { ...form, credits: Number(form.credits) });
      setForm({ courseCode: "", courseName: "", department: "", credits: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add course");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await api.delete(`/api/courses/${id}`);
    load();
  };

  return (
    <div className="cl-page">
      <div className="cl-top">
        <h1>Courses</h1>
        <p>{courses.length} courses available</p>
      </div>

      <form onSubmit={handleSubmit} className="cl-form">
        <h2>Add New Course</h2>
        {error && <div className="cl-error">{error}</div>}
        <div className="cl-form-grid">
          <div>
            <label>Course Code</label>
            <input name="courseCode" value={form.courseCode} onChange={handleChange} placeholder="CS101" required />
          </div>
          <div>
            <label>Course Name</label>
            <input name="courseName" value={form.courseName} onChange={handleChange} placeholder="Data Structures" required />
          </div>
          <div>
            <label>Department</label>
            <input name="department" value={form.department} onChange={handleChange} placeholder="CSE" required />
          </div>
          <div>
            <label>Credits</label>
            <input type="number" name="credits" value={form.credits} onChange={handleChange} placeholder="4" required />
          </div>
        </div>
        <button type="submit" className="cl-submit">Add Course</button>
      </form>

      <div className="cl-list">
        {courses.length === 0 ? (
          <div className="cl-empty">No courses yet.</div>
        ) : (
          courses.map(c => (
            <div className="cl-card" key={c.id}>
              <div>
                <strong>{c.courseCode} — {c.courseName}</strong>
                <span>{c.department} • {c.credits} credits</span>
              </div>
              <button className="cl-del" onClick={() => handleDelete(c.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
