import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import type { ReactNode } from "react";

interface PopupContextType {
  isOfferPopupOpen: boolean;
  closeOfferPopup: () => void;
  openQuoteModal: () => void;
}

const PopupContext = createContext<PopupContextType | undefined>(undefined);

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (context === undefined) {
    throw new Error("usePopup must be used within a PopupProvider");
  }
  return context;
};

interface PopupProviderProps {
  children: ReactNode;
}

// Default popup settings
const defaultPopupSettings = {
  enabled: true,
  initialDelay: 3000, // 3 seconds after site load
  recurringInterval: 60000, // 1 minute (60 seconds)
  autoCloseDelay: 2000 // Auto-close popup after 2 seconds
};

export const PopupProvider: React.FC<PopupProviderProps> = ({ children }) => {
  const [isOfferPopupOpen, setIsOfferPopupOpen] = useState(false);

  // Use refs for timers to avoid stale closures
  const initialTimerRef = useRef<number | null>(null);
  const recurringTimerRef = useRef<number | null>(null);
  const autoCloseTimerRef = useRef<number | null>(null);

  // Clear all timers
  const clearTimers = useCallback(() => {
    if (initialTimerRef.current) {
      clearTimeout(initialTimerRef.current);
      initialTimerRef.current = null;
    }
    if (recurringTimerRef.current) {
      clearInterval(recurringTimerRef.current);
      recurringTimerRef.current = null;
    }
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    }
  }, []);

  // Close popup function
  const closeOfferPopup = useCallback(() => {
    setIsOfferPopupOpen(false);

    // Clear auto-close timer if user manually closes
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    }
  }, []);

  // Function to open the quote modal
  const openQuoteModal = useCallback(() => {
    setIsOfferPopupOpen(false);
    console.log("Quote modal opened!");
  }, []);

  // Auto-close popup effect
  useEffect(() => {
    if (isOfferPopupOpen && window.location.pathname !== '/admin') {
      const autoCloseTimer = setTimeout(() => {
        setIsOfferPopupOpen(false);
      }, defaultPopupSettings.autoCloseDelay);

      return () => {
        clearTimeout(autoCloseTimer);
      };
    }
  }, [isOfferPopupOpen]);

  // Initialize popup system on mount
  useEffect(() => {
    if (!defaultPopupSettings.enabled) return;

    // Don't show popups on admin page
    if (window.location.pathname === '/admin') return;

    // Set initial timer
    initialTimerRef.current = setTimeout(() => {
      setIsOfferPopupOpen(true);

      // Set recurring timer after initial popup
      recurringTimerRef.current = setInterval(() => {
        setIsOfferPopupOpen(true);
      }, defaultPopupSettings.recurringInterval);
    }, defaultPopupSettings.initialDelay);

    // Cleanup on unmount
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const value: PopupContextType = {
    isOfferPopupOpen,
    closeOfferPopup,
    openQuoteModal,
  };

  return (
    <PopupContext.Provider value={value}>{children}</PopupContext.Provider>
  );
};
