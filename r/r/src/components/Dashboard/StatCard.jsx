// components/Dashboard/StatCard.jsx
import React from 'react';

const StatCard = ({ icon, value, label, color = "primary", unit = "" }) => {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-icon">
        <i className={icon}></i>
      </div>
      <h3>{value}{unit}</h3>
      <p>{label}</p>
    </div>
  );
};

export default StatCard;