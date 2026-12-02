import React from 'react';
import { Box, Link as MuiLink, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { newsList, NewsItem } from '../data/news';
import { MONO } from '@/lib/fonts';

// how many of the newest items the box shows; the rest are in the News & Events section
const VISIBLE = 3;

const NewsRow = ({ item }: { item: NewsItem }) => {
  const theme = useTheme();
  return (
    <Box
      component="li"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '62px 1fr', sm: item.image ? '70px 1fr auto' : '70px 1fr' },
        columnGap: 1.25,
        alignItems: 'baseline',
        py: 0.75,
        borderBottom: `1px dotted ${alpha(theme.palette.primary.main, 0.22)}`,
      }}
    >
      <Typography
        component="span"
        sx={{
          fontFamily: MONO,
          fontSize: 11.5,
          color: 'text.secondary',
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
        }}
      >
        {item.date}
      </Typography>
      <Typography component="span" sx={{ fontSize: 14, lineHeight: 1.45 }}>
        {item.text}
      </Typography>
      {item.image && (
        <Box
          component="a"
          href={item.imageHref ?? item.image}
          aria-label="View photo"
          sx={{ display: { xs: 'none', sm: 'block' }, lineHeight: 0, alignSelf: 'center' }}
        >
          <Box
            component="img"
            src={item.image}
            alt=""
            loading="lazy"
            sx={{
              width: 60,
              height: 40,
              objectFit: 'cover',
              borderRadius: '3px',
              border: 1,
              borderColor: 'divider',
              opacity: 0.92,
              transition: 'opacity 0.15s ease, transform 0.25s ease',
              '&:hover': { opacity: 1, transform: 'scale(1.04)' },
            }}
          />
        </Box>
      )}
    </Box>
  );
};

// "Latest" box under the bio: the newest few items, linking to the full News & Events section
export default function LatestNews() {
  const theme = useTheme();

  if (newsList.length === 0) return null;

  return (
    <Box
      id="latest"
      sx={{
        px: { xs: 1.5, sm: 1.75 },
        pt: 1.25,
        pb: 1,
        bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.06 : 0.025),
        border: '1.5px solid',
        borderColor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.35 : 0.25),
        borderRadius: '12px',
        // no divider under the last row
        '& li:last-of-type': { borderBottom: 'none' },
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontFamily: MONO,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'primary.main',
        }}
      >
        Latest
      </Typography>

      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {newsList.slice(0, VISIBLE).map((item, i) => (
          <NewsRow key={i} item={item} />
        ))}
      </Box>

      {newsList.length > VISIBLE && (
        <MuiLink
          href="#news"
          underline="hover"
          sx={{ display: 'inline-block', mt: 0.5, fontFamily: MONO, fontSize: 11, color: 'primary.main' }}
        >
          All news &amp; events ({newsList.length}) →
        </MuiLink>
      )}
    </Box>
  );
}
