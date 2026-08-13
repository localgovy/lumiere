// ─────────────────────────────────────────────────────────────────────────────
// LUMIÈRE — "Haute Cuisine Narrative" design system
// Cream glass, delicious red, Newsreader display + Hanken Grotesk UI.
// ─────────────────────────────────────────────────────────────────────────────

export const fonts = {
  serif: 'Newsreader_500Medium',
  serifBold: 'Newsreader_600SemiBold',
  serifRegular: 'Newsreader_400Regular',
  serifItalic: 'Newsreader_400Regular_Italic',
  body: 'HankenGrotesk_400Regular',
  medium: 'HankenGrotesk_500Medium',
  semibold: 'HankenGrotesk_600SemiBold',
  bold: 'HankenGrotesk_700Bold',
  mono: 'HankenGrotesk_500Medium',
} as const;

export const theme = {
  fonts,
  colors: {
    primary: '#8e001b',
    primaryDark: '#410007',
    primaryLight: '#ffb3b1',
    primaryMuted: 'rgba(142, 0, 27, 0.12)',
    primaryContainer: '#b7102a',

    accent: '#8e4e14',
    accentDark: '#301400',
    accentMuted: 'rgba(142, 78, 20, 0.14)',

    background: '#fcf9f8',
    backgroundLight: '#faf9f5',
    surface: '#ffffff',
    surfaceElevated: '#f6f3f2',
    surfaceLight: '#f0edec',
    surfaceCream: '#faf9f5',

    tabBar: 'rgba(255, 255, 255, 0.78)',
    tabActive: '#8e001b',
    tabInactive: '#5b403f',

    text: '#1c1b1b',
    textPrimary: '#121212',
    textSecondary: '#5b403f',
    textMuted: '#8f6f6e',
    textDisabled: '#e4bebc',

    success: '#00685d',
    warning: '#8e4e14',
    danger: '#ba1a1a',
    info: '#5b403f',

    border: 'rgba(18, 18, 18, 0.08)',
    borderLight: '#e4bebc',
    divider: 'rgba(18, 18, 18, 0.08)',

    white: '#ffffff',
    nearWhite: '#fcf9f8',

    deepCharcoal: '#121212',
    glassFill: 'rgba(255, 255, 255, 0.7)',
    glassStroke: 'rgba(18, 18, 18, 0.08)',
    hot: '#8e001b',
    vegan: '#00685d',
    gratuity: '#8e4e14',
    secondaryFixed: '#ffdcc4',
    gold: '#8e4e14',
    onPrimary: '#ffffff',
    onPrimaryMuted: 'rgba(255, 255, 255, 0.72)',
    secondaryContainer: 'rgba(255, 220, 196, 0.45)',
    onSecondaryContainer: '#703800',

    overlay: 'rgba(18, 18, 18, 0.45)',
    overlayLight: 'rgba(18, 18, 18, 0.18)',
    glow: 'rgba(142, 0, 27, 0.08)',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  radius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },

  asymmetric: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
  },
  asymmetricSm: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
  },

  typography: {
    display: { fontFamily: fonts.serifBold, fontSize: 32, lineHeight: 38, letterSpacing: -0.64 },
    title: { fontFamily: fonts.serif, fontSize: 28, lineHeight: 36, letterSpacing: -0.28 },
    heading: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28, letterSpacing: -0.22 },
    subheading: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, letterSpacing: 0.16 },
    body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, letterSpacing: 0.16 },
    bodyBold: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 24, letterSpacing: 0.16 },
    caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, letterSpacing: 0.13 },
    small: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 16, letterSpacing: 0.33 },
    label: {
      fontFamily: fonts.bold,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: 1.04,
      textTransform: 'uppercase' as const,
    },
  },

  shadows: {
    small: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.06,
      shadowRadius: 24,
      elevation: 4,
    },
    large: {
      shadowColor: '#8e001b',
      shadowOffset: { width: 0, height: 24 },
      shadowOpacity: 0.03,
      shadowRadius: 64,
      elevation: 8,
    },
  },

  animation: {
    fast: 150,
    normal: 250,
    slow: 400,
  },

  variant: 'lumiere' as const,
};

export type Theme = typeof theme;
export default theme;
