 import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", course: "", age: "" });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  const API = "http://127.0.0.1:8000/api/students/";

  const fetchStudents = () => {
    axios.get(API).then((res) => setStudents(res.data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      axios.put(`${API}${editId}/`, form).then(() => {
        fetchStudents();
        resetForm();
      });
    } else {
      axios.post(API, form).then(() => {
        fetchStudents();
        resetForm();
      });
    }
  };

  const resetForm = () => {
    setForm({ name: "", email: "", course: "", age: "" });
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      age: student.age,
    });
    setEditId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student permanently?")) {
      axios.delete(`${API}${id}/`).then(() => fetchStudents());
    }
  };

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.course.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const uniqueCourses = [...new Set(students.map((s) => s.course))];
  const avgAge =
    students.length > 0
      ? (students.reduce((a, s) => a + parseInt(s.age), 0) / students.length).toFixed(1)
      : 0;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">D</div>
          <div>
            <h2>Deepika</h2>
            <p>Admin Panel</p>
          </div>
        </div>

        <nav className="menu">
          <p className="menu-label">MAIN MENU</p>
          <a
            className={activeMenu === "dashboard" ? "active" : ""}
            onClick={() => setActiveMenu("dashboard")}
          >
            <span className="icon">📊</span> Dashboard
          </a>
          <a
            className={activeMenu === "students" ? "active" : ""}
            onClick={() => setActiveMenu("students")}
          >
            <span className="icon">👥</span> Students
          </a>
          <a
            className={activeMenu === "courses" ? "active" : ""}
            onClick={() => setActiveMenu("courses")}
          >
            <span className="icon">📚</span> Courses
          </a>
          <a
            className={activeMenu === "reports" ? "active" : ""}
            onClick={() => setActiveMenu("reports")}
          >
            <span className="icon">📈</span> Reports
          </a>

          <p className="menu-label">OTHERS</p>
          <a><span className="icon">⚙️</span> Settings</a>
          <a><span className="icon">❓</span> Help</a>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">GD</div>
            <div>
              <h4>G. Deepika</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <div>
            <h1>Welcome back, Deepika 👋</h1>
            <p>Here's what's happening with your students today.</p>
          </div>
          <div className="topbar-right">
            <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button className="add-btn" onClick={() => setShowForm(true)}>
              + Add Student
            </button>
          </div>
        </header>

        {/* STATS */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">👥</div>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
              <span className="trend up">↑ 12% this month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">📚</div>
            <div>
              <p>Active Courses</p>
              <h2>{uniqueCourses.length}</h2>
              <span className="trend up">↑ 8% this month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">🎯</div>
            <div>
              <p>Average Age</p>
              <h2>{avgAge}</h2>
              <span className="trend neutral">→ Stable</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pink">⭐</div>
            <div>
              <p>Success Rate</p>
              <h2>98%</h2>
              <span className="trend up">↑ 5% this month</span>
            </div>
          </div>
        </section>

        {/* SEARCH BAR */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍  Search students by name, email or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select>
            <option>All Courses</option>
            {uniqueCourses.map((c, i) => (
              <option key={i}>{c}</option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <section className="table-section">
          <div className="table-header">
            <h2>Student Records</h2>
            <span className="count-badge">{filtered.length} students</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL</th>
                  <th>COURSE</th>
                  <th>AGE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="user-cell">
                          <div
                            className="avatar"
                            style={{
                              background: `linear-gradient(135deg, ${getColor(s.id)})`,
                            }}
                          >
                            {s.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h4>{s.name}</h4>
                            <p>ID: #{s.id.toString().padStart(4, "0")}</p>
                          </div>
                        </div>
                      </td>
                      <td>{s.email}</td>
                      <td>
                        <span className="badge">{s.course}</span>
                      </td>
                      <td>{s.age} yrs</td>
                      <td>
                        <span className="status active">● Active</span>
                      </td>
                      <td>
                        <button className="action-btn edit" onClick={() => handleEdit(s)}>
                          ✏️
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete(s.id)}>
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty">
                      <div className="empty-state">
                        <h3>📭 No students yet</h3>
                        <p>Click "+ Add Student" to get started</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* MODAL */}
      {showForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editId ? "✏️ Edit Student" : "➕ Add New Student"}</h2>
              <button className="close-btn" onClick={resetForm}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Course</label>
                  <input
                    type="text"
                    name="course"
                    placeholder="e.g. BCA"
                    value={form.course}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="e.g. 20"
                    value={form.age}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editId ? "Update Student" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Avatar color generator
function getColor(id) {
  const colors = [
    "#667eea, #764ba2",
    "#f093fb, #f5576c",
    "#4facfe, #00f2fe",
    "#43e97b, #38f9d7",
    "#fa709a, #fee140",
    "#30cfd0, #330867",
    "#a8edea, #fed6e3",
    "#ff9a9e, #fad0c4",
  ];
  return colors[id % colors.length];
}

export default App;