// src/components/Police/EFIRGenerator.jsx
import React from 'react';
import './EFIRGenerator.css';

const EFIRGenerator = ({ efirQueue, onEFIRProcessed }) => {
  const handleGenerateEFIR = (efir) => {
    // Simulate EFIR generation
    console.log(`Generating EFIR for ${efir.touristName} (${efir.touristId})`);
    console.log(`Reason: ${efir.reason}`);
    
    // In a real application, this would:
    // 1. Create an EFIR document
    // 2. Send to relevant authorities
    // 3. Update blockchain record
    // 4. Notify emergency contacts
    
    alert(`EFIR generated for ${efir.touristName}\nReason: ${efir.reason}`);
    
    // Mark as processed
    onEFIRProcessed(efir.touristId);
  };

  const handleDismiss = (touristId) => {
    onEFIRProcessed(touristId);
  };

  return (
    <div className="efir-generator-overlay">
      <div className="efir-generator-modal">
        <div className="efir-header">
          <h3>
            <i className="fas fa-exclamation-triangle"></i>
            Automatic EFIR Generation Required
          </h3>
          <p>{efirQueue.length} tourist(s) require immediate attention</p>
        </div>
        
        <div className="efir-list">
          {efirQueue.map((efir, index) => (
            <div key={index} className="efir-item">
              <div className="efir-info">
                <h4>{efir.touristName}</h4>
                <p className="efir-id">ID: {efir.touristId}</p>
                <p className="efir-reason">{efir.reason}</p>
                <p className="efir-time">
                  Detected: {new Date(efir.timestamp).toLocaleTimeString()}
                </p>
              </div>
              
              <div className="efir-actions">
                <button 
                  className="efir-button generate"
                  onClick={() => handleGenerateEFIR(efir)}
                >
                  <i className="fas fa-file-alt"></i>
                  Generate EFIR
                </button>
                <button 
                  className="efir-button dismiss"
                  onClick={() => handleDismiss(efir.touristId)}
                >
                  <i className="fas fa-times"></i>
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EFIRGenerator;