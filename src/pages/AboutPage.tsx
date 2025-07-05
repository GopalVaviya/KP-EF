import React, { useEffect } from "react";
import { IMAGES } from "../constants/images";
import Icon from "../components/Icon";
import AnimatedSection from "../components/AnimatedSection";
import PageHero from "../components/PageHero";

const useParallaxEffect = () => {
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
};

const AboutPage: React.FC = () => {
  useParallaxEffect();

  const values = [
    {
      title: "Quality First",
      description: "We use only premium solar panels and components",
      icon: "shield"
    },
    {
      title: "Customer Focus",
      description: "Your satisfaction is our top priority",
      icon: "support"
    },
    {
      title: "Innovation",
      description: "Latest technology for maximum efficiency",
      icon: "lightning"
    },
    {
      title: "Sustainability",
      description: "Committed to a cleaner, greener future",
      icon: "leaf"
    }
  ];

  const certifications = [
    {
      name: "Clean Energy Council",
      description: "Accredited Solar Installer",
      icon: "certificate"
    },
    {
      name: "Australian Standards",
      description: "AS/NZS 5033:2021 Compliant",
      icon: "check"
    },
    {
      name: "Electrical License",
      description: "Licensed Electrical Contractor",
      icon: "lightning"
    }
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="About KP Solar"
        subtitle="Leading the solar revolution with premium installations, exceptional service, and innovative energy solutions for homes and businesses across the region."
        backgroundImage={IMAGES.backgrounds.solarGreenField}
        gradientFrom="from-blue-900/80"
        gradientTo="to-blue-700/40"
        primaryButtonText="Get Your Quote"
      />

      <AnimatedSection animation="animate-fade-in-up" delay={200}>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative animate-fade-in-left lg:order-1">
                <div className="relative transform hover:scale-105 transition-transform duration-300">
                  <img
                    src={IMAGES.hero.slide2}
                    alt="Solar Installation"
                    className="rounded-lg shadow-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent rounded-lg"></div>
                </div>
              </div>
              <div className="animate-fade-in-right lg:order-2">
                <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Our <span className="text-blue-600">Story</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-600">
                  <p className="animate-fade-in-up animation-delay-200">
                    Founded in 2024, KP Solar began with a simple mission: to make clean, renewable energy accessible to every home and business. What started as a small family business has grown into one of the region's most trusted solar installation companies.
                  </p>
                  <p className="animate-fade-in-up animation-delay-300">
                    Over the years, we've installed more than 2MW of solar capacity, helping couple of families and businesses reduce their energy costs while contributing to a sustainable future. Our commitment to quality, innovation, and customer satisfaction has made us the preferred choice for solar solutions.
                  </p>
                  <p className="animate-fade-in-up animation-delay-400">
                    Today, we continue to lead the industry with cutting-edge technology, premium products, and unmatched service. From residential rooftops to large commercial installations, we're powering the future with clean energy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection animation="animate-fade-in-up" delay={400}>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">
                Our <span className="text-blue-600">Values</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const animationClass = index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right';
                return (
                  <div key={index} className={`text-center ${animationClass} animation-delay-${index * 50} hover:transform hover:scale-105 transition-all duration-300 cursor-pointer`}>
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                      <Icon
                        name={value.icon}
                        size={40}
                        className="text-white"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection animation="animate-fade-in-up" delay={500}>
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">
                Certifications & <span className="text-yellow-500">Partnerships</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Industry recognition and trusted partnerships
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-${index * 100}">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                    <Icon
                      name={cert.icon}
                      size={32}
                      className="text-white"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{cert.name}</h3>
                  <p className="text-gray-600">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default AboutPage;
