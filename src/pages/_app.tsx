import '@/styles/globals.css';
import type { AppProps } from 'next/app';

import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { useLinkClickTracking } from '@/lib/analytics';
import { MONO, SANS } from '@/lib/fonts';

// Headings: Inter, bold, slightly tightened
const HEADING = { fontWeight: 700, letterSpacing: '-0.015em' };

function buildTheme(mode: 'light' | 'dark') {
  const isDark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      // purple accent; a lighter shade in dark mode so it stays readable
      primary: { main: isDark ? '#a78bfa' : '#6b46c1' },
      background: isDark ? { default: '#0e1116', paper: '#151a21' } : { default: '#FBFAF7', paper: '#ffffff' },
      text: isDark ? { primary: '#e6edf3', secondary: '#9aa4af' } : { primary: '#1f2421', secondary: '#5a6660' },
      divider: isDark ? 'rgba(230, 237, 243, 0.12)' : 'rgba(31, 35, 40, 0.12)',
      success: { main: isDark ? '#57ab5a' : '#1a7f37' },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: SANS,
      fontSize: 15,
      h1: HEADING,
      h2: HEADING,
      h3: HEADING,
      h4: HEADING,
      h5: HEADING,
      h6: HEADING,
      subtitle1: { fontWeight: 600 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.6 },
      // small uppercase labels (e.g. "Research" above Publications) in monospace
      overline: { fontFamily: MONO, fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.16em' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      // Content width scales with the window (like a vw-based layout), capped on very wide screens
      MuiContainer: {
        defaultProps: { maxWidth: false },
        styleOverrides: {
          root: ({ theme }) => ({
            maxWidth: 1280,
            [theme.breakpoints.up('md')]: { width: '80vw' },
            [theme.breakpoints.up('lg')]: { width: '65vw' },
          }),
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiLink: {
        defaultProps: { underline: 'hover' },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 500 } },
      },
    },
  });
}

export default function App({ Component, pageProps }: AppProps) {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  useLinkClickTracking();

  useEffect(() => {
    const saved = window.localStorage.getItem('color-mode');
    if (saved === 'dark' || saved === 'light') {
      setMode(saved);
    }
  }, []);

  const theme = useMemo(() => buildTheme(mode), [mode]);

  const handleToggleTheme = () =>
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      window.localStorage.setItem('color-mode', next);
      return next;
    });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <NavBar darkMode={mode === 'dark'} onToggleTheme={handleToggleTheme} />
        <Box component="main" sx={{ flex: 1 }}>
          <Component {...pageProps} />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
