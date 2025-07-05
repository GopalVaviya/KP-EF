import React, { createContext, useContext, useState, useEffect } from 'react';
import { IMAGES } from '../constants/images';
import { useAds } from './AdsContext';

interface ImageContextType {
  offerImage: string;
  updateOfferImage: (newImageUrl: string) => void;
  resetOfferImage: () => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const useImages = () => {
  const context = useContext(ImageContext);
  if (context === undefined) {
    throw new Error('useImages must be used within an ImageProvider');
  }
  return context;
};

interface ImageProviderProps {
  children: React.ReactNode;
}

export const ImageProvider: React.FC<ImageProviderProps> = ({ children }) => {
  const { adImage } = useAds();
  const [offerImage, setOfferImage] = useState<string>(IMAGES.offer.main);

  // Update offer image when ad image changes
  useEffect(() => {
    if (adImage) {
      setOfferImage(adImage);
    }
  }, [adImage]);

  // Load saved offer image on mount (fallback)
  useEffect(() => {
    const savedOfferImage = localStorage.getItem('offerImage');
    if (savedOfferImage && !adImage) {
      setOfferImage(savedOfferImage);
    }
  }, [adImage]);

  const updateOfferImage = (newImageUrl: string) => {
    setOfferImage(newImageUrl);
    localStorage.setItem('offerImage', newImageUrl);
    localStorage.setItem('offerImageLastUpdated', new Date().toLocaleString());
  };

  const resetOfferImage = () => {
    setOfferImage(IMAGES.offer.main);
    localStorage.removeItem('offerImage');
    localStorage.removeItem('offerImageLastUpdated');
  };

  const value: ImageContextType = {
    offerImage,
    updateOfferImage,
    resetOfferImage,
  };

  return (
    <ImageContext.Provider value={value}>
      {children}
    </ImageContext.Provider>
  );
};
