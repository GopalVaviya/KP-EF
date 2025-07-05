import React, { useEffect, useState } from 'react';
import { useQuote } from '../contexts/QuoteContext';
import { IMAGES } from '../constants/images';

const slides = [
  {
    title: "Power Your Home with Clean Solar Energy",
    subtitle: "Join thousands of homeowners saving money with premium solar installations. Get your free quote today!",
    image: IMAGES.hero.slide1
  },
  {
    title: "Professional Solar Installation Services",
    subtitle: "Expert installation, premium equipment, and 25-year warranty. Start your solar journey with confidence.",
    image: IMAGES.hero.slide2
  },
  {
    title: "Sustainable Energy for a Better Future",
    subtitle: "Reduce your carbon footprint while saving on electricity bills. Clean energy solutions for modern homes.",
    image: IMAGES.hero.slide3
  }
];

const stats = {
  happyCustomers: "500+",
  solarInstalled: "2MW+",
  experience: "1+",
  customerSupport: "24/7"
};

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openQuoteModal } = useQuote();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={`Solar installation ${index + 1}`}
              className="hero-image"
            />
            {/* Enhanced gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          </div>
        ))}
      </div>

      {/* Subtle Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gentle animated particles */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-primary-400/20 to-primary-600/10 rounded-full animate-float-gentle blur-sm"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-gradient-to-br from-accent-400/20 to-accent-600/10 rounded-full animate-float-gentle blur-sm" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-10 h-10 bg-gradient-to-br from-secondary-400/20 to-secondary-600/10 rounded-full animate-float-gentle blur-sm" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Enhanced Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up-subtle">
          {/* Enhanced Hero Title */}
          <h1
            key={`title-${currentSlide}`}
            className="text-xl pt-32 lg:pt-12 sm:text-2xl md:text-4xl lg:text-5xl xl:text-7xl font-heading font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-2xl animate-fade-in-up-subtle"
          >
            {slides[currentSlide].title}
          </h1>

          {/* Enhanced Subtitle */}
          <p
            key={`subtitle-${currentSlide}`}
            className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4 drop-shadow-lg animate-fade-in-up-subtle"
            style={{ animationDelay: '0.2s' }}
          >
            {slides[currentSlide].subtitle}
          </p>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center animate-fade-in-up-subtle px-4" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={openQuoteModal}
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 ease-out text-base sm:text-lg relative overflow-hidden min-h-[50px] flex items-center justify-center shadow-lg"
            >
              <span className="relative z-10">Get Free Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/25 backdrop-blur-md text-white font-semibold rounded-full border-2 border-white/70 hover:bg-white/35 hover:border-white/90 hover:text-gray-900 transition-all duration-300 ease-out text-base sm:text-lg relative overflow-hidden min-h-[50px] flex items-center justify-center shadow-lg"
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-12 sm:mt-16 animate-fade-in-up-subtle px-4" style={{ animationDelay: '0.6s' }}>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 gradient-text">
                {stats.happyCustomers}
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base">
                Happy Customers
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 gradient-text">
                {stats.solarInstalled}
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base">
                Solar Installed
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 gradient-text">
                {stats.experience}
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 gradient-text">
                {stats.customerSupport}
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base">
                Customer Support
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators - Smaller on mobile */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-1.5 h-1.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary-500 scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce cursor-pointer" onClick={() => scrollToSection('footer')}>
        <div className="flex flex-col items-center text-white">
          <span className="text-sm mb-2">Scroll</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
