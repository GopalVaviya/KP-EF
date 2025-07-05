import React, { useState, useEffect, useCallback, memo } from 'react';
import { useOptimizedIntersection } from '../hooks/useOptimizedIntersection';
import { usePerformance } from '../contexts/PerformanceContext';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
  quality?: 'low' | 'medium' | 'high';
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
}

const OptimizedImage: React.FC<OptimizedImageProps> = memo(({
  src,
  alt,
  className = '',
  placeholder,
  loading = 'lazy',
  quality,
  sizes,
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | undefined>(loading === 'eager' ? src : undefined);

  const { qualitySettings } = usePerformance();

  const { ref: containerRef, isVisible } = useOptimizedIntersection({
    threshold: 0.1,
    rootMargin: '50px',
    triggerOnce: true
  });

  // Determine optimal image quality based on performance settings
  const imageQuality = quality || qualitySettings.imageQuality;

  // Generate optimized image source based on quality
  const getOptimizedSrc = useCallback((originalSrc: string, _targetQuality: string) => {
    // In a real implementation, you might have different image sizes/qualities
    // For now, we'll use the original source but could add query parameters
    // or use a CDN service like Cloudinary or ImageKit
    return originalSrc;
  }, []);

  // Load image when it becomes visible (for lazy loading)
  useEffect(() => {
    if (isVisible && loading === 'lazy' && !imageSrc) {
      const optimizedSrc = getOptimizedSrc(src, imageQuality);
      setImageSrc(optimizedSrc);
    }
  }, [isVisible, loading, src, imageSrc, imageQuality, getOptimizedSrc]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
    onError?.();
  }, [onError]);

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>} className={`relative overflow-hidden ${className}`}>
      {/* Placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          {placeholder ? (
            <img
              src={placeholder}
              alt=""
              className="w-full h-full object-cover opacity-50"
            />
          ) : (
            <div className="w-12 h-12 text-gray-400">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="w-12 h-12 mx-auto mb-2">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 5v6.59l-3-3.01-4 4.01-4-4-4 4-3-3.01V5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2zm-3 6.42l3 3.01V19c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-6.58l3 2.99 4-4 4 4 4-3.99z"/>
              </svg>
            </div>
            <p className="text-sm">Failed to load image</p>
          </div>
        </div>
      )}

      {/* Actual image */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={alt}
          sizes={sizes}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: 'translateZ(0)', // Force hardware acceleration
            backfaceVisibility: 'hidden',
            willChange: 'opacity',
            minHeight: '100%',
            minWidth: '100%',
          }}
          loading={loading}
        />
      )}
    </div>
  );
});

OptimizedImage.displayName = 'OptimizedImage';

export default OptimizedImage;
