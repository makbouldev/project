import React from 'react';
import { ShieldCheck, Headphones, Lock, CheckCircle2, Building } from 'lucide-react';

export default function Features() {
  const items = [
    {
      icon: <ShieldCheck size={22} style={{ color: '#ff9800' }} />,
      bg: 'rgba(255, 152, 0, 0.08)',
      title: 'Best Price',
      sub: 'Guarantee'
    },
    {
      icon: <Headphones size={22} style={{ color: '#4caf50' }} />,
      bg: 'rgba(76, 175, 80, 0.08)',
      title: '24/7 Support',
      sub: 'We are here'
    },
    {
      icon: <Lock size={22} style={{ color: '#f44336' }} />,
      bg: 'rgba(244, 67, 54, 0.08)',
      title: 'Secure Booking',
      sub: '100% safe'
    },
    {
      icon: <CheckCircle2 size={22} style={{ color: '#2e7d32' }} />,
      bg: 'rgba(46, 125, 50, 0.08)',
      title: 'Easy Cancellation',
      sub: 'Hassle-free'
    },
    {
      icon: <Building size={22} style={{ color: '#9c27b0' }} />,
      bg: 'rgba(156, 39, 176, 0.08)',
      title: 'Handpicked Hotels',
      sub: 'Top Rated'
    }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', padding: '40px 0 60px' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '20px',
          width: '100%'
        }} className="features-grid-container">
          {items.map((item, idx) => (
            <div 
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '18px 24px',
                borderRadius: '16px',
                background: '#ffffff',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.02)'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: item.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {item.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: '1.2' }}>{item.title}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-muted)', marginTop: '2px' }}>{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .features-grid-container {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .features-grid-container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
