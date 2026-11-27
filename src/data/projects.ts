import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';
import techTopographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import gameHorizonImg from '../assets/images/game_horizon_concept_1795764262626.jpg';

export type ProjectCategory =
  | 'All'
  | 'Game Development'
  | 'Creative Technology'
  | 'Interactive Experiences'
  | 'Future';

export type ProjectStatus =
  | 'Ongoing Exploration'
  | 'Concept & Prototyping'
  | 'Upcoming Destination'
  | 'Reserved Slot';

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  featured: boolean;
  coverImage?: string;
  coverAlt?: string;
  description: string;
  focusAreas: string[];
  link: string;
  linkLabel: string;
  overview: string;
  notes: string[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'roblox-development',
    number: '01',
    slug: 'roblox-development',
    name: 'ROBLOX DEVELOPMENT',
    category: 'Game Development',
    status: 'Ongoing Exploration',
    featured: true,
    coverImage: gameWorldImg,
    coverAlt:
      'Architectural 3D level design greybox courtyard with volumetric twilight lighting and spatial grid sightlines',
    description:
      'Exploring Roblox Studio, creating original gameplay systems, developing interactive worlds and turning game concepts into playable experiences.',
    focusAreas: ['Roblox Studio', 'Gameplay Systems', 'Level Design', 'Interactive Worlds'],
    link: '#/games',
    linkLabel: 'Open Games Architecture',
    overview:
      'An ongoing creative track dedicated to building inside Roblox Studio—studying character movement, FPS mechanics, combat feel, progression structures, and atmospheric world design without inventing completed commercial releases.',
    notes: [
      'Modular Luau system architecture designed for responsive movement and crisp feedback.',
      'Greybox spatial testing focused on sightlines, vertical traversal, and pacing.',
      'Prepared to link directly to playable Roblox Studio places when ready.',
    ],
  },
  {
    id: 'innovation',
    number: '02',
    slug: 'innovation',
    name: 'INNOVATION',
    category: 'Creative Technology',
    status: 'Concept & Prototyping',
    featured: true,
    coverImage: techTopographyImg,
    coverAlt:
      'Milled dark evergreen slate and brushed bronze plates engraved with fine topographic contours',
    description:
      'Exploring unconventional ideas, experimenting with technology and transforming concepts into creative digital projects.',
    focusAreas: ['Creative Technology', 'AI-Assisted Workflows', 'Interactive Prototyping', 'Visual Systems'],
    link: '#/experiments',
    linkLabel: 'Open Interactive Lab',
    overview:
      'A space for bridging scientific curiosity, modern web technologies, AI-powered workflows, and visual design—testing unconventional concepts through interactive prototypes like the Cyclotron Orbit Simulator and Velocity Curve Lab.',
    notes: [
      'Connects physics concepts, motion design, and clean frontend engineering.',
      'Every study starts as a focused prototype before expanding into larger tools.',
    ],
  },
  {
    id: 'game-hosting',
    number: '03',
    slug: 'game-hosting',
    name: 'GAME HOSTING',
    category: 'Interactive Experiences',
    status: 'Upcoming Destination',
    featured: false,
    coverImage: gameHorizonImg,
    coverAlt:
      'Misty evergreen mountain valley at dawn with a geometric stone observatory overlooking a still lake',
    description:
      'An upcoming destination for discovering and playing original games directly through my personal website.',
    focusAreas: ['Playable Web Builds', 'Game Pages', 'Screenshots & Updates', 'Direct Hosting'],
    link: '#/games',
    linkLabel: 'Preview Hosting Template',
    overview:
      'Built directly into this website’s architecture so future original games can launch with dedicated detail pages, cover artwork, screenshot galleries, control guides, development logs, and embedded playable canvases.',
    notes: [
      'Supports both custom HTML5/WebGL canvases and external iframe game embeds.',
      'Kept discreet until the first original game milestone is ready for public play.',
    ],
  },
  {
    id: 'reserved-future-content',
    number: '04',
    slug: 'reserved-future-content',
    name: 'RESERVED FOR FUTURE CONTENT',
    category: 'Future',
    status: 'Reserved Slot',
    featured: false,
    description:
      'Leave this slot ready for upcoming projects, experiments, or personal creations to be added later—without fabricated details.',
    focusAreas: ['Editable Placeholder', 'Future Release'],
    link: '#/contact',
    linkLabel: 'Collaborate or Inquire',
    overview:
      'This entry is intentionally kept clean and unpopulated in src/data/projects.ts so new projects can be dropped in seamlessly without rewriting page layouts or inventing placeholder accomplishments.',
    notes: [
      'Edit title, category, cover image, and links in src/data/projects.ts whenever you are ready.',
    ],
  },
];
