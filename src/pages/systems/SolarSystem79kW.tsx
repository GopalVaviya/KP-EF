import React, { useState, useEffect } from "react";
import { useQuote } from "../../contexts/QuoteContext";
import { IMAGES } from "../../constants/images";
import Icon from "../../components/Icon";
import PageHero from "../../components/PageHero";
import { API_ENDPOINTS } from "../../config/api";
import type { SolarPackage } from "../../types/config";

const SolarSystem7_9kWPage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const [systemSpecs, setSystemSpecs] = useState<SolarPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const findAndFetchPackage = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_ENDPOINTS.SOLAR_PACKAGES);
        if (!response.ok) {
          throw new Error('Failed to fetch solar packages');
        }
        const packages = await response.json();
        const currentPackage = packages.find((p: SolarPackage) => p._id.toLowerCase().includes('6862a813e650267fffea57a0'));

        if (currentPackage) {
          const packageResponse = await fetch(`${API_ENDPOINTS.SOLAR_PACKAGES}/${currentPackage._id}`);
          if (!packageResponse.ok) throw new Error('Failed to fetch solar package');
          const data = await packageResponse.json();
          setSystemSpecs(data);
        } else {
          throw new Error(`Solar package 7.9kW System not found`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    findAndFetchPackage();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !systemSpecs) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700">{error || "Solar system not found."}</p>
        </div>
      </div>
    );
  }

  const included = [
    `${systemSpecs.panels}`,
    `${systemSpecs.inverter}`,
    "Professional Installation",
    "Electrical Compliance Certificate",
    "25-Year Panel Warranty",
    "10-Year Inverter Warranty",
    "Smart Monitoring System",
    "Grid Connection Assistance"
  ];

  const suitableFor = systemSpecs.suitableFor;

  return (
    <div className="min-h-screen">
      <PageHero
        title={`${systemSpecs.size} Solar System`}
        subtitle={systemSpecs.description}
        backgroundImage={IMAGES.backgrounds.housePanels}
        gradientFrom="from-blue-900/80"
        gradientTo="to-blue-700/40"
        primaryButtonText={`Get ${systemSpecs.size} Quote`}
        showButtons={true}
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              {`${systemSpecs.size} System Specifications`}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed specifications and performance data for your {systemSpecs.size} solar system
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-blue-600 mb-2">{systemSpecs.panels}</div>
              <div className="text-gray-600">Solar Panels</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-blue-600 mb-2">{systemSpecs.inverter}</div>
              <div className="text-gray-600">Inverter</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-blue-600 mb-2">{systemSpecs.dailyGeneration}</div>
              <div className="text-gray-600">Daily Generation</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-blue-600 mb-2">{systemSpecs.roofSpace}</div>
              <div className="text-gray-600">Roof Space Required</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              {`Why Choose ${systemSpecs.size} Solar?`}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The perfect balance of performance, price, and practicality for Australian homes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Benefits will be populated here */}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* What's Included */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
              <ul className="space-y-4">
                {included.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <Icon name="check" size={20} className="text-green-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Suitable For */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perfect For</h3>
              <ul className="space-y-4">
                {suitableFor.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <Icon name="check" size={20} className="text-green-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Performance & Savings
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world performance data and savings projections for your {systemSpecs.size} system
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-blue-600 mb-2">{systemSpecs.annualGeneration}</div>
              <div className="text-lg text-gray-600 mb-4">Annual Generation</div>
              <p className="text-gray-500">Based on optimal conditions and location</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-blue-600 mb-2">{systemSpecs.savings}</div>
              <div className="text-lg text-gray-600 mb-4">Annual Savings</div>
              <p className="text-gray-500">Typical savings on electricity bills</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-blue-600 mb-2">{systemSpecs.payback}</div>
              <div className="text-lg text-gray-600 mb-4">Payback Period</div>
              <p className="text-gray-500">Time to recover your investment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            {`Ready for Your ${systemSpecs.size} Solar System?`}
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of Australian families saving money with our premium {systemSpecs.size} solar systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={openQuoteModal}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              {`Get Your ${systemSpecs.size} Quote`}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolarSystem7_9kWPage;
