// ============================================================================
// KP SOLAR - RESPONSIVE HOOK
// ============================================================================
// React hook for responsive design and device detection
// ============================================================================

import { useState, useEffect, useCallback } from 'react';
import {
  getCurrentBreakpoint,
  getDeviceType,
  getOrientation,
  getViewportDimensions,
  isTouchDevice,
  isHighDPI,
  setResponsiveCSSProperties,
  createResizeObserver,
} from '../utils/responsive';
import type {
  BreakpointKey,
  DeviceType,
  Orientation,
} from '../utils/responsive';

interface ResponsiveState {
  // Viewport dimensions
  width: number;
  height: number;
  
  // Breakpoint information
  breakpoint: BreakpointKey;
  previousBreakpoint: BreakpointKey | null;
  
  // Device information
  deviceType: DeviceType;
  orientation: Orientation;
  isTouch: boolean;
  isHighDPI: boolean;
  
  // Responsive helpers
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isPortrait: boolean;
  isLandscape: boolean;
  
  // Breakpoint checks
  isXs: boolean;
  isSm: boolean;
  isMd: boolean;
  isLg: boolean;
  isXl: boolean;
  is2xl: boolean;
  
  // Minimum breakpoint checks
  isSmUp: boolean;
  isMdUp: boolean;
  isLgUp: boolean;
  isXlUp: boolean;
  is2xlUp: boolean;
  
  // Maximum breakpoint checks
  isSmDown: boolean;
  isMdDown: boolean;
  isLgDown: boolean;
  isXlDown: boolean;
}

export const useResponsive = (): ResponsiveState => {
  const [state, setState] = useState<ResponsiveState>(() => {
    const dimensions = getViewportDimensions();
    const breakpoint = getCurrentBreakpoint(dimensions.width);
    const deviceType = getDeviceType(dimensions.width);
    const orientation = getOrientation(dimensions.width, dimensions.height);
    
    return {
      width: dimensions.width,
      height: dimensions.height,
      breakpoint,
      previousBreakpoint: null,
      deviceType,
      orientation,
      isTouch: isTouchDevice(),
      isHighDPI: isHighDPI(),
      
      // Device type helpers
      isMobile: deviceType === 'mobile',
      isTablet: deviceType === 'tablet',
      isDesktop: deviceType === 'desktop',
      isPortrait: orientation === 'portrait',
      isLandscape: orientation === 'landscape',
      
      // Exact breakpoint checks
      isXs: breakpoint === 'xs',
      isSm: breakpoint === 'sm',
      isMd: breakpoint === 'md',
      isLg: breakpoint === 'lg',
      isXl: breakpoint === 'xl',
      is2xl: breakpoint === '2xl',
      
      // Minimum breakpoint checks
      isSmUp: ['sm', 'md', 'lg', 'xl', '2xl'].includes(breakpoint),
      isMdUp: ['md', 'lg', 'xl', '2xl'].includes(breakpoint),
      isLgUp: ['lg', 'xl', '2xl'].includes(breakpoint),
      isXlUp: ['xl', '2xl'].includes(breakpoint),
      is2xlUp: breakpoint === '2xl',
      
      // Maximum breakpoint checks
      isSmDown: ['xs', 'sm'].includes(breakpoint),
      isMdDown: ['xs', 'sm', 'md'].includes(breakpoint),
      isLgDown: ['xs', 'sm', 'md', 'lg'].includes(breakpoint),
      isXlDown: ['xs', 'sm', 'md', 'lg', 'xl'].includes(breakpoint),
    };
  });

  const updateState = useCallback((dimensions: { width: number; height: number }) => {
    const breakpoint = getCurrentBreakpoint(dimensions.width);
    const deviceType = getDeviceType(dimensions.width);
    const orientation = getOrientation(dimensions.width, dimensions.height);
    
    setState(prevState => {
      const newState: ResponsiveState = {
        width: dimensions.width,
        height: dimensions.height,
        breakpoint,
        previousBreakpoint: prevState.breakpoint !== breakpoint ? prevState.breakpoint : prevState.previousBreakpoint,
        deviceType,
        orientation,
        isTouch: isTouchDevice(),
        isHighDPI: isHighDPI(),
        
        // Device type helpers
        isMobile: deviceType === 'mobile',
        isTablet: deviceType === 'tablet',
        isDesktop: deviceType === 'desktop',
        isPortrait: orientation === 'portrait',
        isLandscape: orientation === 'landscape',
        
        // Exact breakpoint checks
        isXs: breakpoint === 'xs',
        isSm: breakpoint === 'sm',
        isMd: breakpoint === 'md',
        isLg: breakpoint === 'lg',
        isXl: breakpoint === 'xl',
        is2xl: breakpoint === '2xl',
        
        // Minimum breakpoint checks
        isSmUp: ['sm', 'md', 'lg', 'xl', '2xl'].includes(breakpoint),
        isMdUp: ['md', 'lg', 'xl', '2xl'].includes(breakpoint),
        isLgUp: ['lg', 'xl', '2xl'].includes(breakpoint),
        isXlUp: ['xl', '2xl'].includes(breakpoint),
        is2xlUp: breakpoint === '2xl',
        
        // Maximum breakpoint checks
        isSmDown: ['xs', 'sm'].includes(breakpoint),
        isMdDown: ['xs', 'sm', 'md'].includes(breakpoint),
        isLgDown: ['xs', 'sm', 'md', 'lg'].includes(breakpoint),
        isXlDown: ['xs', 'sm', 'md', 'lg', 'xl'].includes(breakpoint),
      };
      
      // Update CSS custom properties when breakpoint changes
      if (newState.breakpoint !== prevState.breakpoint) {
        setResponsiveCSSProperties(newState.breakpoint);
      }
      
      return newState;
    });
  }, []);

  useEffect(() => {
    // Initial setup
    const dimensions = getViewportDimensions();
    updateState(dimensions);

    // Create resize observer for performance
    const resizeObserver = createResizeObserver(updateState, 100);
    
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    } else {
      // Fallback to window resize event
      const handleResize = () => {
        const newDimensions = getViewportDimensions();
        updateState(newDimensions);
      };

      window.addEventListener('resize', handleResize, { passive: true });
      
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [updateState]);

  return state;
};

// Hook for specific breakpoint checks
export const useBreakpoint = (breakpoint: BreakpointKey, type: 'exact' | 'up' | 'down' = 'exact'): boolean => {
  const responsive = useResponsive();
  
  switch (type) {
    case 'exact':
      return responsive.breakpoint === breakpoint;
    case 'up':
      switch (breakpoint) {
        case 'sm': return responsive.isSmUp;
        case 'md': return responsive.isMdUp;
        case 'lg': return responsive.isLgUp;
        case 'xl': return responsive.isXlUp;
        case '2xl': return responsive.is2xlUp;
        default: return true;
      }
    case 'down':
      switch (breakpoint) {
        case 'sm': return responsive.isSmDown;
        case 'md': return responsive.isMdDown;
        case 'lg': return responsive.isLgDown;
        case 'xl': return responsive.isXlDown;
        default: return false;
      }
    default:
      return false;
  }
};

// Hook for device type checks
export const useDeviceType = (): DeviceType => {
  const responsive = useResponsive();
  return responsive.deviceType;
};

// Hook for orientation checks
export const useOrientation = (): Orientation => {
  const responsive = useResponsive();
  return responsive.orientation;
};

// Hook for touch device detection
export const useIsTouch = (): boolean => {
  const responsive = useResponsive();
  return responsive.isTouch;
};

// Hook for high DPI detection
export const useIsHighDPI = (): boolean => {
  const responsive = useResponsive();
  return responsive.isHighDPI;
};

export default useResponsive;
