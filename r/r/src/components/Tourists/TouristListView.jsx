// components/Tourists/TouristListView.jsx
import React from 'react';
import TouristCard, { generateBlockchainId } from '../Tourists/TouristCard';
import './Tourists.css';

// Sample tourist data with consistent structure
const sampleTourists = [
  { 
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
    lastUpdated: Date.now(),
    alerts: [],
    safety: "low_risk"
  },
  { 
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
    lastUpdated: Date.now(),
    alerts: [],
    safety: "medium_risk"
  },
  { 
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
    lastUpdated: Date.now(),
    alerts: [{ alert_type: "Zone Alert", timestamp: Date.now() - 3600000 }],
    safety: "high_risk"
  },
  { 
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
    lastUpdated: Date.now(),
    alerts: [
      { alert_type: "Zone Alert", timestamp: Date.now() - 7200000 },
      { alert_type: "No Movement", timestamp: Date.now() - 3600000 }
    ],
    safety: "critical"
  }
];

// Function to create tourist data with blockchain IDs
const createTouristsWithBlockchainIds = (touristData) => {
  return touristData.map(tourist => ({
    ...tourist,
    id: generateBlockchainId(tourist.details.name, tourist.lastUpdated)
  }));
};

const TouristListView = ({ onSelectTourist }) => {
  const touristsWithBlockchainIds = createTouristsWithBlockchainIds(sampleTourists);
  
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">
        <i className="fas fa-users"></i> Tourist Management
      </h2>
      
      <div className="tourist-grid">
        {touristsWithBlockchainIds.map((tourist, idx) => (
          <TouristCard 
            key={idx} 
            tourist={tourist} 
            onSelect={() => onSelectTourist(tourist)} 
          />
        ))}
      </div>
    </div>
  );
};

export default TouristListView;