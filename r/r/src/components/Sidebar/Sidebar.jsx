// components/Sidebar/Sidebar.jsx
import React from 'react';
import './Sidebar.css';

const Sidebar = ({ 
  isMenuOpen, 
  view, 
  setView, 
  setIsMenuOpen, 
  activeTourists, 
  warningTourists, 
  criticalTourists 
}) => {
  const menuItems = [
    { id: "dashboard", icon: "fas fa-chart-bar", label: "Dashboard" },
    { id: "map", icon: "fas fa-map", label: "Map View" },
    { id: "tourists", icon: "fas fa-users", label: "Tourist List" },
    { id: "alerts", icon: "fas fa-bell", label: "Alert History" },
    { id: "zones", icon: "fas fa-exclamation-triangle", label: "Risk Zones" }
  ];

  return (
    <div className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
      <div className="sidebar-content">
        {menuItems.map(item => (
          <div 
            key={item.id}
            className={`nav-item ${view === item.id ? "active" : ""}`} 
            onClick={() => { 
              setView(item.id); 
              setIsMenuOpen(false); 
            }}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </div>
        ))}
        
        <div className="tourist-info">
          <h4><i className="fas fa-info-circle"></i> Tourist Status</h4>
          <div className="info-item">
            <span>Active</span>
            <span className="status-active">{activeTourists}</span>
          </div>
          <div className="info-item">
            <span>Warning</span>
            <span>{warningTourists}</span>
          </div>
          <div className="info-item">
            <span>Critical</span>
            <span>{criticalTourists}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;