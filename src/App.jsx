import { useState } from 'react';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import HotelAdminDashboard from './pages/HotelAdminDashboard.jsx';
import SuperAdminDashboard from './pages/SuperAdminDashboard.jsx';
import { getDemoSession, clearDemoSession } from './utils/storage.js';
import './styles/App.css';

/**
 * Root application shell (CI: SRC-001).
 * Routes between Login, Guest Portal, Hotel Admin Portal, and Super Admin Control Center.
 */
export default function App() {
  const [currentUser, setCurrentUser] = useState(() => getDemoSession());

  const handleLogin = (session) => {
    setCurrentUser(session);
  };

  const handleLogout = () => {
    clearDemoSession();
    setCurrentUser(null);
  };

  const renderPortal = () => {
    if (!currentUser) {
      return <Login onLogin={handleLogin} />;
    }
    if (currentUser.role === 'super-admin') {
      return <SuperAdminDashboard user={currentUser} onLogout={handleLogout} />;
    }
    if (currentUser.role === 'hotel-admin') {
      return <HotelAdminDashboard user={currentUser} onLogout={handleLogout} />;
    }
    return <Dashboard user={currentUser} onLogout={handleLogout} />;
  };

  return <div className="app-container">{renderPortal()}</div>;
}
