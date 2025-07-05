import React, { useState, useEffect } from "react";
import { useQuote } from "../../contexts/QuoteContext";
import { IMAGES } from "../../constants/images";
import Icon from "../../components/Icon";
import PageHero from "../../components/PageHero";
import { API_ENDPOINTS } from "../../config/api";
import type { SolarPackage } from "../../types/config";

const SolarSystem105kW: React.FC = () => {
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
        const currentPackage = packages.find((p: SolarPackage) => 
          p.size.toLowerCase().includes('10.5kw') || p._id.toLowerCase().includes('6862a837e650267fffea57a1')
        );

        if (currentPackage) {
          const packageResponse = await fetch(`${API_ENDPOINTS.SOLAR_PACKAGES}/${currentPackage._id}`);
          if (!packageResponse.ok) throw new Error('Failed to fetch solar package');
          const data = await packageResponse.json();
          setSystemSpecs(data);
        } else {
          throw new Error(`Solar package 10.5kW not found`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    findAndFetchPackage();
  }, []);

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
      {/* Hero Section */}
      <PageHero
        title={`${systemSpecs.size} Solar System`}
        subtitle={systemSpecs.description}
        backgroundImage={IMAGES.services.residential}
        gradientFrom="from-purple-900/80"
        gradientTo="to-purple-700/40"
        primaryButtonText={`Get ${systemSpecs.size} Quote`}
        subtitleColor="text-purple-100"
        // Secondary button (Download Specs) commented out for cleaner interface
        // secondaryButtonText="Download Specs"
      />

      {/* System Specifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              {`${systemSpecs.size} System Specifications`}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium three-phase specifications for maximum residential performance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-purple-600 mb-2">{systemSpecs.panels}</div>
              <div className="text-gray-600">Solar Panels</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-purple-600 mb-2">{systemSpecs.inverter}</div>
              <div className="text-gray-600">Inverter</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-purple-600 mb-2">{systemSpecs.dailyGeneration}</div>
              <div className="text-gray-600">Daily Generation</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center card-hover-subtle">
              <div className="text-2xl font-bold text-purple-600 mb-2">{systemSpecs.roofSpace}</div>
              <div className="text-gray-600">Roof Space Required</div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included & Suitable For */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* What's Included */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
              <ul className="space-y-4">
                {included.map((item: string, index: number) => (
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
                {suitableFor.map((item: string, index: number) => (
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

      {/* Performance & Savings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Performance & Savings
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium performance data and savings projections for your 10.5kW system
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-purple-600 mb-2">{systemSpecs.annualGeneration}</div>
              <div className="text-lg text-gray-600 mb-4">Annual Generation</div>
              <p className="text-gray-500">Based on optimal conditions and location</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-purple-600 mb-2">{systemSpecs.savings}</div>
              <div className="text-lg text-gray-600 mb-4">Annual Savings</div>
              <p className="text-gray-500">Typical savings on electricity bills</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-white shadow-lg box-hover">
              <div className="text-4xl font-bold text-purple-600 mb-2">{systemSpecs.payback}</div>
              <div className="text-lg text-gray-600 mb-4">Payback Period</div>
              <p className="text-gray-500">Time to recover your investment</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            {`Ready for Your ${systemSpecs.size} Solar System?`}
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Experience premium three-phase solar performance for your large home
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={openQuoteModal}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              {`Get Your ${systemSpecs.size} Quote`}
            </button>
            {/* Future Update: Compare Systems functionality */}
            {/* <button className="border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Compare Systems
            </button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolarSystem105kW;
