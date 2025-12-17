// components/Tourists/TouristCard.jsx
import React from 'react';
import { touristRegistry } from '../../blockchain/touristRegistry';

// Simple hash function to generate blockchain-like IDs
const generateBlockchainId = (name, timestamp) => {
  const str = `${name}-${timestamp}-${Math.random()}`;
  let hash = 0;
  
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  return `T${Math.abs(hash).toString(16).toUpperCase().substring(0, 12)}`;
};

const TouristCard = ({ tourist, onSelect }) => {
  const handleCardClick = () => {
    // Verify tourist identity on blockchain before showing details
    const isVerified = touristRegistry.verifyTouristIdentity(tourist.id);
    if (isVerified) {
      onSelect(tourist);
    } else {
      console.warn('Tourist identity could not be verified on blockchain');
      // You might want to show a warning to the user
    }
  };

  return (
    <div 
      className={`tourist-card ${tourist.status}`}
      onClick={handleCardClick}
    >
      <div className="tourist-header">
        <div className="tourist-name">{tourist.details.name}</div>
        <div className={`status-badge ${tourist.status}`}>
          {tourist.status}
        </div>
      </div>
      <div className="tourist-id">{tourist.id}</div>
      <div className="blockchain-badge">
        <i className="fas fa-link"></i> Blockchain Verified
      </div>
      <div className="tourist-details">
        <div className="detail-item">
          <i className="fas fa-map-marker-alt"></i>
          {tourist.position.lat.toFixed(4)}, {tourist.position.lng.toFixed(4)}
        </div>
        <div className="detail-item">
          <i className="fas fa-heart"></i>
          Safety Score: {tourist.safetyScore}/100
        </div>
        <div className="detail-item">
          <i className="fas fa-history"></i>
          Last updated: {new Date(tourist.lastUpdated).toLocaleTimeString()}
        </div>
      </div>
      <div className="tourist-alerts">
        {tourist.alerts.length > 0 ? (
          <>
            <i className="fas fa-exclamation-triangle"></i>
            {tourist.alerts.length} alert(s) on blockchain
          </>
        ) : (
          <>
            <i className="fas fa-check-circle"></i>
            No active alerts
          </>
        )}
      </div>
    </div>
  );
};

export { generateBlockchainId };
export default TouristCard;