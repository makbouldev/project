import React, { useState, useEffect } from 'react';
import { Users, Info, ArrowRight, ShieldCheck } from 'lucide-react';
import { TRIPWAY_CATALOG } from './TripCatalog';

export default function ExpenseCalculator({ selectedTrip, onBookTrip }) {
  const [activeTripId, setActiveTripId] = useState(TRIPWAY_CATALOG[0].id);
  const [travelers, setTravelers] = useState(2);
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    if (selectedTrip) {
      setActiveTripId(selectedTrip.id);
      setSelectedOptions({});
    }
  }, [selectedTrip]);

  const activeTrip = TRIPWAY_CATALOG.find(t => t.id === activeTripId) || TRIPWAY_CATALOG[0];

  const handleOptionToggle = (name) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const getOptionPrice = (option, numTravelers) => {
    const isPerPerson = !option.name.toLowerCase().includes('group') && !option.name.toLowerCase().includes('flat');
    return isPerPerson ? option.price * numTravelers : option.price;
  };

  const calculateCosts = () => {
    const baseCost = activeTrip.price * travelers;
    let optionsCost = 0;
    
    activeTrip.extraOptions.forEach((option) => {
      if (selectedOptions[option.name]) {
        optionsCost += getOptionPrice(option, travelers);
      }
    });

    return {
      baseCost,
      optionsCost,
      total: baseCost + optionsCost
    };
  };

  const { baseCost, optionsCost, total } = calculateCosts();

  const handleBook = () => {
    const activeOpts = activeTrip.extraOptions
      .filter((opt) => selectedOptions[opt.name])
      .map((opt) => ({
        name: opt.name,
        price: getOptionPrice(opt, travelers)
      }));

    onBookTrip({
      trip: activeTrip,
      travelers,
      options: activeOpts,
      totalPrice: total
    });
  };

  return (
    <section id="calculator" style={{ backgroundColor: '#f8fafc', padding: '80px 0' }}>
      {/* Glow lights */}
      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[500px] h-[300px] rounded-full bg-blue-500/5 blur-[130px] pointer-events-none" />

      <div className="container">
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
          <h2 className="heading-md" style={{ marginBottom: '14px', fontSize: '1.8rem', fontWeight: '800' }}>Options & Pricing Calculator</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Customize your Travelora trip. Add optional activities or hotel upgrades and get an instant quote.
          </p>
        </div>

        {/* Calculator Main Layout Grid */}
        <div className="calculator-grid">
          
          {/* Form container */}
          <div className="form-card glass-card" style={{ border: '1px solid rgba(0, 0, 0, 0.08)' }}>
            
            {/* Trip Choice */}
            <div className="form-group">
              <label className="form-label">Select a Destination or Package</label>
              <select
                value={activeTripId}
                onChange={(e) => {
                  setActiveTripId(e.target.value);
                  setSelectedOptions({});
                }}
                className="form-select"
              >
                {TRIPWAY_CATALOG.map((t) => (
                  <option key={t.id} value={t.id}>
                    [{t.category.toUpperCase()}] {t.name} — ${t.price} / person
                  </option>
                ))}
              </select>
            </div>

            {/* Travelers Choice */}
            <div className="form-group">
              <label className="form-label">Number of Travelers</label>
              <div className="qty-control-row">
                <div className="qty-btn-box">
                  <button
                    onClick={() => setTravelers((prev) => Math.max(1, prev - 1))}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="qty-val">{travelers}</span>
                  <button
                    onClick={() => setTravelers((prev) => Math.min(20, prev + 1))}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
                <div className="qty-info-txt">
                  <Users size={16} />
                  <span>Degressive flat rates apply</span>
                </div>
              </div>
            </div>

            {/* Inclusions Pill */}
            <div className="calculator-info-pill" style={{ border: '1px solid rgba(15, 92, 253, 0.12)', backgroundColor: 'rgba(15, 92, 253, 0.03)' }}>
              <Info size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
              <div>
                <h4 className="pill-title" style={{ color: 'var(--primary)' }}>What is included by default:</h4>
                <p className="pill-desc">{activeTrip.inclusions.join(', ')}.</p>
              </div>
            </div>

            {/* Options Checkboxes */}
            {activeTrip.extraOptions && activeTrip.extraOptions.length > 0 && (
              <div className="form-group">
                <label className="form-label">Optional services & activities</label>
                <div className="option-select-list">
                  {activeTrip.extraOptions.map((option) => {
                    const isChecked = !!selectedOptions[option.name];
                    const perPerson = !option.name.toLowerCase().includes('group') && !option.name.toLowerCase().includes('flat');
                    return (
                      <div
                        key={option.name}
                        onClick={() => handleOptionToggle(option.name)}
                        className={`option-pill ${isChecked ? 'active' : ''}`}
                      >
                        <div className="opt-details">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}} // controlled via container click
                            className="opt-chk"
                          />
                          <div>
                            <p className="opt-title">{option.name}</p>
                            <p className="opt-desc">
                              {perPerson ? 'Individual rate' : 'Total group flat rate'}
                            </p>
                          </div>
                        </div>
                        <div className="opt-price" style={{ color: 'var(--primary)' }}>
                          +${option.price}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Devis receipt container */}
          <div className="receipt-card glass-card" style={{ border: '1px solid rgba(0, 0, 0, 0.08)' }}>
            
            <h3 className="receipt-title">Quote Details</h3>
            
            <div className="receipt-lines">
              
              {/* Base price line */}
              <div className="receipt-line">
                <div>
                  <p className="line-title">{activeTrip.name}</p>
                  <p className="line-sub">
                    ${activeTrip.price} × {travelers} {travelers > 1 ? 'travelers' : 'traveler'}
                  </p>
                </div>
                <span className="line-val">${baseCost}</span>
              </div>

              {/* Toggled options lines */}
              {activeTrip.extraOptions.some(opt => selectedOptions[opt.name]) && (
                <div className="receipt-options-sec">
                  {activeTrip.extraOptions.map((option) => {
                    if (!selectedOptions[option.name]) return null;
                    const optPrice = getOptionPrice(option, travelers);
                    return (
                      <div key={option.name} className="opt-line-item">
                        <span>{option.name}</span>
                        <span style={{ fontWeight: 'bold' }}>+${optPrice}</span>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>

            {/* Receipt checkout footer */}
            <div className="receipt-total-sec">
              <div className="total-meta-row">
                <span className="total-lbl">Total Estimated:</span>
                <div>
                  <span className="total-val">${total}</span>
                  <p className="total-sub">Local taxes and fees included</p>
                </div>
              </div>

              <div className="receipt-trust-badge">
                <ShieldCheck size={16} />
                <span>No direct payment obligation.</span>
              </div>

              <button onClick={handleBook} className="btn btn-primary receipt-btn" style={{ borderRadius: '12px', animation: 'none', background: 'var(--primary)' }}>
                Book This Quote
                <ArrowRight size={18} />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
