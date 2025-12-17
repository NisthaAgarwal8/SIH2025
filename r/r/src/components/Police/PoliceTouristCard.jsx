// src/components/Police/PoliceTouristCard.jsx
import React, { useState } from 'react';
import { touristRegistry } from '../../blockchain/touristRegistry';
import EFIRModal from './EFIRModal';
import Toast from '../Common/Toast';

const PoliceTouristCard = ({ tourist, onSelect, policeOfficer }) => {
  const [showEFIRModal, setShowEFIRModal] = useState(false);
  const [toast, setToast] = useState(null);

  const handleCardClick = () => {
    // For demo purposes, we'll assume verification is always successful
    // In a real app, this would call the blockchain verification
    onSelect(tourist);
  };

  const handleEFIRClick = (e) => {
    e.stopPropagation(); // Prevent triggering the card click
    setShowEFIRModal(true);
  };

  const handleEFIRGenerated = (efirRecord) => {
    console.log('EFIR generated:', efirRecord);
    // Show success toast notification
    setToast({
      message: `EFIR ${efirRecord.id} generated successfully!`,
      type: 'success'
    });
  };

  const handleEFIRClosed = () => {
    setShowEFIRModal(false);
  };

  const closeToast = () => {
    setToast(null);
  };

  const getInactivityStatus = () => {
    const hoursInactive = tourist.inactivityTimer || 0;
    if (hoursInactive >= 12) {
      return { status: 'critical', text: `Inactive: ${hoursInactive}h` };
    } else if (hoursInactive >= 6) {
      return { status: 'warning', text: `Inactive: ${hoursInactive}h` };
    }
    return null;
  };

  const inactivityStatus = getInactivityStatus();

  return (
    <>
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
        
        {inactivityStatus && (
          <div className={`inactivity-alert ${inactivityStatus.status}`}>
            <i className="fas fa-clock"></i>
            {inactivityStatus.text}
          </div>
        )}
        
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
        
        <div className="police-actions">
          <button className="action-btn small primary">
            <i className="fas fa-phone"></i> Call
          </button>
          <button className="action-btn small secondary">
            <i className="fas fa-map-marker-alt"></i> Track
          </button>
          <button 
            className="action-btn small danger"
            onClick={handleEFIRClick}
          >
            <i className="fas fa-file-alt"></i> EFIR
          </button>
        </div>
      </div>

      {showEFIRModal && (
        <EFIRModal
          tourist={tourist}
          policeOfficer={policeOfficer}
          onClose={handleEFIRClosed}
          onEFIRGenerated={handleEFIRGenerated}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
          duration={3000}
        />
      )}
    </>
  );
};

export default PoliceTouristCard;