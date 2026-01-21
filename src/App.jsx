import React, { useState, useEffect } from 'react';
import './App.css';

// ========== PREMIUM HEADER COMPONENT ==========
const Header = () => {
  const [time, setTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="app-header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-circle">
              <i className="fab fa-whatsapp"></i>
              <div className="logo-badge">PRO</div>
            </div>
            <div className="logo-text">
              <h1>WhatsApp Speed Dial</h1>
              <p className="logo-subtitle">Premium Edition</p>
              <div className="current-time">
                <i className="fas fa-clock"></i>
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
          
          <div className="header-controls">
            <div className="header-stats">
              <div className="stat-item">
                <i className="fas fa-bolt"></i>
                <span>Instant Connect</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <i className="fas fa-shield-alt"></i>
                <span>End-to-End Encrypted</span>
              </div>
            </div>
            
            <div className="header-badge">
              <i className="fas fa-phone-alt"></i>
              <span>Quick Calls</span>
              <div className="badge-pulse"></div>
            </div>
            
            <button className="header-action-btn">
              <i className="fas fa-qrcode"></i>
              <span>Scan QR</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
              <i className={isMobileMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </button>
          </div>
        </div>
        
        {/* Premium Navigation */}
        <nav className={`header-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul className="nav-tabs">
            <li className="nav-item active">
              <a href="#dashboard">
                <i className="fas fa-tachometer-alt"></i>
                <span>Dashboard</span>
                <div className="nav-glow"></div>
              </a>
            </li>
            <li className="nav-item">
              <a href="#contacts">
                <i className="fas fa-address-book"></i>
                <span>Contacts</span>
                <span className="nav-count">12</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#recent">
                <i className="fas fa-history"></i>
                <span>Recent Calls</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#favorites">
                <i className="fas fa-star"></i>
                <span>Favorites</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#settings">
                <i className="fas fa-cog"></i>
                <span>Settings</span>
              </a>
            </li>
          </ul>
          
          <div className="nav-search">
            <div className="search-container">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Search contacts..." />
              <div className="search-underline"></div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

// ========== WHATSAPP-STYLE CONTACT CARD COMPONENT ==========
const ContactCard = ({ contact, onEdit, onDelete }) => {
  const [isCalling, setIsCalling] = useState(false);
  const [callType, setCallType] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(contact.status === 'online');
  const [lastSeen, setLastSeen] = useState(contact.lastSeen || 'Just now');
  
  // WhatsApp-like status updates
  useEffect(() => {
    // Simulate typing status
    const typingInterval = setInterval(() => {
      if (Math.random() > 0.7 && isOnline) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }
    }, 10000);
    
    // Simulate online status changes
    const onlineInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsOnline(!isOnline);
        setLastSeen(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    }, 30000);
    
    return () => {
      clearInterval(typingInterval);
      clearInterval(onlineInterval);
    };
  }, [isOnline]);

  const formatPhoneNumber = (phone) => {
    return phone.replace(/[^\d+]/g, '');
  };

  // SMART WHATSAPP CALL FUNCTION
  const makeSmartWhatsAppCall = (phone, isVideoCall = false) => {
    setIsCalling(true);
    setCallType(isVideoCall ? 'video' : 'voice');
    
    const cleanedPhone = formatPhoneNumber(phone);
    const message = isVideoCall 
      ? "Let's have a video call!" 
      : "Please call me back!";
    
    const whatsappUrl = `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(message)}`;
    
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (isMobile) {
      const appUrl = `whatsapp://send?phone=${cleanedPhone}&text=${encodeURIComponent(message)}`;
      window.location.href = appUrl;
      
      setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 500);
    } else {
      window.open(whatsappUrl, '_blank');
    }
    
    setTimeout(() => {
      setIsCalling(false);
      setCallType('');
    }, 2000);
  };

  // SEND WHATSAPP MESSAGE FUNCTION
  const sendWhatsAppMessage = () => {
    const cleanedPhone = formatPhoneNumber(contact.phone);
    const defaultMessage = `Hi ${contact.name.split(' ')[0]}! How are you?`;
    
    const whatsappUrl = `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(defaultMessage)}`;
    
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (isMobile) {
      const appUrl = `whatsapp://send?phone=${cleanedPhone}&text=${encodeURIComponent(defaultMessage)}`;
      window.location.href = appUrl;
      
      setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 500);
    } else {
      window.open(whatsappUrl, '_blank');
    }
  };

  // COPY PHONE NUMBER FUNCTION
  const copyPhoneNumber = (phone, name) => {
    const cleanedPhone = formatPhoneNumber(phone);
    
    navigator.clipboard.writeText(cleanedPhone)
      .then(() => {
        const notification = document.createElement('div');
        notification.className = 'whatsapp-notification';
        notification.innerHTML = `
          <div class="notification-content">
            <i class="fab fa-whatsapp"></i>
            <div>
              <h4>Number Copied!</h4>
              <p>${cleanedPhone}</p>
              <small>Paste in WhatsApp or dialer</small>
            </div>
          </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
          notification.classList.add('fade-out');
          setTimeout(() => {
            if (notification.parentNode) {
              document.body.removeChild(notification);
            }
          }, 500);
        }, 2000);
      })
      .catch(err => {
        alert(`Phone: ${cleanedPhone}\n\nCopy this number to call ${name}`);
      });
  };

  // SHOW WHATSAPP-STYLE OPTIONS
  const showWhatsAppOptions = () => {
    const cleanedPhone = formatPhoneNumber(contact.phone);
    
    const dialog = document.createElement('div');
    dialog.className = 'whatsapp-options-dialog';
    dialog.innerHTML = `
      <div class="dialog-content">
        <div class="dialog-header whatsapp-header">
          <div class="contact-info-header">
            <div class="whatsapp-avatar">
              ${contact.avatar ? 
                `<img src="${contact.avatar}" alt="${contact.name}" />` : 
                `<span>${contact.name.charAt(0).toUpperCase()}</span>`
              }
              <div class="whatsapp-status ${isOnline ? 'online' : 'offline'}"></div>
            </div>
            <div class="whatsapp-contact-info">
              <h3>${contact.name}</h3>
              <p class="whatsapp-status-text">
                ${isOnline ? 
                  '<i class="fas fa-circle"></i> Online' : 
                  `Last seen today at ${lastSeen}`
                }
              </p>
            </div>
          </div>
          <button class="close-btn">&times;</button>
        </div>
        
        <div class="whatsapp-phone-display">
          <div class="whatsapp-phone-number">
            <i class="fab fa-whatsapp"></i>
            <span>${contact.phone}</span>
          </div>
          <div class="whatsapp-status-info">
            <i class="fas fa-info-circle"></i>
            <span>WhatsApp available</span>
          </div>
        </div>
        
        <div class="whatsapp-quick-actions">
          <button class="whatsapp-action message-action">
            <div class="action-icon">
              <i class="fas fa-comment-dots"></i>
            </div>
            <div class="action-text">
              <h4>Message</h4>
              <p>Send WhatsApp message</p>
            </div>
            <div class="action-badge">
              <i class="fas fa-arrow-right"></i>
            </div>
          </button>
          
          <button class="whatsapp-action voice-call-action">
            <div class="action-icon">
              <i class="fas fa-phone-alt"></i>
            </div>
            <div class="action-text">
              <h4>Voice Call</h4>
              <p>Call on WhatsApp</p>
            </div>
            <div class="action-badge">
              <i class="fas fa-arrow-right"></i>
            </div>
          </button>
          
          <button class="whatsapp-action video-call-action">
            <div class="action-icon">
              <i class="fas fa-video"></i>
            </div>
            <div class="action-text">
              <h4>Video Call</h4>
              <p>Video call on WhatsApp</p>
            </div>
            <div class="action-badge">
              <i class="fas fa-arrow-right"></i>
            </div>
          </button>
          
          <div class="whatsapp-divider">
            <span>Other Options</span>
          </div>
          
          <button class="whatsapp-action copy-action">
            <div class="action-icon">
              <i class="far fa-copy"></i>
            </div>
            <div class="action-text">
              <h4>Copy Number</h4>
              <p>Copy to clipboard</p>
            </div>
          </button>
          
          <a href="tel:${cleanedPhone.replace('+', '')}" class="whatsapp-action direct-call-action">
            <div class="action-icon">
              <i class="fas fa-phone-volume"></i>
            </div>
            <div class="action-text">
              <h4>Direct Call</h4>
              <p>Call using phone dialer</p>
            </div>
            <div class="action-badge">
              <i class="fas fa-external-link-alt"></i>
            </div>
          </a>
          
          <button class="whatsapp-action save-action">
            <div class="action-icon">
              <i class="far fa-address-book"></i>
            </div>
            <div class="action-text">
              <h4>Save Contact</h4>
              <p>Add to phone contacts</p>
            </div>
          </button>
        </div>
        
        <div class="whatsapp-dialog-footer">
          <div class="whatsapp-security-info">
            <i class="fas fa-lock"></i>
            <span>Your personal calls are secured with WhatsApp's end-to-end encryption</span>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(dialog);
    
    // Event handlers
    dialog.querySelector('.close-btn').onclick = () => {
      document.body.removeChild(dialog);
    };
    
    dialog.querySelector('.message-action').onclick = () => {
      sendWhatsAppMessage();
      document.body.removeChild(dialog);
    };
    
    dialog.querySelector('.voice-call-action').onclick = () => {
      makeSmartWhatsAppCall(contact.phone, false);
      document.body.removeChild(dialog);
    };
    
    dialog.querySelector('.video-call-action').onclick = () => {
      makeSmartWhatsAppCall(contact.phone, true);
      document.body.removeChild(dialog);
    };
    
    dialog.querySelector('.copy-action').onclick = () => {
      copyPhoneNumber(contact.phone, contact.name);
      document.body.removeChild(dialog);
    };
    
    dialog.querySelector('.save-action').onclick = () => {
      const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
TEL:${cleanedPhone}
END:VCARD`;
      
      const blob = new Blob([vCard], { type: 'text/vcard' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${contact.name}.vcf`;
      link.click();
      URL.revokeObjectURL(url);
      
      document.body.removeChild(dialog);
    };
    
    dialog.onclick = (e) => {
      if (e.target === dialog) {
        document.body.removeChild(dialog);
      }
    };
  };

  // Event Handlers
  const handleWhatsAppCall = () => {
    showWhatsAppOptions();
  };

  const handleQuickMessage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sendWhatsAppMessage();
  };

  const handleVideoCall = (e) => {
    e.preventDefault();
    e.stopPropagation();
    makeSmartWhatsAppCall(contact.phone, true);
  };

  const getStatusColor = () => {
    const statusColors = {
      online: '#4CAF50',
      away: '#FF9800',
      busy: '#F44336',
      offline: '#9E9E9E'
    };
    return statusColors[contact.status] || statusColors.online;
  };

  const getStatusText = () => {
    if (isTyping) return 'typing...';
    if (isOnline) return 'online';
    return `last seen ${lastSeen}`;
  };

  return (
    <div className="contact-card whatsapp-style" style={{ 
      '--animation-order': Math.floor(Math.random() * 5),
      position: 'relative',
      border: isCalling ? '2px solid #25D366' : 'none'
    }}>
      {/* WhatsApp Calling Overlay */}
      {isCalling && (
        <div className="whatsapp-calling-overlay">
          <div className="whatsapp-calling-modal">
            <div className="whatsapp-calling-icon">
              {callType === 'video' ? (
                <i className="fas fa-video"></i>
              ) : (
                <i className="fas fa-phone-alt"></i>
              )}
            </div>
            <h4>Connecting to WhatsApp...</h4>
            <p>Opening WhatsApp to call <strong>{contact.name}</strong></p>
            <div className="whatsapp-calling-security">
              <i className="fas fa-lock"></i>
              <span>End-to-end encrypted</span>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Green Header */}
      <div className="whatsapp-card-header">
        <div className="whatsapp-header-content">
          <i className="fab fa-whatsapp"></i>
          <span>WhatsApp Contact</span>
          <div className="whatsapp-secure-badge">
            <i className="fas fa-lock"></i>
            <span>Secured</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="contact-header whatsapp-contact-header">
        <div className="contact-avatar whatsapp-avatar-large">
          <div className="avatar-placeholder whatsapp-avatar-img">
            {contact.avatar ? (
              <img src={contact.avatar} alt={contact.name} />
            ) : (
              <span>{contact.name.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className={`whatsapp-live-status ${isOnline ? 'online' : 'offline'}`}>
            <div className="status-ring"></div>
          </div>
          {contact.favorite && (
            <div className="whatsapp-favorite-badge">
              <i className="fas fa-star"></i>
            </div>
          )}
        </div>
        
        <div className="contact-info">
          <div className="info-top">
            <h3 className="contact-name">{contact.name}</h3>
            <div className="whatsapp-contact-status">
              <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}></div>
              <span className="status-text">{getStatusText()}</span>
              {isTyping && (
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
            </div>
          </div>
          
          <div className="contact-meta">
            <p className="contact-phone whatsapp-phone">
              <i className="fab fa-whatsapp"></i>
              {contact.phone}
            </p>
            
            <div className="contact-tags">
              {contact.relationship && (
                <span className="tag relationship whatsapp-tag">{contact.relationship}</span>
              )}
              {contact.category && (
                <span className="tag category whatsapp-tag">{contact.category}</span>
              )}
              <span className="tag whatsapp-available">
                <i className="fab fa-whatsapp"></i>
                WhatsApp Available
              </span>
            </div>
          </div>
        </div>
        
        <div className="contact-actions whatsapp-actions">
          <button 
            className="btn-icon btn-whatsapp-message"
            onClick={handleQuickMessage}
            title="Send WhatsApp message"
          >
            <i className="fas fa-comment-dots"></i>
            <div className="btn-tooltip">Message</div>
          </button>
          <button 
            className="btn-icon btn-edit"
            onClick={() => onEdit(contact.id)}
            title="Edit contact"
          >
            <i className="fas fa-edit"></i>
            <div className="btn-tooltip">Edit</div>
          </button>
          <button 
            className="btn-icon btn-delete"
            onClick={() => onDelete(contact.id)}
            title="Delete contact"
          >
            <i className="fas fa-trash"></i>
            <div className="btn-tooltip">Delete</div>
          </button>
        </div>
      </div>
      
      {/* WhatsApp Last Message Preview */}
      <div className="whatsapp-message-preview">
        <div className="message-preview-header">
          <i className="fas fa-comment"></i>
          <span>Last Message Preview</span>
        </div>
        <div className="message-preview-content">
          <div className="message-bubble received">
            <p>Hey, how are you doing?</p>
            <span className="message-time">10:30 AM</span>
          </div>
          <div className="message-bubble sent">
            <p>I'm good! Let's catch up soon</p>
            <span className="message-time">10:32 AM</span>
          </div>
        </div>
      </div>
      
      {/* WhatsApp Call History */}
      <div className="whatsapp-call-history">
        <div className="call-history-header">
          <i className="fas fa-history"></i>
          <span>Recent Calls</span>
          <span className="call-count">{contact.callCount || 0} calls</span>
        </div>
        <div className="call-history-items">
          <div className="call-item">
            <i className="fas fa-phone-alt outgoing"></i>
            <div className="call-info">
              <span className="call-type">Outgoing</span>
              <span className="call-duration">{contact.lastCall || 'Never'}</span>
            </div>
          </div>
          <div className="call-item">
            <i className="fas fa-video incoming"></i>
            <div className="call-info">
              <span className="call-type">Incoming Video</span>
              <span className="call-duration">Yesterday</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* WhatsApp Quick Actions */}
      <div className="whatsapp-quick-actions-bar">
        <button className="whatsapp-action-btn message-btn" onClick={handleQuickMessage}>
          <div className="action-btn-icon">
            <i className="fas fa-comment-dots"></i>
          </div>
          <span className="action-btn-text">Message</span>
        </button>
        
        <button className="whatsapp-action-btn call-btn" onClick={handleWhatsAppCall}>
          <div className="action-btn-icon">
            <i className="fas fa-phone-alt"></i>
          </div>
          <span className="action-btn-text">Call</span>
        </button>
        
        <button className="whatsapp-action-btn video-btn" onClick={handleVideoCall}>
          <div className="action-btn-icon">
            <i className="fas fa-video"></i>
          </div>
          <span className="action-btn-text">Video</span>
        </button>
        
        <button className="whatsapp-action-btn more-btn" onClick={showWhatsAppOptions}>
          <div className="action-btn-icon">
            <i className="fas fa-ellipsis-h"></i>
          </div>
          <span className="action-btn-text">More</span>
        </button>
      </div>
    </div>
  );
};

// ========== PREMIUM SPEED DIAL MODAL COMPONENT ==========
const SpeedDialModal = ({ isOpen, onClose, onAddContact, contactToEdit, onUpdateContact }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    relationship: '',
    category: '',
    description: '',
    avatar: '',
    priority: 'medium',
    favorite: false,
    frequency: 'medium'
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
        category: '',
        description: '',
        avatar: '',
        priority: 'medium',
        favorite: false,
        frequency: 'medium'
      });
    }
  }, [contactToEdit]);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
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
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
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
    
    const contactWithDefaults = {
      ...formData,
      id: contactToEdit ? contactToEdit.id : Date.now().toString(),
      status: 'online',
      callCount: contactToEdit ? (contactToEdit.callCount || 0) : 0,
      lastCall: 'Never',
      totalDuration: '0m',
      lastContact: 'N/A',
      lastSeen: 'Just now',
      callFrequency: formData.frequency === 'high' ? 'High' : 
                    formData.frequency === 'medium' ? 'Medium' : 'Low'
    };
    
    if (contactToEdit) {
      onUpdateContact(contactWithDefaults);
    } else {
      onAddContact(contactWithDefaults);
    }
    
    // Show success message
    alert(contactToEdit ? 'Contact updated successfully!' : 'Contact added successfully!');
    
    onClose();
  };
  
  const handleCancel = () => {
    setFormData({
      name: '',
      phone: '',
      relationship: '',
      category: '',
      description: '',
      avatar: '',
      priority: 'medium',
      favorite: false,
      frequency: 'medium'
    });
    setErrors({});
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay">
      <div className="modal-content whatsapp-modal">
        <div className="modal-header whatsapp-modal-header">
          <div className="modal-header-content">
            <h2>
              <i className="fab fa-whatsapp"></i>
              {contactToEdit ? 'Edit WhatsApp Contact' : 'Add WhatsApp Contact'}
            </h2>
            <p className="modal-subtitle">
              {contactToEdit ? 'Update contact details' : 'Create a new WhatsApp speed dial contact'}
            </p>
          </div>
          <button className="close-btn" onClick={handleCancel}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <form className="modal-form whatsapp-form" onSubmit={handleSubmit}>
          <div className="whatsapp-form-section">
            <h3 className="section-title">
              <i className="fas fa-user"></i>
              Basic Information
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">
                  <i className="fas fa-user"></i>
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter contact's full name"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g., +1 234 567 8900"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
                <div className="form-hint">Include country code for WhatsApp</div>
              </div>
            </div>
          </div>
          
          <div className="whatsapp-form-section">
            <h3 className="section-title">
              <i className="fas fa-tags"></i>
              Categories & Relationship
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="relationship">
                  <i className="fas fa-heart"></i>
                  Relationship
                </label>
                <select
                  id="relationship"
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                >
                  <option value="">Select relationship</option>
                  <option value="Family">Family</option>
                  <option value="Friend">Friend</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Business">Business</option>
                  <option value="Client">Client</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="category">
                  <i className="fas fa-tag"></i>
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select category</option>
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Emergency">Emergency</option>
                  <option value="VIP">VIP</option>
                  <option value="Regular">Regular</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="whatsapp-form-section">
            <h3 className="section-title">
              <i className="fas fa-sliders-h"></i>
              Preferences
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="priority">
                  <i className="fas fa-flag"></i>
                  Priority Level
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="frequency">
                  <i className="fas fa-chart-line"></i>
                  Call Frequency
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                >
                  <option value="low">Low (Monthly)</option>
                  <option value="medium">Medium (Weekly)</option>
                  <option value="high">High (Daily)</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="whatsapp-form-section">
            <h3 className="section-title">
              <i className="fas fa-sticky-note"></i>
              Additional Information
            </h3>
            
            <div className="form-group">
              <label htmlFor="description">
                <i className="fas fa-sticky-note"></i>
                Description (Optional)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a brief description or note about this contact"
                rows="3"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="avatar">
                <i className="fas fa-image"></i>
                Profile Photo URL (Optional)
              </label>
              <input
                type="text"
                id="avatar"
                name="avatar"
                value={formData.avatar}
                onChange={handleChange}
                placeholder="Paste image URL for contact photo"
              />
              <div className="form-hint">Leave empty to use WhatsApp-style avatar</div>
            </div>
          </div>
          
          <div className="whatsapp-form-section">
            <div className="form-checkbox whatsapp-checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="favorite"
                  checked={formData.favorite}
                  onChange={handleChange}
                  className="checkbox-input"
                />
                <span className="checkbox-custom whatsapp-checkbox-custom"></span>
                <span className="checkbox-text">
                  <i className="fas fa-star"></i>
                  Add to Favorites
                </span>
              </label>
            </div>
          </div>
          
          <div className="form-actions whatsapp-form-actions">
            <button type="button" className="btn btn-outline whatsapp-btn-outline" onClick={handleCancel}>
              <i className="fas fa-times"></i>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary whatsapp-btn-primary">
              <i className="fab fa-whatsapp"></i>
              {contactToEdit ? 'Update Contact' : 'Add to WhatsApp'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ========== PREMIUM MAIN APP COMPONENT ==========
function App() {
  const [contacts, setContacts] = useState([]);
  const [isSpeedDialOpen, setIsSpeedDialOpen] = useState(false);
  const [contactToEdit, setContactToEdit] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [appTheme, setAppTheme] = useState('whatsapp');

  // Enhanced sample contacts with WhatsApp features
  const enhancedSampleContacts = [
    {
      id: '1',
      name: 'John Doe',
      phone: '+1 234 567 8900',
      relationship: 'Friend',
      category: 'Personal',
      description: 'Best friend from college. Regular gaming buddy and tech enthusiast.',
      avatar: '',
      priority: 'high',
      favorite: true,
      status: 'online',
      lastSeen: '10:30 AM',
      callCount: 24,
      lastCall: '2 hours ago',
      totalDuration: '3h 45m',
      lastContact: 'Today',
      callFrequency: 'High',
      frequency: 'high'
    },
    {
      id: '2',
      name: 'Jane Smith',
      phone: '+44 1234 567890',
      relationship: 'Family',
      category: 'Emergency',
      description: 'Older sister. Emergency contact and close confidante.',
      avatar: '',
      priority: 'high',
      favorite: true,
      status: 'online',
      lastSeen: '9:15 AM',
      callCount: 42,
      lastCall: 'Yesterday',
      totalDuration: '8h 20m',
      lastContact: 'Yesterday',
      callFrequency: 'High',
      frequency: 'high'
    },
    {
      id: '3',
      name: 'Alex Johnson',
      phone: '+61 412 345 678',
      relationship: 'Colleague',
      category: 'Work',
      description: 'Work project partner at TechCorp. Handles backend development.',
      avatar: '',
      priority: 'medium',
      favorite: false,
      status: 'away',
      lastSeen: 'Yesterday',
      callCount: 12,
      lastCall: '3 days ago',
      totalDuration: '2h 15m',
      lastContact: 'This week',
      callFrequency: 'Medium',
      frequency: 'medium'
    },
    {
      id: '4',
      name: 'Sarah Williams',
      phone: '+44 7777 123456',
      relationship: 'Business',
      category: 'VIP',
      description: 'Key client from Global Enterprises. Important business meetings.',
      avatar: '',
      priority: 'high',
      favorite: true,
      status: 'busy',
      lastSeen: '11:45 AM',
      callCount: 8,
      lastCall: '1 week ago',
      totalDuration: '5h 30m',
      lastContact: 'Last week',
      callFrequency: 'Medium',
      frequency: 'medium'
    }
  ];

  // Load contacts from localStorage on initial render
  useEffect(() => {
    const savedContacts = localStorage.getItem('whatsappSpeedDialContacts');
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    } else {
      setContacts(enhancedSampleContacts);
      localStorage.setItem('whatsappSpeedDialContacts', JSON.stringify(enhancedSampleContacts));
    }
  }, []);

  // Save contacts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('whatsappSpeedDialContacts', JSON.stringify(contacts));
  }, [contacts]);

  const handleAddContact = (contact) => {
    const newContact = {
      ...contact,
      id: Date.now().toString(),
      status: 'online',
      lastSeen: 'Just now',
      callCount: 0,
      lastCall: 'Never',
      totalDuration: '0m',
      lastContact: 'N/A'
    };
    setContacts([...contacts, newContact]);
    alert(`Contact "${contact.name}" added to WhatsApp!`);
  };

  const handleUpdateContact = (updatedContact) => {
    setContacts(contacts.map(contact => 
      contact.id === updatedContact.id ? updatedContact : contact
    ));
    setContactToEdit(null);
    alert(`Contact "${updatedContact.name}" updated successfully!`);
  };

  const handleEditContact = (id) => {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
      setContactToEdit(contact);
      setIsSpeedDialOpen(true);
    }
  };

  const handleDeleteContact = (id) => {
    const contactToDelete = contacts.find(c => c.id === id);
    if (contactToDelete && window.confirm(`Are you sure you want to delete "${contactToDelete.name}" from WhatsApp?`)) {
      setContacts(contacts.filter(contact => contact.id !== id));
      alert(`Contact "${contactToDelete.name}" deleted successfully!`);
    }
  };

  const handleOpenSpeedDial = () => {
    setContactToEdit(null);
    setIsSpeedDialOpen(true);
  };

  const handleCloseSpeedDial = () => {
    setIsSpeedDialOpen(false);
    setContactToEdit(null);
  };

  const handleClearAllContacts = () => {
    if (contacts.length === 0) {
      alert('No contacts to delete!');
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete ALL ${contacts.length} WhatsApp contacts? This cannot be undone.`)) {
      setContacts([]);
      localStorage.removeItem('whatsappSpeedDialContacts');
      alert('All WhatsApp contacts have been deleted successfully!');
    }
  };

  const handleAddSampleContacts = () => {
    const newSampleContacts = [
      {
        id: Date.now().toString(),
        name: 'Michael Brown',
        phone: '+1 555 123 4567',
        relationship: 'Friend',
        category: 'Personal',
        description: 'Neighbor and weekend hiking partner.',
        avatar: '',
        priority: 'medium',
        favorite: false,
        status: 'online',
        lastSeen: 'Just now',
        callCount: 6,
        lastCall: '2 weeks ago',
        totalDuration: '1h 30m',
        lastContact: 'Last month',
        callFrequency: 'Low',
        frequency: 'low'
      },
      {
        id: (Date.now() + 1).toString(),
        name: 'Robert Davis',
        phone: '+61 499 876 543',
        relationship: 'Family',
        category: 'Regular',
        description: 'Uncle living abroad. Quarterly catch-up calls.',
        avatar: '',
        priority: 'low',
        favorite: false,
        status: 'offline',
        lastSeen: 'Yesterday',
        callCount: 4,
        lastCall: '1 month ago',
        totalDuration: '45m',
        lastContact: 'Last quarter',
        callFrequency: 'Low',
        frequency: 'low'
      }
    ];
    
    setContacts([...contacts, ...newSampleContacts]);
    alert('Sample WhatsApp contacts added successfully!');
  };

  // Filter contacts based on selected filter and search query
  const filteredContacts = contacts.filter(contact => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'favorites' ? contact.favorite :
      filter === 'family' ? contact.relationship === 'Family' :
      filter === 'work' ? contact.category === 'Work' :
      filter === 'high' ? contact.priority === 'high' : true;
    
    const matchesSearch = 
      searchQuery === '' ||
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone.includes(searchQuery) ||
      (contact.description && contact.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });

  // Calculate statistics
  const stats = {
    totalContacts: contacts.length,
    favoriteContacts: contacts.filter(c => c.favorite).length,
    totalCalls: contacts.reduce((sum, c) => sum + (c.callCount || 0), 0),
    activeToday: contacts.filter(c => c.lastContact === 'Today').length,
    highPriority: contacts.filter(c => c.priority === 'high').length,
    familyContacts: contacts.filter(c => c.relationship === 'Family').length,
    onlineNow: contacts.filter(c => c.status === 'online').length
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleTheme = () => {
    setAppTheme(appTheme === 'whatsapp' ? 'dark' : 'whatsapp');
  };

  return (
    <div className={`app ${appTheme}-theme`}>
      <Header />
      
      <main className="app-main">
        <div className="dashboard">
          {/* Mobile Sidebar Toggle */}
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            <i className={isSidebarOpen ? "fas fa-times" : "fas fa-sliders-h"}></i>
            <span>{isSidebarOpen ? 'Close' : 'Filters'}</span>
          </button>
          
          {/* WhatsApp Style Sidebar */}
          <div className={`sidebar whatsapp-sidebar ${isSidebarOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-header whatsapp-sidebar-header">
              <div className="whatsapp-sidebar-title">
                <i className="fab fa-whatsapp"></i>
                <h2>WhatsApp Speed Dial</h2>
              </div>
              <p className="sidebar-subtitle">Premium WhatsApp Manager</p>
              <button className="close-sidebar" onClick={toggleSidebar}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            {/* Sidebar Stats */}
            <div className="sidebar-stats whatsapp-stats">
              <div className="stat-card whatsapp-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.totalContacts}</div>
                  <div className="stat-label">Contacts</div>
                </div>
                <div className="stat-trend">
                  <i className="fas fa-arrow-up"></i>
                  <span>+{Math.floor(stats.totalContacts/10)}</span>
                </div>
              </div>
              
              <div className="stat-card whatsapp-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-signal"></i>
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.onlineNow}</div>
                  <div className="stat-label">Online Now</div>
                </div>
                <div className="stat-status">
                  <div className="status-dot online"></div>
                </div>
              </div>
              
              <div className="stat-card whatsapp-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.totalCalls}</div>
                  <div className="stat-label">Total Calls</div>
                </div>
              </div>
              
              <div className="stat-card whatsapp-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-star"></i>
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.favoriteContacts}</div>
                  <div className="stat-label">Favorites</div>
                </div>
              </div>
            </div>
            
            {/* WhatsApp Status Section */}
            <div className="whatsapp-status-section">
              <h3 className="filter-title">
                <i className="fas fa-circle"></i>
                Status
              </h3>
              <div className="status-filters">
                <button 
                  className={`status-filter-btn ${filter === 'online' ? 'active' : ''}`}
                  onClick={() => setFilter('online')}
                >
                  <div className="status-indicator online"></div>
                  <span>Online</span>
                  <span className="status-count">{stats.onlineNow}</span>
                </button>
                <button 
                  className={`status-filter-btn ${filter === 'offline' ? 'active' : ''}`}
                  onClick={() => setFilter('offline')}
                >
                  <div className="status-indicator offline"></div>
                  <span>Offline</span>
                  <span className="status-count">{stats.totalContacts - stats.onlineNow}</span>
                </button>
              </div>
            </div>
            
            {/* Filter Section */}
            <div className="sidebar-filters">
              <h3 className="filter-title">
                <i className="fas fa-filter"></i>
                Quick Filters
              </h3>
              <div className="filter-buttons whatsapp-filter-buttons">
                <button 
                  className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  <i className="fas fa-layer-group"></i>
                  All Contacts
                </button>
                <button 
                  className={`filter-btn ${filter === 'favorites' ? 'active' : ''}`}
                  onClick={() => setFilter('favorites')}
                >
                  <i className="fas fa-star"></i>
                  Favorites
                </button>
                <button 
                  className={`filter-btn ${filter === 'family' ? 'active' : ''}`}
                  onClick={() => setFilter('family')}
                >
                  <i className="fas fa-home"></i>
                  Family
                </button>
                <button 
                  className={`filter-btn ${filter === 'work' ? 'active' : ''}`}
                  onClick={() => setFilter('work')}
                >
                  <i className="fas fa-briefcase"></i>
                  Work
                </button>
                <button 
                  className={`filter-btn ${filter === 'high' ? 'active' : ''}`}
                  onClick={() => setFilter('high')}
                >
                  <i className="fas fa-flag"></i>
                  High Priority
                </button>
              </div>
            </div>
            
            {/* Theme Toggle */}
            <div className="theme-toggle-section">
              <h3 className="filter-title">
                <i className="fas fa-palette"></i>
                Theme
              </h3>
              <div className="theme-buttons">
                <button 
                  className={`theme-btn ${appTheme === 'whatsapp' ? 'active' : ''}`}
                  onClick={() => setAppTheme('whatsapp')}
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp
                </button>
                <button 
                  className={`theme-btn ${appTheme === 'dark' ? 'active' : ''}`}
                  onClick={() => setAppTheme('dark')}
                >
                  <i className="fas fa-moon"></i>
                  Dark
                </button>
              </div>
            </div>
            
            {/* Sidebar Actions */}
            <div className="sidebar-actions whatsapp-sidebar-actions">
              <button className="btn btn-primary whatsapp-primary-btn" onClick={handleOpenSpeedDial}>
                <i className="fas fa-plus-circle"></i>
                Add New Contact
              </button>
              
              <button className="btn btn-secondary whatsapp-secondary-btn" onClick={handleAddSampleContacts}>
                <i className="fas fa-user-plus"></i>
                Add Sample Contacts
              </button>
              
              {contacts.length > 0 && (
                <button className="btn btn-danger whatsapp-danger-btn" onClick={handleClearAllContacts}>
                  <i className="fas fa-trash"></i>
                  Clear All Contacts
                </button>
              )}
            </div>
            
            {/* WhatsApp Security Info */}
            <div className="whatsapp-security-info-sidebar">
              <div className="security-content">
                <i className="fas fa-lock"></i>
                <div>
                  <h4>End-to-End Encrypted</h4>
                  <p>Your calls and messages are secured</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Premium Main Content */}
          <div className="main-content">
            {/* WhatsApp Search Bar */}
            <div className="search-section whatsapp-search-section">
              <div className="search-box whatsapp-search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search WhatsApp contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button 
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                )}
                <div className="whatsapp-search-hint">
                  <i className="fab fa-whatsapp"></i>
                  <span>Search by name, number, or message</span>
                </div>
              </div>
              
              <div className="view-controls whatsapp-view-controls">
                <button className="view-btn active whatsapp-view-btn">
                  <i className="fas fa-th-large"></i>
                  Grid
                </button>
                <button className="view-btn whatsapp-view-btn">
                  <i className="fas fa-list"></i>
                  List
                </button>
                <button className="view-btn whatsapp-view-btn">
                  <i className="fas fa-sort-amount-down"></i>
                  Sort
                </button>
              </div>
            </div>
            
            {/* WhatsApp Premium Intro Section */}
            <div className="intro-section whatsapp-intro-section">
              <div className="intro-content">
                <div className="whatsapp-intro-header">
                  <i className="fab fa-whatsapp"></i>
                  <h1>WhatsApp Speed Dial Pro</h1>
                </div>
                <p className="intro-text">
                  Premium WhatsApp contact manager with one-tap calling, messaging, 
                  and video calls. Experience WhatsApp like never before with advanced 
                  features and premium styling.
                </p>
                
                <div className="intro-features whatsapp-features">
                  <div className="feature">
                    <i className="fab fa-whatsapp"></i>
                    <span>WhatsApp Integrated</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-lock"></i>
                    <span>End-to-End Encrypted</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-video"></i>
                    <span>Video Calls</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-bolt"></i>
                    <span>Instant Connect</span>
                  </div>
                </div>
              </div>
              
              <div className="intro-stats whatsapp-intro-stats">
                <div className="intro-stat">
                  <div className="stat-number">{stats.totalContacts}</div>
                  <div className="stat-label">WhatsApp Contacts</div>
                </div>
                <div className="intro-stat">
                  <div className="stat-number">{stats.onlineNow}</div>
                  <div className="stat-label">Online Now</div>
                </div>
                <div className="intro-stat">
                  <div className="stat-number">{stats.totalCalls}</div>
                  <div className="stat-label">Total Calls</div>
                </div>
                <div className="intro-stat">
                  <div className="stat-number">{stats.favoriteContacts}</div>
                  <div className="stat-label">Favorites</div>
                </div>
              </div>
            </div>
            
            {/* Contacts Section */}
            <div className="contacts-section">
              <div className="section-header whatsapp-section-header">
                <h2 className="section-title">
                  <i className="fab fa-whatsapp"></i>
                  My WhatsApp Contacts
                </h2>
                <div className="section-controls">
                  <div className="contacts-count whatsapp-contacts-count">
                    <span className="count-number">{filteredContacts.length}</span>
                    <span className="count-label">Contacts</span>
                    <div className="online-indicator">
                      <span className="online-dot"></span>
                      <span>{stats.onlineNow} online</span>
                    </div>
                  </div>
                  <div className="section-filter">
                    <span className="filter-label">Showing:</span>
                    <span className="filter-value">
                      {filter === 'all' ? 'All Contacts' :
                       filter === 'favorites' ? 'Favorites' :
                       filter === 'family' ? 'Family' :
                       filter === 'work' ? 'Work' :
                       filter === 'high' ? 'High Priority' :
                       filter === 'online' ? 'Online' :
                       filter === 'offline' ? 'Offline' : 'All'}
                    </span>
                  </div>
                </div>
              </div>
              
              {filteredContacts.length > 0 ? (
                <div className="contacts-grid whatsapp-contacts-grid">
                  {filteredContacts.map((contact, index) => (
                    <ContactCard
                      key={contact.id}
                      contact={contact}
                      onEdit={handleEditContact}
                      onDelete={handleDeleteContact}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-contacts whatsapp-empty-contacts">
                  <div className="empty-state">
                    <div className="empty-icon">
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <h3>No WhatsApp contacts found</h3>
                    <p className="empty-text">
                      {searchQuery 
                        ? `No contacts found for "${searchQuery}". Try a different search term.`
                        : `No contacts match the current filter. Try adding some WhatsApp contacts or changing the filter.`
                      }
                    </p>
                    <div className="empty-actions">
                      <button className="btn btn-primary pulse whatsapp-empty-btn" onClick={handleOpenSpeedDial}>
                        <i className="fab fa-whatsapp"></i>
                        Add WhatsApp Contact
                      </button>
                      <button className="btn btn-outline whatsapp-empty-outline" onClick={() => setFilter('all')}>
                        <i className="fas fa-eye"></i>
                        View All Contacts
                      </button>
                      <button className="btn btn-secondary whatsapp-empty-secondary" onClick={handleAddSampleContacts}>
                        <i className="fas fa-user-plus"></i>
                        Add Sample Contacts
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Speed Dial Modal */}
        <SpeedDialModal
          isOpen={isSpeedDialOpen}
          onClose={handleCloseSpeedDial}
          onAddContact={handleAddContact}
          contactToEdit={contactToEdit}
          onUpdateContact={handleUpdateContact}
        />
        
        {/* WhatsApp Premium Footer */}
        <footer className="app-footer whatsapp-footer">
          <div className="footer-content">
            <div className="footer-section whatsapp-footer-section">
              <h3 className="footer-title">
                <i className="fab fa-whatsapp"></i>
                WhatsApp Speed Dial Pro
              </h3>
              <p className="footer-text">
                Premium WhatsApp contact manager for instant messaging, calling, 
                and video calls. Save time with one-tap connections.
              </p>
              <div className="footer-notice whatsapp-security-notice">
                <i className="fas fa-lock"></i>
                <small>End-to-end encrypted. Your calls and messages are secured.</small>
              </div>
            </div>
            
            <div className="footer-section whatsapp-footer-section">
              <h4 className="footer-subtitle">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#privacy"><i className="fas fa-shield-alt"></i> Privacy Policy</a></li>
                <li><a href="#terms"><i className="fas fa-file-contract"></i> Terms of Service</a></li>
                <li><a href="#help"><i className="fas fa-question-circle"></i> Help Center</a></li>
                <li><a href="#contact"><i className="fas fa-envelope"></i> Contact Us</a></li>
              </ul>
            </div>
            
            <div className="footer-section whatsapp-footer-section">
              <h4 className="footer-subtitle">WhatsApp Features</h4>
              <ul className="footer-features">
                <li><i className="fab fa-whatsapp"></i> Instant WhatsApp Calls</li>
                <li><i className="fas fa-comment"></i> Quick Messaging</li>
                <li><i className="fas fa-video"></i> Video Calls</li>
                <li><i className="fas fa-lock"></i> End-to-End Encryption</li>
              </ul>
            </div>
            
            <div className="footer-section whatsapp-footer-section">
              <h4 className="footer-subtitle">Connect</h4>
              <div className="social-icons whatsapp-social-icons">
                <a href="#whatsapp" className="social-icon whatsapp-social-icon">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#github" className="social-icon">
                  <i className="fab fa-github"></i>
                </a>
                <a href="#linkedin" className="social-icon">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#twitter" className="social-icon">
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
              <div className="footer-badge whatsapp-footer-badge">
                <i className="fas fa-crown"></i>
                <span>WhatsApp Premium v2.0</span>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom whatsapp-footer-bottom">
            <p className="copyright">
              &copy; {new Date().getFullYear()} WhatsApp Speed Dial Pro. All rights reserved.
              <span className="whatsapp-copyright">This app is not affiliated with WhatsApp Inc.</span>
            </p>
            <div className="footer-stats whatsapp-footer-stats">
              <span className="stat">
                <i className="fas fa-users"></i>
                {contacts.length} Contacts
              </span>
              <span className="stat">
                <i className="fas fa-phone"></i>
                {stats.totalCalls} Total Calls
              </span>
              <span className="stat">
                <i className="fas fa-signal"></i>
                {stats.onlineNow} Online
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;