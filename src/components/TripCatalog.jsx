import React from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const PaperPlaneIcon = () => (
  <svg 
    width="22" 
    height="22" 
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

// High-fidelity destinations from user reference
export const POPULAR_DESTINATIONS = [
  {
    id: 'd1',
    name: 'Paris, France',
    price: 499,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    badgeLeft: '-30%',
    duration: '5 Days / 4 Nights',
    inclusions: ['Eiffel Tower visit', 'Louvre Entry', 'Hotel 4* stay']
  },
  {
    id: 'd2',
    name: 'Bali, Indonesia',
    price: 599,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    badgeLeft: '-25%',
    badgeRight: '-25%',
    duration: '7 Days / 6 Nights',
    inclusions: ['Ubud temple tour', 'Beach resort stay', 'Surf lessons']
  },
  {
    id: 'd3',
    name: 'Dubai, UAE',
    price: 899,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    badgeLeft: '-20%',
    duration: '6 Days / 5 Nights',
    inclusions: ['Burj Khalifa entry', 'Desert safari', 'Luxury hotel']
  },
  {
    id: 'd4',
    name: 'Maldives',
    price: 799,
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    badgeLeft: '-25%',
    duration: '5 Days / 4 Nights',
    inclusions: ['Water villa stay', 'Snorkeling tour', 'Full pension']
  },
  {
    id: 'd5',
    name: 'Switzerland',
    price: 899,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    badgeLeft: '-25%',
    badgeRight: '-25%',
    duration: '7 Days / 6 Nights',
    inclusions: ['Alpine train pass', 'Mountain hotel', 'Ski pass']
  }
];

// Top Deals This Week from reference
export const TOP_DEALS = [
  {
    id: 'td1',
    name: 'Greece Tour',
    duration: '5 Days / 4 Nights',
    oldPrice: 889,
    price: 629,
    badge: 'Best Seller',
    badgeType: 'best-seller',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop',
    inclusions: ['Santorini cruise', 'Athens sightseeing', 'Breakfast included']
  },
  {
    id: 'td2',
    name: 'Thailand Escape',
    duration: '6 Days / 5 Nights',
    oldPrice: 749,
    price: 529,
    badge: 'Hot Deal',
    badgeType: 'hot-deal',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=600&auto=format&fit=crop',
    inclusions: ['Phuket island tour', 'Bangkok hotels', 'Local guides']
  },
  {
    id: 'td3',
    name: 'Japan Discovery',
    duration: '7 Days / 6 Nights',
    oldPrice: 1299,
    price: 899,
    badge: 'New Offer',
    badgeType: 'new-offer',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
    inclusions: ['Kyoto temples', 'Tokyo metro pass', 'Fuji day trip']
  }
];

// Catalog definition to preserve calculator functionality
export const TRIPWAY_CATALOG = [
  ...POPULAR_DESTINATIONS.map(d => ({
    id: d.id,
    category: 'voyage',
    name: d.name,
    description: `Enjoy an exceptional vacation in ${d.name.split(',')[0]} with fully managed services, sightseeing tours, and comfortable hotel stays.`,
    duration: d.duration,
    price: d.price,
    image: d.image,
    difficulty: 'Easy',
    rating: d.rating,
    highlight: d.inclusions.join(', '),
    inclusions: d.inclusions,
    extraOptions: [
      { name: 'Single Room (Supplement)', price: 100 },
      { name: 'Full Board (Lunch & Dinner)', price: 150 },
      { name: 'Professional Photo Session', price: 80 }
    ]
  })),
  ...TOP_DEALS.map(td => ({
    id: td.id,
    category: 'voyage',
    name: td.name,
    description: `Special discount package for ${td.name}. Includes flights, handpicked hotels, and unique experiences.`,
    duration: td.duration,
    price: td.price,
    image: td.image,
    difficulty: 'Easy',
    rating: 4.9,
    highlight: td.inclusions.join(', '),
    inclusions: td.inclusions,
    extraOptions: [
      { name: 'Upgrade to 5-Star Hotel', price: 200 },
      { name: 'Extra Day Excursion', price: 90 }
    ]
  }))
];

export default function TripCatalog({ onSelectTrip, onOpenCalculator }) {
  // Handler helper when clicking destination card
  const handleSelectDestination = (dest) => {
    // Transform to CATALOG shape
    const catalogItem = TRIPWAY_CATALOG.find(x => x.id === dest.id);
    if (catalogItem) {
      onSelectTrip(catalogItem);
    }
  };

  const handleSelectDeal = (deal) => {
    const catalogItem = TRIPWAY_CATALOG.find(x => x.id === deal.id);
    if (catalogItem) {
      onSelectTrip(catalogItem);
    }
  };

  const handleOpenCalculatorForDeal = (deal) => {
    const catalogItem = TRIPWAY_CATALOG.find(x => x.id === deal.id);
    if (catalogItem) {
      onOpenCalculator(catalogItem);
    }
  };

  return (
    <section id="catalog" style={{ backgroundColor: '#f8fafc', padding: '80px 0' }}>
      <div className="container">
        
        {/* Popular Destinations Header */}
        <div className="destinations-header">
          <div className="destinations-title-group">
            <h2 className="heading-md" style={{ fontSize: '1.8rem', fontWeight: '800' }}>Popular Destinations</h2>
            <PaperPlaneIcon />
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('catalog');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="tour-link"
            style={{ fontWeight: '700', fontSize: '0.9rem' }}
          >
            View All Destinations
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Popular Destinations Slider layout */}
        <div className="destinations-carousel-container">
          {/* Arrow Left */}
          <button className="dest-carousel-arrow dest-carousel-arrow-left" aria-label="Previous">
            <ChevronLeft size={20} />
          </button>

          <div className="destinations-carousel-track">
            {POPULAR_DESTINATIONS.map((dest) => (
              <div 
                key={dest.id} 
                className="dest-card"
                onClick={() => handleSelectDestination(dest)}
              >
                <img src={dest.image} alt={dest.name} className="dest-card-img" />
                <div className="dest-card-overlay" />
                
                {/* Badges overlay */}
                {dest.badgeLeft && (
                  <span className="dest-card-badge-left">{dest.badgeLeft}</span>
                )}
                {dest.badgeRight && (
                  <span className="dest-card-badge-right">{dest.badgeRight}</span>
                )}

                {/* Content info */}
                <div className="dest-card-content">
                  <h3 className="dest-card-title">{dest.name}</h3>
                  <span className="dest-card-price">Starting from ${dest.price}</span>
                  <div className="dest-card-stars-row">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="#ffb300" color="#ffb300" />
                    ))}
                    <span className="dest-card-rating">{dest.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Arrow Right */}
          <button className="dest-carousel-arrow dest-carousel-arrow-right" aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Top Deals This Week Section */}
        <div className="top-deals-container">
          {/* Left card promotional banner */}
          <div className="deals-banner-card">
            <div>
              <h3 className="deals-banner-title">Top Deals <br />This Week</h3>
              <p className="deals-banner-desc">Limited time offers. <br />Don't miss out!</p>
            </div>
            
            <button 
              onClick={() => handleSelectDeal(TOP_DEALS[0])}
              className="deals-banner-btn"
            >
              Grab Deals
              <ArrowRight size={16} />
            </button>

            {/* Background plane svg graphics */}
            <svg 
              className="deals-banner-graphic" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20" />
            </svg>
          </div>

          {/* Right Cards List */}
          <div className="deals-grid">
            {TOP_DEALS.map((deal) => (
              <div key={deal.id} className="tour-card">
                <div className="tour-img-wrap">
                  <img src={deal.image} alt={deal.name} className="tour-img" />
                  <span className={`tour-badge ${deal.badgeType}`}>{deal.badge}</span>
                </div>
                <div className="tour-content">
                  <h4 className="tour-title">{deal.name}</h4>
                  <span className="tour-duration">{deal.duration}</span>
                  
                  <div className="tour-price-row">
                    <span className="tour-price-old">${deal.oldPrice}</span>
                    <span className="tour-price-current">${deal.price}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                    <button 
                      onClick={() => handleSelectDeal(deal)}
                      className="tour-link"
                    >
                      View Details
                      <ArrowRight size={14} />
                    </button>
                    <button
                      onClick={() => handleOpenCalculatorForDeal(deal)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Options
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
