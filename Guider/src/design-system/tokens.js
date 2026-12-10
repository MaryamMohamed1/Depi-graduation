/**
 * Guider Design System Tokens
 * Canonical source of truth matching src/index.css @theme and Stitch specs.
 */

export const colors = {
  light: {
    primary: '#13293D',
    onPrimary: '#FFFFFF',
    primaryContainer: '#E8F1FF',
    onPrimaryContainer: '#051D30',

    secondary: '#1F6777',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#D8F6FF',
    onSecondaryContainer: '#003640',

    accent: '#C89B54',
    onAccent: '#1D1000',
    accentContainer: '#FFEEDB',
    onAccentContainer: '#432C00',

    success: '#1E7E4E',
    onSuccess: '#FFFFFF',
    successContainer: '#D9F5E6',
    onSuccessContainer: '#0B4628',

    pending: '#B45309',
    onPending: '#FFFFFF',
    pendingContainer: '#FEF3C7',
    onPendingContainer: '#78350F',

    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#93000A',

    background: '#FAF8F5',
    onBackground: '#1B1C1A',
    surface: '#FAF8F5',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F2F0ED',
    surfaceContainer: '#EAE8E5',
    surfaceContainerHigh: '#E4E2DF',
    onSurface: '#1B1C1A',
    onSurfaceVariant: '#5B5F64',
    outline: '#74777D',
    outlineVariant: '#D8D6D2',
    scrim: '#000000',
  },
  dark: {
    background: '#0B131E',
    onBackground: '#F1F4F8',
    surface: '#0B131E',
    surfaceContainerLowest: '#111B29',
    surfaceContainerLow: '#182435',
    surfaceContainer: '#202E42',
    surfaceContainerHigh: '#28384F',
    onSurface: '#F1F4F8',
    onSurfaceVariant: '#A8B3C2',
    primary: '#5B9BD5',
    onPrimary: '#061626',
    primaryContainer: '#18334E',
    onPrimaryContainer: '#D6E8FF',
    secondary: '#4CC3D9',
    onSecondary: '#042329',
    secondaryContainer: '#113B45',
    onSecondaryContainer: '#C8F3FB',
    accent: '#E2B76E',
    onAccent: '#241600',
    accentContainer: '#3D2B10',
    onAccentContainer: '#FFE8C2',
    success: '#4ADE80',
    onSuccess: '#052E16',
    successContainer: '#123D26',
    onSuccessContainer: '#BBF7D0',
    pending: '#FBBF24',
    onPending: '#291800',
    pendingContainer: '#3E2908',
    onPendingContainer: '#FDE68A',
    error: '#F87171',
    onError: '#3B0606',
    errorContainer: '#4C1111',
    onErrorContainer: '#FECACA',
    outline: '#5D6B7E',
    outlineVariant: '#2B3A4E',
    brandSky: '#56ADFF',
    brandAzure: '#008BF6',
  },
};

export const typography = {
  fontFamily: {
    display: '"Plus Jakarta Sans", sans-serif',
    headline: '"Plus Jakarta Sans", sans-serif',
    title: '"Plus Jakarta Sans", sans-serif',
    body: '"Inter", sans-serif',
    label: '"Inter", sans-serif',
  },
  scale: {
    'display-lg': { fontSize: '48px', lineHeight: '56px', letterSpacing: '-0.75px', fontWeight: 700 },
    'display-lg-mobile': { fontSize: '32px', lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: 700 },
    'headline-lg': { fontSize: '32px', lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: 700 },
    'headline-md': { fontSize: '24px', lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: 600 },
    'headline-sm': { fontSize: '20px', lineHeight: '28px', letterSpacing: '-0.15px', fontWeight: 600 },
    'title-md': { fontSize: '16px', lineHeight: '24px', letterSpacing: '0px', fontWeight: 600 },
    'body-lg': { fontSize: '16px', lineHeight: '24px', letterSpacing: '0px', fontWeight: 400 },
    'body-md': { fontSize: '14px', lineHeight: '20px', letterSpacing: '0px', fontWeight: 400 },
    'body-sm': { fontSize: '12px', lineHeight: '16px', letterSpacing: '0.1px', fontWeight: 400 },
    'label-lg': { fontSize: '14px', lineHeight: '20px', letterSpacing: '0.1px', fontWeight: 600 },
    'label-md': { fontSize: '12px', lineHeight: '16px', letterSpacing: '0.2px', fontWeight: 600 },
    'label-sm': { fontSize: '11px', lineHeight: '14px', letterSpacing: '0.3px', fontWeight: 600 },
  },
};

export const spacing = {
  gutterXs: '4px',
  gutterSm: '8px',
  gutterMd: '16px',
  gutterLg: '24px',
  gutterXl: '32px',
  sectionSm: '48px',
  sectionLg: '64px',
};

export const radii = {
  sm: '6px',
  default: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
};

export const motion = {
  duration: {
    stateChange: '150ms',
    surfaceEnter: '250ms',
    surfaceExit: '150ms',
  },
  easing: {
    stateChange: 'ease-out',
    surfaceEnter: 'cubic-bezier(0.2, 0, 0, 1)',
    surfaceExit: 'cubic-bezier(0.3, 0, 1, 1)',
  },
};

export const designSystem = {
  name: 'Guider Design System',
  version: '1.0.0',
  colors,
  typography,
  spacing,
  radii,
  motion,
};
