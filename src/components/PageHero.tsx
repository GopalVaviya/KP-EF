import React, { useEffect } from 'react';
import { useQuote } from '../contexts/QuoteContext';

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  gradientFrom?: string;
  gradientTo?: string;
  showButtons?: boolean;
  primaryButtonText?: string;
  // secondaryButtonText?: string; // Commented out - not currently used
  // onSecondaryClick?: () => void; // Commented out - not currently used
  titleColor?: string;
  subtitleColor?: string;
  height?: string;
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  backgroundImage,
  gradientFrom = "from-black/80",
  gradientTo = "to-black/40",
  showButtons = true,
  primaryButtonText = "Get Free Quote",
  // secondaryButtonText = "Learn More", // Commented out - not currently used
  // onSecondaryClick, // Commented out - not currently used
  titleColor = "text-white",
  subtitleColor = "text-blue-100",
  height = "min-h-screen"
}) => {
  const { openQuoteModal } = useQuote();

  useEffect(() => {
    // Add parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-bg');

      parallaxElements.forEach((element) => {
        const rate = scrolled * 0.3;
        (element as HTMLElement).style.transform = `translateY(${rate}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Commented out - not currently used
  // const handleSecondaryClick = () => {
  //   if (onSecondaryClick) {
  //     onSecondaryClick();
  //   } else {
  //     // Default behavior - scroll to next section
  //     const nextSection = document.querySelector('section:nth-of-type(2)');
  //     if (nextSection) {
  //       nextSection.scrollIntoView({ behavior: 'smooth' });
  //     }
  //   }
  // };

  return (
    <section className={`relative ${height} flex items-center justify-center overflow-hidden`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Background"
          className="hero-image"
        />
        {/* Enhanced gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} via-black/60 ${gradientTo}`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in-up ${titleColor}`}>
            {title.split(' ').map((word, index) => {
              // Check if word contains common highlight terms
              const highlightWords = ['Solar', 'Battery', 'Storage', 'Solutions', 'Commercial', 'Residential'];
              const shouldHighlight = highlightWords.some(hw => word.includes(hw));
              
              return (
                <span key={index}>
                  {shouldHighlight ? (
                    <span className="text-yellow-400 text-shimmer-twice">{word}</span>
                  ) : (
                    word
                  )}
                  {index < title.split(' ').length - 1 && ' '}
                </span>
              );
            })}
          </h1>
          
          <p className={`text-lg md:text-xl lg:text-2xl mb-8 ${subtitleColor} animate-fade-in-up animation-delay-200 max-w-3xl mx-auto`}>
            {subtitle}
          </p>

          {showButtons && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
              <button
                onClick={openQuoteModal}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                {primaryButtonText}
              </button>
              {/* Secondary button commented out - can be enabled later for Download Specs, ROI Calculator, etc. */}
              {/* <button
                onClick={handleSecondaryClick}
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                {secondaryButtonText}
              </button> */}
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce cursor-pointer" onClick={() => {
        const nextSection = document.querySelector('section:nth-of-type(2)');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      }}>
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

export default PageHero;
