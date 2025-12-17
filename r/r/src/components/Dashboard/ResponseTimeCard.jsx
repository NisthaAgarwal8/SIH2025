// components/Dashboard/ResponseTimeCard.jsx
import React from 'react';

const ResponseTimeCard = ({ responseTime }) => {
  return (
    <div className="response-time-card">
      <h4><i className="fas fa-bolt"></i> Average Response Time</h4>
      <div className="response-time-value">
        <span>{responseTime} minutes</span>
      </div>
      <p>Time from alert to first response</p>
    </div>
  );
};

export default ResponseTimeCard;