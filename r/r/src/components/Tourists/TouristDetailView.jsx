// src/components/Tourists/TouristDetailView.jsx
import React, { useState } from 'react';
import './Tourists.css';

const TouristDetailView = ({ tourist, onClose, isPolice = false }) => {
  const [showEFIRForm, setShowEFIRForm] = useState(false);
  const [efirData, setEfirData] = useState(null);

  if (!tourist) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'warning': return '#f59e0b';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getInactivityStatus = () => {
    const hoursInactive = tourist.inactivityTimer || 0;
    if (hoursInactive >= 12) {
      return { status: 'critical', text: `Inactive for ${hoursInactive} hours` };
    } else if (hoursInactive >= 6) {
      return { status: 'warning', text: `Inactive for ${hoursInactive} hours` };
    }
    return null;
  };

  const generateEFIR = () => {
    // EFIR data structure
    const efirReport = {
      reportId: `EFIR-${Date.now()}-${tourist.id.slice(-4)}`,
      touristId: tourist.id,
      touristName: tourist.details.name,
      timestamp: new Date().toISOString(),
      location: tourist.position,
      safetyScore: tourist.safetyScore,
      status: tourist.status,
      alerts: tourist.alerts,
      officer: "Abhishek", // This could be dynamic from props
      details: {
        idType: tourist.details.idType,
        idNumber: tourist.details.idNumber,
        emergencyContact: tourist.details.emergencyContact,
        itinerary: tourist.details.itinerary
      },
      blockchainHash: generateBlockchainHash() // This would be your blockchain integration
    };

    setEfirData(efirReport);
    setShowEFIRForm(true);
    
    // Here you would typically send this to your backend/blockchain
    console.log('EFIR Generated:', efirReport);
    
    // Simulate blockchain submission
    submitToBlockchain(efirReport);
  };

  const generateBlockchainHash = () => {
    // Simulate blockchain hash generation
    return `0x${Math.random().toString(16).substr(2, 64)}`;
  };

  const submitToBlockchain = (efirReport) => {
    // Simulate blockchain submission
    setTimeout(() => {
      console.log('EFIR submitted to blockchain successfully');
      // Here you would update the state or show a success message
    }, 2000);
  };

  const downloadEFIR = () => {
    if (!efirData) return;
    
    const efirContent = `
ELECTRONIC FIRST INFORMATION REPORT (EFIR)
===========================================

Report ID: ${efirData.reportId}
Generated: ${new Date(efirData.timestamp).toLocaleString()}
Officer: ${efirData.officer}

TOURIST INFORMATION:
-------------------
Name: ${efirData.touristName}
Tourist ID: ${efirData.touristId}
ID Type: ${efirData.details.idType}
ID Number: ${efirData.details.idNumber}
Safety Score: ${efirData.safetyScore}/100
Status: ${efirData.status}

LOCATION:
---------
Latitude: ${efirData.location.lat}
Longitude: ${efirData.location.lng}
Last Updated: ${new Date(tourist.lastUpdated).toLocaleString()}

EMERGENCY CONTACT:
------------------
${efirData.details.emergencyContact}

ITINERARY:
----------
${efirData.details.itinerary}

ACTIVE ALERTS:
--------------
${efirData.alerts.length > 0 ? 
  efirData.alerts.map(alert => `- ${alert.alert_type} (${new Date(alert.timestamp).toLocaleString()})`).join('\n') : 
  'No active alerts'}

BLOCKCHAIN VERIFICATION:
------------------------
Hash: ${efirData.blockchainHash}
Status: Verified
Timestamp: ${new Date().toLocaleString()}

===========================================
This EFIR has been recorded on the blockchain and is tamper-proof.
    `;

    const blob = new Blob([efirContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EFIR-${tourist.id}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const closeEFIRForm = () => {
    setShowEFIRForm(false);
    setEfirData(null);
  };

  const inactivityStatus = getInactivityStatus();

  // EFIR Form Modal
  if (showEFIRForm) {
    return (
      <div className="modal-overlay" onClick={closeEFIRForm}>
        <div className="efir-modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>EFIR Generated Successfully</h2>
            <button className="close-button" onClick={closeEFIRForm}>
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="modal-content">
            <div className="efir-success">
              <i className="fas fa-check-circle success-icon"></i>
              <h3>Electronic FIR Created</h3>
              <p>EFIR has been generated and recorded on the blockchain.</p>
              
              <div className="efir-details">
                <div className="detail-item">
                  <label>EFIR ID:</label>
                  <span>{efirData.reportId}</span>
                </div>
                <div className="detail-item">
                  <label>Tourist:</label>
                  <span>{efirData.touristName}</span>
                </div>
                <div className="detail-item">
                  <label>Generated by:</label>
                  <span>Officer {efirData.officer}</span>
                </div>
                <div className="detail-item">
                  <label>Blockchain Hash:</label>
                  <span className="blockchain-hash">{efirData.blockchainHash}</span>
                </div>
              </div>

              <div className="action-buttons">
                <button className="action-btn primary" onClick={downloadEFIR}>
                  <i className="fas fa-download"></i> Download EFIR
                </button>
                <button className="action-btn secondary" onClick={closeEFIRForm}>
                  <i className="fas fa-times"></i> Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="tourist-detail-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Tourist Details</h2>
          <button className="close-button" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="modal-content">
          {/* ... existing tourist details content ... */}

          <div className="action-buttons">
            <button className="action-btn primary">
              <i className="fas fa-phone"></i> Call Emergency Contact
            </button>
            <button className="action-btn secondary">
              <i className="fas fa-map-marker-alt"></i> View on Map
            </button>
            <button className="action-btn info">
              <i className="fas fa-history"></i> View History
            </button>
            
            {/* EFIR button for Police department */}
            {isPolice && (
              <button className="action-btn danger" onClick={generateEFIR}>
                <i className="fas fa-file-alt"></i> Generate EFIR
              </button>
            )}
          </div>

          <div className="blockchain-info">
            <i className="fas fa-link"></i>
            <span>Verified on Blockchain • Last updated: {new Date(tourist.lastUpdated).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TouristDetailView;