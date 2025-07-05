// ============================================================================
// KP SOLAR - REUSABLE CARD COMPONENT
// ============================================================================
// Consistent, accessible, and performant card component
// ============================================================================

import React, { forwardRef, memo } from 'react';
import { usePerformance } from '../contexts/PerformanceContext';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'glass' | 'gradient';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  hover?: boolean;
  interactive?: boolean;
  children: React.ReactNode;
}

const Card = ({
  variant = 'default',
  padding = 'md',
  hover = false,
  interactive = false,
  className = '',
  children,
  ...props
}: CardProps) => {
  const { qualitySettings } = usePerformance();

  // Base styles
  const baseStyles = 'rounded-2xl transition-all duration-300';

  // Variant styles
  const variantStyles: Record<string, string> = {
    default: 'bg-white shadow-medium border border-gray-100',
    elevated: 'bg-white shadow-strong',
    outlined: 'bg-white border-2 border-gray-200',
    glass: qualitySettings.enableComplexAnimations 
      ? 'bg-white/80 backdrop-blur-md border border-white/20 shadow-medium'
      : 'bg-white shadow-medium border border-gray-100',
    gradient: 'bg-gradient-to-br from-white via-gray-50 to-white shadow-medium border border-gray-100',
  };

  // Padding styles
  const paddingStyles: Record<string, string> = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  // Hover and interactive styles
  const hoverStyles = hover && qualitySettings.enableComplexAnimations
    ? 'hover:scale-105 hover:-translate-y-2 hover:shadow-strong cursor-pointer'
    : hover
    ? 'hover:shadow-strong hover:-translate-y-1 cursor-pointer'
    : '';

  const interactiveStyles = interactive
    ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
    : '';

  // Combine all styles
  const combinedClassName = [
    baseStyles,
    variantStyles[variant],
    paddingStyles[padding],
    hoverStyles,
    interactiveStyles,
    className,
  ].filter(Boolean).join(' ');

  const Component = interactive ? 'button' : 'div';

  // Filter out div-only props when rendering a button
  const filteredProps: Record<string, unknown> = { ...props };
  if (interactive) {
    delete filteredProps.onCopy;
    // Add more div-only props to delete if needed
  }

  return (
    <Component
      className={combinedClassName}
      {...filteredProps}
    >
      {children}
    </Component>
  );
};

Card.displayName = 'Card';

export default memo(Card);

// ============================================================================
// CARD HEADER COMPONENT
// ============================================================================

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

export const CardHeader = memo(forwardRef<HTMLDivElement, CardHeaderProps>(({
  title,
  subtitle,
  action,
  children,
  className = '',
  ...props
}, ref) => (
  <div
    ref={ref}
    className={`flex items-start justify-between mb-4 ${className}`}
    {...props}
  >
    <div className="flex-1">
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="text-sm text-gray-600">
          {subtitle}
        </p>
      )}
      {children}
    </div>
    {action && (
      <div className="ml-4 flex-shrink-0">
        {action}
      </div>
    )}
  </div>
)));
CardHeader.displayName = 'CardHeader';

// ============================================================================
// CARD BODY COMPONENT
// ============================================================================

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardBody = memo(forwardRef<HTMLDivElement, CardBodyProps>(({
  children,
  className = '',
  ...props
}, ref) => (
  <div
    ref={ref}
    className={`flex-1 ${className}`}
    {...props}
  >
    {children}
  </div>
)));
CardBody.displayName = 'CardBody';

// ============================================================================
// CARD FOOTER COMPONENT
// ============================================================================

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right' | 'between';
}

export const CardFooter = memo(forwardRef<HTMLDivElement, CardFooterProps>(({
  children,
  align = 'left',
  className = '',
  ...props
}, ref) => {
  const alignStyles = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div
      ref={ref}
      className={`flex items-center mt-4 ${alignStyles[align]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}));
CardFooter.displayName = 'CardFooter';

// ============================================================================
// SPECIALIZED CARD VARIANTS
// ============================================================================

export const GlassCard = memo((props: Omit<CardProps, 'variant'>) => (
  <Card variant="glass" {...props} />
));
GlassCard.displayName = 'GlassCard';

export const ElevatedCard = memo((props: Omit<CardProps, 'variant'>) => (
  <Card variant="elevated" {...props} />
));
ElevatedCard.displayName = 'ElevatedCard';

export const OutlinedCard = memo((props: Omit<CardProps, 'variant'>) => (
  <Card variant="outlined" {...props} />
));
OutlinedCard.displayName = 'OutlinedCard';

export const GradientCard = memo((props: Omit<CardProps, 'variant'>) => (
  <Card variant="gradient" {...props} />
));
GradientCard.displayName = 'GradientCard';

// ============================================================================
// FEATURE CARD COMPONENT
// ============================================================================

interface FeatureCardProps extends Omit<CardProps, 'children'> {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const FeatureCard = memo(({
  icon,
  title,
  description,
  action,
  ...props
}: FeatureCardProps) => (
  <Card hover interactive {...props}>
    <div className="text-center">
      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-glow-primary">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 mb-4 leading-relaxed">
        {description}
      </p>
      {action}
    </div>
  </Card>
));
FeatureCard.displayName = 'FeatureCard';
