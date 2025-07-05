import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { QuoteProvider, useQuote } from "./contexts/QuoteContext";
import { PopupProvider, usePopup } from "./contexts/PopupContext";
import { ImageProvider } from "./contexts/ImageContext";
import { AdsProvider } from "./contexts/AdsContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuoteModal from "./components/QuoteModal";
import OfferPopup from "./components/OfferPopup";
import ScrollToTop from "./components/ScrollToTop";
import AppRoutes from "./routes/AppRoutes";

const AppContent: React.FC = () => {
  const { isQuoteModalOpen, closeQuoteModal } = useQuote();
  const { isOfferPopupOpen, closeOfferPopup } = usePopup();
  const location = useLocation();
  const isAdminRoute = location.pathname === '/admin';

  return (
    <div className="min-h-screen">
      {!isAdminRoute && <Navbar />}
      <AppRoutes />
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && (
        <>
          <QuoteModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
          <OfferPopup isOpen={isOfferPopupOpen} onClose={closeOfferPopup} />
          <ScrollToTop />
        </>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AdsProvider>
      <ImageProvider>
        <QuoteProvider>
          <PopupProvider>
            <Router>
              <AppContent />
            </Router>
          </PopupProvider>
        </QuoteProvider>
      </ImageProvider>
    </AdsProvider>
  );
};

export default App;
