import React, { useEffect } from "react";
import { useQuote } from "../contexts/QuoteContext";
import { IMAGES } from "../constants/images";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";

const CommercialSolarPage: React.FC = () => {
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

  const industries = [
    {
      name: "Manufacturing",
      description: "High energy consumption facilities benefit most from solar installations",
      savings: "Up to $500K/year"
    },
    {
      name: "Retail & Shopping Centers",
      description: "Large roof spaces perfect for solar with immediate cost savings",
      savings: "Up to $200K/year"
    },
    {
      name: "Warehouses & Distribution",
      description: "Massive roof areas ideal for large-scale solar installations",
      savings: "Up to $300K/year"
    },
    {
      name: "Healthcare Facilities",
      description: "24/7 operations require reliable, cost-effective energy solutions",
      savings: "Up to $400K/year"
    },
    {
      name: "Educational Institutions",
      description: "Schools and universities reduce costs while teaching sustainability",
      savings: "Up to $250K/year"
    },
    {
      name: "Agriculture",
      description: "Farms and agricultural facilities with high energy demands",
      savings: "Up to $150K/year"
    }
  ];

  const packages = [
    {
      name: "Small Business",
      size: "25-100kW",
      price: "Custom Quote",
      features: ["Commercial-grade panels", "25-year warranty", "Professional installation", "Monitoring system", "Maintenance included"]
    },
    {
      name: "Medium Enterprise", 
      size: "100-500kW",
      price: "Custom Quote",
      features: ["Premium commercial panels", "25-year warranty", "Dedicated project manager", "Advanced monitoring", "Priority maintenance", "Performance guarantee"],
      popular: true
    },
    {
      name: "Large Industrial",
      size: "500kW+",
      price: "Custom Quote",
      features: ["Industrial-grade systems", "25-year warranty", "Turnkey solution", "Real-time monitoring", "24/7 support", "Custom financing options", "Energy storage ready"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero
        title="Commercial Solar Solutions"
        subtitle="Power your business with clean energy. Reduce operating costs, improve sustainability, and gain energy independence with our commercial solar systems."
        backgroundImage={IMAGES.backgrounds.commercialFarm}
        gradientFrom="from-gray-900/80"
        gradientTo="to-gray-700/40"
        primaryButtonText="Get Business Quote"
        subtitleColor="text-gray-100"
        // Secondary button (ROI Calculator) commented out for cleaner interface
        // secondaryButtonText="ROI Calculator"
      />

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored solar solutions for every type of business and industry
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{industry.name}</h3>
                <p className="text-gray-600 mb-4">{industry.description}</p>
                <div className="text-green-600 font-semibold">{industry.savings}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Commercial Solar Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Scalable solar solutions designed for businesses of all sizes
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`bg-white rounded-xl shadow-lg p-8 transition-all duration-300 cursor-pointer hover:shadow-xl hover:-translate-y-1 ${pkg.popular ? 'ring-4 ring-blue-500 transform scale-105 hover:ring-4 hover:ring-blue-500' : ''}`}>
                {pkg.popular && (
                  <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{pkg.price}</div>
                  <div className="text-gray-600">{pkg.size}</div>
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
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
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
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Power Your Business with Solar?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Join hundreds of businesses that have reduced their energy costs and improved their sustainability
          </p>
          <button 
            onClick={openQuoteModal}
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
          >
            Get Your Commercial Quote
          </button>
        </div>
      </section>
    </div>
  );
};

export default CommercialSolarPage;
