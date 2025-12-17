// src/components/Police/EFIRModal.jsx
import React, { useState } from 'react';
import { touristRegistry } from '../../blockchain/touristRegistry';
import './EFIRModal.css';

const EFIRModal = ({ tourist, policeOfficer, onClose, onEFIRGenerated }) => {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!reason.trim()) {
      setError('Please provide a reason for the EFIR');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Generate the EFIR using the touristRegistry
      const efirRecord = touristRegistry.generateEFIR(
        tourist.id,
        policeOfficer,
        reason.trim(),
        { details: details.trim() }
      );

      // Call the callback with the generated EFIR
      onEFIRGenerated(efirRecord);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to generate EFIR. Please try again.');
      console.error('EFIR Generation Error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="efir-modal-overlay" onClick={onClose}>
      <div className="efir-modal" onClick={e => e.stopPropagation()}>
        <div className="efir-modal-header">
          <h3>Generate EFIR</h3>
          <button className="close-button" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="efir-modal-content">
          <div className="tourist-info">
            <h4>Tourist Information</h4>
            <p><strong>Name:</strong> {tourist.details.name}</p>
            <p><strong>ID:</strong> {tourist.id}</p>
            <p><strong>Current Status:</strong> <span className={`status-${tourist.status}`}>{tourist.status}</span></p>
            {tourist.inactivityTimer > 0 && (
              <p><strong>Inactivity:</strong> {tourist.inactivityTimer} hours</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="efir-form">
            <div className="form-group">
              <label htmlFor="reason">Reason for EFIR *</label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
                disabled={isSubmitting}
              >
                <option value="">Select a reason</option>
                <option value="Inactivity">Inactivity (12+ hours)</option>
                <option value="Distress Signal">Distress Signal Activated</option>
                <option value="High Risk Zone">Entered High Risk Zone</option>
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Criminal Activity">Suspected Criminal Activity</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="details">Additional Details</label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Provide additional information about the situation..."
                rows="4"
                disabled={isSubmitting}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="efir-modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Generating...
                  </>
                ) : (
                  <>
                    <i className="fas fa-file-alt"></i>
                    Generate EFIR
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EFIRModal;