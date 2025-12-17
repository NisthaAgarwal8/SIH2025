// components/Header/Header.jsx
import React from 'react';
import './Header.css';

const Header = ({ user, alerts, isMenuOpen, setIsMenuOpen, setIsAlertPanelOpen }) => {
  const criticalAlerts = alerts.filter(a => 
    !a.alert_type.includes("safe") && 
    !a.alert_type.includes("Exit") && 
    !a.alert_type.includes("Reached")
  ).length;

  return (
    <div className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className="fas fa-bars"></i>
        </button>
        <div className="logo">
          <i className="fas fa-shield-alt"></i>
          <span>SafarSecure</span>
        </div>
        <div className="header-tagline">
          {user?.role} Monitoring System
        </div>
      </div>
      <div className="header-right">
        {user && (
          <div className="user-info">
            <i className="fas fa-user"></i>
            <span>{user.role} Officer: {user.id}</span>
          </div>
        )}
        <button
          className="alert-toggle"
          onClick={() => setIsAlertPanelOpen(prev => !prev)}
        >
          <i className="fas fa-bell"></i>
          {criticalAlerts > 0 && 
            <span className="alert-badge">
              {criticalAlerts}
            </span>
          }
        </button>
      </div>
    </div>
  );
};

export default Header;