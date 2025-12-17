// components/Alerts/AlertPanel.jsx
import React from 'react';
import AlertItem from './AlertItem';
import './Alerts.css';

const AlertPanel = ({ alerts, isOpen, setIsOpen, generateEFIR }) => {
  if (!isOpen) return null;

  const criticalAlerts = alerts.filter(alert => 
    !alert.alert_type.includes("safe") && 
    !alert.alert_type.includes("Exit") && 
    !alert.alert_type.includes("Reached")
  );

  return (
    <div className="alert-panel-overlay" onClick={() => setIsOpen(false)}>
      <div className="alert-panel" onClick={(e) => e.stopPropagation()}>
        <div className="alert-panel-header">
          <h3><i className="fas fa-bell"></i> Alert Center</h3>
          <button className="close-button" onClick={() => setIsOpen(false)}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="alert-panel-content">
          {criticalAlerts.length === 0 ? (
            <div className="no-alerts-message">
              <i className="fas fa-check-circle"></i>
              <p>No active alerts</p>
              <span>All systems are operating normally</span>
            </div>
          ) : (
            <>
              <div className="alert-summary">
                <span className="alert-count">{criticalAlerts.length}</span>
                <span>Critical alerts requiring attention</span>
              </div>
              
              <div className="alert-list">
                {criticalAlerts.slice(-10).reverse().map((alert, idx) => (
                  <AlertItem key={idx} alert={alert} generateEFIR={generateEFIR} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertPanel;