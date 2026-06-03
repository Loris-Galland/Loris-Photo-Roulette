export const COLORS = {
  bg: '#0A0A0F',
  surface: '#16161E',
  surfaceElevated: '#1E1E2A',
  primary: '#7C3AED',
  primaryLight: '#9D5FF5',
  secondary: '#EC4899',
  accent: '#F59E0B',
  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  muted: '#52525B',
  border: '#27272A',
  divider: '#1E1E2A',
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',
  overlay: 'rgba(0,0,0,0.6)',
} as const

export const SHADOWS = {
  sm: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
  },
} as const

export const RADIUS = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
} as const

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
} as const
