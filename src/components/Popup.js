import React from 'react';
import './Popup.css';

const Popup = ({ isOpen, onClose, formData }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Merci pour votre soumission!</h2>
        {formData && (
          <div className="submission-details">
            <p><strong>Nom:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Message:</strong> {formData.message}</p>
          </div>
        )}
        <button className="confirm-btn" onClick={onClose}>OK</button>
      </div>
    </div>
  );
};

export default Popup;