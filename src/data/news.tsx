import React from 'react';
import { Link as MuiLink } from '@mui/material';
import { publicationAnchor } from './publications';
import { projectAnchor } from './projects';

export interface NewsItem {
  // "Mon YYYY", or just "YYYY" when the month is not known
  date: string;
  text: React.ReactNode;
  // optional photo shown as a small thumbnail at the end of the line, e.g. '/news/vis-2026.jpg'
  image?: string;
  // where the thumbnail links to (defaults to the image itself)
  imageHref?: string;
  // alt text for the photo, shown in the News & Events section
  imageAlt?: string;
  // longer description shown only in the News & Events section, not in the "Latest" box
  details?: React.ReactNode;
}

// A paper title, semibold like in the Publications list, linking to its entry there.
// Venues are written in <i>, also matching Publications.
const Paper = ({ title }: { title: string }) => (
  <MuiLink href={`#${publicationAnchor(title)}`} color="inherit" underline="hover" sx={{ fontWeight: 600 }}>
    {title}
  </MuiLink>
);

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <MuiLink href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </MuiLink>
);

// Newest first. The "Latest" box under the bio shows the first few; the News & Events section lists them all.
export const newsList: NewsItem[] = [
  {
    date: 'Nov 2026',
    text: (
      <>
        Co-organised with <Ext href="https://sites.google.com/view/mchen">Prof Min Chen</Ext> the{' '}
        <strong>Workshop on Data Infrastructure for Machine Learning and a Case Study of PDE Discovery</strong> at
        Pembroke College, Oxford.
      </>
    ),
    image: '/news/pde-workshop-pembroke-2026.jpg',
    imageAlt: 'Workshop participants in the quad at Pembroke College, Oxford',
    details: (
      <>
        <p>
          On 20 November 2026 we brought together researchers working across numerical modelling, machine learning,
          visualisation, and software infrastructure around one question: what do PDE-based modelling scientists
          actually need?
        </p>
        <p>
          <Ext href="https://www.linkedin.com/in/afrah-farea-a79495224/">Dr. Afrah Farea</Ext> presented the state of
          the art in ML for PDEs; <Ext href="https://pdritsos.com/">Dr. Panagiotis (Panos) D. Ritsos</Ext> spoke on
          adding advanced visualisation to infrastructure-based services; and{' '}
          <Ext href="https://vcg.leeds.ac.uk/profiles/carr/">Prof Hamish Carr</Ext> discussed comparing experimental
          data with numerical and ML modelling results. I presented our work on software infrastructure for numerical
          modelling and ML, drawing on experience supporting epidemiological modelling and how those lessons carry over
          to ML.
        </p>
        <p>
          Participants came from STFC Scientific Computing, the UK Atomic Energy Authority, the University of Oxford
          (Department of Engineering Science and Oxford e-Research Centre), Bangor University, King&apos;s College
          London, the University of Leeds, and the University of Bradford. The workshop is part of the EPSRC-funded
          project{' '}
          <MuiLink href={`#${projectAnchor('mlinfra')}`} sx={{ fontStyle: 'italic' }}>
            A Long-term VIS-enabled Infrastructure for Supporting ML-assisted Human Decision-making
          </MuiLink>{' '}
          (VIS4ML4HD).{' '}
          <Ext href="https://www.linkedin.com/feed/update/urn:li:activity:7531310505009827840/">LinkedIn post</Ext>
        </p>
      </>
    ),
  },
  {
    date: 'Nov 2026',
    text: (
      <>
        Poster <Paper title="From Visual Multiplexing to Zebra Maps" /> (Y. Xing, A. Farea, S. Khan, and M. Chen)
        presented at <i>IEEE VIS 2026</i> in Paris.
      </>
    ),
    details: (
      <>
        <p>
          Training ML models for PDEs means comparing several fields at once, and global loss curves hide local detail.
          Side-by-side heatmaps of reference solutions, predictions, and PDE residuals make viewers match patterns
          across separate panels. The poster shows how visual multiplexing - layering several encodings in one view -
          lets people perceptually de-multiplex and compare multiple variables directly.{' '}
          <Ext href="/papers/multiplex-poster-vis-2026.pdf">Poster (PDF)</Ext> ·{' '}
          <Ext href="https://www.linkedin.com/feed/update/urn:li:activity:7526673839297138690/">LinkedIn post</Ext>
        </p>
      </>
    ),
  },
  {
    date: '2026',
    text: (
      <>
        Joined the International Programme Committees of <i>EuroVis 2027</i> and <i>SCC 2026</i>.
      </>
    ),
  },
  {
    date: '2026',
    text: (
      <>
        <Paper title="Meta-Storyboard Using Feature-Action Patterns: Concept, Techniques, and Case Studies" /> published
        in <i>Computer Graphics Forum</i> (<Ext href="https://doi.org/10.1111/cgf.70652">DOI</Ext>).
      </>
    ),
  },
  {
    date: '2026',
    text: (
      <>
        <Paper title="Visualization Support for Training PINNs as PDE Solvers" /> presented at the{' '}
        <i>1st Engineering CCP Conference</i> in Oxford.
      </>
    ),
  },
  {
    date: 'Oct 2025',
    text: (
      <>
        Paper accepted at <i>HiPC 2025</i>, Hyderabad:{' '}
        <Paper title="Multi-Objective Loss Balancing in Physics-Informed Neural Networks for Fluid Flow Applications" />
        .
      </>
    ),
  },
  {
    date: 'Sep 2025',
    text: (
      <>
        <Paper title="Data Virtualization for Machine Learning" /> presented at <i>SCC 2025</i> in Hong Kong.
      </>
    ),
  },
];
