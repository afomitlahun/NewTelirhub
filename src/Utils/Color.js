export const darkStatusBar = 'dark'
export const lightStatusBar = 'light'

export const darkTheme = {
  // Very dark purple background (TailorHub design)
  background: '#0F0A1F',

  // Slightly lighter purple for dark cards and panels
  surface: '#1E1535',

  // Light lavender card used for the white Quick Action cards
  card: '#F3EFFA',

  // Dark text to place on top of the light `card`
  onCard: '#1A1033',

  // Main brand purple - buttons, icons, highlights
  primary: '#7C5CF0',

  // Text/icons on top of the primary purple
  onPrimary: '#FFFFFF',

  // Muted purple for inactive tracks, chips, progress backgrounds
  secondaryContainer: '#2D2250',

  // Subtle purple outlines for inputs and dividers
  outline: '#3A2D5C',

  // Main text - near white
  textPrimary: '#F5F3FF',

  // Muted labels and secondary text
  textSecondary: '#B8B0D0',

  // Tertiary text for less important info
  textTertiary: '#8A80A8',

  // Errors and expenses
  error: '#EF4444',

  // Purple overlay for press effects
  ripple: 'rgba(124, 92, 240, 0.15)',

  // Success (Delivered, Income)
  success: '#22C55E',

  // Warning (Pending)
  warning: '#F59E0B'
}

export const lightTheme = {
  // Soft lavender background
  background: '#EDE7FB',

  // Pure white cards
  surface: '#FFFFFF',

  // Light lavender card for Quick Actions
  card: '#F3EFFA',

  onCard: '#1A1033',

  // Deeper purple for better contrast on light backgrounds
  primary: '#6D4AE0',

  onPrimary: '#FFFFFF',

  secondaryContainer: '#E4DCF7',

  outline: '#ad9d9d',

  textPrimary: '#1A1033',

  textSecondary: '#5B5075',

  textTertiary: '#8A80A8',

  error: '#DC2626',

  ripple: 'rgba(109, 74, 224, 0.10)',

  success: '#16A34A',

  warning: '#D97706'
}

const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export default themes;