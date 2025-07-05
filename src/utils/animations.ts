// Animation utilities for KP Solar website
// Provides consistent animation classes and effects across all pages

export const ANIMATIONS = {
  // Fade animations
  fadeIn: "animate-fade-in",
  fadeInUp: "animate-fade-in-up",
  fadeInDown: "animate-fade-in-down",
  fadeInLeft: "animate-fade-in-left",
  fadeInRight: "animate-fade-in-right",
  
  // Scale animations
  scaleIn: "animate-scale-in",
  scaleInBounce: "animate-scale-in-bounce",
  
  // Slide animations
  slideInUp: "animate-slide-in-up",
  slideInDown: "animate-slide-in-down",
  slideInLeft: "animate-slide-in-left",
  slideInRight: "animate-slide-in-right",
  
  // Bounce animations
  bounceIn: "animate-bounce-in",
  bounceInUp: "animate-bounce-in-up",
  
  // Rotation animations
  rotateIn: "animate-rotate-in",
  
  // Pulse animations
  pulse: "animate-pulse-slow",
  heartbeat: "animate-heartbeat",
  
  // Hover effects
  hoverScale: "hover:scale-105 transition-transform duration-300",
  hoverScaleLarge: "hover:scale-110 transition-transform duration-300",
  hoverFloat: "hover:-translate-y-2 transition-transform duration-300",
  hoverGlow: "hover:shadow-2xl hover:shadow-blue-500/25 transition-shadow duration-300",
  
  // Stagger delays for sequential animations
  delay100: "animation-delay-100",
  delay200: "animation-delay-200",
  delay300: "animation-delay-300",
  delay400: "animation-delay-400",
  delay500: "animation-delay-500",
  delay600: "animation-delay-600",
  delay700: "animation-delay-700",
  delay800: "animation-delay-800",
} as const;

// Animation duration classes
export const DURATIONS = {
  fast: "duration-200",
  normal: "duration-300",
  slow: "duration-500",
  slower: "duration-700",
  slowest: "duration-1000",
} as const;

// Easing functions
export const EASINGS = {
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  bounce: "ease-bounce",
} as const;

// Intersection Observer hook for scroll animations
export const useScrollAnimation = () => {
  const observeElements = (selector: string, animationClass: string) => {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(animationClass);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return observer;
  };

  return { observeElements };
};

// Stagger animation helper
export const getStaggerDelay = (index: number, baseDelay: number = 100) => {
  return `animation-delay-${Math.min(index * baseDelay, 800)}`;
};

// Parallax scroll effect
export const useParallax = (speed: number = 0.5) => {
  const handleScroll = () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach((element) => {
      const rate = scrolled * speed;
      (element as HTMLElement).style.transform = `translateY(${rate}px)`;
    });
  };

  return { handleScroll };
};
