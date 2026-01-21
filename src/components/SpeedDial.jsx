import React, { useState, useEffect } from 'react';

const SpeedDial = ({ isOpen, onClose, onAddContact, contactToEdit, onUpdateContact }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    relationship: '',
    description: '',
    avatar: ''
  });
  
  const [errors, setErrors] = useState({});
  
  useEffect(() => {
    if (contactToEdit) {
      setFormData(contactToEdit);
    } else {
      setFormData({
        name: '',
        phone: '',
        relationship: '',
        description: '',
        avatar: ''
      });
    }
  }, [contactToEdit]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    if (contactToEdit) {
      onUpdateContact(formData);
    } else {
      onAddContact(formData);
    }
    
    onClose();
  };
  
  const handleCancel = () => {
    setFormData({
      name: '',
      phone: '',
      relationship: '',
      description: '',
      avatar: ''
    });
    setErrors({});
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 25px',
          borderBottom: '1px solid #eee'
        }}>
          <h2 style={{ color: '#075E54', fontFamily: "'Poppins', sans-serif", margin: 0 }}>
            {contactToEdit ? 'Edit Contact' : 'Add New Contact'}
          </h2>
          <button 
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              color: '#666',
              cursor: 'pointer',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={handleCancel}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ padding: '25px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter contact's full name"
              style={{
                width: '100%',
                padding: '12px 15px',
                border: errors.name ? '1px solid #e53935' : '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            />
            {errors.name && <span style={{ color: '#e53935', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>{errors.name}</span>}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g., +1 234 567 8900"
              style={{
                width: '100%',
                padding: '12px 15px',
                border: errors.phone ? '1px solid #e53935' : '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            />
            {errors.phone && <span style={{ color: '#e53935', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>{errors.phone}</span>}
            <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '5px' }}>
              Include country code for international calls
            </div>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
              Relationship
            </label>
            <select
              name="relationship"
              value={formData.relationship}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            >
              <option value="">Select relationship</option>
              <option value="Family">Family</option>
              <option value="Friend">Friend</option>
              <option value="Colleague">Colleague</option>
              <option value="Business">Business</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
              Description (Optional)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a brief description or note about this contact"
              rows="3"
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                resize: 'vertical'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '25px' }}>
            <button 
              type="button" 
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                fontWeight: '500',
                fontSize: '16px',
                cursor: 'pointer',
                backgroundColor: 'transparent',
                border: '2px solid #25D366',
                color: '#25D366'
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                fontWeight: '500',
                fontSize: '16px',
                cursor: 'pointer',
                backgroundColor: '#25D366',
                border: 'none',
                color: 'white'
              }}
            >
              {contactToEdit ? 'Update Contact' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SpeedDial;