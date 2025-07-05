import React from 'react';
import { useQuote } from '../contexts/QuoteContext';
import { useImages } from '../contexts/ImageContext';

interface OfferPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const OfferPopup: React.FC<OfferPopupProps> = ({ isOpen, onClose }) => {
  const { openQuoteModal } = useQuote();
  const { offerImage } = useImages();

  const handleGetOffer = () => {
    onClose();
    openQuoteModal();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only close if clicking the backdrop, not the modal content
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] my-2 sm:my-4">
        {/* Offer Image - Full Quality */}
        <div className="relative">
          <img
            src={offerImage}
            alt="Special Solar Offer"
            className="w-full h-auto rounded-t-xl"
          />
        </div>

        {/* Action Buttons Only */}
        <div className="p-3">
          <div className="flex gap-2">
            <button
              onClick={handleGetOffer}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-3 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl min-h-[48px] flex items-center justify-center text-base"
            >
              Get Quote
            </button>
            <button
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[48px] flex items-center justify-center text-base"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferPopup;
