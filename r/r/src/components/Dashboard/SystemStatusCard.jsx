// components/Dashboard/SystemStatusCard.jsx
import React from 'react';

const SystemStatusCard = () => {
  const statusItems = [
    { label: "GPS Tracking", status: "Active" },
    { label: "AI Detection", status: "Active" },
    { label: "Blockchain Network", status: "Synchronized" },
    { label: "Police API", status: "Connected" },
    { label: "Forestry API", status: "Connected" },
    { label: "Tourism DB", status: "Online" }
  ];

  return (
    <div className="system-status-card">
      <h4><i className="fas fa-server"></i> System Status</h4>
      <div className="status-grid">
        {statusItems.map((item, index) => (
          <div key={index} className="status-item">
            <span>{item.label}</span>
            <span className="status-active">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemStatusCard;