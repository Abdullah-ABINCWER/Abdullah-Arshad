import graphicEditorialImg from '../assets/images/interest_graphic_editorial_1795787625405.jpg';
import techTopographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import workMonographImg from '../assets/images/work_editorial_monograph_1795763312591.jpg';

export interface VisualArtworkSlot {
  id: string;
  index: string;
  title: string;
  discipline: string;
  status: string;
  image: string;
  imageAlt: string;
  summary: string;
  editableNote: string;
}

export const CREATIVE_LAB_CONTENT = {
  eyebrow: '05 · The Creative Lab',
  title: 'THE CREATIVE LAB',
  subtitle: 'Visual ideas, digital experiments and creative exploration.',
  disciplines: [
    'Graphic design',
    'Video editing',
    'Velocity editing',
    'Visual effects',
    'Digital branding',
    'Typography',
    'Presentation design',
    'Visual storytelling',
    'Interactive experiments',
  ],

  visualDesign: {
    eyebrow: '01 — VISUAL DESIGN',
    heading: 'Typography, Layout & Digital Branding',
    intro:
      'Exploring visual hierarchy, editorial composition, color discipline, and presentation craft. Slots below pair real visual studies with editable frames ready for future graphic uploads — without invented client commissions.',
    items: [
      {
        id: 'vd-typography',
        index: '01',
        title: 'Editorial Typography & Grid Rhythm',
        discipline: 'Typography · Layout Systems',
        status: 'Ongoing Visual Study',
        image: graphicEditorialImg,
        imageAlt: 'Typographic poster proofs on warm ivory paper alongside an optical loupe',
        summary:
          'Studying contrast between classic serif display headlines, disciplined body measure, and technical monospace annotations.',
        editableNote: 'Replaceable artwork slot in src/data/creativeLab.ts',
      },
      {
        id: 'vd-identity',
        index: '02',
        title: 'Monograph & Presentation Craft',
        discipline: 'Presentation Design · Visual Storytelling',
        status: 'Ongoing Visual Study',
        image: workMonographImg,
        imageAlt: 'Minimalist bound editorial monograph on warm limestone surface',
        summary:
          'Structuring technical concepts and pitch ideas into calm, readable spreads where negative space guides attention.',
        editableNote: 'Replaceable artwork slot in src/data/creativeLab.ts',
      },
      {
        id: 'vd-material',
        index: '03',
        title: 'Natural Palette & Topographic Branding',
        discipline: 'Digital Branding · Surface Exploration',
        status: 'System Language Study',
        image: techTopographyImg,
        imageAlt: 'Evergreen slate plate with brushed bronze contour engraving',
        summary:
          'Combining deep evergreen, soft stone, warm ivory, and restrained champagne accents into cohesive digital brand systems.',
        editableNote: 'Replaceable artwork slot in src/data/creativeLab.ts',
      },
    ] as VisualArtworkSlot[],
  },

  videoMotion: {
    eyebrow: '02 — VIDEO & MOTION',
    heading: 'Velocity Editing, Pacing & Visual Effects',
    intro:
      'Studying how speed-ramp timing curves create momentum and impact in video editing, motion graphics, and UI transitions. Scrub the live timing curve below to compare linear travel against tuned velocity ramps.',
    notes: [
      {
        index: '01',
        title: 'Velocity Curve Control',
        detail: 'Pinning keyframe beats so acceleration peaks cleanly on impact frames before settling into calm motion.',
      },
      {
        index: '02',
        title: 'Composited Restraint in VFX',
        detail: 'Using depth haze, subtle lighting shifts, and scale continuity instead of distracting screen-shake clutter.',
      },
      {
        index: '03',
        title: 'Cross-Medium Timing',
        detail: 'Translating the same ease-out-expo curves from timeline editors straight into web motion.',
      },
    ],
  },

  digitalExperiments: {
    eyebrow: '03 — DIGITAL EXPERIMENTS',
    heading: 'Interactive Canvases & Algorithmic Form',
    intro:
      'Browser-native experiments combining math, organic geometry, and responsive pointer physics.',
  },
};
