// Performance monitoring utilities
import React from 'react';

interface PerformanceMetrics {
  fps: number;
  memoryUsage?: number;
  renderTime: number;
  isLowPerformance: boolean;
}

class PerformanceMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 60;
  private renderTimes: number[] = [];
  private callbacks: ((metrics: PerformanceMetrics) => void)[] = [];
  private isMonitoring = false;
  private animationFrameId?: number;

  constructor() {
    this.startMonitoring();
  }

  startMonitoring() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;
    this.monitor();
  }

  stopMonitoring() {
    this.isMonitoring = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private monitor = () => {
    if (!this.isMonitoring) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    this.frameCount++;
    this.renderTimes.push(deltaTime);

    // Keep only last 60 frames for FPS calculation
    if (this.renderTimes.length > 60) {
      this.renderTimes.shift();
    }

    // Calculate FPS every 60 frames
    if (this.frameCount % 60 === 0) {
      const avgRenderTime = this.renderTimes.reduce((a, b) => a + b, 0) / this.renderTimes.length;
      this.fps = Math.round(1000 / avgRenderTime);
      
      const metrics: PerformanceMetrics = {
        fps: this.fps,
        memoryUsage: this.getMemoryUsage(),
        renderTime: avgRenderTime,
        isLowPerformance: this.fps < 30 || avgRenderTime > 33
      };

      this.notifyCallbacks(metrics);
    }

    this.lastTime = currentTime;
    this.animationFrameId = requestAnimationFrame(this.monitor);
  };

  private getMemoryUsage(): number | undefined {
    // @ts-ignore - performance.memory is not in all browsers
    if (performance.memory) {
      // @ts-ignore
      return Math.round(performance.memory.usedJSHeapSize / 1048576); // MB
    }
    return undefined;
  }

  private notifyCallbacks(metrics: PerformanceMetrics) {
    this.callbacks.forEach(callback => callback(metrics));
  }

  onMetricsUpdate(callback: (metrics: PerformanceMetrics) => void) {
    this.callbacks.push(callback);
    return () => {
      const index = this.callbacks.indexOf(callback);
      if (index > -1) {
        this.callbacks.splice(index, 1);
      }
    };
  }

  getCurrentMetrics(): PerformanceMetrics {
    const avgRenderTime = this.renderTimes.length > 0 
      ? this.renderTimes.reduce((a, b) => a + b, 0) / this.renderTimes.length 
      : 16.67;

    return {
      fps: this.fps,
      memoryUsage: this.getMemoryUsage(),
      renderTime: avgRenderTime,
      isLowPerformance: this.fps < 30 || avgRenderTime > 33
    };
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor();

// React hook for performance monitoring
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = React.useState<PerformanceMetrics>(
    performanceMonitor.getCurrentMetrics()
  );

  React.useEffect(() => {
    const unsubscribe = performanceMonitor.onMetricsUpdate(setMetrics);
    return unsubscribe;
  }, []);

  return metrics;
};

// Performance optimization suggestions
export const getOptimizationSuggestions = (metrics: PerformanceMetrics): string[] => {
  const suggestions: string[] = [];

  if (metrics.fps < 30) {
    suggestions.push('Consider reducing animation complexity');
    suggestions.push('Enable hardware acceleration for transforms');
  }

  if (metrics.renderTime > 33) {
    suggestions.push('Optimize heavy DOM operations');
    suggestions.push('Use requestAnimationFrame for animations');
  }

  if (metrics.memoryUsage && metrics.memoryUsage > 100) {
    suggestions.push('Check for memory leaks');
    suggestions.push('Optimize image sizes and formats');
  }

  return suggestions;
};

// Auto-adjust quality based on performance
export const getQualitySettings = (metrics: PerformanceMetrics) => {
  if (metrics.isLowPerformance) {
    return {
      animationDuration: 0.3, // Faster animations
      imageQuality: 'medium' as const,
      enableParallax: false,
      enableComplexAnimations: false,
      maxParticles: 10
    };
  }

  return {
    animationDuration: 0.6, // Normal animations
    imageQuality: 'high' as const,
    enableParallax: true,
    enableComplexAnimations: true,
    maxParticles: 50
  };
};
