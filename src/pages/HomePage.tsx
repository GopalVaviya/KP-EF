import React, { lazy, Suspense } from "react";
import Hero from "../components/Hero";
import LazySection from "../components/LazySection";
import AnimatedSection from "../components/AnimatedSection";
import { IMAGES } from "../constants/images";
import { useQuote } from "../contexts/QuoteContext";
import { useAds } from "../contexts/AdsContext";

// Lazy load components for better performance
const About = lazy(() => import("../components/About"));
const Services = lazy(() => import("../components/Services"));
const Products = lazy(() => import("../components/Products"));
const Contact = lazy(() => import("../components/Contact"));

const LoadingFallback: React.FC = () => (
  <div className="py-20 flex justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
  </div>
);

const HomePage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const { adImage } = useAds();

  // Default promotion data
  const defaultPromotions = {
    current: {
      title: "Exclusive Solar Deal!",
      description: "Don't miss out on our special solar installation package. Get premium solar panels, professional installation, and extended warranty at an unbeatable price.",
      discount: "LIMITED TIME OFFER"
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <div className="relative">
        <Hero />
      </div>

      {/* Lazy Loaded About Section */}
      <LazySection>
        <AnimatedSection animation="animate-fade-in-up-subtle" delay={100}>
          <Suspense fallback={<LoadingFallback />}>
            <About />
          </Suspense>
        </AnimatedSection>
      </LazySection>

      {/* Lazy Loaded Services Section */}
      <LazySection>
        <AnimatedSection animation="animate-fade-in-up-subtle" delay={150}>
          <Suspense fallback={<LoadingFallback />}>
            <Services />
          </Suspense>
        </AnimatedSection>
      </LazySection>

      {/* Special Offer Section */}
      <AnimatedSection animation="animate-fade-in-up-subtle" delay={175}>
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-yellow-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold inline-block mb-4 sm:mb-6">
                  🌟 {defaultPromotions.current.discount}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                  {defaultPromotions.current.title}
                </h2>
                <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  {defaultPromotions.current.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    onClick={openQuoteModal}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-8 sm:px-8 py-4 sm:py-4 rounded-lg font-semibold text-lg sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl min-h-[56px] flex items-center justify-center"
                  >
                    Get This Offer Now
                  </button>
                  <div className="flex items-center justify-center sm:justify-start text-gray-600">
                    <span className="text-xs sm:text-sm text-center sm:text-left">⏰ Limited time • 📞 Free consultation</span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative transform hover:scale-105 transition-transform duration-300">
                  <img
                    src={adImage || IMAGES.offer.main}
                    alt="Special Solar Offer"
                    className="rounded-xl shadow-2xl w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/20 to-transparent rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Lazy Loaded Products Section */}
      <LazySection>
        <AnimatedSection animation="animate-fade-in-up-subtle" delay={200}>
          <Suspense fallback={<LoadingFallback />}>
            <Products />
          </Suspense>
        </AnimatedSection>
      </LazySection>

      {/* Lazy Loaded Contact Section */}
      <LazySection>
        <AnimatedSection animation="animate-fade-in-up-subtle" delay={250}>
          <Suspense fallback={<LoadingFallback />}>
            <Contact />
          </Suspense>
        </AnimatedSection>
      </LazySection>
    </div>
  );
};

export default HomePage;