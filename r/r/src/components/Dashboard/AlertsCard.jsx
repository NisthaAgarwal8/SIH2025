// components/Dashboard/AlertsCard.jsx
import React from 'react';
import AlertItem from '../Alerts/AlertItem';

const AlertsCard = ({ alerts, generateEFIR }) => {
  return (
    <div className="alerts-card">
      <h4><i className="fas fa-exclamation-triangle"></i> Recent Alerts</h4>
      {alerts.length === 0 ? (
        <p className="no-alerts">No alerts to display</p>
      ) : (
        <div className="alerts-list">
          {alerts.slice(-8).reverse().map((alert, idx) => (
            <AlertItem key={idx} alert={alert} generateEFIR={generateEFIR} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsCard;