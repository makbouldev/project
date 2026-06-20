import React, { useState } from 'react';
import { Plane, Building, Briefcase, Activity, MapPin, Calendar, Users, Star, ArrowRight, ArrowLeftRight } from 'lucide-react';
import heroWomanImg from '../assets/hero_woman.png';

export default function Hero({ onExploreClick, onCalculatorClick }) {
  const [activeTab, setActiveTab] = useState('flights');

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  ];

  return (
    <section 
      className="hero-section" 
      id="root"
      style={{ 
        backgroundImage: `url(${heroWomanImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Light Overlay Gradient for Readability */}
      <div className="hero-overlay-gradient" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          {/* Left Side: Content Box */}
          <div className="hero-left">
            
            {/* Hand-sketched paper airplane flying path path */}
            <div style={{ position: 'relative', width: '100%' }}>
              <svg 
                style={{
                  position: 'absolute',
                  top: '-42px',
                  left: '210px',
                  width: '120px',
                  height: '60px',
                  pointerEvents: 'none',
                  opacity: 0.8
                }}
                viewBox="0 0 120 60"
              >
                {/* dashed curve */}
                <path 
                  d="M 5,50 C 35,20 60,60 85,25" 
                  fill="none" 
                  stroke="#0f5cfd" 
                  strokeWidth="1.5" 
                  strokeDasharray="4 4" 
                />
                {/* paper plane triangle */}
                <path 
                  d="M 85,25 L 75,25 L 81,18 L 86,22 Z" 
                  fill="#0f5cfd" 
                />
                {/* mini plane line */}
                <line x1="81" y1="18" x2="85" y2="25" stroke="#0f5cfd" strokeWidth="1" />
              </svg>

              <h1 className="heading-lg" style={{ fontSize: 'clamp(2.6rem, 4.6vw, 4.2rem)', marginBottom: '20px', fontWeight: '800', color: 'var(--text-primary)' }}>
                Explore the World <br />
                Create <span className="font-script" style={{ color: 'var(--secondary)', display: 'inline-block', transform: 'rotate(-2deg)', fontSize: '1.05em' }}>Memories</span>
              </h1>
            </div>

            <p className="hero-subtitle" style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '32px', textAlign: 'left', maxWidth: '500px', fontWeight: '500' }}>
              Discover amazing places at exclusive prices and unforgettable experiences.
            </p>
            
            <div style={{ display: 'flex', gap: '16px' }}>
              <button 
                onClick={onExploreClick} 
                className="btn btn-primary"
                style={{ padding: '14px 28px', borderRadius: '50px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                Explore Destinations
                <ArrowRight size={16} />
              </button>
              <button 
                onClick={onCalculatorClick} 
                className="btn btn-secondary"
                style={{ padding: '14px 28px', borderRadius: '50px', background: '#ffffff', border: '1px solid var(--border-color)', fontWeight: '600' }}
              >
                View Packages
              </button>
            </div>

            {/* Overlapping Avatar Group */}
            <div className="avatar-group-container">
              <div className="avatar-group">
                {avatars.map((src, i) => (
                  <img key={i} src={src} alt={`Traveler ${i + 1}`} className="avatar-item" />
                ))}
              </div>
              <span className="avatar-text" style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Trusted by 250,000+ happy travelers</span>
            </div>
          </div>

          {/* Right Side: Empty Area with Special Offer Sticker */}
          <div className="hero-right">
            <div className="discount-sticker" style={{ boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)' }}>
              <div className="sticker-badge">
                <Star size={10} fill="currentColor" />
                Special Offer
              </div>
              <span className="sticker-title">Get up to</span>
              <span className="sticker-discount">30% OFF</span>
              <span className="sticker-sub">On all bookings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Booking search engine panel */}
      <div className="search-panel-container">
        <div className="search-panel">
          {/* Tabs */}
          <div className="search-tabs">
            <button 
              onClick={() => setActiveTab('flights')} 
              className={`search-tab ${activeTab === 'flights' ? 'active' : ''}`}
            >
              <Plane size={16} style={{ color: activeTab === 'flights' ? 'var(--primary)' : 'var(--primary)' }} />
              Flights
            </button>
            <button 
              onClick={() => setActiveTab('hotels')} 
              className={`search-tab ${activeTab === 'hotels' ? 'active' : ''}`}
            >
              <Building size={16} style={{ color: '#4caf50' }} />
              Hotels
            </button>
            <button 
              onClick={() => setActiveTab('packages')} 
              className={`search-tab ${activeTab === 'packages' ? 'active' : ''}`}
            >
              <Briefcase size={16} style={{ color: '#ff9800' }} />
              Packages
            </button>
            <button 
              onClick={() => setActiveTab('activities')} 
              className={`search-tab ${activeTab === 'activities' ? 'active' : ''}`}
            >
              <Activity size={16} style={{ color: '#9c27b0' }} />
              Activities
            </button>
          </div>

          {/* Input Fields Row */}
          <div className="search-fields-row">
            {/* Field 1: From */}
            <div className="search-field-box">
              <span className="search-field-label">From</span>
              <div className="search-field-input-wrap">
                <MapPin size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <input 
                  type="text" 
                  defaultValue="New York (NYC)" 
                  className="search-input" 
                  placeholder="Departure city"
                />
                <button aria-label="Swap" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                  <ArrowLeftRight size={14} />
                </button>
              </div>
            </div>

            {/* Field 2: To */}
            <div className="search-field-box">
              <span className="search-field-label">To</span>
              <div className="search-field-input-wrap">
                <MapPin size={16} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                <input 
                  type="text" 
                  defaultValue="Paris, France" 
                  className="search-input" 
                  placeholder="Destination city"
                />
              </div>
            </div>

            {/* Field 3: Check-in */}
            <div className="search-field-box">
              <span className="search-field-label">Check-in</span>
              <div className="search-field-input-wrap">
                <Calendar size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <input 
                  type="text" 
                  defaultValue="May 20, 2024" 
                  className="search-input" 
                  placeholder="Select Date"
                />
              </div>
            </div>

            {/* Field 4: Check-out */}
            <div className="search-field-box">
              <span className="search-field-label">Check-out</span>
              <div className="search-field-input-wrap">
                <Calendar size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <input 
                  type="text" 
                  defaultValue="May 27, 2024" 
                  className="search-input" 
                  placeholder="Select Date"
                />
              </div>
            </div>

            {/* Field 5: Travelers */}
            <div className="search-field-box">
              <span className="search-field-label">Travelers</span>
              <div className="search-field-input-wrap">
                <Users size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <input 
                  type="text" 
                  defaultValue="2 Adults, 1 Child" 
                  className="search-input" 
                  placeholder="Guests quantity"
                />
              </div>
            </div>

            {/* Button: Search */}
            <button onClick={onExploreClick} className="search-btn" style={{ borderRadius: '12px', height: '100%', minHeight: '48px' }}>
              Search Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
