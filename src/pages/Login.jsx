import { useId, useRef, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { setDemoSession } from '../utils/storage.js';

const FAST_ROLES = [
  {
    id: 'guest',
    label: 'Guest Explorer',
    sublabel: 'Browse & book hotels',
    email: 'guest@stayethiopia.edu',
    name: 'Guest Explorer',
    role: 'guest',
    icon: '🧳',
  },
  {
    id: 'hotel-admin',
    label: 'Hotel Admin',
    sublabel: 'Manage Skylight Grand',
    email: 'admin.skylight@stayethiopia.edu',
    name: 'Skylight Manager',
    role: 'hotel-admin',
    hotelId: 'HTL-001',
    icon: '🏨',
  },
  {
    id: 'super-admin',
    label: 'Super Admin',
    sublabel: 'Platform & all hotels',
    email: 'superadmin@stayethiopia.edu',
    name: 'Platform Super Admin',
    role: 'super-admin',
    icon: '📊',
  },
];

function inferRoleFromEmail(email) {
  const lower = email.toLowerCase();
  if (lower.includes('superadmin')) {
    return { email, name: 'Platform Super Admin', role: 'super-admin' };
  }
  if (lower.includes('admin')) {
    return {
      email,
      name: 'Hotel Manager',
      role: 'hotel-admin',
      hotelId: 'HTL-001',
    };
  }
  return { email, name: email.split('@')[0], role: 'guest' };
}

/**
 * Login and Authentication Demonstration Page (CI: SRC-002).
 * Features fastest 1-click role login options plus standard accessible form sign-in.
 */
export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const formRef = useRef(null);
  const emailHintId = useId();
  const emailErrId = useId();
  const passErrId = useId();

  const emailInvalid = touched.email && !email.trim();
  const passwordInvalid = touched.password && !password.trim();

  const handleInstantLogin = (preset) => {
    const session = setDemoSession({
      email: preset.email,
      name: preset.name,
      role: preset.role,
      hotelId: preset.hotelId,
    });
    onLogin(session);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setTouched({ email: true, password: true });
      setFormError('Please enter your email address and password to continue.');
      if (!trimmedEmail) {
        formRef.current?.querySelector('#login-email')?.focus();
      } else {
        formRef.current?.querySelector('#login-password')?.focus();
      }
      return;
    }
    setFormError('');
    const session = setDemoSession(inferRoleFromEmail(trimmedEmail));
    onLogin(session);
  };

  const handleDemoFill = () => {
    setEmail('guest@stayethiopia.edu');
    setPassword('StayDemo2026');
    setTouched({ email: false, password: false });
    setFormError('');
  };

  return (
    <div className="login-shell">
      <aside className="login-showcase" aria-label="Featured hospitality showcase">
        <img
          src="/images/hero-lobby.jpg"
          alt="Sunlit luxury hotel lobby lounge in Addis Ababa"
          className="login-showcase-bg"
        />

        <div className="login-showcase-content">
          <div className="brand-mark">
            <span className="brand-emblem" aria-hidden="true">
              S
            </span>
            <span>StayEthiopia</span>
          </div>
        </div>

        <div className="showcase-copy">
          <span className="showcase-eyebrow">Multi-Hotel Booking &amp; Management</span>
          <h2>Discover timeless stays &amp; real-time hospitality analytics.</h2>
          <p>
            Explore curated Ethiopian resorts, book rooms from detailed property pages, or sign in
            as a Hotel Admin or Super Admin to manage listings and revenue analytics.
          </p>
          <div className="showcase-stats">
            <div className="showcase-stat">
              <strong>3 Portals</strong>
              <span>Guest, Hotel &amp; Super Admin</span>
            </div>
            <div className="showcase-stat">
              <strong>4+ Properties</strong>
              <span>Addis, Bishoftu, Hawassa, Bahir Dar</span>
            </div>
            <div className="showcase-stat">
              <strong>Live Sync</strong>
              <span>Instant LocalStorage Persistence</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="login-panel">
        <div className="login-panel-topbar">
          <ThemeToggle />
        </div>

        <section className="login-card" aria-labelledby="login-heading">
          <div className="login-badge">AASTU Group 7 • Multi-Role Platform</div>
          <h1 id="login-heading">Welcome back</h1>
          <p className="login-subtitle">
            Choose a fastest 1-click role below or sign in with your account credentials.
          </p>

          {/* Fastest 1-Click Role Login Options */}
          <div className="fast-login-section" aria-label="Fastest one-click login options">
            <div className="fast-login-title">Fastest Login (1-Click)</div>
            <div className="fast-login-grid">
              {FAST_ROLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="fast-role-btn"
                  onClick={() => handleInstantLogin(item)}
                >
                  <span className="fast-role-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="fast-role-label">{item.label}</span>
                  <span className="fast-role-sub">{item.sublabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider-label" aria-hidden="true">
            <span>or sign in with email</span>
          </div>

          {formError && (
            <div className="alert alert-error" role="alert" style={{ marginBlockEnd: '0.85rem' }}>
              <span aria-hidden="true">⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className="login-form" noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email or Username</label>
              <span id={emailHintId} className="field-hint">
                Tip: use <code>admin@...</code> for Hotel Admin or <code>superadmin@...</code>
              </span>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                spellCheck="false"
                enterKeyHint="next"
                required
                aria-invalid={emailInvalid ? 'true' : 'false'}
                aria-describedby={emailInvalid ? `${emailHintId} ${emailErrId}` : emailHintId}
                className={emailInvalid ? 'user-invalid-fallback' : ''}
                placeholder="guest@stayethiopia.edu"
                value={email}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span id={emailErrId} className="field-error-text">
                <span aria-hidden="true">❌</span> Enter an email or username to sign in.
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-wrapper">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  enterKeyHint="done"
                  required
                  aria-invalid={passwordInvalid ? 'true' : 'false'}
                  aria-describedby={passwordInvalid ? passErrId : undefined}
                  className={passwordInvalid ? 'user-invalid-fallback' : ''}
                  placeholder="Enter your password"
                  value={password}
                  onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span id={passErrId} className="field-error-text">
                <span aria-hidden="true">❌</span> Password is required.
              </span>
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
        </section>
      </main>
    </div>
  );
}
