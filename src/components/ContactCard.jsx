import React from 'react';
import '../App.css';

const ContactCard = ({ contact, onEdit, onDelete }) => {
  const formatPhoneNumber = (phone) => {
    return phone.replace(/\D/g, '');
  };

  const voiceCallUrl = `https://wa.me/${formatPhoneNumber(contact.phone)}`;
  const videoCallUrl = `https://wa.me/${formatPhoneNumber(contact.phone)}`;

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.08)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '15px' }}>
        <div style={{ marginRight: '15px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #25D366, #128C7E)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            fontWeight: '600'
          }}>
            {contact.name.charAt(0).toUpperCase()}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '1.3rem',
            color: '#075E54',
            marginBottom: '5px'
          }}>
            {contact.name}
          </h3>
          <p style={{ color: '#555', marginBottom: '8px', fontSize: '0.95rem' }}>
            <i className="fas fa-phone" style={{ marginRight: '8px', color: '#25D366' }}></i>
            {contact.phone}
          </p>
          {contact.relationship && (
            <span style={{
              display: 'inline-block',
              backgroundColor: '#E8F5E9',
              color: '#075E54',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '500'
            }}>
              {contact.relationship}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            style={{
              background: 'none',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#666',
              fontSize: '16px'
            }}
            onClick={() => onEdit(contact.id)}
          >
            <i className="fas fa-edit"></i>
          </button>
          <button 
            style={{
              background: 'none',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#666',
              fontSize: '16px'
            }}
            onClick={() => onDelete(contact.id)}
          >
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
      
      <div style={{ marginBottom: '20px', flex: 1 }}>
        <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5' }}>
          {contact.description || 'No description provided'}
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
        <a 
          href={voiceCallUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            flex: 1,
            padding: '10px 15px',
            fontSize: '14px',
            textAlign: 'center',
            backgroundColor: '#25D366',
            color: 'white',
            borderRadius: '50px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <i className="fas fa-phone-alt"></i>
          Voice Call
        </a>
        <a 
          href={videoCallUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            flex: 1,
            padding: '10px 15px',
            fontSize: '14px',
            textAlign: 'center',
            backgroundColor: '#128C7E',
            color: 'white',
            borderRadius: '50px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <i className="fas fa-video"></i>
          Video Call
        </a>
      </div>
    </div>
  );
};

export default ContactCard;