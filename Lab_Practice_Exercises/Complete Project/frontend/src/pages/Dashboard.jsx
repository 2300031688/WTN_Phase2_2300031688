import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [marks, setMarks] = useState([]);
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    api.get("/api/students").then(r => setStudents(r.data)).catch(() => {});
    api.get("/api/courses").then(r => setCourses(r.data)).catch(() => {});
    api.get("/api/marks").then(r => setMarks(r.data)).catch(() => {});
    api.get("/api/faculty").then(r => setFaculty(r.data)).catch(() => {});
  }, []);

  const displayName =
    user?.fullName ||
    localStorage.getItem("fullName") ||
    user?.email?.split("@")[0] ||
    "Student";
  const univName = localStorage.getItem("universityName") || "University";
  const univId = localStorage.getItem("universityId") || "ID";

  const avgMarks =
    students.length > 0
      ? Math.round(students.reduce((a, s) => a + (Number(s.marks) || 0), 0) / students.length)
      : 0;

  const deptMap = {};
  students.forEach(s => {
    const d = s.department || "Other";
    deptMap[d] = (deptMap[d] || 0) + 1;
  });
  const deptEntries = Object.entries(deptMap).sort((a, b) => b[1] - a[1]);
  const maxDept = deptEntries.length ? deptEntries[0][1] : 1;

  const passCount = students.filter(s => Number(s.marks) >= 40).length;
  const passPercent = students.length ? Math.round((passCount / students.length) * 100) : 0;

  return (
    <div className="dash3-page">
      <div className="dash3-hero">
        <div className="dash3-hero-text">
          <span className="dash3-eyebrow">STUDENT PORTAL</span>
          <h1>Hello, <span className="dash3-accent">{displayName}</span></h1>
          <p>{univName} • Roll No: {univId}</p>
          <div className="dash3-hero-actions">
            <Link to="/students/add" className="dash3-btn-primary">Add Student</Link>
            <Link to="/students" className="dash3-btn-ghost">View Students</Link>
          </div>
        </div>
        <div className="dash3-ring-wrap">
          <div className="dash3-ring">
            <svg viewBox="0 0 120 120" className="dash3-ring-svg">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="50" className="dash3-ring-bg" />
              <circle
                cx="60" cy="60" r="50"
                className="dash3-ring-fill"
                strokeDasharray={`${(avgMarks / 100) * 314} 314`}
              />
            </svg>
            <div className="dash3-ring-label">
              <strong>{avgMarks}%</strong>
              <span>Avg Marks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dash3-metrics">
        <div className="dash3-metric">
          <span className="dash3-metric-label">Students</span>
          <strong>{students.length}</strong>
          <span className="dash3-metric-sub">Registered</span>
        </div>
        <div className="dash3-metric">
          <span className="dash3-metric-label">Courses</span>
          <strong>{courses.length}</strong>
          <span className="dash3-metric-sub">Active</span>
        </div>
        <div className="dash3-metric">
          <span className="dash3-metric-label">Mark Entries</span>
          <strong>{marks.length}</strong>
          <span className="dash3-metric-sub">Recorded</span>
        </div>
        <div className="dash3-metric">
          <span className="dash3-metric-label">Faculty</span>
          <strong>{faculty.length}</strong>
          <span className="dash3-metric-sub">Members</span>
        </div>
      </div>

      <div className="dash3-grid">
        <div className="dash3-panel">
          <div className="dash3-panel-head">
            <h3>Students by Department</h3>
            <Link to="/students" className="dash3-link">Manage</Link>
          </div>
          {deptEntries.length === 0 ? (
            <p className="dash3-empty">No students yet.</p>
          ) : (
            <div className="dash3-dept-list">
              {deptEntries.map(([dept, count]) => (
                <div className="dash3-dept-row" key={dept}>
                  <span className="dash3-dept-name">{dept}</span>
                  <div className="dash3-dept-bar-bg">
                    <div
                      className="dash3-dept-bar"
                      style={{ width: `${Math.max(8, (count / maxDept) * 100)}%` }}
                    />
                  </div>
                  <span className="dash3-dept-count">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dash3-panel">
          <div className="dash3-panel-head">
            <h3>Recent Students</h3>
            <Link to="/students/add" className="dash3-link">Add</Link>
          </div>
          {students.length === 0 ? (
            <p className="dash3-empty">No recent students.</p>
          ) : (
            <div className="dash3-recent-list">
              {students.slice(-4).reverse().map(s => (
                <div className="dash3-recent-row" key={s.id}>
                  <div className="dash3-recent-av">{s.studentName?.[0]?.toUpperCase() || "S"}</div>
                  <div className="dash3-recent-info">
                    <strong>{s.studentName}</strong>
                    <span>{s.department} • {s.email}</span>
                  </div>
                  <span className="dash3-recent-marks">{s.marks}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="dash3-quick">
        <Link to="/students" className="dash3-quick-card">
          <h4>Students</h4>
          <p>Add, edit & delete student records</p>
        </Link>
        <Link to="/courses" className="dash3-quick-card">
          <h4>Courses</h4>
          <p>Manage course catalogue</p>
        </Link>
        <Link to="/marks" className="dash3-quick-card">
          <h4>Marks</h4>
          <p>Internal and external marks</p>
        </Link>
        <Link to="/faculty" className="dash3-quick-card">
          <h4>Faculty</h4>
          <p>Manage faculty members and subjects</p>
        </Link>
      </div>
    </div>
  );
}
