import './TeacherDashboard.css'
import React from "react";
import { useNavigate } from 'react-router-dom'

const schedule = [
  { time: "09:00 AM", end: "10:00 AM", course: "Database Management System", room: "Room 204", className: "MCA 1st Year", status: "Completed" },
  { time: "10:30 AM", end: "11:30 AM", course: "Web Technology", room: "Lab 02", className: "MCA 2nd Year", status: "Ongoing" },
  { time: "01:00 PM", end: "02:00 PM", course: "Java Programming", room: "Room 105", className: "MCA 1st Year", status: "Upcoming" },
];

const courses = [
  { name: "Database Management System", code: "MCA201", className: "MCA 1st Year", students: 48, color: "blue" },
  { name: "Web Technology", code: "MCA302", className: "MCA 2nd Year", students: 42, color: "gold" },
  { name: "Java Programming", code: "MCA205", className: "MCA 1st Year", students: 45, color: "purple" },
];

const tasks = [
  { title: "Unit 2 Assignment Evaluation", course: "Database Management System", due: "12 Dec 2026", count: "18 submissions", priority: "High" },
  { title: "Practical Record Evaluation", course: "Java Programming", due: "14 Dec 2026", count: "12 submissions", priority: "Medium" },
  { title: "Internal Assessment Marks", course: "Web Technology", due: "16 Dec 2026", count: "Pending entry", priority: "Medium" },
];


function TeacherDashboard() {
  const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <main className="dashboard teacher-dashboard">

      <aside className="sidebar">
        <a href="/" className="logo">EduTrack<span>.</span></a>
        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="/teacher" className="active"><span>▦</span> Dashboard</a>
          <a href="/teacher/courses"><span>▤</span> My Courses</a>
          <a href="/teacher/students"><span>♙</span> My Students</a>
          <a href="/teacher/assignments"><span>▧</span> Assignments</a>
          <a href="/teacher/attendance"><span>◷</span> Attendance</a>
          <a href="/teacher/marks"><span>▥</span> Marks & Grades</a>
          <a href="/teacher/events"><span>▣</span> Events</a>
          <a href="/teacher/reports"><span>▤</span> Reports</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="/teacher/settings"><span>⚙</span> Settings</a>
          <a href="/login" onClick={(e) => {
  e.preventDefault()
  handleLogout()
}}>
  <span>↪</span> Logout
</a>
        </div>
      </aside>

      <section className="dashboard-main">

        <header className="topbar">
          <div className="search-box">
            <span>⌕</span>
            <input type="text" placeholder="Search anything..." />
            <span className="search-shortcut">Ctrl K</span>
          </div>

          <div className="topbar-actions">
            <a href="/teacher/notifications" className="icon-button" aria-label="Notifications">
              ♧
              <span className="notification-dot"></span>
            </a>
            <a href="/teacher/profile" className="profile-button">
              <span className="profile-avatar">T</span>
              <span className="profile-details">
                <strong>Teacher</strong>
                <small>Faculty Member</small>
              </span>
              <span className="profile-arrow">⌄</span>
            </a>
          </div>
        </header>

        <div className="dashboard-content">

          <section className="dashboard-heading">
            <div>
              <p className="eyebrow">ACADEMIC OVERVIEW</p>
              <h1>Teacher Dashboard</h1>
              <p>Welcome back, Teacher! Here's an overview of your courses and student activities.</p>
            </div>
            <div className="dashboard-date">MONDAY, 7 DECEMBER 2026</div>
          </section>
        
          {/* Teacher Summary Cards */}
          <section className="teacher-stats-grid">

            <article className="teacher-stat-card">
              <span>My Students</span>
              <h2>135</h2>
              <small>Across all assigned courses</small>
            </article>

            <article className="teacher-stat-card">
              <span>My Courses</span>
              <h2>3</h2>
              <small>Currently assigned courses</small>
            </article>

            <article className="teacher-stat-card">
              <span>Pending Assignments</span>
              <h2>{tasks.length}</h2>
              <small>Tasks requiring attention</small>
            </article>

            <article className="teacher-stat-card">
              <span>Average Attendance</span>
              <h2>94%</h2>
              <small>Across assigned classes</small>
            </article>

          </section>

          <section className="teacher-main-grid">

            <div className="dashboard-panel schedule-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-kicker">YOUR DAY AT A GLANCE</p>
                  <h2>Today's Schedule</h2>
                </div>
                <a href="/teacher/timetable" className="panel-link">Full timetable ↗</a>
              </div>

              <div className="schedule-timeline">
                {schedule.map((item, index) => (
                  <div className={`timeline-item ${item.status.toLowerCase()}`} key={item.time}>
                    <div className="timeline-time">
                      <strong>{item.time}</strong>
                      <small>{item.end}</small>
                    </div>
                    <div className="timeline-track">
                      <span className="timeline-dot"></span>
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-title-row">
                        <h3>{item.course}</h3>
                        <span className={`status-label ${item.status.toLowerCase()}`}>{item.status}</span>
                      </div>
                      <p>{item.className} <span>·</span> {item.room}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-panel courses-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-kicker">YOUR TEACHING LOAD</p>
                  <h2>My Courses</h2>
                </div>
                <a href="/teacher/courses" className="panel-link">View all ↗</a>
              </div>

              <div className="course-list">
                {courses.map((course) => (
                  <div className="teacher-course" key={course.code}>
                    <div className={`course-icon ${course.color}`}>▤</div>
                    <div className="course-info">
                      <h3>{course.name}</h3>
                      <p>{course.code} <span>·</span> {course.className}</p>
                      <div className="course-students">
                        <span>♙</span> {course.students} students
                      </div>
                    </div>
                    <span className="course-arrow">›</span>
                  </div>
                ))}
              </div>

              <div className="course-total">
                <span>Total students across courses</span>
                <strong>135</strong>
              </div>
            </div>

          </section>

          <section className="teacher-secondary-grid">

            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-kicker">UPCOMING ACTIVITIES</p>
                  <h2>Academic Schedule</h2>
                </div>
                <a href="/teacher/events" className="panel-link">View all ↗</a>
              </div>

              <div className="schedule-event">
                <div className="event-date"><strong>10</strong><small>DEC</small></div>
                <div className="event-details">
                  <h3>Faculty Meeting</h3>
                  <p>Department conference room · 11:00 AM</p>
                </div>
              </div>
              <div className="schedule-event">
                <div className="event-date"><strong>15</strong><small>DEC</small></div>
                <div className="event-details">
                  <h3>Internal Assessment</h3>
                  <p>MCA Examination Hall · 10:00 AM</p>
                </div>
              </div>
              <div className="schedule-event">
                <div className="event-date"><strong>20</strong><small>DEC</small></div>
                <div className="event-details">
                  <h3>Department Seminar</h3>
                  <p>Seminar Hall · 02:00 PM</p>
                </div>
              </div>
            </div>

            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <p className="panel-kicker">IMPORTANT UPDATES</p>
                  <h2>Notice Board</h2>
                </div>
                <a href="/teacher/notices" className="panel-link">View all ↗</a>
              </div>

              <div className="notice-item">
                <span className="notice-icon">!</span>
                <div>
                  <h3>Internal Assessment Schedule</h3>
                  <p>Submit the question papers before 12 December.</p>
                  <small>Posted 2 hours ago</small>
                </div>
              </div>
              <div className="notice-item">
                <span className="notice-icon">i</span>
                <div>
                  <h3>Faculty Development Programme</h3>
                  <p>Registration is open for the upcoming programme.</p>
                  <small>Posted yesterday</small>
                </div>
              </div>
              <div className="notice-item">
                <span className="notice-icon">!</span>
                <div>
                  <h3>Marks Submission Reminder</h3>
                  <p>Complete internal marks entry within the deadline.</p>
                  <small>Posted 2 days ago</small>
                </div>
              </div>
            </div>

          </section>

          <section className="dashboard-panel quick-actions-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-kicker">WORK SMARTER</p>
                <h2>Quick Actions</h2>
              </div>
              <p className="panel-subtitle">Frequently used teaching tools</p>
            </div>

            <div className="teacher-quick-actions">
              <a href="/teacher/attendance" className="teacher-action">
                <span className="action-icon attendance-action">◷</span>
                <span><strong>Mark Attendance</strong><small>Record class attendance</small></span>
                <b>↗</b>
              </a>
              <a href="/teacher/assignments" className="teacher-action">
                <span className="action-icon assignment-action">▧</span>
                <span><strong>Create Assignment</strong><small>Share a new assignment</small></span>
                <b>↗</b>
              </a>
              <a href="/teacher/marks" className="teacher-action">
                <span className="action-icon marks-action">▥</span>
                <span><strong>Enter Marks</strong><small>Update student grades</small></span>
                <b>↗</b>
              </a>
              <a href="/teacher/reports" className="teacher-action">
                <span className="action-icon reports-action">▤</span>
                <span><strong>View Reports</strong><small>Review academic progress</small></span>
                <b>↗</b>
              </a>
            </div>
          </section>

          <section className="dashboard-panel pending-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-kicker">ACTION REQUIRED</p>
                <h2>Pending Tasks</h2>
              </div>
              <a href="/teacher/assignments" className="panel-link">View all tasks ↗</a>
            </div>

            <div className="pending-table">
              <div className="pending-table-header">
                <span>ASSIGNMENT</span>
                <span>COURSE</span>
                <span>SUBMISSIONS</span>
                <span>DUE DATE</span>
                <span>PRIORITY</span>
              </div>

              {tasks.map((task) => (
                <div className="pending-table-row" key={task.title}>
                  <strong>{task.title}</strong>
                  <span>{task.course}</span>
                  <span>{task.count}</span>
                  <span>{task.due}</span>
                  <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                </div>
              ))}
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 EduTrack · Academic Management System</span>
            <span>Made for better learning management</span>
          </footer>

        </div>
      </section>
    </main>
  );
}

export default TeacherDashboard;
