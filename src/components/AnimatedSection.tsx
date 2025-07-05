import React, { useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: string;
  delay?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  stagger?: boolean;
  staggerDelay?: number;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  animation = 'animate-fade-in-up-subtle',
  delay = 0,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -20px 0px',
  triggerOnce = true,
  stagger = false,
  staggerDelay = 100
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);

            // Apply stagger animation to children if enabled
            if (stagger && ref.current) {
              const children = Array.from(ref.current.children) as HTMLElement[];
              children.forEach((child, index) => {
                const childDelay = index * staggerDelay;
                setTimeout(() => {
                  child.style.opacity = '1';
                  child.style.transform = 'translateY(0)';
                }, childDelay);
              });
            }
          }, delay);

          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay, threshold, rootMargin, triggerOnce, stagger, staggerDelay]);

  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? animation : 'opacity-0'}`}
      style={{
        transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        ...(stagger && !isVisible ? {
          opacity: 0,
          transform: 'translateY(20px)'
        } : {})
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
