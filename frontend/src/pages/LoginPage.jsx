
import './LoginPage.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleLogin(event) {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'https://edutrack-1e80.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Login failed. Please try again.')
        return
      }

      // Store the authentication token for this browser session
      sessionStorage.setItem('token', data.token)

      // Store the authenticated user's information
      sessionStorage.setItem('user', JSON.stringify(data.user))

      // Redirect according to the user's role
      if (data.user.role === 'Admin') {
        navigate('/admin')
      } else if (data.user.role === 'Teacher') {
        navigate('/teacher')
      } else if (data.user.role === 'Student') {
        navigate('/student')
      } else {
        setMessage('Invalid user role.')
        sessionStorage.removeItem('token')
        sessionStorage.removeItem('user')
      }

    } catch (error) {
      console.error('Login error:', error)
      setMessage('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleForgotPassword() {
    setMessage('Password recovery will be available soon.')
  }

  return (
    <main className="login-page">

      <section className="login-visual">
        <a href="/" className="login-logo">
          EduTrack
        </a>

        <div className="login-brand-content">
          <h1>A smarter way to manage education.</h1>

          <p>
            One connected platform for academic management,
            student progress and institutional coordination.
          </p>
        </div>

        <p className="login-brand-footer">
          Empowering education through better management.
        </p>
      </section>

      <section className="login-form-section">
        <a href="/" className="login-home-button">
  <span>⌂</span> Home
</a>
        <div className="login-card">

          <div className="login-heading">
            <h2>Welcome Back</h2>
            <p>Sign in to access your academic workspace.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email ID"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={handleForgotPassword}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>

          </form>

          <p className="login-footer">
            Don't have an account?
            <span> Contact your administrator.</span>
          </p>

        </div>
      </section>

    </main>
  )
}

export default LoginPage
