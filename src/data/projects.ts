import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';
import physicsCyclotronImg from '../assets/images/interest_physics_cyclotron_1795787624568.jpg';
import techTopographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import graphicEditorialImg from '../assets/images/interest_graphic_editorial_1795787625405.jpg';
import archiveImg from '../assets/images/project_archive_study_1795764262764.jpg';

export type ProjectCategory =
  | 'All'
  | 'Game Development'
  | 'Science & Research'
  | 'Technology'
  | 'Creative Design'
  | 'Experiments';

export type ProjectStatus =
  | 'Template Concept'
  | 'In Exploration'
  | 'Prototype Ready'
  | 'Editable Entry';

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
  accentTone: 'evergreen' | 'stone' | 'forest' | 'ivory';
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'kinetic-arena-systems',
    slug: 'kinetic-arena-systems',
    name: 'Modular FPS & Movement Sandbox',
    category: 'Game Development',
    year: 'Editable',
    status: 'Template Concept',
    featured: true,
    coverImage: gameWorldImg,
    coverAlt:
      'Architectural 3D level design greybox courtyard with volumetric twilight lighting and spatial grid sightlines',
    description:
      'An expandable blueprint for original Roblox Studio and 3D FPS mechanics—covering character movement feel, combat state machines, greybox sightlines, and clean HUD feedback.',
    technologies: ['Roblox Studio', 'Luau', 'Movement Systems', 'Level Design'],
    link: 'https://github.com/your-username',
    linkLabel: 'Repository Placeholder',
    role: 'Systems & Level Concept (Editable)',
    accentTone: 'evergreen',
    overview:
      'Structured as a starter project slot for your Roblox Studio or original game systems. Highlights how movement responsiveness, vertical courtyard sightlines, and minimal combat UI work together before full art passes.',
    architectureNotes: [
      'Modular separation between character locomotion state, weapon recoil curves, and HUD telemetry.',
      'Greybox architectural layout prioritizing clean sightlines, flank routes, and vertical elevation.',
      'Prepared to link directly to a playable experience or Roblox place URL once published.',
    ],
  },
  {
    id: 'cyclotron-field-visualizer',
    slug: 'cyclotron-field-visualizer',
    name: 'Cyclotron & Lorentz Trajectory Study',
    category: 'Science & Research',
    year: 'Editable',
    status: 'Prototype Ready',
    featured: true,
    coverImage: physicsCyclotronImg,
    coverAlt:
      'Precision copper electromagnetic cyclotron coil and brass magnetic field poles on dark evergreen slate',
    description:
      'A computational physics and electromagnetism visualization exploring how perpendicular magnetic fields and alternating dee voltages accelerate charged particles along outward spirals.',
    technologies: ['Electromagnetism', 'Cyclotron Theory', 'TypeScript', 'Canvas Physics'],
    link: '#/experiments',
    linkLabel: 'Open Interactive Study',
    role: 'Research & Simulation (Editable)',
    accentTone: 'forest',
    overview:
      'Connects classical cyclotron equations (f = qB / 2πm) with a live visual simulation on the Experiments page—letting visitors adjust magnetic flux density and accelerating gap voltage in real time.',
    architectureNotes: [
      'Numerical integration of Lorentz force F = q(E + v × B) across alternating dee gap crossings.',
      'Visualizes orbital radius growth alongside kinetic energy gain without heavy math libraries.',
      'Easily extensible toward relativistic frequency correction studies.',
    ],
  },
  {
    id: 'ai-creative-pipeline',
    slug: 'ai-creative-pipeline',
    name: 'AI-Assisted Creative Tooling Workspace',
    category: 'Technology',
    year: 'Editable',
    status: 'In Exploration',
    featured: false,
    coverImage: techTopographyImg,
    coverAlt:
      'Milled dark evergreen slate and brushed bronze plates engraved with fine topographic contours',
    description:
      'A personal workflow study investigating how AI-assisted code generation, structured design tokens, and rapid prototyping turn raw technical ideas into working software.',
    technologies: ['React', 'TypeScript', 'AI Workflows', 'Static Architecture'],
    link: 'https://github.com/your-username',
    linkLabel: 'Workflow Placeholder',
    role: 'Builder & Experimenter (Editable)',
    accentTone: 'stone',
    overview:
      'Documents an intentional approach to AI-powered development where human taste, architectural boundaries, and visual restraint govern every generated output.',
    architectureNotes: [
      'Centralized typed data modules allow new projects, essays, and games to be added cleanly.',
      'Static-first build ensures instant deployment to GitHub Pages with zero backend maintenance.',
    ],
  },
  {
    id: 'velocity-motion-system',
    slug: 'velocity-motion-system',
    name: 'Velocity Rhythm & Editorial Identity System',
    category: 'Creative Design',
    year: 'Editable',
    status: 'Editable Entry',
    featured: false,
    coverImage: graphicEditorialImg,
    coverAlt:
      'Swiss typographic poster proofs on warm ivory cotton paper alongside an optical loupe and evergreen swatches',
    description:
      'An exploration bridging video velocity edits, keyframe easing curves, visual effects pacing, and editorial graphic typography into a unified digital brand language.',
    technologies: ['Typography', 'Velocity Curves', 'VFX Timing', 'Brand Systems'],
    link: '#/experiments',
    linkLabel: 'Inspect Curve Study',
    role: 'Visual & Motion Direction (Editable)',
    accentTone: 'ivory',
    overview:
      'Examines how high-contrast speed-ramps from velocity editing translate into smooth, restrained UI choreography—combining sharp timing peaks with calm settling tails.',
    architectureNotes: [
      'Defines custom cubic-bezier easing curves inspired by optical speed-ramp envelopes.',
      'Pairs high-contrast editorial serif display typography with disciplined geometric sans body copy.',
    ],
  },
  {
    id: 'topographic-sandbox-lab',
    slug: 'topographic-sandbox-lab',
    name: 'Organic Geometry & Shader Experiments',
    category: 'Experiments',
    year: 'Editable',
    status: 'Prototype Ready',
    featured: false,
    coverImage: archiveImg,
    coverAlt:
      'Archival geometric diagrams on cotton paper and brushed aluminum caliper on stone surface',
    description:
      'A modular collection of interactive mathematical sketches—combining pointer-reactive contour fields, golden-angle lattices, and atmospheric light studies.',
    technologies: ['HTML5 Canvas', 'SVG Math', 'Harmonic Motion', 'Interactive UI'],
    link: '#/experiments',
    linkLabel: 'Launch Sandbox',
    role: 'Experimental Design (Editable)',
    accentTone: 'stone',
    overview:
      'Serves as a living laboratory where visual and mathematical concepts are tested in isolation before graduating into full applications or game environments.',
    architectureNotes: [
      'Built strictly with lightweight native Canvas 2D and SVG primitives for mobile smoothness.',
      'Honors prefers-reduced-motion across every interactive canvas.',
    ],
  },
];
