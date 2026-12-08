
import './StudentDashboard.css'
import { useNavigate } from 'react-router-dom'
function StudentDashboard() {
  const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
    navigate('/login')
  }

  const courses = [
    { name: 'Database Management System', teacher: 'Dr. Ananya Das' },
    { name: 'Web Technology', teacher: 'Mr. Rahul Mohanty' },
    { name: 'Java Programming', teacher: 'Ms. Sneha Patnaik' },
    { name: 'Computer Networks', teacher: 'Mr. S. Kumar' },
  ]

  const assignments = [
    { name: 'DBMS Project', course: 'Database Management', due: '12 Dec 2026', status: 'Pending' },
    { name: 'HTML Assignment', course: 'Web Technology', due: '14 Dec 2026', status: 'Submitted' },
    { name: 'Java Practical', course: 'Java Programming', due: '16 Dec 2026', status: 'Pending' },
    { name: 'Network Assignment', course: 'Computer Networks', due: '18 Dec 2026', status: 'Submitted' },
  ]

  const assessments = [
    { name: 'Internal Assessment 1', percentage: 86 },
    { name: 'Internal Assessment 2', percentage: 91 },
    { name: 'Practical Examination', percentage: 88 },
    { name: 'Class Test', percentage: 78 },
  ]

  const timetable = [
    { time: '09:30 - 10:30', Monday: 'DBMS', Tuesday: 'Java', Wednesday: 'Web Tech', Thursday: 'DBMS', Friday: 'Networks' },
    { time: '10:30 - 11:30', Monday: 'Web Tech', Tuesday: 'Networks', Wednesday: 'Java', Thursday: 'Web Tech', Friday: 'DBMS' },
    { time: '11:30 - 12:30', Monday: 'Java', Tuesday: 'DBMS', Wednesday: 'Networks', Thursday: 'Java', Friday: 'Web Tech' },
    { time: '01:30 - 02:30', Monday: 'Networks', Tuesday: 'Web Tech', Wednesday: 'DBMS', Thursday: 'Networks', Friday: 'Java' },
  ]

  const today = new Date()

const currentDay = today.toLocaleDateString('en-IN', {
  weekday: 'long',
})

const currentDate = today.toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

  return (
    <main className="dashboard student-dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <a href="/" className="logo">EduTrack<span>.</span></a>

        <p className="sidebar-label">STUDENT MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="active">▦ Dashboard</a>
          <a href="#courses">▤ My Courses</a>
          <a href="#assignments">▧ Assignments</a>
          <a href="#attendance">◷ Attendance</a>
          <a href="#grades">▥ Marks & Grades</a>
          <a href="#events">◇ Events</a>
          <a href="#timetable">▦ My Timetable</a>
          <a href="#performance">▥ Performance Reports</a>
          <a href="#notices">▤ Notices</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#settings">⚙ Settings</a>
          <a href="/login" onClick={(e) => {
  e.preventDefault()
  handleLogout()
}}>
  ↪ Logout
</a>
        </div>
      </aside>

      {/* Main Dashboard */}
      <section className="dashboard-main">

        {/* Top Bar */}
        <header className="student-topbar">
          <div className="student-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search courses, assignments, marks..."
            />
          </div>

          <div className="student-profile">
            <button className="student-notification" type="button" aria-label="Notifications">
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
    <path d="M10 21h4" />
  </svg>
  <span className="notification-dot"></span>
</button>

            <div className="student-avatar">S</div>

            <div className="student-profile-info">
              <strong>Student Name</strong>
              <small>Student Account</small>
            </div>
          </div>
        </header>

        <div className="dashboard-content" id="overview">

          {/* Dashboard Heading */}
          <section className="dashboard-heading">
  <div>
    <p className="eyebrow">STUDENT WORKSPACE</p>
    <h1>Student Dashboard</h1>
    <p>
      Welcome Back! Here's an overview of your courses,
      attendance and academic progress.
    </p>
  </div>

  <div className="student-current-date">
    <span>{currentDay}</span>
    <strong>{currentDate}</strong>
  </div>
</section>

          {/* Summary Cards */}
          <section className="student-stats-grid">

            <article className="student-stat-card">
              <span>My Courses</span>
              <h2>06</h2>
              <small>Enrolled this semester</small>
            </article>

            <article className="student-stat-card">
              <span>Average Marks</span>
              <h2>86%</h2>
              <small>Overall academic average</small>
            </article>

            <article className="student-stat-card">
              <span>Pending Assignments</span>
              <h2>02</h2>
              <small>Require your attention</small>
            </article>

            <article className="student-stat-card">
              <span>Attendance Rate</span>
              <h2>92%</h2>
              <small>Overall attendance</small>
            </article>

          </section>

          {/* Courses and Attendance */}
          <div className="student-main-grid student-overview-grid">

            <section className="dashboard-panel student-panel" id="courses">
              <div className="panel-heading">
                <div>
                  <h3>My Courses</h3>
                  <p>Your currently enrolled courses</p>
                </div>
                <a href="#courses">View All</a>
              </div>

              <div className="student-course-list">
                {courses.map((course, index) => (
                  <div className="student-course-row" key={index}>
                    <div className="course-icon">{index + 1}</div>
                    <div className="course-details">
                      <strong>{course.name}</strong>
                      <small>{course.teacher}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-panel student-panel" id="attendance">
              <div className="panel-heading">
                <div>
                  <h3>Attendance Overview</h3>
                  <p>Your overall attendance record</p>
                </div>
                <a href="#attendance">Details</a>
              </div>

              <div className="attendance-overview">
                <div className="attendance-percentage">
                  <strong>92%</strong>
                  <span>Overall Attendance</span>
                </div>

                <div className="attendance-progress">
                  <div className="attendance-progress-fill"></div>
                </div>

                <div className="attendance-breakdown">
                  <div>
                    <span>Present</span>
                    <strong>46</strong>
                  </div>
                  <div>
                    <span>Absent</span>
                    <strong>04</strong>
                  </div>
                  <div>
                    <span>Total Classes</span>
                    <strong>50</strong>
                  </div>
                </div>
              </div>
            </section>

          </div>

          {/* Assignments and Academic Performance */}
          <div className="student-main-grid student-academic-grid">

            <section className="dashboard-panel student-panel" id="assignments">
              <div className="panel-heading">
                <div>
                  <h3>Upcoming Assignments</h3>
                  <p>Keep track of your submission deadlines</p>
                </div>
                <a href="#assignments">View All</a>
              </div>

              <div className="student-table-wrapper">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Assignment</th>
                      <th>Course</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {assignments.map((assignment, index) => (
                      <tr key={index}>
                        <td>{assignment.name}</td>
                        <td>{assignment.course}</td>
                        <td>{assignment.due}</td>
                        <td>
                          <span className={`assignment-status ${assignment.status.toLowerCase()}`}>
                            {assignment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="dashboard-panel student-panel" id="performance">
              <div className="panel-heading">
                <div>
                  <h3>Academic Performance</h3>
                  <p>Your recent assessment results</p>
                </div>
                <a href="#grades">View Marks</a>
              </div>

              <div className="performance-list">
                {assessments.map((assessment, index) => (
                  <div className="performance-item" key={index}>
                    <div className="performance-info">
                      <span>{assessment.name}</span>
                      <strong>{assessment.percentage}%</strong>
                    </div>

                    <div className="performance-progress">
                      <div
                        className="performance-progress-fill"
                        style={{ width: `${assessment.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Quick Actions */}
          <section className="dashboard-panel student-panel" id="grades">
            <div className="panel-heading">
              <div>
                <h3>Quick Actions</h3>
                <p>Access your important academic information</p>
              </div>
            </div>

            <div className="student-quick-actions">
              <a href="#attendance">View Attendance <span>→</span></a>
              <a href="#assignments">View Assignments <span>→</span></a>
              <a href="#grades">View Marks <span>→</span></a>
              <a href="#timetable">View Timetable <span>→</span></a>
            </div>
          </section>

          {/* Weekly Timetable */}
          <section className="dashboard-panel student-panel" id="timetable">
            <div className="panel-heading">
              <div>
                <h3>My Timetable</h3>
                <p>Your weekly class schedule</p>
              </div>
              <span className="timetable-label">MONDAY - FRIDAY</span>
            </div>

            <div className="student-table-wrapper">
              <table className="student-timetable">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Monday</th>
                    <th>Tuesday</th>
                    <th>Wednesday</th>
                    <th>Thursday</th>
                    <th>Friday</th>
                  </tr>
                </thead>

                <tbody>
                  {timetable.map((slot, index) => (
                    <tr key={index}>
                      <td className="timetable-time">{slot.time}</td>
                      <td>{slot.Monday}</td>
                      <td>{slot.Tuesday}</td>
                      <td>{slot.Wednesday}</td>
                      <td>{slot.Thursday}</td>
                      <td>{slot.Friday}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Events and Notices */}
          <div className="student-main-grid">

            <section className="dashboard-panel student-panel" id="events">
              <div className="panel-heading">
                <div>
                  <h3>Upcoming Events</h3>
                  <p>Important academic dates</p>
                </div>
              </div>

              <div className="student-update-list">
                <div>
                  <strong>Department Seminar</strong>
                  <small>10 December 2026</small>
                </div>
                <div>
                  <strong>Internal Assessment</strong>
                  <small>15 December 2026</small>
                </div>
              </div>
            </section>

            <section className="dashboard-panel student-panel" id="notices">
              <div className="panel-heading">
                <div>
                  <h3>Notice Board</h3>
                  <p>Latest announcements</p>
                </div>
              </div>

              <div className="student-update-list">
                <div>
                  <strong>Semester examination notice</strong>
                  <small>Published 6 December 2026</small>
                </div>
                <div>
                  <strong>Assignment submission guidelines</strong>
                  <small>Published 4 December 2026</small>
                </div>
              </div>
            </section>

          </div>

          <footer className="student-footer">
            EduTrack Student Portal
          </footer>

        </div>
      </section>
    </main>
  )
}

export default StudentDashboard
