// ============================================================================
// KP SOLAR - RESPONSIVE UTILITIES
// ============================================================================
// Utilities for responsive design and device detection
// ============================================================================

export type BreakpointKey = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type DeviceType = 'mobile' | 'tablet' | 'desktop';
export type Orientation = 'portrait' | 'landscape';

// Breakpoint definitions (matching Tailwind CSS)
export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// Device type detection
export const getDeviceType = (width: number): DeviceType => {
  if (width < BREAKPOINTS.md) return 'mobile';
  if (width < BREAKPOINTS.lg) return 'tablet';
  return 'desktop';
};

// Current breakpoint detection
export const getCurrentBreakpoint = (width: number): BreakpointKey => {
  if (width >= BREAKPOINTS['2xl']) return '2xl';
  if (width >= BREAKPOINTS.xl) return 'xl';
  if (width >= BREAKPOINTS.lg) return 'lg';
  if (width >= BREAKPOINTS.md) return 'md';
  if (width >= BREAKPOINTS.sm) return 'sm';
  return 'xs';
};

// Orientation detection
export const getOrientation = (width: number, height: number): Orientation => {
  return width > height ? 'landscape' : 'portrait';
};

// Media query helpers
export const createMediaQuery = (breakpoint: BreakpointKey, type: 'min' | 'max' = 'min'): string => {
  const width = BREAKPOINTS[breakpoint];
  return `(${type}-width: ${width}px)`;
};

// Check if current viewport matches breakpoint
export const matchesBreakpoint = (breakpoint: BreakpointKey, type: 'min' | 'max' = 'min'): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(createMediaQuery(breakpoint, type)).matches;
};

// Responsive value selector
export const getResponsiveValue = <T>(
  values: Partial<Record<BreakpointKey, T>>,
  currentBreakpoint: BreakpointKey,
  fallback: T
): T => {
  if (values[currentBreakpoint] !== undefined) {
    return values[currentBreakpoint]!;
  }

  const breakpointOrder: BreakpointKey[] = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'];
  const currentIndex = breakpointOrder.indexOf(currentBreakpoint);
  
  for (let i = currentIndex + 1; i < breakpointOrder.length; i++) {
    const bp = breakpointOrder[i];
    if (values[bp] !== undefined) {
      return values[bp]!;
    }
  }

  return fallback;
};

// Responsive class name generator
export const getResponsiveClasses = (
  classes: Partial<Record<BreakpointKey, string>>,
  currentBreakpoint: BreakpointKey
): string => {
  const activeClasses: string[] = [];
  const breakpointOrder: BreakpointKey[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
  const currentIndex = breakpointOrder.indexOf(currentBreakpoint);
  
  for (let i = 0; i <= currentIndex; i++) {
    const bp = breakpointOrder[i];
    if (classes[bp]) {
      activeClasses.push(classes[bp]!);
    }
  }
  
  return activeClasses.join(' ');
};

// Touch device detection
export const isTouchDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// High DPI detection
export const isHighDPI = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.devicePixelRatio > 1;
};

// Viewport dimensions
export const getViewportDimensions = () => {
  if (typeof window === 'undefined') {
    return { width: 1024, height: 768 };
  }
  
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
};

// Safe area insets (for mobile devices with notches)
export const getSafeAreaInsets = () => {
  if (typeof window === 'undefined' || !CSS.supports('padding-top: env(safe-area-inset-top)')) {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }

  const computedStyle = getComputedStyle(document.documentElement);
  
  return {
    top: parseInt(computedStyle.getPropertyValue('--safe-area-inset-top') || '0'),
    right: parseInt(computedStyle.getPropertyValue('--safe-area-inset-right') || '0'),
    bottom: parseInt(computedStyle.getPropertyValue('--safe-area-inset-bottom') || '0'),
    left: parseInt(computedStyle.getPropertyValue('--safe-area-inset-left') || '0'),
  };
};

// ✅ Fixed: Removed unused scaleFactor
export const getResponsiveFontSize = (
  baseSize: number,
  currentBreakpoint: BreakpointKey
): string => {
  const breakpointScales = {
    xs: 0.8,
    sm: 0.9,
    md: 1,
    lg: 1.1,
    xl: 1.2,
    '2xl': 1.3,
  };
  
  const scale = breakpointScales[currentBreakpoint];
  const calculatedSize = baseSize * scale;
  
  return `${calculatedSize}rem`;
};

// Container max-width calculator
export const getContainerMaxWidth = (breakpoint: BreakpointKey): string => {
  const containerWidths = {
    xs: '100%',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  };
  
  return containerWidths[breakpoint];
};

// Grid columns calculator
export const getResponsiveGridCols = (
  currentBreakpoint: BreakpointKey,
  maxCols: number = 4
): number => {
  const gridCols = {
    xs: 1,
    sm: Math.min(2, maxCols),
    md: Math.min(2, maxCols),
    lg: Math.min(3, maxCols),
    xl: Math.min(4, maxCols),
    '2xl': Math.min(4, maxCols),
  };
  
  return gridCols[currentBreakpoint];
};

// Spacing calculator
export const getResponsiveSpacing = (
  baseSpacing: number,
  currentBreakpoint: BreakpointKey
): string => {
  const spacingScales = {
    xs: 0.5,
    sm: 0.75,
    md: 1,
    lg: 1.25,
    xl: 1.5,
    '2xl': 1.75,
  };
  
  const scale = spacingScales[currentBreakpoint];
  const calculatedSpacing = baseSpacing * scale;
  
  return `${calculatedSpacing}rem`;
};

// Image size calculator
export const getResponsiveImageSize = (
  currentBreakpoint: BreakpointKey,
  baseWidth: number,
  baseHeight: number
): { width: string; height: string } => {
  const sizeScales = {
    xs: 0.7,
    sm: 0.8,
    md: 1,
    lg: 1.1,
    xl: 1.2,
    '2xl': 1.3,
  };
  
  const scale = sizeScales[currentBreakpoint];
  
  return {
    width: `${baseWidth * scale}px`,
    height: `${baseHeight * scale}px`,
  };
};

// Performance-optimized resize observer
export const createResizeObserver = (
  callback: (dimensions: { width: number; height: number }) => void,
  debounceMs: number = 100
): ResizeObserver | null => {
  if (typeof window === 'undefined' || !window.ResizeObserver) {
    return null;
  }

  let timeoutId: number;
  
  return new ResizeObserver((entries) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        callback({ width, height });
      }
    }, debounceMs);
  });
};

// CSS custom properties for responsive design
export const setResponsiveCSSProperties = (currentBreakpoint: BreakpointKey) => {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  
  // Set current breakpoint
  root.style.setProperty('--current-breakpoint', currentBreakpoint);
  
  // Set responsive multipliers
  const multipliers = {
    xs: '0.8',
    sm: '0.9',
    md: '1',
    lg: '1.1',
    xl: '1.2',
    '2xl': '1.3',
  };
  
  root.style.setProperty('--responsive-multiplier', multipliers[currentBreakpoint]);
  
  // Set container max-width
  root.style.setProperty('--container-max-width', getContainerMaxWidth(currentBreakpoint));
};
