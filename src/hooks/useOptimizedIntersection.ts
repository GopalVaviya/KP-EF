import { useEffect, useRef, useState, useCallback } from 'react';
import { createIntersectionObserver, prefersReducedMotion } from '../utils/performance';

interface UseOptimizedIntersectionOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  disabled?: boolean;
}

export const useOptimizedIntersection = (
  options: UseOptimizedIntersectionOptions = {}
) => {
  const {
    threshold = 0.1,
    rootMargin = '50px',
    triggerOnce = true,
    disabled = false
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef<HTMLElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    
    if (entry.isIntersecting) {
      setIsVisible(true);
      
      if (triggerOnce) {
        setHasTriggered(true);
        if (observerRef.current && elementRef.current) {
          observerRef.current.unobserve(elementRef.current);
        }
      }
    } else if (!triggerOnce) {
      setIsVisible(false);
    }
  }, [triggerOnce]);

  useEffect(() => {
    const element = elementRef.current;
    
    // Skip if disabled, already triggered, or user prefers reduced motion
    if (disabled || (triggerOnce && hasTriggered) || prefersReducedMotion()) {
      setIsVisible(true);
      return;
    }

    if (!element) return;

    // Create optimized observer
    observerRef.current = createIntersectionObserver(handleIntersection, {
      threshold,
      rootMargin,
    });

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current && element) {
        observerRef.current.unobserve(element);
      }
    };
  }, [handleIntersection, threshold, rootMargin, disabled, hasTriggered, triggerOnce]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { ref: elementRef, isVisible };
};
