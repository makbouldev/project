import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Calendar, Users, ShieldAlert, BadgeHelp } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, bookingDetails }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setName('');
      setPhone('');
      setDate('');
      setNote('');
    }
  }, [isOpen, bookingDetails]);

  if (!isOpen) return null;

  const trip = bookingDetails?.trip;
  const travelers = bookingDetails?.travelers || 2;
  const options = bookingDetails?.options || [];
  const totalPrice = bookingDetails?.totalPrice || trip?.price || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !date) {
      setError('Please fill in all required fields.');
      return;
    }

    const agencyNumber = '18001234567'; // Representative WhatsApp Number
    const optionsList = options.length > 0 
      ? options.map(opt => `- ${opt.name}`).join('%0A') 
      : 'No additional options';

    const text = 
`Hello Travelora! I would like to book this tour:
*✈️ Experience:* ${trip?.name}
*👤 Full Name:* ${name}
*📞 Phone:* ${phone}
*📅 Desired Date:* ${date}
*👥 Number of people:* ${travelers}
*🛠️ Selected Options:*
${optionsList}

*💰 Total Estimated Price:* $${totalPrice}
${note ? `*💬 Special Remarks:* ${note}` : ''}

Thank you for confirming availability.`;

    const encodedText = encodeURIComponent(text);
    const url = `https://api.whatsapp.com/send?phone=${agencyNumber}&text=${encodedText}`;

    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay">
      
      {/* Backdrop shadow click closer */}
      <div 
        style={{ position: 'absolute', inset: 0 }}
        onClick={onClose}
      />

      {/* Main card dialog */}
      <div className="modal-box glass-card" style={{ border: '1px solid rgba(0, 0, 0, 0.08)' }}>
        
        {/* Header bar */}
        <div className="modal-header">
          <div>
            <h3 className="modal-title">
              <MessageSquare size={18} style={{ color: 'var(--primary)' }} />
              Book My Trip
            </h3>
            <p className="modal-title-desc">Instant validation via WhatsApp</p>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={16} />
          </button>
        </div>

        {/* Content form */}
        <form onSubmit={handleSubmit} className="modal-body">
          
          {/* Booking recap */}
          {trip && (
            <div className="modal-recap-card">
              <img src={trip.image} alt={trip.name} className="recap-img" />
              <div className="recap-info">
                <h4 className="recap-name">{trip.name}</h4>
                <div className="recap-meta">
                  <span className="recap-meta-item">
                    <Calendar size={12} style={{ color: 'var(--primary)' }} /> {trip.duration}
                  </span>
                  <span className="recap-meta-item">
                    <Users size={12} style={{ color: 'var(--primary)' }} /> {travelers} Traveler(s)
                  </span>
                </div>
                <div className="recap-price">Estimated Price: ${totalPrice}</div>
              </div>
            </div>
          )}

          {error && (
            <div className="modal-err-box">
              <ShieldAlert size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Form fields */}
          <div className="form-inputs-col">
            <div>
              <label className="form-label" style={{ marginBottom: '6px' }}>Full Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Omar Alami"
                className="form-input"
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ marginBottom: '6px' }}>Phone number (WhatsApp) *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ex: +1 (800) 123-4567"
                className="form-input"
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ marginBottom: '6px' }}>Desired departure date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ marginBottom: '6px' }}>Special remarks or needs</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex: Vegetarian diet, extra bed, etc..."
                rows="3"
                className="form-input form-textarea"
              />
            </div>
          </div>

          {/* Disclaimer and submit */}
          <div className="modal-disclaimer">
            <BadgeHelp size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
            <span>You will be redirected to WhatsApp to chat with our representative without any direct payment obligation.</span>
          </div>

          <button type="submit" className="btn btn-primary modal-submit-btn" style={{ borderRadius: '12px' }}>
            <MessageSquare size={16} />
            Confirm & Send
          </button>

        </form>

      </div>
    </div>
  );
}
