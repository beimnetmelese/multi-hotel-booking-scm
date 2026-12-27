import { useState } from 'react';
import { setDemoSession } from '../utils/storage.js';

/**
 * Login and Authentication Demonstration Page (CI: SRC-002).
 * Implements simulated user login with validation and demo credential fill.
 */
export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setError('Please enter both an email/username and password.');
      return;
    }
    setError('');
    setDemoSession(trimmedEmail);
    onLogin(trimmedEmail);
  };

  const handleDemoFill = () => {
    setEmail('guest@aastu-hotel.edu');
    setPassword('demo1234');
    setError('');
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-badge">AASTU Group 7 • Academic Prototype</div>
        <h1>Multi-Hotel Booking Platform</h1>
        <p className="login-subtitle">
          Sign in to browse hotels, check room availability, and submit a room booking.
        </p>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="login-email">Email or Username</label>
            <input
              id="login-email"
              type="text"
              placeholder="guest@aastu-hotel.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter any demo password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn btn-primary btn-full">
              Sign In
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={handleDemoFill}
            >
              Fill Demo Credentials
            </button>
          </div>
        </form>

        <p className="login-disclaimer">
          Demonstration mode only — session state is stored in browser <code>localStorage</code>.
        </p>
      </div>
    </main>
  );
}
