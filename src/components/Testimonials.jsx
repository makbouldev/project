import React, { useState } from 'react';
import { Star, Quote, Send } from 'lucide-react';

const PaperPlaneIcon = () => (
  <svg 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ transform: 'rotate(-10deg)', color: 'var(--primary)' }}
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const REVIEWS = [
  {
    name: 'Sophia Williams',
    review: 'Travelora made our vacation absolutely perfect! Best service and great deals!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
  },
  {
    name: 'James Anderson',
    review: 'Amazing experience and very easy booking process. Highly recommend!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  },
  {
    name: 'Olivia Martinez',
    review: 'Customer support was awesome and our trip was unforgettable!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section id="testimonials" style={{ backgroundColor: '#ffffff', padding: '80px 0' }}>
      <div className="container">
        
        {/* Title */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '50px' }}>
          <h2 className="heading-md" style={{ fontSize: '1.8rem', fontWeight: '800', textAlign: 'center', margin: 0 }}>
            What Our Travelers Say
          </h2>
          <PaperPlaneIcon />
        </div>

        {/* 4 Column Layout: 3 Reviews + 1 Newsletter Card */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px'
        }} className="testimonials-grid-container">
          
          {REVIEWS.map((rev, i) => (
            <div 
              key={i} 
              style={{
                padding: '30px 24px',
                borderRadius: '24px',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                backgroundColor: '#ffffff',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.02)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                minHeight: '260px'
              }}
            >
              {/* Quote Graphic Icon */}
              <Quote 
                size={34} 
                style={{ position: 'absolute', top: '24px', right: '24px', opacity: 0.06, color: 'var(--primary)' }} 
              />
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '2px', color: '#ffb300' }}>
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" color="currentColor" />
                  ))}
                </div>

                {/* Body review text */}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', fontStyle: 'normal' }}>
                  "{rev.review}"
                </p>
              </div>

              {/* Profile Card Row */}
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  marginTop: '24px', 
                  paddingTop: '16px', 
                  borderTop: '1px solid rgba(0, 0, 0, 0.05)' 
                }}
              >
                <img 
                  src={rev.avatar} 
                  alt={rev.name} 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)' }}
                />
                <div>
                  <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)' }}>{rev.name}</h4>
                  <div style={{ display: 'flex', gap: '1px', color: '#ffb300', marginTop: '2px' }}>
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={10} fill="currentColor" color="currentColor" />
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}

          {/* Newsletter subscription card */}
          <div 
            style={{
              padding: '30px 24px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #0f5cfd 0%, #003b95 100%)',
              color: '#ffffff',
              boxShadow: '0 10px 30px rgba(15, 92, 253, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
              minHeight: '260px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Background design elements */}
            <div style={{
              position: 'absolute',
              bottom: '-30px',
              right: '-30px',
              width: '120px',
              height: '120px',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '50%',
              pointerEvents: 'none'
            }} />

            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '8px' }}>
                Get Exclusive Offers & Travel Inspiration
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: '1.4' }}>
                Subscribe to our newsletter
              </p>
            </div>

            <form onSubmit={handleSubscribe} style={{ marginTop: '20px', position: 'relative' }}>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={subscribed ? 'Subscribed!' : 'Enter your email'}
                disabled={subscribed}
                style={{
                  width: '100%',
                  padding: '12px 50px 12px 16px',
                  borderRadius: '30px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  backgroundColor: '#ffffff'
                }}
                required
              />
              <button 
                type="submit" 
                disabled={subscribed}
                style={{
                  position: 'absolute',
                  right: '5px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: '#0f5cfd',
                  border: 'none',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <Send size={14} style={{ transform: 'rotate(0deg)', marginLeft: '1px' }} />
              </button>
            </form>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .testimonials-grid-container {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .testimonials-grid-container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
