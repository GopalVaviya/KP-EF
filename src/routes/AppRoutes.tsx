import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import HomePage from "../pages/HomePage";
import ResidentialSolarPage from "../pages/ResidentialSolarPage";
import CommercialSolarPage from "../pages/CommercialSolarPage";
import SolarBatteryPage from "../pages/SolarBatteryPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";

// Solar System Pages
import SolarSystem66kW from "../pages/systems/SolarSystem66kW";
import SolarSystem79kW from "../pages/systems/SolarSystem79kW";
import SolarSystem105kW from "../pages/systems/SolarSystem105kW";
import SolarSystem132kW from "../pages/systems/SolarSystem132kW";

// Admin Page
import AdminPage from "../pages/AdminPage";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/residential-solar" element={<ResidentialSolarPage />} />
      <Route path="/commercial-solar" element={<CommercialSolarPage />} />
      <Route path="/solar-battery" element={<SolarBatteryPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Solar System Pages */}
      <Route path="/solar-system/6.6kw-system" element={<SolarSystem66kW />} />
      <Route path="/solar-system/7.9kw-system" element={<SolarSystem79kW />} />
      <Route path="/solar-system/10.5kw-system" element={<SolarSystem105kW />} />
      <Route path="/solar-system/13.2kw-system" element={<SolarSystem132kW />} />

      {/* Admin Page */}
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
};

export default AppRoutes;
