import topographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import archiveImg from '../assets/images/project_archive_study_1795764262764.jpg';
import monographImg from '../assets/images/work_editorial_monograph_1795763312591.jpg';
import architectureImg from '../assets/images/work_systems_architecture_1795763311745.jpg';

export type ProjectCategory = 'All' | 'Web & Systems' | 'Interactive' | 'Design & Tooling';

export type ProjectStatus = 'Active' | 'Completed' | 'In Progress' | 'Concept';

export interface ProjectEntry {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  description: string;
  technologies: string[];
  link: string;
  linkLabel: string;
  role: string;
  overview: string;
  architectureNotes: string[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'meridian-topography',
    slug: 'meridian-topography',
    name: 'Meridian Field Atlas',
    category: 'Interactive',
    year: '2026',
    status: 'In Progress',
    featured: true,
    coverImage: topographyImg,
    coverAlt:
      'Precision-milled dark evergreen slate and brushed bronze plates engraved with fine topographic contour lines',
    description:
      'An interactive topographic elevation and daylight simulation workspace exploring how procedural terrain data can be rendered with calm editorial clarity.',
    technologies: ['TypeScript', 'HTML5 Canvas', 'WebGL', 'Procedural Noise'],
    link: 'https://github.com/your-username',
    linkLabel: 'View Repository',
    role: 'Creator & Architect (Template Entry)',
    overview:
      'Designed as an atmospheric terrain explorer where natural elevation contours meet crisp vector instrumentation. Built modularly so rendering kernels can later power interactive world maps or standalone exploration games.',
    architectureNotes: [
      'Decoupled elevation field generation from the Canvas/WebGL viewport renderer for deterministic replay.',
      'Structured color ramps around deep evergreen shadows and warm ivory contour isolines for sustained legibility.',
      'Engineered zero-dependency camera pan and zoom mechanics respecting reduced-motion preferences.',
    ],
  },
  {
    id: 'canopy-index',
    slug: 'canopy-index',
    name: 'Canopy Research Index',
    category: 'Web & Systems',
    year: '2025',
    status: 'Completed',
    featured: false,
    coverImage: archiveImg,
    coverAlt:
      'Archival index cards, geometric grid diagrams on cotton paper, and a brushed aluminum caliper on warm stone',
    description:
      'A structured personal knowledge archive and citation catalog built for fast static hosting, clean keyboard navigation, and zero runtime overhead.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Static Build'],
    link: 'https://github.com/your-username',
    linkLabel: 'Source Overview',
    role: 'Design & Engineering (Template Entry)',
    overview:
      'Created to organize technical notes, reading annotations, and architectural references into an enduring static publication hosted seamlessly on GitHub Pages.',
    architectureNotes: [
      'Structured all entries as strongly typed local modules for effortless Git version control.',
      'Implemented instant client-side filtering and full keyboard shortcut navigation.',
      'Added dedicated print stylesheets for exporting clean reference sheets.',
    ],
  },
  {
    id: 'solstice-system',
    slug: 'solstice-system',
    name: 'Solstice Editorial Kit',
    category: 'Design & Tooling',
    year: '2025',
    status: 'Active',
    featured: false,
    coverImage: monographImg,
    coverAlt:
      'Open linen-bound technical book resting on a pale oak desk beside a ceramic cup in morning daylight',
    description:
      'A disciplined typography scale, spacing system, and component library inspired by Swiss print monographs and natural light palettes.',
    technologies: ['Design Tokens', 'CSS Grid', 'TypeScript', 'Accessibility'],
    link: 'https://github.com/your-username',
    linkLabel: 'Inspect Tokens',
    role: 'System Author (Template Entry)',
    overview:
      'Establishes reusable tokens for serif display pairings, tabular numeric ledgers, and high-contrast light/dark surfaces without decorative clutter.',
    architectureNotes: [
      'Built strict WCAG AA contrast pairings across warm ivory and deep evergreen surfaces.',
      'Eliminated redundant pill chrome in favor of clean typographic separators and hairline borders.',
    ],
  },
  {
    id: 'limestone-gateway',
    slug: 'limestone-gateway',
    name: 'Spatial Layout Sandbox',
    category: 'Web & Systems',
    year: '2024',
    status: 'Concept',
    featured: false,
    coverImage: architectureImg,
    coverAlt:
      'Contemporary limestone and glass atrium with crisp geometric daylight shadows',
    description:
      'An architectural grid and asymmetric layout laboratory investigating how editorial proportions translate gracefully across desktop and mobile viewports.',
    technologies: ['CSS Subgrid', 'Motion', 'React', 'Responsive Systems'],
    link: 'https://github.com/your-username',
    linkLabel: 'Explore Concept',
    role: 'Frontend Exploration (Template Entry)',
    overview:
      'Tested fluid typographic clamping, viewport-anchored media frames, and lightweight route transitions under strict performance budgets.',
    architectureNotes: [
      'Constrained all scroll animations strictly to compositor properties (transform and opacity).',
      'Validated layout integrity from 360px mobile screens up to 1440px+ widescreen monitors.',
    ],
  },
];
