// components/Common/Button.jsx
import React from 'react';

const Button = ({ 
  children, 
  variant = "primary", 
  size = "medium", 
  icon, 
  disabled = false,
  onClick,
  type = "button",
  className = ""
}) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {icon && <i className={icon}></i>}
      {children}
    </button>
  );
};

export default Button;