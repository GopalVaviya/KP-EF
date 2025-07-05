// ============================================================================
// KP SOLAR - ANIMATION UTILITIES
// ============================================================================
// Enhanced animation utilities for smooth, professional animations
// ============================================================================

export type AnimationType = 
  | 'fadeInUp'
  | 'fadeInDown' 
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'scaleIn'
  | 'scaleInBounce'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'rotateIn'
  | 'bounceIn'
  | 'float'
  | 'floatGentle'
  | 'glow'
  | 'glowPulse'
  | 'pulse'
  | 'heartbeat';

export type AnimationDuration = 'fast' | 'normal' | 'slow' | 'slower';
export type AnimationEasing = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out';

export interface AnimationConfig {
  type: AnimationType;
  duration?: AnimationDuration;
  delay?: number;
  easing?: AnimationEasing;
  infinite?: boolean;
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
}

// Animation duration mappings
export const ANIMATION_DURATIONS = {
  fast: '300ms',
  normal: '600ms',
  slow: '800ms',
  slower: '1200ms',
} as const;

// Animation easing presets
export const ANIMATION_EASINGS = {
  linear: 'linear',
  ease: 'ease',
  'ease-in': 'ease-in',
  'ease-out': 'ease-out',
  'ease-in-out': 'ease-in-out',
  bouncy: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  snappy: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)',
} as const;

// Generate animation class name
export const getAnimationClass = (config: AnimationConfig): string => {
  const baseClass = `animate-${config.type.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
  const durationClass = config.duration ? `duration-${config.duration}` : '';
  const delayClass = config.delay ? `delay-${config.delay}` : '';
  
  return [baseClass, durationClass, delayClass].filter(Boolean).join(' ');
};

// Generate inline animation styles
export const getAnimationStyles = (config: AnimationConfig): React.CSSProperties => {
  const duration = config.duration ? ANIMATION_DURATIONS[config.duration] : ANIMATION_DURATIONS.normal;
  const easing = config.easing ? ANIMATION_EASINGS[config.easing] : ANIMATION_EASINGS['ease-out'];
  const delay = config.delay ? `${config.delay}ms` : '0ms';
  const iterationCount = config.infinite ? 'infinite' : '1';
  const direction = config.direction || 'normal';

  return {
    animationDuration: duration,
    animationTimingFunction: easing,
    animationDelay: delay,
    animationIterationCount: iterationCount,
    animationDirection: direction,
    animationFillMode: 'both',
  };
};

// Stagger animation delays for multiple elements
export const getStaggerDelay = (index: number, baseDelay: number = 100): number => {
  return index * baseDelay;
};

// Intersection Observer for scroll-triggered animations
export const createScrollAnimation = (
  element: HTMLElement,
  animationConfig: AnimationConfig,
  options: IntersectionObserverInit = {}
): IntersectionObserver => {
  const defaultOptions: IntersectionObserverInit = {
    threshold: 0.1,
    rootMargin: '50px',
    ...options,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target as HTMLElement;
        const animationClass = getAnimationClass(animationConfig);
        const animationStyles = getAnimationStyles(animationConfig);
        
        // Apply animation class
        target.classList.add(...animationClass.split(' '));
        
        // Apply inline styles for more control
        Object.assign(target.style, animationStyles);
        
        // Remove opacity: 0 if it was set for initial state
        target.style.opacity = '1';
        
        // Disconnect observer after animation triggers (for one-time animations)
        if (!animationConfig.infinite) {
          observer.unobserve(target);
        }
      }
    });
  }, defaultOptions);

  observer.observe(element);
  return observer;
};

// Predefined animation configurations
export const ANIMATION_PRESETS = {
  // Entrance animations
  fadeInUp: { type: 'fadeInUp' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  fadeInDown: { type: 'fadeInDown' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  fadeInLeft: { type: 'fadeInLeft' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  fadeInRight: { type: 'fadeInRight' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  
  // Scale animations
  scaleIn: { type: 'scaleIn' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  scaleInBounce: { type: 'scaleInBounce' as AnimationType, duration: 'slow' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  
  // Slide animations
  slideUp: { type: 'slideUp' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  slideDown: { type: 'slideDown' as AnimationType, duration: 'normal' as AnimationDuration, easing: 'ease-out' as AnimationEasing },
  
  // Continuous animations
  float: { type: 'float' as AnimationType, duration: 'slower' as AnimationDuration, easing: 'ease-in-out' as AnimationEasing, infinite: true },
  floatGentle: { type: 'floatGentle' as AnimationType, duration: 'slower' as AnimationDuration, easing: 'ease-in-out' as AnimationEasing, infinite: true },
  glow: { type: 'glow' as AnimationType, duration: 'slow' as AnimationDuration, easing: 'ease-in-out' as AnimationEasing, infinite: true },
  glowPulse: { type: 'glowPulse' as AnimationType, duration: 'slower' as AnimationDuration, easing: 'ease-in-out' as AnimationEasing, infinite: true },
  pulse: { type: 'pulse' as AnimationType, duration: 'slow' as AnimationDuration, easing: 'ease-in-out' as AnimationEasing, infinite: true },
} as const;

// Animation sequence builder
export class AnimationSequence {
  private animations: Array<{ element: HTMLElement; config: AnimationConfig; delay: number }> = [];

  add(element: HTMLElement, config: AnimationConfig, delay: number = 0): this {
    this.animations.push({ element, config, delay });
    return this;
  }

  play(): void {
    this.animations.forEach(({ element, config, delay }) => {
      setTimeout(() => {
        const animationClass = getAnimationClass(config);
        const animationStyles = getAnimationStyles(config);
        
        element.classList.add(...animationClass.split(' '));
        Object.assign(element.style, animationStyles);
        element.style.opacity = '1';
      }, delay);
    });
  }

  clear(): void {
    this.animations = [];
  }
}

// Performance-optimized animation utilities
export const optimizeAnimations = () => {
  // Reduce animations on low-end devices
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--animation-duration-multiplier', '0.5');
  }

  // Respect user's motion preferences
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration-multiplier', '0.01');
  }
};

// Initialize animation optimizations
export const initAnimations = () => {
  optimizeAnimations();
  
  // Add CSS custom properties for dynamic control
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --animation-duration-multiplier: 1;
    }
    
    * {
      animation-duration: calc(var(--animation-duration) * var(--animation-duration-multiplier, 1)) !important;
    }
  `;
  document.head.appendChild(style);
};
