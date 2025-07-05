import React, { createContext, useContext, useState, useEffect } from 'react';
import { IMAGES } from '../constants/images';
import { API_ENDPOINTS } from '../config/api';

interface Ad {
  _id: string;
  name: string;
  image: string;
  uploadedAt: string;
  updatedAt: string;
}

interface AdsContextType {
  adImage: string;
  isLoading: boolean;
  error: string | null;
  refreshAd: () => Promise<void>;
}

const AdsContext = createContext<AdsContextType | undefined>(undefined);

export const useAds = () => {
  const context = useContext(AdsContext);
  if (context === undefined) {
    throw new Error('useAds must be used within an AdsProvider');
  }
  return context;
};

interface AdsProviderProps {
  children: React.ReactNode;
}

export const AdsProvider: React.FC<AdsProviderProps> = ({ children }) => {
  const [adImage, setAdImage] = useState<string>(IMAGES.offer.main); // Default fallback
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAd = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch(API_ENDPOINTS.ADS);
      
      if (response.ok) {
        const ad: Ad | null = await response.json();
        
        if (ad && ad.image) {
          // Use the ad image from database
          setAdImage(ad.image);
        } else {
          // No ad in database, use default image
          setAdImage(IMAGES.offer.main);
        }
      } else {
        // API error, use default image
        console.warn('Failed to fetch ad from API, using default image');
        setAdImage(IMAGES.offer.main);
        setError('Failed to fetch ad');
      }
    } catch (err) {
      // Network error, use default image
      console.warn('Network error fetching ad, using default image:', err);
      setAdImage(IMAGES.offer.main);
      setError('Network error');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshAd = async () => {
    await fetchAd();
  };

  // Fetch ad on component mount
  useEffect(() => {
    fetchAd();
  }, []);

  const value: AdsContextType = {
    adImage,
    isLoading,
    error,
    refreshAd,
  };

  return (
    <AdsContext.Provider value={value}>
      {children}
    </AdsContext.Provider>
  );
};
