import gameHorizonImg from '../assets/images/game_horizon_concept_1795764262626.jpg';
import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';

export type GameStatus = 'Coming Soon' | 'In Concept' | 'Playable';

export interface GameUpdate {
  date: string;
  title: string;
  note: string;
}

export interface GameEntry {
  id: string;
  slug: string;
  title: string;
  genre: string;
  status: GameStatus;
  tagline: string;
  description: string;
  coverArt: string;
  coverAlt: string;
  screenshots: { src: string; alt: string; caption: string }[];
  embedUrl?: string;
  supportsBuiltInPreview: boolean;
  controls: string[];
  updates: GameUpdate[];
}

/**
 * Future Game Integration Switch:
 * Keep false while the website remains focused on your personal brand.
 * Flip to true when an original game or playable build is ready for the main navbar.
 */
export const GAMES_CONFIG = {
  showInPrimaryNav: false,
  sectionTitle: 'Interactive Worlds & Upcoming Games',
  sectionSubtitle:
    'A dedicated, expandable architecture prepared for original games, Roblox Studio companions, and browser-playable experiences—kept discreet until releases are ready.',
};

export const GAMES: GameEntry[] = [
  {
    id: 'meridian-courtyard',
    slug: 'meridian-courtyard',
    title: 'Project Meridian (Template Slot)',
    genre: 'Tactical Movement & Exploration · Concept',
    status: 'Coming Soon',
    tagline: 'Greybox architecture, kinetic movement loops, and atmospheric lighting studies.',
    description:
      'An expandable game detail template ready for future Roblox Studio or browser-playable releases. Supports cover artwork, screenshot galleries, play controls, embedded playable builds, and development updates.',
    coverArt: gameHorizonImg,
    coverAlt:
      'Misty evergreen valley at dawn with a geometric stone observatory overlooking a still lake',
    screenshots: [
      {
        src: gameHorizonImg,
        alt: 'Atmospheric dawn basin concept visual',
        caption: 'Environment Study 01 — Dawn Basin & Horizon Atmosphere',
      },
      {
        src: gameWorldImg,
        alt: 'Brutalist courtyard greybox level layout with sightlines',
        caption: 'Level Study 02 — Courtyard Greybox & Vertical Sightlines',
      },
    ],
    supportsBuiltInPreview: true,
    controls: [
      'Click / Drag — Inspect interactive terrain canvas',
      'WASD / Mouse — Planned core movement & aim loop',
      'Tab / Esc — Planned tactical HUD & pause overlay',
    ],
    updates: [
      {
        date: 'Architecture Ready',
        title: 'Game Detail & Playable Host Wired',
        note: 'Supports external iframe embeds, custom HTML5/WebGL canvases, screenshot lightboxes, and release changelogs.',
      },
    ],
  },
];
