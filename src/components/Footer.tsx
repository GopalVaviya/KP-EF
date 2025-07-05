import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../constants/images';
import { useQuote } from '../contexts/QuoteContext';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openQuoteModal } = useQuote();

  // Function to scroll to services section
  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Function to handle navigation with scroll to top
  const handleNavigation = (_href: string, action: string) => {
    if (action === 'scrollToTop') {
      // Small delay to ensure navigation completes before scrolling
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else if (action === 'scrollToServices') {
      if (window.location.pathname === '/') {
        scrollToServices();
      } else {
        // Navigate to home first, then scroll to services
        setTimeout(() => {
          scrollToServices();
        }, 300);
      }
    }
  };

  const footerLinks = {
    company: [
      { name: 'Home', href: '/', isRoute: true, action: 'scrollToTop' },
      { name: 'About Us', href: '/about', isRoute: true, action: 'scrollToTop' },
      { name: 'Our Services', href: '/', isRoute: true, action: 'scrollToServices' },
      { name: 'Contact Us', href: '/contact', isRoute: true, action: 'scrollToTop' }
    ],
    services: [
      { name: 'Residential Solar', href: '/residential-solar', isRoute: true, action: 'scrollToTop' },
      { name: 'Commercial Solar', href: '/commercial-solar', isRoute: true, action: 'scrollToTop' },
      { name: 'Solar Battery Storage', href: '/solar-battery', isRoute: true, action: 'scrollToTop' },
      // { name: 'Solar Maintenance', href: '/', isRoute: true, action: 'scrollToServices' },
      { name: 'Free Quote', href: '#', isRoute: false, action: 'openQuote' }
    ],
    solarSystems: [
      { name: '6.6kW Solar System', href: '/solar-system/6.6kw-system', isRoute: true, action: 'scrollToTop' },
      { name: '7.9kW Solar System', href: '/solar-system/7.9kw-system', isRoute: true, action: 'scrollToTop' },
      { name: '10.5kW Solar System', href: '/solar-system/10.5kw-system', isRoute: true, action: 'scrollToTop' },
      { name: '13.2kW Solar System', href: '/solar-system/13.2kw-system', isRoute: true, action: 'scrollToTop' }
    ],
    quickLinks: [
      { name: 'Get Free Quote', href: '#', isRoute: false, action: 'openQuote' },
      { name: 'WhatsApp Us', href: 'https://wa.me/61414090534?text=Hi%20KP%20Solar,%20I\'m%20interested%20in%20solar%20installation.%20Can%20you%20please%20provide%20more%20information?', isRoute: false, action: 'external' },
      { name: 'Call Now', href: 'tel:+61414090534', isRoute: false, action: 'external' },
      { name: 'Email Us', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=info@kpsolarenergy.com&su=Solar%20Installation%20Inquiry&body=Hi%20KP%20Solar,%0A%0AI\'m%20interested%20in%20solar%20installation%20for%20my%20property.%20Could%20you%20please%20provide%20more%20information%20about%20your%20services%20and%20pricing?%0A%0AThank%20you.', isRoute: false, action: 'external' }
    ]
  };

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/162RRq96G1/',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    // {
    //   name: 'Twitter',
    //   href: '#',
    //   icon: (
    //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //       <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    //     </svg>
    //   )
    // },
    // {
    //   name: 'LinkedIn',
    //   href: '#',
    //   icon: (
    //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    //       <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    //     </svg>
    //   )
    // },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/kpsolarenergy?igsh=MWRwOGJ1aWpld2w0eQ==',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];


  return (
    <footer id='footer' className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-secondary-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-accent-300 rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 z-10">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img
                src={IMAGES.logo.primary}
                alt="KP Solar Logo"
                className="h-16 md:h-48 w-auto"
              />
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Leading the solar revolution with innovative technology, expert installation, 
              and unmatched customer service. Powering homes with clean, renewable energy since 2024.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <a
                  href="https://wa.me/61414090534?text=Hi%20KP%20Solar,%20I'm%20interested%20in%20solar%20installation.%20Can%20you%20please%20provide%20more%20information?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  +61 414 090 534
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a
                  href="tel:+61414090534"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  +61 414 090 534
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@kpsolarenergy.com&su=Solar%20Installation%20Inquiry&body=Hi%20KP%20Solar,%0A%0AI'm%20interested%20in%20solar%20installation%20for%20my%20property.%20Could%20you%20please%20provide%20more%20information%20about%20your%20services%20and%20pricing?%0A%0AThank%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  info@kpsolarenergy.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <a
                  href="https://www.google.com/maps/place/26+Winmalee+Dr,+Glen+Waverley+VIC+3150,+Australia/@-37.8967154,145.1572649,18.5z/data=!4m6!3m5!1s0x6ad63fe03aa3f5ef:0xd318655c43d6adb2!8m2!3d-37.8964726!4d145.1576159!16s%2Fg%2F11c1f2__7x?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  26 Winmalee Drive, Glen Waverley, VIC 3150, Australia
                </a>
              </div>
            </div>

            {/* Enhanced Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:bg-gradient-to-br hover:from-primary-500 hover:to-primary-600 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-glow-primary"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:col-span-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    {link.action === 'scrollToServices' ? (
                      <Link
                        to={link.href}
                        onClick={(e) => {
                          if (window.location.pathname === '/') {
                            e.preventDefault();
                            scrollToServices();
                          } else {
                            setTimeout(scrollToServices, 100);
                          }
                        }}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                      >
                        {link.name}
                      </Link>
                    ) : link.action === 'scrollToTop' && link.isRoute ? (
                      <Link
                        to={link.href}
                        onClick={() => handleNavigation(link.href, link.action)}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                      >
                        {link.name}
                      </Link>
                    ) : link.isRoute ? (
                      <Link
                        to={link.href}
                        onClick={() => handleNavigation(link.href, 'scrollToTop')}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    {link.action === 'openQuote' ? (
                      <button
                        onClick={openQuoteModal}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer bg-transparent border-none p-0 text-left"
                      >
                        {link.name}
                      </button>
                    ) : link.action === 'scrollToServices' ? (
                      <Link
                        to={link.href}
                        onClick={(e) => {
                          if (window.location.pathname === '/') {
                            e.preventDefault();
                            scrollToServices();
                          } else {
                            setTimeout(scrollToServices, 100);
                          }
                        }}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                      >
                        {link.name}
                      </Link>
                    ) : link.action === 'scrollToTop' && link.isRoute ? (
                      <Link
                        to={link.href}
                        onClick={() => handleNavigation(link.href, link.action)}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                      >
                        {link.name}
                      </Link>
                    ) : link.isRoute ? (
                      <Link
                        to={link.href}
                        onClick={() => handleNavigation(link.href, 'scrollToTop')}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Solar Systems</h4>
              <ul className="space-y-3">
                {footerLinks.solarSystems.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      onClick={() => handleNavigation(link.href, 'scrollToTop')}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.name}>
                    {link.action === 'openQuote' ? (
                      <button
                        onClick={openQuoteModal}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer bg-transparent border-none p-0 text-left"
                      >
                        {link.name}
                      </button>
                    ) : link.action === 'external' ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Certifications */}
        {/* <div className="border-t border-gray-800 mt-12 pt-8">
          <h4 className="text-lg font-semibold mb-6 text-center">Certifications & Awards</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl mb-2">{cert.logo}</div>
                <p className="text-sm text-gray-400">{cert.name}</p>
              </div>
            ))}
          </div>
        </div> */}
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} KP Solar Energy. All rights reserved.
            </div>

            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <span className="text-gray-400">
                Leading Australia's Solar Revolution Since 2024
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
