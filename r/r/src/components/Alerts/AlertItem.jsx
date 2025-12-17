// components/Alerts/AlertItem.jsx
import React from 'react';

const AlertItem = ({ alert, generateEFIR }) => {
  const getAlertIcon = (type) => {
    if (type.includes("safe")) return "fas fa-check-circle";
    if (type.includes("Exit")) return "fas fa-door-open";
    if (type.includes("Reached")) return "fas fa-flag-checkered";
    if (type.includes("distress")) return "fas fa-exclamation-triangle";
    return "fas fa-bell";
  };

  const getAlertColor = (type) => {
    if (type.includes("safe")) return "success";
    if (type.includes("Exit") || type.includes("Reached")) return "info";
    if (type.includes("distress")) return "danger";
    return "warning";
  };

  const getAlertPriority = (type) => {
    if (type.includes("distress")) return "High Priority";
    if (type.includes("safe")) return "Low Priority";
    return "Medium Priority";
  };

  const icon = getAlertIcon(alert.alert_type);
  const color = getAlertColor(alert.alert_type);
  const priority = getAlertPriority(alert.alert_type);

  return (
    <div className={`alert-item alert-${color}`}>
      <div className="alert-icon">
        <i className={icon}></i>
      </div>
      <div className="alert-content">
        <div className="alert-header">
          <span className="alert-type">{alert.alert_type}</span>
          <span className="alert-priority">{priority}</span>
        </div>
        <div className="alert-details">
          <span className="alert-tourist">Tourist ID: {alert.tourist_id}</span>
          <span className="alert-time">
            {new Date(alert.timestamp).toLocaleString()}
          </span>
        </div>
      </div>
      {color === "danger" && (
        <button 
          className="alert-action"
          onClick={() => generateEFIR(alert)}
        >
          <i className="fas fa-file-alt"></i>
          EFIR
        </button>
      )}
    </div>
  );
};

export default AlertItem;