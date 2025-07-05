import React, { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../constants/images';
import Icon from './Icon';

const stats = {
  experience: 1,
  projectsCompleted: 150,
  happyCustomers: 500,
  customerSavings: 2.5
};

const features = [
  {
    icon: <Icon name="shield" size={32} className="text-white" />,
    title: "Premium Quality",
    description: "Top-tier solar panels with 25-year warranty"
  },
  {
    icon: <Icon name="money" size={32} className="text-white" />,
    title: "Cost Effective",
    description: "Significant savings on electricity bills"
  },
  {
    icon: <Icon name="maintenance" size={32} className="text-white" />,
    title: "Low Maintenance",
    description: "Minimal upkeep required for optimal performance"
  },
  {
    icon: <Icon name="support" size={32} className="text-white" />,
    title: "Expert Support",
    description: "Professional installation and ongoing support"
  }
];

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);



  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-20 bg-gradient-to-br from-blue-50 via-white to-primary-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary-400 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent-400 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-secondary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-primary-300 rounded-full blur-2xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            About <span className="gradient-text">KP Solar</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading the solar revolution with innovative technology, expert installation, 
            and unmatched customer service since 2024.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-20">
          <div className={`space-y-4 lg:space-y-6 ${isVisible ? 'animate-slide-right' : 'opacity-0'}`}>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">
              Powering Homes with Clean Energy Solutions
            </h3>
            <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
              At KP Solar, we believe in a future powered by clean, renewable energy.
              Our mission is to make solar energy accessible and affordable for every homeowner,
              while providing exceptional service and support throughout your solar journey.
            </p>
            <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
              With {stats.experience} year{stats.experience !== 1 ? 's' : ''} of experience in the solar industry, we've helped hundreds
              of families reduce their energy costs and carbon footprint. Our team of certified
              professionals uses only the highest quality equipment and follows industry best practices.
            </p>
          </div>

          <div className={`relative mt-8 lg:mt-0 ${isVisible ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={IMAGES.about.team}
                alt="Solar installation team"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-primary-100"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;


