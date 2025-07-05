import React, { useEffect, useRef, useState } from "react";
import { IMAGES } from "../constants/images";
import Icon from "./Icon";

const servicesData = [
  {
    title: "Residential Solar",
    description: "Complete solar solutions for homes starting at $5,999",
    icon: "home",
    image: IMAGES.services.residential,
    features: [
      "Custom system design",
      "Premium panel options",
      "25-year warranty",
      "Monitoring app",
    ],
  },
  {
    title: "Commercial Solar Solutions",
    description: "Large-scale solar systems that lower business energy costs.",
    icon: "building",
    image: IMAGES.services.commercial,
    features: [
      "Energy audit",
      "ROI analysis",
      "Scalable systems",
      "Tax incentive guidance",
    ],
  },
  {
    title: "Solar Maintenance & Repair",
    description: "Maintain peak solar performance with our expert services.",
    icon: "maintenance",
    image: IMAGES.services.maintenance,
    features: [
      "Regular inspections",
      "Performance monitoring",
      "Cleaning services",
      "Component replacement",
    ],
  },
  {
    title: "Energy Storage Solutions",
    description: "Store excess energy and power your home during outages.",
    icon: "battery",
    image: IMAGES.services.storage,
    features: [
      "Battery installation",
      "Backup power setup",
      "Smart energy management",
      "Grid independence",
    ],
  },
];



const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = servicesData.map((service) => ({
    ...service,
    icon: <Icon name={service.icon as string} size={24} className="text-white w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-6 md:h-6 lg:w-8 lg:h-8" />
  }));

  return (
    <section id="services" ref={sectionRef} className="py-12 xs:py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-2 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-10 sm:mb-12 lg:mb-16 px-2 xs:px-4">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-gray-900 mb-3 xs:mb-4 sm:mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-base lg:text-lg xl:text-xl text-gray-600 max-w-3xl mx-auto px-2 xs:px-4">
            Comprehensive solar solutions from consultation to installation and ongoing maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-20 px-2 xs:px-0">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group cursor-pointer hover:cursor-pointer ${
                isVisible ? "animate-slide-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => setActiveService(index)}
            >
              <div
                className={`relative overflow-hidden rounded-xl xs:rounded-2xl transition-all duration-500 hover:scale-105 hover:cursor-pointer ${
                  activeService === index
                    ? "ring-2 xs:ring-4 ring-primary-500 shadow-xl xs:shadow-2xl"
                    : "shadow-md xs:shadow-lg hover:shadow-lg xs:hover:shadow-xl"
                }`}
              >
                <div className="relative w-full h-64 xs:h-72 sm:h-64 md:h-72 lg:h-80 xl:h-72">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 cursor-pointer"
                    style={{
                      minHeight: '100%',
                      minWidth: '100%',
                    }}
                  />
                  <div className="absolute inset-0 bg-black/50 z-10"></div>
                </div>

                <div className="absolute inset-0 p-3 xs:p-4 sm:p-5 md:p-4 lg:p-5 xl:p-6 flex flex-col justify-end text-white z-20 cursor-pointer">
                  <div className="flex items-start mb-2 xs:mb-2 sm:mb-3 flex-col">
                    <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-solar-gradient rounded-full flex items-center justify-center mb-2 xs:mb-3 flex-shrink-0 p-2 xs:p-3 sm:p-4 md:p-3 lg:p-4">
                      <div className="w-full h-full flex items-center justify-center text-white">
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-xs xs:text-sm sm:text-base md:text-sm lg:text-base xl:text-lg font-bold leading-tight break-words w-full">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-gray-200 mb-2 xs:mb-3 sm:mb-4 text-xs xs:text-sm sm:text-base md:text-sm lg:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-1 xs:space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-xs xs:text-xs sm:text-sm md:text-xs lg:text-sm"
                      >
                        <Icon
                          name="check"
                          size={14}
                          className="text-primary-400 mr-1 xs:mr-2 flex-shrink-0 w-3 h-3 xs:w-4 xs:h-4"
                        />
                        <span className="leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
