// Performance optimization utilities

// Debounce function for scroll events
export const debounce = (func: Function, wait: number) => {
  let timeout: number;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = window.setTimeout(later, wait);
  };
};

// Throttle function for high-frequency events
export const throttle = (func: Function, limit: number) => {
  let inThrottle: boolean;
  return function executedFunction(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Intersection Observer for lazy loading animations
export const createIntersectionObserver = (
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
) => {
  const defaultOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };

  return new IntersectionObserver(callback, defaultOptions);
};

// Optimized scroll handler
export const optimizedScrollHandler = (callback: () => void) => {
  let ticking = false;

  const update = () => {
    callback();
    ticking = false;
  };

  const requestTick = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  return requestTick;
};

// Preload images for better performance
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

// Batch DOM updates
export const batchDOMUpdates = (updates: (() => void)[]) => {
  requestAnimationFrame(() => {
    updates.forEach(update => update());
  });
};

// Check if user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Optimize animation based on device capabilities
export const getOptimizedAnimationDuration = (baseDuration: number): number => {
  // Reduce animation duration on lower-end devices
  const isLowEndDevice = navigator.hardwareConcurrency <= 4;
  const prefersReduced = prefersReducedMotion();
  
  if (prefersReduced) return 0;
  if (isLowEndDevice) return baseDuration * 0.7;
  
  return baseDuration;
};

// Memory-efficient event listener management
export class EventManager {
  private listeners: Map<string, Set<EventListener>> = new Map();

  add(element: Element | Window, event: string, listener: EventListener, options?: AddEventListenerOptions) {
    const key = `${event}-${element.constructor.name}`;
    
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    
    this.listeners.get(key)!.add(listener);
    element.addEventListener(event, listener, options);
  }

  remove(element: Element | Window, event: string, listener: EventListener) {
    const key = `${event}-${element.constructor.name}`;
    const listeners = this.listeners.get(key);
    
    if (listeners) {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.listeners.delete(key);
      }
    }
    
    element.removeEventListener(event, listener);
  }

  removeAll() {
    this.listeners.clear();
  }
}
