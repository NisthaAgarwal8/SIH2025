// src/components/Common/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ size = "medium", message = "Loading..." }) => {
  const sizeMap = {
    small: 20,
    medium: 40,
    large: 60
  };

  const spinnerSize = sizeMap[size] || 40;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      gap: '1rem'
    }}>
      <div style={{
        display: 'inline-block',
        position: 'relative',
        width: `${spinnerSize}px`,
        height: `${spinnerSize}px`
      }}>
        <div style={{
          boxSizing: 'border-box',
          display: 'block',
          position: 'absolute',
          width: '100%',
          height: '100%',
          border: '3px solid #6366f1',
          borderRadius: '50%',
          animation: 'spinner-rotate 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite',
          borderColor: '#6366f1 transparent transparent transparent'
        }}></div>
        <div style={{
          animationDelay: '-0.45s'
        }}></div>
        <div style={{
          animationDelay: '-0.3s'
        }}></div>
        <div style={{
          animationDelay: '-0.15s'
        }}></div>
      </div>
      {message && (
        <p style={{
          color: '#94a3b8',
          fontSize: '1.125rem',
          fontWeight: '500'
        }}>{message}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;