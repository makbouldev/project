import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import logoImg from '../assets/logo.png';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export default function Footer({ onNavClick }) {
  return (
    <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid rgba(0, 0, 0, 0.06)', paddingTop: '80px', paddingBottom: '32px' }}>
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr repeat(4, 0.9fr)',
            gap: '30px',
            paddingBottom: '48px'
          }} 
          className="footer-grid-container"
        >
          {/* Column 1: Brand Info */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div 
              onClick={() => onNavClick('root')} 
              className="nav-logo"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <img src={logoImg} alt="Travelora Logo" style={{ width: '32px', height: '32px' }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--bg-dark-blue)', lineHeight: '1.1' }}>Travelora</span>
                <span style={{ fontSize: '0.65rem', fontWeight: '600', color: 'var(--text-muted)' }}>Explore More. Worry Less.</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', maxWidth: '240px' }}>
              Your trusted travel partner for unforgettable journeys.
            </p>
            
            {/* Social Icons Row */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="social-circle-btn">
                <FacebookIcon />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="social-circle-btn">
                <InstagramIcon />
              </a>
              <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer" className="social-circle-btn">
                <TwitterIcon />
              </a>
              <a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noopener noreferrer" className="social-circle-btn">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 className="footer-title" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company</h4>
            <ul className="footer-links" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><button onClick={() => onNavClick('root')}>About Us</button></li>
              <li><button onClick={() => onNavClick('catalog')}>Careers</button></li>
              <li><button onClick={() => onNavClick('testimonials')}>Blog</button></li>
              <li><button onClick={() => onNavClick('catalog')}>Press</button></li>
              <li><button onClick={() => onNavClick('testimonials')}>Contact Us</button></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 className="footer-title" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Support</h4>
            <ul className="footer-links" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><button onClick={() => onNavClick('calculator')}>FAQs</button></li>
              <li><button onClick={() => onNavClick('calculator')}>Booking Help</button></li>
              <li><button onClick={() => onNavClick('calculator')}>Returns</button></li>
              <li><button onClick={() => onNavClick('calculator')}>Privacy Policy</button></li>
              <li><button onClick={() => onNavClick('calculator')}>Terms & Conditions</button></li>
            </ul>
          </div>

          {/* Column 4: Top Destinations */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 className="footer-title" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Top Destinations</h4>
            <ul className="footer-links" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><button onClick={() => onNavClick('catalog')}>Europe</button></li>
              <li><button onClick={() => onNavClick('catalog')}>Asia</button></li>
              <li><button onClick={() => onNavClick('catalog')}>Africa</button></li>
              <li><button onClick={() => onNavClick('catalog')}>America</button></li>
              <li><button onClick={() => onNavClick('catalog')}>Australia</button></li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 className="footer-title" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Us</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Phone size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }} />
                <span>+1 (800) 123-4567</span>
              </li>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Mail size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }} />
                <span>info@travelora.com</span>
              </li>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <MapPin size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }} />
                <span>New York, USA</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Credits */}
      <div className="container footer-copyright-sec" style={{ borderTop: '1px solid rgba(0, 0, 0, 0.06)', paddingTop: '24px', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        <p>© {new Date().getFullYear()} Travelora. All rights reserved.</p>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .footer-grid-container {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid-container {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
      `}</style>
    </footer>
  );
}
