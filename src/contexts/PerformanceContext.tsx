import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { usePerformanceMonitor, getQualitySettings } from '../utils/performanceMonitor';

interface QualitySettings {
  animationDuration: number;
  imageQuality: 'low' | 'medium' | 'high';
  enableParallax: boolean;
  enableComplexAnimations: boolean;
  maxParticles: number;
}

interface PerformanceContextType {
  qualitySettings: QualitySettings;
  isLowPerformance: boolean;
  fps: number;
  adaptiveClassName: string;
}

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

interface PerformanceProviderProps {
  children: ReactNode;
}

export const PerformanceProvider: React.FC<PerformanceProviderProps> = ({ children }) => {
  const metrics = usePerformanceMonitor();
  const [qualitySettings, setQualitySettings] = useState<QualitySettings>({
    animationDuration: 0.6,
    imageQuality: 'high',
    enableParallax: true,
    enableComplexAnimations: true,
    maxParticles: 50
  });

  useEffect(() => {
    const newSettings = getQualitySettings(metrics);
    setQualitySettings(newSettings);
  }, [metrics.isLowPerformance]);

  const adaptiveClassName = metrics.isLowPerformance ? 'performance-optimized' : 'performance-normal';

  const value: PerformanceContextType = {
    qualitySettings,
    isLowPerformance: metrics.isLowPerformance,
    fps: metrics.fps,
    adaptiveClassName
  };

  return (
    <PerformanceContext.Provider value={value}>
      <div className={adaptiveClassName}>
        {children}
      </div>
    </PerformanceContext.Provider>
  );
};

export const usePerformance = (): PerformanceContextType => {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformance must be used within a PerformanceProvider');
  }
  return context;
};
