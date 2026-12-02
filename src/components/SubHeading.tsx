import React from 'react';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { MONO } from '@/lib/fonts';

interface SubHeadingProps {
  children: React.ReactNode;
  // optional number shown after the label in muted text, e.g. "GRANTS  9"
  count?: number;
  component?: 'h2' | 'h3';
}

// Small uppercase purple monospace heading on a dotted rule (e.g. "Research Interests", "Grants", "2026")
const SubHeading = ({ children, count, component = 'h3' }: SubHeadingProps) => (
  <Typography
    component={component}
    sx={{
      fontFamily: MONO,
      fontWeight: 500,
      fontSize: 13,
      lineHeight: 1.5,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'primary.main',
      pb: 0.75,
      mb: 1.5,
      borderBottom: '1px dotted',
      borderColor: (theme) => alpha(theme.palette.text.primary, 0.3),
    }}
  >
    {children}
    {count !== undefined && (
      <Box component="span" sx={{ ml: 1.25, color: 'text.secondary', letterSpacing: 'normal' }}>
        {count}
      </Box>
    )}
  </Typography>
);

export default SubHeading;
