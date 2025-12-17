// src/App.jsx
import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import PoliceDashboard from './pages/PoliceDashboard';
import DashboardPage from './pages/DashboardPage';
import 'leaflet/dist/leaflet.css';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="App">
      {user ? (
        user.department === "police" ? (
          <PoliceDashboard user={user} onLogout={handleLogout} />
        ) : (
          <DashboardPage user={user} onLogout={handleLogout} />
        )
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;