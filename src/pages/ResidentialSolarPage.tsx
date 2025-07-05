import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuote } from "../contexts/QuoteContext";
import { IMAGES } from "../constants/images";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import { API_ENDPOINTS } from "../config/api";

type SolarPackage = {
  _id: string;
  size: string;
  price: string;
  savings: string;
  panels?: string;
  inverter?: string;
  dailyGeneration?: string;
  roofSpace?: string;
  description?: string;
};

const process = [
  {
    icon: "consultation",
    title: "Free Consultation",
    description: "Our experts assess your home's solar potential and energy needs"
  },
  {
    icon: "design",
    title: "Custom Design",
    description: "We create a tailored solar system design optimized for your roof"
  },
  {
    icon: "installation",
    title: "Professional Installation",
    description: "Certified technicians install your system in 1-3 days"
  },
  {
    icon: "activation",
    title: "System Activation",
    description: "We handle grid connection and provide monitoring setup"
  }
];

const benefits = [
  {
    icon: 'money',
    title: 'Save Money',
    description: 'Reduce your electricity bills by up to 90% with our premium solar installations',
  },
  {
    icon: 'eco',
    title: 'Go Green',
    description: 'Reduce your carbon footprint and contribute to a sustainable future',
  },
  {
    icon: 'home',
    title: 'Increase Home Value',
    description: 'Solar installations can increase your property value by up to 4%',
  },
  {
    icon: 'energy',
    title: 'Energy Independence',
    description: 'Generate your own clean energy and reduce reliance on the grid',
  },
  {
    icon: 'shield',
    title: '25-Year Warranty',
    description: 'Comprehensive warranty coverage for panels, inverters, and installation',
  },
  {
    icon: 'maintenance',
    title: 'Low Maintenance',
    description: 'Solar systems require minimal maintenance with self-cleaning panels',
  },
];

// Add helper function for static links
function getStaticSystemLink(size: string) {
  switch (size.replace(/\s+/g, '').toLowerCase()) {
    case '6.6kw':
      return '/solar-system/6.6kw-system';
    case '7.9kw':
      return '/solar-system/7.9kw-system';
    case '10.5kw':
      return '/solar-system/10.5kw-system';
    case '13.2kw':
      return '/solar-system/13.2kw-system';
    default:
      return '#';
  }
}

const ResidentialSolarPage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const [solarPackages, setSolarPackages] = useState<SolarPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_ENDPOINTS.SOLAR_PACKAGES);
        if (!response.ok) throw new Error('Failed to fetch solar packages');
        const data = await response.json();
        setSolarPackages(data);
        setError(null);
      } catch {
        setError('Could not load solar packages.');
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  useEffect(() => {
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

  return (
    <div className="min-h-screen">
      <PageHero
        title="Residential Solar Solutions"
        subtitle="Transform your home with premium solar installations. Save money, reduce your carbon footprint, and increase your property value with our expert solar solutions."
        backgroundImage={IMAGES.backgrounds.housePanels}
        gradientFrom="from-green-900/80"
        gradientTo="to-green-700/40"
        primaryButtonText="Get Free Quote"
      />

      {/* Why Choose Solar Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-600">Solar?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the benefits of switching to clean, renewable solar energy for your home
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                  <Icon name={benefit.icon} size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Simple 4-Step Process
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              From consultation to activation, we make going solar easy and hassle-free
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {process.map((step, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-white shadow-lg transition-all duration-300 cursor-pointer hover:shadow-xl hover:-translate-y-2">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 hover:scale-110">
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

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Choose Your Solar System Size
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Professional solar systems designed for different home sizes and energy needs
            </p>
          </div>
          {loading ? (
            <div className="text-center text-gray-500 py-12">Loading packages...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-12">{error}</div>
          ) : solarPackages.length === 0 ? (
            <div className="text-center text-gray-500 py-12">No solar packages found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
              {solarPackages.map((pkg, index) => {
                const colorClasses = {
                  blue: 'from-blue-600 to-blue-700 ring-blue-500',
                  green: 'from-green-600 to-green-700 ring-green-500',
                  purple: 'from-purple-600 to-purple-700 ring-purple-500',
                  orange: 'from-orange-600 to-orange-700 ring-orange-500'
                };
                const color = Object.keys(colorClasses)[index % 4] as keyof typeof colorClasses;
                return (
                  <div key={pkg._id} className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-105 animate-fade-in-up-subtle animation-delay-${index * 50}`}>
                    <div className="p-6 cursor-pointer">
                      <div className="text-center mb-6 cursor-pointer">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2 cursor-pointer">{pkg.size}</h3>
                        <div className="text-2xl font-bold text-gray-700 mb-2 cursor-pointer">{pkg.price}</div>
                        <div className="text-green-600 font-semibold text-sm cursor-pointer">Save {pkg.savings}</div>
                        <p className="text-gray-500 text-sm mt-2 cursor-pointer">{pkg.description}</p>
                      </div>
                      <ul className="space-y-2 mb-6 cursor-pointer">
                        {pkg.panels && <li className="flex items-center text-sm cursor-pointer"><Icon name="check" size={16} className="text-green-500 mr-2 flex-shrink-0" />{pkg.panels}</li>}
                        {pkg.inverter && <li className="flex items-center text-sm cursor-pointer"><Icon name="check" size={16} className="text-green-500 mr-2 flex-shrink-0" />{pkg.inverter}</li>}
                        {pkg.dailyGeneration && <li className="flex items-center text-sm cursor-pointer"><Icon name="check" size={16} className="text-green-500 mr-2 flex-shrink-0" />{pkg.dailyGeneration} per day</li>}
                        {pkg.roofSpace && <li className="flex items-center text-sm cursor-pointer"><Icon name="check" size={16} className="text-green-500 mr-2 flex-shrink-0" />{pkg.roofSpace} roof space</li>}
                      </ul>
                      <div className="space-y-3">
                        <Link
                          to={getStaticSystemLink(pkg.size)}
                          className={`w-full block text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 bg-gradient-to-r ${colorClasses[color]} text-white hover:shadow-lg transform hover:scale-105 cursor-pointer`}
                        >
                          View {pkg.size} Details
                        </Link>
                        <button
                          onClick={openQuoteModal}
                          className="w-full py-2 px-6 rounded-lg font-medium transition-all duration-300 bg-gray-100 hover:bg-gray-200 text-gray-900 cursor-pointer"
                        >
                          Get Quote
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold mb-6">
            Ready to Start Saving with Solar?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-blue-100">
            Join thousands of homeowners who have made the switch to clean, renewable energy
          </p>
          <button
            onClick={openQuoteModal}
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            Get Your Free Quote Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default ResidentialSolarPage;
