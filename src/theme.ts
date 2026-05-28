import { createTheme, alpha } from '@mui/material/styles';

/**
 * Raw design tokens from the Figma "ZIU Task Manager" dark theme.
 * A few values are intentionally nudged from the source palette to meet
 * WCAG AA contrast (4.5:1) — noted inline.
 */
export const tokens = {
  bg: '#212124',
  surface: '#38383d', // cards, app bars, nav
  surfaceAlt: '#43434a', // stat cards, inputs (slightly darker than Figma #4d4d54 so muted text stays AA)
  chip: '#50505a',
  border: '#595961',
  checkbox: '#6b6b73',
  brand: '#409e47', // bright brand green (accents/indicators)
  brandStrong: '#2e7d32', // primary.main — passes 4.5:1 with white button text
  green: '#6ed877', // green text/accents on dark surfaces — AA even over tinted active backgrounds
  orange: '#f28c26',
  red: '#ef5350',
  blue: '#5aa9e6',
  textPrimary: '#f2f2f5',
  textSecondary: '#b2b2ba', // lighter than Figma #8c8c94 for AA on every surface
} as const;

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: tokens.brandStrong,
      light: tokens.green,
      dark: '#1b5e20',
      contrastText: '#ffffff',
    },
    secondary: { main: tokens.blue },
    success: { main: tokens.green },
    warning: { main: tokens.orange },
    error: { main: tokens.red },
    info: { main: tokens.blue },
    background: { default: tokens.bg, paper: tokens.surface },
    text: { primary: tokens.textPrimary, secondary: tokens.textSecondary },
    divider: tokens.border,
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 700 },
    h2: { fontSize: '1.5rem', fontWeight: 700 },
    h3: { fontSize: '1.25rem', fontWeight: 700 },
    button: { fontWeight: 600, letterSpacing: 0.3 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // Visible keyboard focus everywhere (WCAG 2.4.7)
        '*:focus-visible': {
          outline: `2px solid ${tokens.green}`,
          outlineOffset: '2px',
        },
        body: { backgroundColor: tokens.bg },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 10, textTransform: 'uppercase' } },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 12 } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundColor: tokens.surface, border: `1px solid ${alpha(tokens.border, 0.5)}` },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
        sizeSmall: { height: 22, fontSize: '0.7rem' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: tokens.surfaceAlt, borderRadius: 10 },
      },
    },
    MuiLinearProgress: {
      styleOverrides: { root: { height: 8, borderRadius: 4, backgroundColor: tokens.surfaceAlt } },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: { '&.Mui-checked': { color: tokens.green } },
      },
    },
  },
});
