import { MEDIA_ASSETS } from './mediaAssets';

export type ProjectCategory =
  | 'All'
  | 'Game Development'
  | 'Science & Technology'
  | 'Interactive Experiences'
  | 'Reserved';

export type ProjectImagePresentation =
  | 'logo'
  | 'editorial-photo'
  | 'placeholder-ready'
  | 'reserved';

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  subtitle: string;
  status: string;
  coverImage?: string;
  coverAlt: string;
  placeholderNote?: string;
  imagePresentation: ProjectImagePresentation;
  description: string;
  focusAreas: string[];
  link: string;
  linkLabel: string;
  overview: string;
  notes: string[];
  isReserved?: boolean;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'roblox-development',
    number: '01',
    slug: 'roblox-development',
    name: 'ROBLOX DEVELOPMENT',
    category: 'Game Development',
    subtitle: 'Roblox Studio · Systems & Interactive Worlds',
    status: 'Active Exploration',
    coverImage: MEDIA_ASSETS.robloxLogo,
    coverAlt: 'Roblox official geometric brand emblem',
    imagePresentation: 'logo',
    description:
      'Exploring Roblox Studio, creating original gameplay systems, developing interactive worlds and turning game concepts into playable experiences.',
    focusAreas: ['Roblox Studio', 'Luau Scripting', 'Gameplay Systems', 'World Building'],
    link: '#/experiments',
    linkLabel: 'Explore Motion & Physics Labs',
    overview:
      'A dedicated track focused on building inside Roblox Studio—developing responsive character controllers, modular gameplay loops, spatial level design, and clean interfaces that turn raw mechanics into playable worlds.',
    notes: [
      'Designing original gameplay systems and movement mechanics from first principles.',
      'Structuring modular Luau scripts and level layouts for iteration and playtesting.',
      'Prepared to showcase playable experiences and place links as builds mature.',
    ],
  },
  {
    id: 'innovation',
    number: '02',
    slug: 'innovation',
    name: 'INNOVATION',
    category: 'Science & Technology',
    subtitle: 'Creative Technology · Science & Experimentation',
    status: 'Ongoing Inquiry',
    coverImage: MEDIA_ASSETS.cyclotronPhoto,
    coverAlt:
      'Historical laboratory photograph of researchers standing beside a large electromagnetic cyclotron accelerator',
    imagePresentation: 'editorial-photo',
    description:
      'Exploring unconventional ideas, experimenting with technology and transforming concepts into creative digital projects.',
    focusAreas: ['Creative Technology', 'Physics & Engineering', 'Prototyping', 'Experimental Tools'],
    link: '#/experiments',
    linkLabel: 'Open Interactive Experiments',
    overview:
      'Bridging curiosity in physics, electromagnetism, and modern software—investigating unconventional concepts and translating scientific and technical principles into interactive digital experiments.',
    notes: [
      'Inspired by experimental engineering and foundational scientific instrumentation.',
      'Connecting physics concepts—such as cyclotron particle dynamics—with interactive browser simulations.',
      'Testing new AI-assisted and procedural workflows to move quickly from concept to working prototype.',
    ],
  },
  {
    id: 'game-hosting',
    number: '03',
    slug: 'game-hosting',
    name: 'GAME HOSTING',
    category: 'Interactive Experiences',
    subtitle: 'Web Destination · Original Playable Builds',
    status: 'Upcoming Destination',
    coverImage: MEDIA_ASSETS.gameHostingPlaceholder,
    coverAlt: 'Game Hosting destination visual slot',
    placeholderNote: 'Visual slot ready at /images/image-3.png',
    imagePresentation: 'placeholder-ready',
    description:
      'An upcoming destination for discovering and playing original games directly through my personal website.',
    focusAreas: ['Playable Web Builds', 'Game Archive', 'Direct Hosting', 'Interactive Showcase'],
    link: '#/games',
    linkLabel: 'Inspect Games Space',
    overview:
      'Designed as an integrated home within this personal website for hosting original browser-playable experiences and companion game showcases—bringing interactive projects directly to visitors without leaving the studio.',
    notes: [
      'Modular hosting architecture built under the Games section with gallery, controls, and runtime support.',
      'Image slot centrally configured at /images/image-3.png in src/data/mediaAssets.ts.',
      'Ready to publish original playable builds as soon as they are complete.',
    ],
  },
  {
    id: 'reserved-future-content',
    number: '04',
    slug: 'reserved-future-content',
    name: 'RESERVED FOR FUTURE CONTENT',
    category: 'Reserved',
    subtitle: 'Open Slot · Upcoming Release',
    status: 'Reserved Slot',
    coverAlt: 'Reserved entry for future project content',
    imagePresentation: 'reserved',
    description:
      'This entry is reserved for upcoming projects, technical experiments, and creative work to be published here later.',
    focusAreas: ['Open Slot', 'Future Project'],
    link: '#/contact',
    linkLabel: 'Get in Touch',
    overview:
      'An intentional open slot in the catalogue kept ready for future content without fabricating completed work or placeholder achievements.',
    notes: [
      'Add title, category, description, and media directly in src/data/projects.ts when ready.',
      'Supports full project detail pages, category filtering, and editorial visual framing.',
    ],
    isReserved: true,
  },
];
