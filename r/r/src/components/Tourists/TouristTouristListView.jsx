// src/components/Tourists/TouristTouristListView.jsx
import React, { useState } from 'react';
import TouristTouristCard from './TouristTouristCard';
import './Tourists.css';

// Sample tourist data for tourist department view
const sampleTourists = [
  { 
    id: "TID-001",
    details: { 
      name: "Alice Johnson", 
      idType: "Passport", 
      idNumber: "A12345678", 
      itinerary: "Adventure", 
      duration: "7 days",
      emergencyContact: "+1-555-0123"
    }, 
    position: { lat: 21.7807, lng: 85.6196 }, 
    status: "active", 
    safetyScore: 85,
    lastUpdated: new Date(),
    alerts: [],
    inactivityTimer: 2
  },
  { 
    id: "TID-002",
    details: { 
      name: "Pranav Dubey", 
      idType: "Aadhar", 
      idNumber: "1234 5678 9012", 
      itinerary: "Cultural", 
      duration: "5 days",
      emergencyContact: "+91-9876543210"
    }, 
    position: { lat: 21.7830, lng: 85.6220 }, 
    status: "active", 
    safetyScore: 65,
    lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    alerts: [],
    inactivityTimer: 6
  },
  { 
    id: "TID-003",
    details: { 
      name: "Sneha Gupta", 
      idType: "Driver License", 
      idNumber: "DL123456", 
      itinerary: "Wildlife", 
      duration: "3 days",
      emergencyContact: "+91-9876543211"
    }, 
    position: { lat: 21.7845, lng: 85.6201 }, 
    status: "warning", 
    safetyScore: 45,
    lastUpdated: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    alerts: [{ alert_type: "Zone Alert", timestamp: new Date(Date.now() - 3600000) }],
    inactivityTimer: 8
  },
  { 
    id: "TID-004",
    details: { 
      name: "Mohan Patel", 
      idType: "Voter ID", 
      idNumber: "VOT1234567", 
      itinerary: "Trekking", 
      duration: "10 days",
      emergencyContact: "+91-9876543212"
    }, 
    position: { lat: 21.7822, lng: 85.6182 }, 
    status: "critical", 
    safetyScore: 25,
    lastUpdated: new Date(Date.now() - 14 * 60 * 60 * 1000), // 14 hours ago
    alerts: [
      { alert_type: "Zone Alert", timestamp: new Date(Date.now() - 7200000) },
      { alert_type: "No Movement", timestamp: new Date(Date.now() - 3600000) }
    ],
    inactivityTimer: 14
  }
];

// Simple hash function for demo purposes
const simpleHash = (input) => {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(16).substring(0, 8).toUpperCase();
};

// Function to generate a blockchain ID
const generateBlockchainId = (name, timestamp) => {
  const prefix = "TID-";
  const hash = simpleHash(name + timestamp);
  return prefix + hash;
};

// Function to create tourist data with blockchain IDs
const createTouristsWithBlockchainIds = (touristData) => {
  return touristData.map(tourist => ({
    ...tourist,
    id: generateBlockchainId(tourist.details.name, tourist.lastUpdated)
  }));
};

const TouristTouristListView = ({ onSelectTourist }) => {
  const [filter, setFilter] = useState("all");
  const touristsWithBlockchainIds = createTouristsWithBlockchainIds(sampleTourists);
  
  const filteredTourists = touristsWithBlockchainIds.filter(tourist => {
    if (filter === "all") return true;
    if (filter === "inactive") return tourist.inactivityTimer >= 6;
    return tourist.status === filter;
  });
  
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">
          <i className="fas fa-users"></i> Tourist Management - Tourist Department View
        </h2>
        
        <div className="filter-controls">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Tourists</option>
            <option value="active">Active</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
            <option value="inactive">Inactive (6+ hrs)</option>
          </select>
        </div>
      </div>
      
      <div className="tourist-grid">
        {filteredTourists.map((tourist, idx) => (
          <TouristTouristCard 
            key={tourist.id} 
            tourist={tourist} 
            onSelect={() => onSelectTourist(tourist)} 
          />
        ))}
      </div>
    </div>
  );
};

export default TouristTouristListView;