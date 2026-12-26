import { useState } from 'react';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { getDemoSession, clearDemoSession } from './utils/storage.js';
import './styles/App.css';

/**
 * Root application shell (CI: SRC-001).
 * Coordinates demonstration authentication state and page switching.
 */
export default function App() {
  const [currentUser, setCurrentUser] = useState(() => getDemoSession());

  const handleLogin = (username) => {
    setCurrentUser(username);
  };

  const handleLogout = () => {
    clearDemoSession();
    setCurrentUser(null);
  };

  return (
    <div className="app-container">
      {currentUser ? (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}
