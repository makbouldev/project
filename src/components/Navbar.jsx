import React, { useState, useEffect } from 'react';
import { Search, Heart, User, Menu, X, Plane, Trophy, Lock, Headphones } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ onNavClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header-nav">
      {/* Top Blue Promo Bar */}
      <div className="promo-bar">
        <div className="container promo-bar-content">
          <div className="promo-item">
            <Plane size={14} className="promo-icon" />
            <span>Free cancellation</span>
          </div>
          <div className="promo-item">
            <Trophy size={14} className="promo-icon" />
            <span>Best price guarantee</span>
          </div>
          <div className="promo-item">
            <Lock size={14} className="promo-icon" />
            <span>Secure booking</span>
          </div>
          <div className="promo-item">
            <Headphones size={14} className="promo-icon" />
            <span>24/7 Customer support</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container nav-content">
        {/* Logo */}
        <div onClick={() => onNavClick('root')} className="nav-logo">
          <img src={logoImg} alt="Travelora Logo" className="logo-img" />
          <div className="logo-text-group">
            <span className="logo-txt">Travelora</span>
            <span className="logo-sub">Explore More. Worry Less.</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="nav-menu">
          <button onClick={() => onNavClick('root')} className="nav-link">Home</button>
          <button onClick={() => onNavClick('catalog')} className="nav-link">Destinations</button>
          <button onClick={() => onNavClick('catalog')} className="nav-link">Packages</button>
          <button onClick={() => onNavClick('calculator')} className="nav-link">Hotels</button>
          <button onClick={() => onNavClick('calculator')} className="nav-link">Flights</button>
          <button onClick={() => onNavClick('testimonials')} className="nav-link">Blog</button>
          <button onClick={() => onNavClick('testimonials')} className="nav-link">About Us</button>
          <button onClick={() => onNavClick('testimonials')} className="nav-link">Contact</button>
        </nav>

        {/* Right Icons & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginRight: '6px' }} className="nav-icons-group">
            <button aria-label="Search" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <Search size={20} />
            </button>
            <button aria-label="Favorites" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <Heart size={20} />
            </button>
            <button aria-label="Profile" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <User size={20} />
            </button>
          </div>

          <button 
            onClick={() => onNavClick('catalog')} 
            className="btn btn-primary nav-book-btn"
            style={{ 
              display: 'inline-flex', 
              padding: '10px 22px', 
              fontSize: '0.85rem',
              borderRadius: '8px',
              fontWeight: '700',
              boxShadow: 'none'
            }}
          >
            <Plane size={14} style={{ transform: 'rotate(45deg)' }} />
            Book Now
          </button>
        </div>

        {/* Hamburger Menu (Mobile) */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="nav-burger"
          style={{ marginLeft: '12px' }}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="nav-mobile-drawer">
          <button onClick={() => { onNavClick('root'); setMobileMenuOpen(false); }} className="nav-link">Home</button>
          <button onClick={() => { onNavClick('catalog'); setMobileMenuOpen(false); }} className="nav-link">Destinations</button>
          <button onClick={() => { onNavClick('catalog'); setMobileMenuOpen(false); }} className="nav-link">Packages</button>
          <button onClick={() => { onNavClick('calculator'); setMobileMenuOpen(false); }} className="nav-link">Hotels</button>
          <button onClick={() => { onNavClick('calculator'); setMobileMenuOpen(false); }} className="nav-link">Flights</button>
          <button onClick={() => { onNavClick('testimonials'); setMobileMenuOpen(false); }} className="nav-link">Blog</button>
          <button onClick={() => { onNavClick('testimonials'); setMobileMenuOpen(false); }} className="nav-link">About Us</button>
          <button onClick={() => { onNavClick('testimonials'); setMobileMenuOpen(false); }} className="nav-link">Contact</button>
          
          <button 
            onClick={() => { onNavClick('catalog'); setMobileMenuOpen(false); }} 
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '14px', borderRadius: '8px', fontWeight: '700', gap: '8px' }}
          >
            <Plane size={14} style={{ transform: 'rotate(45deg)' }} />
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
