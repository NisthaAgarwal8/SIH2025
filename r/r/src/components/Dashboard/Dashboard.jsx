// components/Dashboard/Dashboard.jsx
import React, { useState } from 'react';
import StatCard from './StatCard';
import ResponseTimeCard from './ResponseTimeCard';
import AlertsCard from './AlertsCard';
import AlertItem from '../Alerts/AlertItem';
import SystemStatusCard from './SystemStatusCard';
import './Dashboard.css';

const Dashboard = ({ 
  alerts, 
  touristCount, 
  activeTourists, 
  safeTourists, 
  responseTime, 
  generateEFIR 
}) => {
  const [timeFilter, setTimeFilter] = useState("today");

  const filteredAlerts = alerts.filter(alert => {
    const alertDate = new Date(alert.timestamp);
    const now = new Date();
    
    if (timeFilter === "today") {
      return alertDate.toDateString() === now.toDateString();
    } else if (timeFilter === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return alertDate >= weekAgo;
    } else if (timeFilter === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      return alertDate >= monthAgo;
    }
    return true;
  });

  const criticalAlerts = filteredAlerts.filter(alert => 
    !alert.alert_type.includes("safe") && 
    !alert.alert_type.includes("Exit") &&
    !alert.alert_type.includes("Reached")
  ).length;

  const stats = [
    {
      icon: "fas fa-users",
      value: touristCount,
      label: "Total Tourists",
      color: "primary"
    },
    {
      icon: "fas fa-walking",
      value: activeTourists,
      label: "Active Tourists",
      color: "secondary"
    },
    {
      icon: "fas fa-bell",
      value: criticalAlerts,
      label: "Critical Alerts",
      color: "danger"
    },
    {
      icon: "fas fa-clock",
      value: responseTime,
      label: "Avg Response Time",
      color: "info",
      unit: "m"
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">
          <i className="fas fa-shield-alt"></i> SafarSecure Monitoring Dashboard
        </h2>
        <div className="time-filter">
          <select value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="all">All Time</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-column">
          <ResponseTimeCard responseTime={responseTime} />
          <SystemStatusCard />
        </div>
        <div className="dashboard-column">
          <AlertsCard alerts={filteredAlerts} generateEFIR={generateEFIR} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;