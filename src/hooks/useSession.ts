import { useState, useEffect, useCallback } from 'react';
import { API_ENDPOINTS } from '../config/api';

interface SessionData {
  isAuthenticated: boolean;
  sessionExpiry: string | null;
  remainingTime: number; // in seconds
}

export const useSession = () => {
  const [session, setSession] = useState<SessionData>({
    isAuthenticated: false,
    sessionExpiry: null,
    remainingTime: 0
  });

  const [isLoading, setIsLoading] = useState(true);

  // Check if session exists in localStorage on mount
  useEffect(() => {
    const storedSession = localStorage.getItem('adminSession');
    if (storedSession) {
      try {
        const sessionData = JSON.parse(storedSession);
        const now = new Date();
        const expiry = new Date(sessionData.sessionExpiry);
        
        if (now < expiry) {
          // Session is still valid
          setSession({
            isAuthenticated: true,
            sessionExpiry: sessionData.sessionExpiry,
            remainingTime: Math.floor((expiry.getTime() - now.getTime()) / 1000)
          });
        } else {
          // Session expired, clear it
          localStorage.removeItem('adminSession');
          setSession({
            isAuthenticated: false,
            sessionExpiry: null,
            remainingTime: 0
          });
        }
      } catch (error) {
        console.error('Error parsing session data:', error);
        localStorage.removeItem('adminSession');
      }
    }
    setIsLoading(false);
  }, []);

  // Update remaining time every second
  useEffect(() => {
    if (!session.isAuthenticated || !session.sessionExpiry) return;

    const interval = setInterval(() => {
      const now = new Date();
      const expiry = new Date(session.sessionExpiry!);
      const remaining = Math.floor((expiry.getTime() - now.getTime()) / 1000);
      
      if (remaining <= 0) {
        // Session expired
        logout();
      } else {
        setSession(prev => ({
          ...prev,
          remainingTime: remaining
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [session.isAuthenticated, session.sessionExpiry]);

  const login = useCallback((sessionExpiry: string) => {
    const sessionData = { sessionExpiry };
    localStorage.setItem('adminSession', JSON.stringify(sessionData));
    
    const now = new Date();
    const expiry = new Date(sessionExpiry);
    
    setSession({
      isAuthenticated: true,
      sessionExpiry,
      remainingTime: Math.floor((expiry.getTime() - now.getTime()) / 1000)
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('adminSession');
    setSession({
      isAuthenticated: false,
      sessionExpiry: null,
      remainingTime: 0
    });
  }, []);

  const validateSession = useCallback(async () => {
    if (!session.sessionExpiry) return false;

    try {
      const response = await fetch(API_ENDPOINTS.USER.VALIDATE_SESSION, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionExpiry: session.sessionExpiry
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setSession(prev => ({
          ...prev,
          remainingTime: result.remainingTime
        }));
        return true;
      } else {
        logout();
        return false;
      }
    } catch (error) {
      console.error('Session validation error:', error);
      logout();
      return false;
    }
  }, [session.sessionExpiry, logout]);

  const extendSession = useCallback(() => {
    // Extend session by another 60 minutes
    const newExpiry = new Date(Date.now() + 60 * 60 * 1000);
    login(newExpiry.toISOString());
  }, [login]);

  const formatRemainingTime = useCallback((seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }, []);

  return {
    isAuthenticated: session.isAuthenticated,
    remainingTime: session.remainingTime,
    formattedRemainingTime: formatRemainingTime(session.remainingTime),
    isLoading,
    login,
    logout,
    validateSession,
    extendSession
  };
};
