import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import PageHeader from '../PageHeader';
import SubHeading from '../SubHeading';
import { newsList, type NewsItem } from '../../data/news';
import { MONO } from '@/lib/fonts';

// "Nov 2026" / "2026" -> "2026"
const yearOf = (item: NewsItem) => item.date.slice(-4);

const NewsEntry = ({ item }: { item: NewsItem }) => (
  <Box
    component="li"
    sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', sm: '72px 1fr' },
      columnGap: 2,
      rowGap: 0.25,
    }}
  >
    <Typography
      component="span"
      sx={{
        fontFamily: MONO,
        fontSize: 12,
        lineHeight: 1.9,
        color: 'text.secondary',
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
      }}
    >
      {item.date}
    </Typography>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="body1" sx={{ fontSize: 15 }}>
        {item.text}
      </Typography>

      {/* longer write-up; on wide screens the photo floats right and the text wraps around and under it,
          on phones the photo sits above the text at full width */}
      {(item.details || item.image) && (
        <Typography
          component="div"
          variant="body2"
          sx={{
            mt: 1.5,
            // contain the floated photo so the next entry starts below it
            display: 'flow-root',
            color: 'text.secondary',
            '& p': { m: 0, mb: 1.25 },
            '& p:last-of-type': { mb: 0 },
          }}
        >
          {item.image && (
            <Box
              component="a"
              href={item.imageHref ?? item.image}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'block',
                lineHeight: 0,
                float: { md: 'right' },
                width: { xs: '100%', md: item.details ? 400 : 480 },
                maxWidth: 480,
                ml: { md: 3 },
                mb: { xs: 2, md: 1.5 },
                // line the top of the photo up with the first line of text
                mt: { md: 0.5 },
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.imageAlt ?? ''}
                loading="lazy"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '6px',
                  border: 1,
                  borderColor: 'divider',
                }}
              />
            </Box>
          )}
          {item.details}
        </Typography>
      )}
    </Box>
  </Box>
);

const NewsSection = () => {
  // newsList is newest first, so years come out in descending order
  const years = Array.from(new Set(newsList.map(yearOf)));

  return (
    <Box
      component="section"
      id="news"
      // tinted like Grants & Projects, so it stands apart from Publications above
      sx={{
        scrollMarginTop: { xs: 56, md: 64 },
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#131820' : '#F3F1EC'),
      }}
    >
      <Container sx={{ py: { xs: 5, md: 7 } }}>
        <PageHeader title="News & Events" />

        <Stack spacing={4}>
          {years.map((year) => (
            <Box key={year}>
              <SubHeading>{year}</SubHeading>
              <Stack component="ul" spacing={2} sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {newsList
                  .filter((item) => yearOf(item) === year)
                  .map((item, i) => (
                    <NewsEntry key={i} item={item} />
                  ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default NewsSection;
