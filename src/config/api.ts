// API Configuration
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://kp-be.vercel.app';

export const API_BASE_URL = BACKEND_URL;

// Helper function to build API endpoints
export const buildApiUrl = (endpoint: string): string => {
  // Remove leading slash if present to avoid double slashes
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  return `${API_BASE_URL}/${cleanEndpoint}`;
};

// Common API endpoints
export const API_ENDPOINTS = {
  SOLAR_PACKAGES: buildApiUrl('api/solar-packages'),
  SOLAR_BATTERIES: buildApiUrl('api/solar-batteries'),
  ADS: buildApiUrl('api/ads'),
  CONTACTS: buildApiUrl('api/contacts'),
  USER: {
    LOGIN: buildApiUrl('api/user/login'),
    VALIDATE_SESSION: buildApiUrl('api/user/validate-session'),
    PROFILE: buildApiUrl('api/user/profile'),
    GET_USER: buildApiUrl('api/user'),
    PASSWORD: buildApiUrl('api/user/password'),
  }
}; 