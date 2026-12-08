import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">EduTrack<span>.</span></a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <a href="/login" className="nav-login">
        Login <span>→</span>
      </a>
    </nav>
  )
}

export default Navbar