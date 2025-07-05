// ============================================================================
// KP SOLAR - THEME CONFIGURATION
// ============================================================================
// Centralized design system for consistent theming across the website
// ============================================================================

export const THEME = {
  // ==========================================
  // COLOR PALETTE
  // ==========================================
  colors: {
    // Primary Brand Colors (Solar Orange/Yellow)
    primary: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b', // Main brand color
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },
    
    // Secondary Colors (Professional Blue)
    secondary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6', // Professional blue
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    },
    
    // Accent Colors (Success Green)
    accent: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981', // Success green
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      950: '#022c22',
    },
    
    // Neutral Grays
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a',
    },
  },

  // ==========================================
  // GRADIENTS
  // ==========================================
  gradients: {
    primary: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
    primaryLight: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
    secondary: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    accent: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
    hero: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.3) 100%)',
    card: 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    glass: 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
  },

  // ==========================================
  // TYPOGRAPHY
  // ==========================================
  typography: {
    fontFamily: {
      sans: ['Inter', 'Century Gothic', 'Lato', 'system-ui', 'sans-serif'],
      heading: ['Poppins', 'Inter', 'Century Gothic', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
      '8xl': '6rem',
      '9xl': '8rem',
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
    lineHeight: {
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2',
    },
  },

  // ==========================================
  // SPACING & SIZING
  // ==========================================
  spacing: {
    xs: '0.5rem',    // 8px
    sm: '0.75rem',   // 12px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
    '4xl': '6rem',   // 96px
    '5xl': '8rem',   // 128px
  },

  // ==========================================
  // SHADOWS
  // ==========================================
  shadows: {
    soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
    medium: '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.05)',
    strong: '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 50px -10px rgba(0, 0, 0, 0.1)',
    glowPrimary: '0 0 20px rgba(245, 158, 11, 0.3)',
    glowSecondary: '0 0 20px rgba(59, 130, 246, 0.3)',
    glowAccent: '0 0 20px rgba(16, 185, 129, 0.3)',
  },

  // ==========================================
  // BORDER RADIUS
  // ==========================================
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },

  // ==========================================
  // ANIMATIONS & TRANSITIONS
  // ==========================================
  animations: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
      slower: '800ms',
    },
    easing: {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },

  // ==========================================
  // BREAKPOINTS
  // ==========================================
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // ==========================================
  // Z-INDEX LAYERS
  // ==========================================
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },
} as const;

// ==========================================
// HELPER FUNCTIONS
// ==========================================
export const getColor = (colorPath: string) => {
  const keys = colorPath.split('.');
  let result: any = THEME.colors;
  
  for (const key of keys) {
    result = result[key];
    if (!result) return null;
  }
  
  return result;
};

export const getGradient = (gradientName: keyof typeof THEME.gradients) => {
  return THEME.gradients[gradientName];
};

export const getShadow = (shadowName: keyof typeof THEME.shadows) => {
  return THEME.shadows[shadowName];
};

// ==========================================
// CSS CUSTOM PROPERTIES
// ==========================================
export const getCSSVariables = () => {
  return {
    '--color-primary': THEME.colors.primary[500],
    '--color-secondary': THEME.colors.secondary[500],
    '--color-accent': THEME.colors.accent[500],
    '--gradient-primary': THEME.gradients.primary,
    '--gradient-secondary': THEME.gradients.secondary,
    '--shadow-soft': THEME.shadows.soft,
    '--shadow-medium': THEME.shadows.medium,
    '--border-radius-lg': THEME.borderRadius.lg,
    '--font-family-sans': THEME.typography.fontFamily.sans.join(', '),
    '--font-family-heading': THEME.typography.fontFamily.heading.join(', '),
  };
};
