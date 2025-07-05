import React, { useEffect, useState } from "react";
import { useQuote } from "../contexts/QuoteContext";
import { IMAGES } from "../constants/images";
import Icon from "../components/Icon";
import { useResponsive } from "../hooks/useResponsive";
import PageHero from "../components/PageHero";
import { API_ENDPOINTS } from "../config/api";

interface SolarBattery {
  _id: string;
  name: string;
  description: string;
  capacity: string;
  image: string;
  warranty: string;
  efficiency: string;
  cycles: string;
  priceFrom: string;
  features: string[];
  popular?: boolean;
}

const SolarBatteryPage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const responsive = useResponsive();

  // Battery data state
  const [batterySolutions, setBatterySolutions] = useState<SolarBattery[]>([]);
  const [isLoadingBatteries, setIsLoadingBatteries] = useState(true);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Touch/swipe handling
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Responsive items per view
  const getItemsPerView = () => {
    if (responsive.isXs) return 1;
    if (responsive.isSm) return 1;
    if (responsive.isMd) return 2;
    if (responsive.isLg) return 3;
    return 3; // xl and above
  };

  const itemsPerView = getItemsPerView();

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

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

  const batteryTypes = [
    {
      name: "Lithium-Ion",
      capacity: "5-20kWh",
      lifespan: "15-20 years",
      efficiency: "95%+",
      features: ["High energy density", "Long lifespan", "Fast charging", "Low maintenance"],
      bestFor: "Most residential applications",
      popular: true
    },
    {
      name: "LiFePO4 (LFP)",
      capacity: "5-30kWh", 
      lifespan: "20-25 years",
      efficiency: "98%+",
      features: ["Extremely safe", "Longest lifespan", "Stable performance", "Eco-friendly"],
      bestFor: "Premium installations"
    },
    {
      name: "Saltwater",
      capacity: "10-50kWh",
      lifespan: "10-15 years", 
      efficiency: "85%+",
      features: ["Non-toxic", "Fully recyclable", "No fire risk", "Environmentally safe"],
      bestFor: "Eco-conscious homeowners"
    }
  ];

  const applications = [
    {
      title: "Residential Backup Power",
      description: "Keep essential appliances running during outages",
      icon: "home",
      features: ["Refrigerator", "Lights", "WiFi/Internet", "Medical devices", "Security systems"]
    },
    {
      title: "Peak Shaving",
      description: "Reduce electricity costs during peak rate periods",
      icon: "energy",
      features: ["Time-of-use optimization", "Demand charge reduction", "Grid arbitrage", "Smart scheduling"]
    },
    {
      title: "Off-Grid Living",
      description: "Complete energy independence for remote locations",
      icon: "battery",
      features: ["24/7 power availability", "No grid connection needed", "Scalable capacity", "Remote monitoring"]
    },
    {
      title: "Commercial Storage",
      description: "Large-scale energy storage for businesses",
      icon: "building",
      features: ["Load balancing", "Demand management", "Grid services", "Cost optimization"]
    }
  ];

  const packages = [
    {
      name: "Essential Backup",
      capacity: "10kWh",
      price: "$12,999",
      backup: "8-12 hours",
      features: ["Lithium-ion battery", "Hybrid inverter", "Smart monitoring", "10-year warranty", "Professional installation"]
    },
    {
      name: "Home Power Pro",
      capacity: "20kWh",
      price: "$22,999", 
      backup: "1-2 days",
      features: ["Premium LiFePO4 battery", "Advanced inverter", "Mobile app control", "15-year warranty", "Priority support", "Weather integration"],
      popular: true
    },
    {
      name: "Whole Home Solution",
      capacity: "40kWh",
      price: "$39,999",
      backup: "3-5 days", 
      features: ["Modular battery system", "Smart home integration", "AI optimization", "20-year warranty", "24/7 monitoring", "Expandable capacity", "Grid services ready"]
    }
  ];

  const process = [
    {
      icon: "consultation",
      title: "Energy Assessment",
      description: "We analyze your energy usage patterns and backup power needs"
    },
    {
      icon: "design",
      title: "Custom Design",
      description: "Design a battery system tailored to your specific requirements"
    },
    {
      icon: "installation",
      title: "Professional Installation",
      description: "Certified technicians install your battery system safely and efficiently"
    },
    {
      icon: "activation",
      title: "System Integration",
      description: "Connect to solar panels, grid, and smart home systems for optimal performance"
    }
  ];

  // Fetch batteries from database
  useEffect(() => {
    const fetchBatteries = async () => {
      try {
        setIsLoadingBatteries(true);
        const response = await fetch(API_ENDPOINTS.SOLAR_BATTERIES);
        if (response.ok) {
          const data = await response.json();
          setBatterySolutions(data);
        } else {
          console.error('Failed to fetch batteries');
          // Fallback to empty array if API fails
          setBatterySolutions([]);
        }
      } catch (error) {
        console.error('Error fetching batteries:', error);
        setBatterySolutions([]);
      } finally {
        setIsLoadingBatteries(false);
      }
    };

    fetchBatteries();
  }, []);

  // Responsive infinite slider
  const totalBatteries = batterySolutions.length;
  const [isTransitioning, setIsTransitioning] = useState(true);

  const nextSlide = () => {
    if (isTransitioning) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (isTransitioning) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const goToSlide = (index: number) => {
    if (isTransitioning) {
      setCurrentSlide(index);
    }
  };

  // Touch event handlers for swipe functionality
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null); // Reset touchEnd
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide(); // Swipe left = next slide
    } else if (isRightSwipe) {
      prevSlide(); // Swipe right = previous slide
    }
  };

  // Handle infinite scroll reset
  useEffect(() => {
    if (currentSlide >= totalBatteries) {
      // When we reach the end of the first set, instantly jump to the beginning of the second set
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(0);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 500); // Wait for transition to complete
      return () => clearTimeout(timer);
    } else if (currentSlide < 0) {
      // When going backwards past the beginning, jump to the end of the first set
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(totalBatteries - 1);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, totalBatteries]);

  // Auto-scroll effect - continuously move right to left
  useEffect(() => {
    if (!isPaused && isTransitioning) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => prev + 1);
      }, 3000); // Change slide every 3 seconds

      return () => clearInterval(interval);
    }
  }, [isPaused, isTransitioning]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero
        title="Solar Battery Storage"
        subtitle="Store the sun's energy for when you need it most. Our advanced battery storage solutions provide backup power, energy independence, and maximum savings from your solar investment."
        backgroundImage={IMAGES.batteries.homeBattery55}
        gradientFrom="from-purple-900/80"
        gradientTo="to-indigo-800/40"
        primaryButtonText="Get Battery Quote"
        // Secondary button (Calculate Savings) commented out for cleaner interface
        // secondaryButtonText="Calculate Savings"
      />

      {/* Our Solar Battery Solutions Slider */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Solar Battery Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our range of premium battery storage systems from leading manufacturers
            </p>
            {/* Mobile swipe hint */}
            <div className="md:hidden text-center mt-4">
              <p className="text-sm text-gray-500 flex items-center justify-center gap-2 swipe-hint">
                <Icon name="chevron-left" size={16} className="text-gray-400" />
                Swipe to explore
                <Icon name="chevron-right" size={16} className="text-gray-400" />
              </p>
            </div>
          </div>

          {/* Loading State */}
          {isLoadingBatteries ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : batterySolutions.length === 0 ? (
            /* Empty State */
            <div className="text-center py-12">
              <Icon name="battery" className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No batteries available</h3>
              <p className="text-gray-600">Battery solutions will be displayed here once they are added.</p>
            </div>
          ) : (
            <div
              className="relative battery-slider-container"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Battery Solutions Slider - Auto-scrolling infinite carousel */}
              <div
                className="overflow-hidden"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
              <div
                className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
                style={{
                  transform: `translateX(-${currentSlide * (100 / itemsPerView)}%)`,
                  width: `${((batterySolutions.length * 2) * 100) / itemsPerView}%`
                }}
              >
                {/* Render batteries twice for infinite circular effect */}
                {[...batterySolutions, ...batterySolutions].map((battery, index) => (
                  <div
                    key={`battery-${index}`}
                    className={`flex-shrink-0 px-2 sm:px-3 ${
                      itemsPerView === 1 ? 'w-full' :
                      itemsPerView === 2 ? 'w-1/2' :
                      'w-1/3'
                    }`}
                  >
                    <div className="bg-white rounded-xl shadow-lg p-3 sm:p-4 md:p-6 hover:shadow-xl transition-all duration-300 cursor-pointer card-hover battery-card">
                    {/* Battery Image */}
                    <div className="relative mb-4 sm:mb-6">
                      <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={battery.image}
                          alt={battery.name}
                          className="w-full h-full object-contain p-2 sm:p-4 hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      {battery.popular && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          ⭐ Popular
                        </div>
                      )}
                    </div>

                    {/* Battery Details */}
                    <div className="space-y-3 sm:space-y-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{battery.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">{battery.description}</p>
                        <div className="text-base sm:text-lg font-bold text-purple-600">{battery.capacity}</div>
                      </div>

                      {/* Key Specifications */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3 text-center">
                          <div className="text-xs text-gray-600">Warranty</div>
                          <div className="text-xs sm:text-sm font-semibold text-gray-900">{battery.warranty}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3 text-center">
                          <div className="text-xs text-gray-600">Efficiency</div>
                          <div className="text-xs sm:text-sm font-semibold text-green-600">{battery.efficiency}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3 text-center">
                          <div className="text-xs text-gray-600">Cycles</div>
                          <div className="text-xs sm:text-sm font-semibold text-gray-900">{battery.cycles}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3 text-center">
                          <div className="text-xs text-gray-600">Price From</div>
                          <div className="text-xs sm:text-sm font-semibold text-purple-600">{battery.priceFrom}</div>
                        </div>
                      </div>

                      {/* Key Features - Responsive display */}
                      <div className={`${itemsPerView === 1 ? 'block' : 'hidden sm:block'}`}>
                        <h4 className="font-semibold text-gray-900 mb-2 text-xs sm:text-sm">Key Features:</h4>
                        <div className="space-y-1">
                          {battery.features.slice(0, itemsPerView === 1 ? 4 : 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center text-xs">
                              <Icon name="check" size={12} className="text-green-500 mr-2 flex-shrink-0" />
                              <span className="text-gray-700 truncate">{feature}</span>
                            </div>
                          ))}
                          {battery.features.length > (itemsPerView === 1 ? 4 : 3) && (
                            <div className="text-xs text-gray-500">+{battery.features.length - (itemsPerView === 1 ? 4 : 3)} more features</div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={openQuoteModal}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 transform hover:scale-105"
                        >
                          Get Quote
                        </button>
                        <button className="flex-1 border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-3 sm:px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300">
                          Details
                        </button>
                      </div>
                    </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows - Hidden on mobile, visible on tablet and desktop */}
            <button
              onClick={prevSlide}
              className="hidden md:block absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            >
              <Icon name="chevron-left" size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            >
              <Icon name="chevron-right" size={24} />
            </button>

            {/* Slide Indicators - Lines on mobile, dots on larger screens */}
            <div className="slider-line-indicators flex justify-center mt-6 sm:mt-8 space-x-1.5 sm:space-x-2">
              {batterySolutions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                    index === (currentSlide % totalBatteries)
                      ? 'bg-purple-600 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
          )}
        </div>
      </section>

      {/* Battery Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Battery Technology Options
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from the latest battery technologies to match your specific needs and budget
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {batteryTypes.map((battery, index) => (
              <div key={index} className={`bg-gray-50 rounded-xl p-8 card-hover ${battery.popular ? 'ring-4 ring-purple-500 hover:ring-4 hover:ring-purple-500 transform scale-105' : ''}`}>
                {battery.popular && (
                  <div className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{battery.name}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-semibold">{battery.capacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lifespan:</span>
                    <span className="font-semibold">{battery.lifespan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Efficiency:</span>
                    <span className="font-semibold text-green-600">{battery.efficiency}</span>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {battery.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <Icon name="check" size={16} className="text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm text-purple-600 font-semibold">Best for: {battery.bestFor}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Battery Storage Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Versatile energy storage solutions for every need and application
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
                <div className="w-12 h-12 mb-4 bg-purple-600 rounded-full flex items-center justify-center">
                  <Icon
                    name={app.icon}
                    size={24}
                    className="text-white"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{app.title}</h3>
                <p className="text-gray-600 mb-4">{app.description}</p>
                <ul className="space-y-2">
                  {app.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <Icon name="check" size={16} className="text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Battery Installation Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From assessment to activation, we make battery storage installation seamless and professional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
                <div className="bg-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon
                    name={step.icon}
                    size={32}
                    className="text-white"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Battery Storage Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete battery storage solutions designed for different energy needs and budgets
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-lg p-8 card-hover ${pkg.popular ? 'ring-4 ring-purple-500 hover:ring-4 hover:ring-purple-500 transform scale-105' : ''}`}>
                {pkg.popular && (
                  <div className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-purple-600 mb-2">{pkg.price}</div>
                  <div className="text-gray-600">{pkg.capacity} Capacity</div>
                  <div className="text-green-600 font-semibold">Backup: {pkg.backup}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Icon name="check" size={20} className="text-green-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={openQuoteModal}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                    pkg.popular
                      ? 'bg-purple-600 hover:bg-purple-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  Get Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Store the Sun's Energy?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Take control of your energy future with advanced solar battery storage solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openQuoteModal}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Your Battery Quote
            </button>
            {/* <button className="border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Schedule Consultation
            </button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolarBatteryPage;
