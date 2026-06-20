import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TripCatalog from './components/TripCatalog';
import Features from './components/Features';
import ExpenseCalculator from './components/ExpenseCalculator';
import Testimonials from './components/Testimonials';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [selectedTripForCalculator, setSelectedTripForCalculator] = useState(null);
  const [activeBooking, setActiveBooking] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Direct card booking button click
  const handleDirectBook = (trip) => {
    setActiveBooking({
      trip,
      travelers: 2,
      options: [],
      totalPrice: trip.price * 2
    });
    setIsBookingOpen(true);
  };

  // Click card "Options" button
  const handleOpenCalculator = (trip) => {
    setSelectedTripForCalculator(trip);
    scrollToSection('calculator');
  };

  // Confirm reservation from the Calculator
  const handleCalculatorBook = (bookingData) => {
    setActiveBooking(bookingData);
    setIsBookingOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-dark)', color: 'var(--text-primary)' }}>
      {/* Sticky header navbar */}
      <Navbar onNavClick={scrollToSection} />

      <main>
        {/* Full-screen 100vh Slideshow Hero */}
        <Hero 
          onExploreClick={() => scrollToSection('catalog')} 
          onCalculatorClick={() => scrollToSection('calculator')} 
        />

        {/* Voyages & Excursions Grid Catalog */}
        <TripCatalog 
          onSelectTrip={handleDirectBook} 
          onOpenCalculator={handleOpenCalculator} 
        />

        {/* Features Trust Badges */}
        <Features />

        {/* Interactive Option & Cost Calculator */}
        <ExpenseCalculator 
          selectedTrip={selectedTripForCalculator} 
          onBookTrip={handleCalculatorBook} 
        />

        {/* Customer reviews */}
        <Testimonials />
      </main>

      {/* Footer links */}
      <Footer onNavClick={scrollToSection} />

      {/* Booking Overlay Modal popup */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        bookingDetails={activeBooking} 
      />
    </div>
  );
}
