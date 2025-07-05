// ============================================================================
// KP SOLAR - IMAGE CONSTANTS
// ============================================================================
// Centralized image management for the KP Solar website
// All images are imported and validated to ensure they exist
// ============================================================================

// Company Assets
import kpSolarLogo from '../assets/KP-solar-logo.png';
import kpSolarLogo2 from '../assets/KP-solar-logo2.png';

// Hero Section Images
import heroSlide1 from '../assets/hero-solar-panels-1.jpg';
import heroSlide2 from '../assets/hero-solar-panels-2.jpg';
import heroSlide3 from '../assets/hero-solar-panels-3.jpg';

// New Background Images for Pages
import solarPanelsGreenField from '../assets/solar-panels-green-field.jpg';
import solarPanelBlueSky from '../assets/solar-panel-blue-sky.jpg';
import blueSolarPanels from '../assets/blue-solar-panels.jpg';
import solarInstallationRoof from '../assets/solar-installation-roof.jpg';
import houseSolarPanels from '../assets/house-solar-panels.jpg';
import commercialSolarFarm from '../assets/commercial-solar-farm.jpg';
import downloadImage from '../assets/download.jfif';

// About Section Images
import aboutTeam from '../assets/about-team.jpg';

// Offer Images
import offerImage from '../assets/offer.jpeg';

// Service Images
import serviceResidential from '../assets/residential-solar-rooftop.jpg';
import serviceCommercial from '../assets/service-commercial.jpg';
import serviceMaintenance from '../assets/service-maintenance.jpg';
import serviceStorage from '../assets/service-storage.jpg';
import installingImage from '../assets/iinstalling solar.webp';

// Product Images
import productMonoPanels from '../assets/product-mono-panels.jpg';
import productPolyPanels from '../assets/product-poly-panels.jpg';
import productBifacialPanels from '../assets/product-bifacial-panels.jpg';
import productInverters from '../assets/product-inverters.jpg';
import productBatteries from '../assets/product-batteries.jpg';

// Battery Images
import teslaPowerwall3 from '../assets/Tesla Powerwall 3.png';
import bydBattery from '../assets/BYD-Battery-Box-Premium-HVM-8.3-with-BMU.png.webp';
import enphaseIQBattery from '../assets/IQBattery5P_Hero_LED_off_US_AU-min.avif';
import smileHiBattery from '../assets/SMILE-Hi10-mit-1-SMILE-Hi5_10-BAT-7-1.png';
import sungrowSBR from '../assets/sungrow-sbr-battery-module-sbr192_19.2kw-1_1-800x800.png';
import invinityBatteries from '../assets/Invinity batteries.jpg';
import homeBattery55 from '../assets/home-battery-55.webp';

// Professional Icons from Flaticon
// Service Icons
import homeIcon from '../assets/icons/house.png';
import buildingIcon from '../assets/icons/building.png';
import batteryIcon from '../assets/icons/battery.png';
import maintenanceIcon from '../assets/icons/maintenance.png';

// Feature Icons
import moneyIcon from '../assets/icons/money.png';
import ecoIcon from '../assets/icons/eco.png';
import shieldIcon from '../assets/icons/shield.png';
import energyIcon from '../assets/icons/energy.png';
import phoneIcon from '../assets/icons/phone.png';
import clockIcon from '../assets/icons/clock.png';

// UI Icons
// Note: Close icon now uses SVG from Icon component instead of PNG

// ============================================================================
// EXPORTED IMAGE CONSTANTS
// ============================================================================
export const IMAGES = {
  // Company Branding
  logo: {
    primary: kpSolarLogo,
    secondary: kpSolarLogo2,
  },

  // Hero Section Images
  hero: {
    slide1: heroSlide1,
    slide2: heroSlide2,
    slide3: heroSlide3,
  },

  // Page Background Images
  backgrounds: {
    solarGreenField: solarPanelsGreenField,
    solarBlueSky: solarPanelBlueSky,
    bluePanels: blueSolarPanels,
    roofInstallation: solarInstallationRoof,
    housePanels: houseSolarPanels,
    commercialFarm: commercialSolarFarm,
    download: downloadImage,
  },

  // About Section Images
  about: {
    team: aboutTeam,
  },

  // Offer Images
  offer: {
    main: offerImage,
  },

  // Services Section Images
  services: {
    residential: serviceResidential,
    commercial: serviceCommercial,
    maintenance: serviceMaintenance,
    storage: serviceStorage,
    installing: installingImage,
  },

  // Products Section Images
  products: {
    monoPanels: productMonoPanels,
    polyPanels: productPolyPanels,
    bifacialPanels: productBifacialPanels,
    inverters: productInverters,
    batteries: productBatteries,
  },

  // Battery Images
  batteries: {
    teslaPowerwall3: teslaPowerwall3,
    bydBattery: bydBattery,
    enphaseIQBattery: enphaseIQBattery,
    smileHiBattery: smileHiBattery,
    sungrowSBR: sungrowSBR,
    invinityBatteries: invinityBatteries,
    homeBattery55: homeBattery55,
  },

  // Professional Icons
  icons: {
    // Service Icons
    home: homeIcon,
    building: buildingIcon,
    battery: batteryIcon,
    maintenance: maintenanceIcon,

    // Feature Icons
    money: moneyIcon,
    eco: ecoIcon,
    shield: shieldIcon,
    energy: energyIcon,
    phone: phoneIcon,
    clock: clockIcon,

    // UI Icons
    // Note: close and x icons now use SVG from Icon component
  },

  // Random Person Photos for Reviews (Professional, diverse, high-quality portraits)
  reviewAvatars: {
    // Women
    person1: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Professional woman
    person3: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Young professional woman
    person5: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Mature professional woman
    person7: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Young woman
    person9: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Professional woman
    person11: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Diverse woman

    // Men
    person2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Professional man
    person4: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Young professional man
    person6: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Mature man
    person8: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Professional man
    person10: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Young man
    person12: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face&auto=format&q=80', // Diverse man
  },
} as const;

// ============================================================================
// IMAGE VALIDATION & FALLBACKS
// ============================================================================
export const validateImage = (imagePath: string): string => {
  // In production, you might want to add actual image validation
  return imagePath;
};

// Default fallback images for missing assets
export const FALLBACK_IMAGES = {
  hero: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjU5RTBCIi8+Cjx0ZXh0IHg9IjYwMCIgeT0iMzAwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSI0OCIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+U29sYXIgUGFuZWxzPC90ZXh0Pgo8L3N2Zz4K',
  service: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjM0I4MkY2Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+U2VydmljZTwvdGV4dD4KPC9zdmc+Cg==',
  product: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMTBCOTgxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+UHJvZHVjdDwvdGV4dD4KPC9zdmc+Cg==',
};
