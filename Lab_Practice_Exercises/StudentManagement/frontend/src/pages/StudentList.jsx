import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./StudentList.css";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    api.get("/api/students")
      .then(r => setStudents(r.data))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const filtered = students.filter(s =>
    (s.studentName + " " + s.department + " " + s.email)
      .toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await api.delete(`/api/students/${id}`);
    load();
  };

  if (loading) return <div className="sl-loading">Loading students...</div>;

  return (
    <div className="sl-page">
      <div className="sl-top">
        <div>
          <h1>Students</h1>
          <p>{filtered.length} students total</p>
        </div>
        <div className="sl-top-actions">
          <input
            className="sl-search"
            placeholder="Search name, department..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Link to="/students/add" className="sl-add-btn">+ Add Student</Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="sl-empty">No students found.</div>
      ) : (
        <div className="sl-table-wrap">
          <table className="sl-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>{s.studentId}</td>
                  <td><strong>{s.studentName}</strong></td>
                  <td><span className="sl-dept">{s.department}</span></td>
                  <td>{s.email}</td>
                  <td><span className="sl-marks">{s.marks}%</span></td>
                  <td className="sl-actions">
                    <button className="sl-edit" onClick={() => navigate(`/students/edit/${s.id}`)}>Edit</button>
                    <button className="sl-del" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
