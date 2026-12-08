import Navbar from '../components/Navbar'
import './LandingPage.css'
function LandingPage() {
  return (
    <main>
      <section className="hero" id="home">
        <Navbar />

        <div className="hero-content">
          <p className="hero-tag">SMARTER EDUCATION. BETTER OUTCOMES.</p>

          <h1>
            Empowering Education,
            <br />
            <span>One Student at a Time.</span>
          </h1>

          <p className="hero-description">
            A smarter way to manage learning, track academic
            performance and bring students and teachers together.
          </p>

          <div className="hero-buttons">
            <a href="/login" className="primary-btn">
              Get Started <span>→</span>
            </a>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>LEARN · TRACK · GROW</span>
          <span>01 / 03</span>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <p>ONE PLATFORM. EVERYTHING CONNECTED.</p>
          <h2>Everything your institution needs.</h2>
          <span>
            Simplifying academic management through one
            connected platform.
          </span>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">01</div>
            <h3>Student Management</h3>
            <p>Organise student profiles and academic records in one place.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">02</div>
            <h3>Attendance Tracking</h3>
            <p>Keep track of attendance and monitor student participation.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">03</div>
            <h3>Academic Performance</h3>
            <p>View marks, grades and progress through organised reports.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">04</div>
            <h3>Assignments</h3>
            <p>Manage assignments, submissions and academic tasks.</p>
          </article>
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <p className="about-tag">ABOUT EDUTRACK</p>
          <h2>Bringing the entire learning journey together.</h2>
          <p>
            EduTrack connects administrators, teachers and students
            through a centralised academic management system.
            Less manual work, better organisation and clearer
            academic insights.
          </p>
          <a href="/login" className="about-link">Explore EduTrack →</a>
        </div>
        <div className="about-visual">
          <div className="about-number">360°</div>
          <p>A connected view of academic progress.</p>
        </div>
      </section>

      <footer className="footer">
        <a href="/" className="logo">EduTrack<span>.</span></a>
        <p>Manage learning. Track performance. Support every student.</p>
        <span>© 2026 EduTrack. All rights reserved.</span>
      </footer>
    </main>
  )
}

export default LandingPage