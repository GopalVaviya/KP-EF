import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useQuote } from "../contexts/QuoteContext";
import { IMAGES } from "../constants/images";

interface NavItem {
  name: string;
  href: string;
  submenu?: NavItem[];
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const { openQuoteModal } = useQuote();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "Residential Solar",
      href: "/residential-solar",
      submenu: [
        { name: "6.6kW System", href: "/solar-system/6.6kw-system" },
        { name: "7.9kW System", href: "/solar-system/7.9kw-system" },
        { name: "10.5kW System", href: "/solar-system/10.5kw-system" },
        { name: "13.2kW System", href: "/solar-system/13.2kw-system" },
      ]
    },
    { name: "Commercial Solar", href: "/commercial-solar" },
    { name: "Solar Battery", href: "/solar-battery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      {/* Navigation content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={IMAGES.logo.primary}
              alt="KP Solar Logo"
              className={`transition-all duration-300 object-contain ${
                isScrolled ? "max-h-14" : "max-h-20"
              } w-auto`}
            />
          </Link>

          {/* Desktop Navigation - Only show on large screens */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href ||
                (item.href === '/' && location.pathname === '/') ||
                (item.submenu && item.submenu.some(subItem => location.pathname === subItem.href));

              if (item.submenu) {
                return (
                  <div
                    key={item.href}
                    className="relative group"
                    onMouseEnter={() => setActiveSubmenu(item.name)}
                    onMouseLeave={() => setActiveSubmenu(null)}
                  >
                    <Link
                      to={item.href}
                      onClick={() => {
                        setActiveSubmenu(null);
                        setTimeout(() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }, 100);
                      }}
                      className={`text-base font-medium transition-colors duration-300 cursor-pointer flex items-center ${
                        isActive
                          ? (isScrolled ? "text-primary-600" : "text-primary-300")
                          : (isScrolled
                            ? "text-gray-700 hover:text-primary-600"
                            : "text-white hover:text-primary-300")
                      }`}
                    >
                      {item.name}
                      <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </Link>

                    {/* Submenu */}
                    <div className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg transition-all duration-300 z-50 ${
                      activeSubmenu === item.name ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}>
                      <div className="py-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            to={subItem.href}
                            onClick={() => {
                              setActiveSubmenu(null);
                              setTimeout(() => {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }, 100);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors duration-200"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => {
                    setIsOpen(false);
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                  className={`text-base font-medium transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? (isScrolled ? "text-primary-600" : "text-primary-300")
                      : (isScrolled
                        ? "text-gray-700 hover:text-primary-600"
                        : "text-white hover:text-primary-300")
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <button
              onClick={openQuoteModal}
              className="hidden lg:block bg-solar-gradient text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Quote
            </button>

            {/* Mobile/Tablet Menu Button - Show on medium and smaller screens */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-300 focus:outline-none ${
                isScrolled
                  ? "text-gray-700 hover:text-primary-600 hover:bg-gray-100"
                  : "text-white hover:text-primary-300 hover:bg-white/10"
              }`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href ||
                (item.href === '/' && location.pathname === '/') ||
                (item.submenu && item.submenu.some(subItem => location.pathname === subItem.href));

              if (item.submenu) {
                return (
                  <div key={item.href} className="space-y-1">
                    <Link
                      to={item.href}
                      className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? "text-primary-600 bg-primary-50"
                          : "text-gray-700 hover:text-primary-600 hover:bg-gray-50"
                      }`}
                      onClick={() => {
                        setIsOpen(false);
                        setTimeout(() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }, 100);
                      }}
                    >
                      {item.name}
                    </Link>
                    <div className="ml-4 space-y-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.href}
                          to={subItem.href}
                          className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                          onClick={() => {
                            setIsOpen(false);
                            setTimeout(() => {
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }, 100);
                          }}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-700 hover:text-primary-600 hover:bg-gray-50"
                  }`}
                  onClick={() => {
                    setIsOpen(false);
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  {item.name}
                </Link>
              );
            })}
            <button
              onClick={() => {
                openQuoteModal();
                setIsOpen(false);
              }}
              className="w-full mt-3 bg-solar-gradient text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-lg"
            >
              Get Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
