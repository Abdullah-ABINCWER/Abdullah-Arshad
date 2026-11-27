import gameHorizonImg from '../assets/images/game_horizon_concept_1795764262626.jpg';
import topographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';

export type GameStatus = 'Coming Soon' | 'In Development' | 'Playable';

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
 * Set SHOW_GAMES_IN_PRIMARY_NAV to true once your first playable title
 * is ready to be promoted directly into the main top navigation bar.
 * Even when false, the dedicated Games section remains accessible via #/games
 * and subtle archive links so the architecture is ready whenever you are.
 */
export const GAMES_CONFIG = {
  showInPrimaryNav: false,
  sectionTitle: 'Interactive Worlds & Future Games',
  sectionSubtitle:
    'An extensible corner of this platform reserved for original interactive experiences, atmospheric prototypes, and playable web games.',
};

export const GAMES: GameEntry[] = [
  {
    id: 'vale-of-meridian',
    slug: 'vale-of-meridian',
    title: 'Vale of Meridian',
    genre: 'Atmospheric Exploration · Concept',
    status: 'Coming Soon',
    tagline: 'Navigate misty alpine ridges, align stone observatories, and chart shifting dawn light.',
    description:
      'An upcoming minimalist exploration study centered on quiet navigation, environmental acoustics, and tactile topographic cartography. Built to run directly inside the browser once playable milestones are ready.',
    coverArt: gameHorizonImg,
    coverAlt:
      'Misty evergreen mountain valley at dawn with a geometric stone observatory overlooking a still lake',
    screenshots: [
      {
        src: gameHorizonImg,
        alt: 'Dawn valley concept frame showing stone observatory and lake',
        caption: 'Concept Study 01 — Dawn Basin & Stone Observatory',
      },
      {
        src: topographyImg,
        alt: 'Topographic bronze relief plate representing map navigation UI',
        caption: 'Concept Study 02 — Tactile Contour Cartography',
      },
    ],
    supportsBuiltInPreview: true,
    controls: [
      'Click / Drag — Survey terrain horizon',
      'Scroll / Pinch — Adjust field scale',
      'Space — Toggle atmospheric compass overlay',
    ],
    updates: [
      {
        date: 'November 2026',
        title: 'Architecture & Canvas Host Prepared',
        note: 'Established the dedicated game routing, artwork frames, update log, and embeddable runtime container for future releases.',
      },
      {
        date: 'October 2026',
        title: 'Visual Direction & Color Study',
        note: 'Completed initial atmospheric key art balancing deep evergreen fog with warm dawn illumination.',
      },
    ],
  },
];
