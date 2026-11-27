export type ExperimentInteractiveKind = 'contour-field' | 'harmonic-grid' | 'spec-only';

export interface ExperimentEntry {
  id: string;
  number: string;
  title: string;
  discipline: string;
  year: string;
  status: string;
  summary: string;
  hypothesis: string;
  interactiveKind: ExperimentInteractiveKind;
  tags: string[];
}

export const EXPERIMENTS: ExperimentEntry[] = [
  {
    id: 'contour-field',
    number: 'EXP—01',
    title: 'Sunlight & Contour Flow Field',
    discipline: 'Generative Canvas · Natural Motion',
    year: '2026',
    status: 'Interactive Prototype',
    summary:
      'A real-time topographic wave surface rendered on HTML5 Canvas. Move your cursor across the field or adjust relief density to observe how organic elevation curves respond to subtle light.',
    hypothesis:
      'Organic movement feels most serene when driven by continuous sine harmonics rather than random jitter.',
    interactiveKind: 'contour-field',
    tags: ['Canvas 2D', 'Harmonic Math', 'Pointer Physics'],
  },
  {
    id: 'harmonic-grid',
    number: 'EXP—02',
    title: 'Botanical Ratio Lattice',
    discipline: 'Algorithmic Geometry · SVG',
    year: '2025',
    status: 'Interactive Prototype',
    summary:
      'An interactive phyllotaxis and golden-angle spiral study demonstrating how simple angular increments produce balanced natural structures.',
    hypothesis:
      'Varying divergence angles by fractions of a degree reveals distinct spiral families found in pinecones and seed heads.',
    interactiveKind: 'harmonic-grid',
    tags: ['SVG Geometry', 'Golden Angle', 'Real-Time Controls'],
  },
  {
    id: 'editorial-pace',
    number: 'EXP—03',
    title: 'Measured Reading Rhythm',
    discipline: 'Typography · Interface Study',
    year: '2025',
    status: 'Documented Study',
    summary:
      'An investigation into optimal measure (62ch–68ch), warm paper luminance (#F4F1E8), and relaxed line-height for long-form technical reading without eye strain.',
    hypothesis:
      'Replacing stark #FFFFFF backgrounds with low-saturation warm ivory significantly improves reading comfort over 20-minute sessions.',
    interactiveKind: 'spec-only',
    tags: ['Editorial Type', 'Contrast Math', 'Ergonomics'],
  },
  {
    id: 'ambient-state-machine',
    number: 'EXP—04',
    title: 'Deterministic Scene Loader',
    discipline: 'Game Architecture · Precursor',
    year: '2026',
    status: 'In Research',
    summary:
      'A lightweight state transition protocol designed to mount future interactive game canvases inside a static portfolio without bloating the initial bundle.',
    hypothesis:
      'Lazy-loaded route modules keep personal websites fast while allowing full interactive experiences on demand.',
    interactiveKind: 'spec-only',
    tags: ['Code Splitting', 'State Machines', 'Web Runtime'],
  },
];
