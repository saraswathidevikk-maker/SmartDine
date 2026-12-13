
import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setToken('')

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setToken(data.token)
      } else {
        setMessage(data.message || 'Login failed!')
      }
    } catch (error) {
      setMessage('Cannot connect to Django backend.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    setToken('')
    setUsername('')
    setPassword('')
    setMessage('')
  }

  if (token) {
    return (
      <Dashboard
        username={username.trim()}
        token={token}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-left">
          <h1>SmartDine</h1>
          <h2>Welcome to SmartDine!</h2>
          <p>
            Discover delicious food and enjoy a smarter dining experience.
          </p>
        </div>

        <div className="login-right">
          <h2>Sign In</h2>
          <p className="subtitle">Please enter your details</p>

          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {message && (
            <p className="message">{message}</p>
          )}

          <p className="footer-text">
            Your dining experience starts here.
          </p>
        </div>

      </div>
    </div>
  )
}

export default App
