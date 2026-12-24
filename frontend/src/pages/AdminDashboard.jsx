import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminDashboard.css'
function AdminDashboard() {
  const activities = [
    {
      title: 'New Student Registered',
      description: 'Rahul Sharma joined the institution.',
      time: 'Today, 10:30 AM',
    },
    {
      title: 'Teacher Added',
      description: 'Anita Das was added to the faculty.',
      time: 'Yesterday, 2:15 PM',
    },
    {
      title: 'Course Created',
      description: 'A new Computer Science course was created.',
      time: 'Yesterday, 11:00 AM',
    },
  ]

  const events = [
    {
      date: '12 DEC',
      title: 'Faculty Meeting',
      description: 'Monthly academic review meeting.',
    },
    {
      date: '15 DEC',
      title: 'Semester Examination',
      description: 'Semester 2 examinations begin.',
    },
    {
      date: '20 DEC',
      title: 'Student Orientation',
      description: 'Orientation programme for new students.',
    },
  ]

  const notices = [
    {
      title: 'Internal Assessment Schedule',
      description: 'The internal assessment timetable has been published.',
      date: '6 Dec 2026',
    },
    {
      title: 'Library Notice',
      description: 'Students are requested to return overdue books.',
      date: '5 Dec 2026',
    },
  ]

  const pendingTasks = [
    '5 Teacher approvals',
    '12 Incomplete student profiles',
    '3 Unassigned courses',
  ]

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]

  const performance = [55, 62, 58, 70, 66, 75, 72, 80, 76, 85, 82, 90]

  const chartPoints = performance
    .map((value, index) => {
      const x = 55 + index * 48
      const y = 205 - (value / 100) * 170
      return `${x},${y}`
    })
    .join(' ')

const navigate = useNavigate()

const [stats, setStats] = useState(null)
const [statsError, setStatsError] = useState('')

useEffect(() => {
  const token = sessionStorage.getItem('token')

  const API_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : 'https://edutrack-1e80.onrender.com'

  async function fetchStats() {
    try {
      const response = await fetch(
        `${API_URL}/api/users/dashboard-stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Failed to load statistics')
      }

      const data = await response.json()
      setStats(data)
    } catch (error) {
      setStatsError(error.message)
    }
  }

  fetchStats()
}, [])

function handleLogout() {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
  navigate('/login')
}

  return (
    <main className="dashboard admin-dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <a href="/" className="logo">EduTrack</a>

        <p className="sidebar-label">ADMIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="active">▦ Dashboard</a>
          <a href="/admin/users?role=Student">♙ Manage Students</a>
          <a href="/admin/users?role=Teacher">♙ Manage Teachers</a>
          <a href="#courses">▤ Courses</a>
          <a href="#attendance">◷ Attendance</a>
          <a href="#marks">▧ Marks & Grades</a>
          <a href="#events">▣ Events</a>
          <a href="#timetable">▦ Timetable</a>
          <a href="#reports">▥ Reports</a>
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

      {/* Main Content */}
      <section className="dashboard-main" id="overview">

        {/* Top Navigation */}
        <header className="topbar">
          <div className="search-box">
  <span className="search-icon" aria-hidden="true">
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  </span>

  <input
    type="search"
    placeholder="Search students, teachers, courses..."
    aria-label="Search dashboard"
  />
</div>

          <div className="topbar-actions">
            <a
  href="#notice-board"
  className="icon-button notification-button"
  aria-label="Notifications"
  title="Notifications"
>
  <svg
    viewBox="0 0 24 24"
    width="19"
    height="19"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
    <path d="M10 21h4" />
  </svg>

  <span className="notification-dot"></span>
</a>

            <a href="#profile" className="profile-button">
              <span className="profile-avatar">A</span>
              <span className="profile-details">
                <strong>Administrator</strong>
                <small>Admin Account</small>
              </span>
              <span className="profile-arrow">⌄</span>
            </a>
          </div>
        </header>

        {/* Dashboard Heading */}
        
<section className="dashboard-heading">
  <div>
    <p className="dashboard-date">INSTITUTION OVERVIEW</p>
    <h1>Admin Dashboard</h1>
    <p>Welcome back, Admin! Here's your academic overview.</p>
  </div>
  <div className="admin-current-date">MONDAY, 7 DECEMBER 2026</div>
</section>


        {/* Statistics Cards */}
        <section className="stats-grid">

          <article className="stat-card">
            <span>Total Students</span>
            <h2>{statsError ? '—' : stats?.totalStudents ?? '...'}</h2>
            <small>Registered students</small>
          </article>

          <article className="stat-card">
            <span>Total Teachers</span>
            <h2>{statsError ? '—' : stats?.totalTeachers ?? '...'}</h2>
            <small>Registered teachers</small>
          </article>

          <article className="stat-card">
            <span>Total Courses</span>
            <h2>{statsError ? '—' : stats?.totalCourses ?? '...'}</h2>
            <small>Available courses</small>
          </article>

          <article className="stat-card">
            <span>Attendance Rate</span>
            <h2>-</h2>
            <small>Today's overall attendance</small>
          </article>

        </section>

        {/* Academic Performance and Recent Activities */}
        <section className="dashboard-grid">

          <article className="dashboard-panel performance-panel">
            <div className="panel-heading">
              <div>
                <h3>Academic Performance</h3>
                <p>Monthly student test performance</p>
              </div>
              <span className="panel-period">This Year</span>
            </div>

            <div className="performance-chart">
              <svg
                viewBox="0 0 640 260"
                role="img"
                aria-label="Monthly academic performance line graph"
              >
                {[0, 25, 50, 75, 100].map((value) => {
                  const y = 205 - (value / 100) * 170

                  return (
                    <g key={value}>
                      <line
                        x1="55"
                        y1={y}
                        x2="595"
                        y2={y}
                        className="chart-grid-line"
                      />
                      <text
                        x="38"
                        y={y + 4}
                        textAnchor="end"
                        className="chart-axis-label"
                      >
                        {value}%
                      </text>
                    </g>
                  )
                })}

                <polyline
                  points={chartPoints}
                  className="chart-line"
                />

                {performance.map((value, index) => {
                  const x = 55 + index * 48
                  const y = 205 - (value / 100) * 170

                  return (
                    <circle
                      key={months[index]}
                      cx={x}
                      cy={y}
                      r="4"
                      className="chart-point"
                    />
                  )
                })}

                {months.map((month, index) => (
                  <text
                    key={month}
                    x={55 + index * 48}
                    y="235"
                    textAnchor="middle"
                    className="chart-axis-label"
                  >
                    {month}
                  </text>
                ))}
              </svg>
            </div>
          </article>

          <article className="dashboard-panel activity-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Activities</h3>
                <p>Latest administrative activities</p>
              </div>
              <a href="#activities" className="panel-link">View All</a>
            </div>

            <div className="activity-list">
              {activities.length > 0 ? (
                activities.map((activity, index) => (
                  <div className="activity-item" key={index}>
                    <div className="activity-dot"></div>
                    <div>
                      <strong>{activity.title}</strong>
                      <p>{activity.description}</p>
                      <small>{activity.time}</small>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty-state">No recent activities.</p>
              )}
            </div>
          </article>

        </section>

        {/* Academic Schedule and Notice Board */}
        <section className="dashboard-grid">

          <article className="dashboard-panel" id="events">
            <div className="panel-heading">
              <div>
                <h3>Academic Schedule</h3>
                <p>Upcoming institution events</p>
              </div>
              <a href="#timetable" className="panel-link">View All</a>
            </div>

            <div className="schedule-list">
              {events.length > 0 ? (
                events.map((event, index) => (
                  <div className="schedule-item" key={index}>
                    <div className="event-date">{event.date}</div>
                    <div className="event-details">
                      <strong>{event.title}</strong>
                      <p>{event.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty-state">No upcoming events.</p>
              )}
            </div>
          </article>

          <article className="dashboard-panel" id="notice-board">
            <div className="panel-heading">
              <div>
                <h3>Notice Board</h3>
                <p>Important notices this week</p>
              </div>
              <a href="#notices" className="panel-link">View All</a>
            </div>

            <div className="notice-list">
              {notices.length > 0 ? (
                notices.map((notice, index) => (
                  <div className="notice-item" key={index}>
                    <strong>{notice.title}</strong>
                    <p>{notice.description}</p>
                    <small>{notice.date}</small>
                  </div>
                ))
              ) : (
                <p className="empty-state">No notices recently.</p>
              )}
            </div>
          </article>

        </section>

        {/* Quick Actions */}
        <section className="dashboard-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used administrative operations</p>
            </div>
          </div>

          <div className="quick-actions">
            <a href="/admin/users?role=Student" className="quick-action">
  + Add Student
</a>

<a href="/admin/users?role=Teacher" className="quick-action">
  + Add Teacher
</a>
            <a href="#courses" className="quick-action">+ Create Course</a>
            <a href="#reports" className="quick-action">▥ View Reports</a>
          </div>
        </section>

        {/* Attendance and Pending Tasks */}
        <section className="dashboard-grid">

          <article className="dashboard-panel" id="attendance">
            <div className="panel-heading">
              <div>
                <h3>Attendance Overview</h3>
                <p>Today's student attendance summary</p>
              </div>
            </div>

            <div className="attendance-summary">
              <div className="attendance-rate">
                <strong>-</strong>
                <span>Overall Attendance</span>
              </div>

              <div className="attendance-counts">
                <div className="attendance-item">
                  <span>Present</span>
                  <strong>-</strong>
                </div>
                <div className="attendance-item">
                  <span>Absent</span>
                  <strong>-</strong>
                </div>
                <div className="attendance-item">
                  <span>On Leave</span>
                  <strong>-</strong>
                </div>
              </div>
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Pending Tasks</h3>
                <p>Items requiring administrative attention</p>
              </div>
            </div>

            <div className="pending-list">
              {pendingTasks.length > 0 ? (
                pendingTasks.map((task, index) => (
                  <div className="pending-item" key={index}>
                    <span className="pending-indicator"></span>
                    <span>{task}</span>
                  </div>
                ))
              ) : (
                <p className="empty-state">No pending tasks.</p>
              )}
            </div>
          </article>

        </section>

      </section>
    </main>
  )
}

export default AdminDashboard
