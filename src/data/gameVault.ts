import { MEDIA_ASSETS } from './mediaAssets';
import tacticalArenaImg from '../assets/images/v4_tactical_arena_1795799827390.jpg';
import greyboxCourtImg from '../assets/images/interest_game_world_1795787623002.jpg';
import { filterVaultEntries } from '../utils/platformLogic';

export type VaultCategory =
  | 'All'
  | 'Browser Playable'
  | 'Roblox Experiences'
  | 'Concepts & Prototypes';

export type VaultStatus = 'Coming Soon' | 'In Development' | 'Archived Concept';

export interface VaultGameEntry {
  slug: string;
  index: string;
  title: string;
  category: Exclude<VaultCategory, 'All'>;
  status: VaultStatus;
  featured?: boolean;
  platformNote: string;
  coverImage: string;
  coverAlt: string;
  placeholderNote?: string;
  summary: string;
  description: string;
  controls: { key: string; action: string }[];
  embedUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  screenshots: { label: string; src: string; note: string }[];
  updateLog: { version: string; dateLabel: string; note: string }[];
}

export const VAULT_CATEGORIES: VaultCategory[] = [
  'All',
  'Browser Playable',
  'Roblox Experiences',
  'Concepts & Prototypes',
];

export const GAME_VAULT_CONTENT = {
  eyebrow: '04 · The Game Vault',
  title: 'THE GAME VAULT',
  subtitle: 'Discover. Launch. Experience.',
  architectureNotes: [
    {
      index: '01',
      title: 'Browser-Playable HTML5 Host',
      detail:
        'Dedicated sandboxed iframe stage prepared to mount original HTML5, Canvas, or WebGL builds directly inside individual game pages.',
    },
    {
      index: '02',
      title: 'Fullscreen & Control Stage',
      detail:
        'Full-viewport toggle with responsive containment and structured keyboard/mouse binding documentation.',
    },
    {
      index: '03',
      title: 'Honest Platform Launch',
      detail:
        'Browser builds mount live in-page once attached, while Roblox experiences connect transparently to the Roblox environment.',
    },
  ],
};

export const VAULT_GAMES: VaultGameEntry[] = [
  {
    slug: 'vault-flagship-slot',
    index: '01',
    title: 'Original Browser Game — Upcoming Release',
    category: 'Browser Playable',
    status: 'Coming Soon',
    featured: true,
    platformNote: 'HTML5 / WebGL Browser Container (Ready for Build Upload)',
    coverImage: MEDIA_ASSETS.gameHostingPlaceholder,
    coverAlt: 'Featured Game Vault artwork slot awaiting /images/image-3.png',
    placeholderNote:
      'Awaiting cover upload at /images/image-3.png — drop image-3.png into public/images/ or update src/data/mediaAssets.ts',
    summary:
      'Primary showcase slot prepared for an original browser-playable prototype — featuring cover framing, HTML5 stage wrapper, fullscreen toggle, and update tracking.',
    description:
      'The Game Vault is structured so original HTML5, WebGL, or interactive web builds can mount seamlessly inside the browser stage. Once an embedUrl is attached in src/data/gameVault.ts, the stage below launches live without requiring any layout changes.',
    controls: [
      { key: 'WASD / Arrows', action: 'Directional locomotion' },
      { key: 'Space / Shift', action: 'Jump, dash, or primary ability' },
      { key: 'F / Stage Button', action: 'Toggle Fullscreen Viewport' },
    ],
    screenshots: [
      {
        label: 'Featured Vault Cover (/images/image-3.png)',
        src: MEDIA_ASSETS.gameHostingPlaceholder,
        note: 'Primary showcase slot ready for /images/image-3.png.',
      },
    ],
    updateLog: [
      {
        version: 'Vault Shell v1.0',
        dateLabel: 'Ready',
        note: 'Individual detail view, HTML5 stage container, fullscreen controls, and category filter pipeline online.',
      },
    ],
  },
  {
    slug: 'tactical-fps',
    index: '02',
    title: 'Tactical FPS — Game Systems',
    category: 'Roblox Experiences',
    status: 'In Development',
    platformNote: 'Roblox Studio Experience · Native Roblox Client',
    coverImage: MEDIA_ASSETS.robloxLogo,
    coverAlt: 'Roblox Studio emblem for Tactical FPS',
    summary:
      'First-person tactical shooter architecture built around prepared Studio map spawns, assault rifle & handgun switching, fist-mode conditional double jump, dashes, and match UI.',
    description:
      'Developed inside Roblox Studio with Rojo and VS Code synchronization. Because Roblox experiences run natively inside the Roblox Client rather than embedded HTML5 iframes, this Vault entry documents the live controls, arena visuals, and systems progression.',
    controls: [
      { key: 'W A S D', action: 'Movement & sprint flow' },
      { key: 'Double Space (Fists)', action: 'Conditional double jump while unarmed' },
      { key: 'Shift / Q', action: 'Tactical dash impulse' },
      { key: '1 / 2 / 3', action: 'Assault rifle, handgun, or fist equip' },
    ],
    externalUrl: 'https://create.roblox.com/',
    externalLabel: 'Roblox Studio Workspace',
    screenshots: [
      {
        label: 'Tactical Arena Geometry Plate',
        src: tacticalArenaImg,
        note: 'Arena cover and sightline reference.',
      },
    ],
    updateLog: [
      {
        version: 'Active Exploration',
        dateLabel: 'In Development',
        note: 'Map layout and spawn placements prepared; exploring weapon switching, movement mobility, and match loop UI.',
      },
    ],
  },
  {
    slug: 'steal-a-fortune',
    index: '03',
    title: 'Steal A Fortune',
    category: 'Concepts & Prototypes',
    status: 'Archived Concept',
    platformNote: 'Roblox Progression Design Archive',
    coverImage: greyboxCourtImg,
    coverAlt: 'Tiered courtyard layout reference for Steal A Fortune',
    summary:
      'Earlier progression game concept spanning six escalating districts from Broke Block to Elite Estate with NPC steals, chases, and timed base crates.',
    description:
      'Preserved in The Game Vault as a documented design archive detailing zone progression, NPC chase mechanics, personal base timers, and speed upgrades.',
    controls: [
      { key: 'Movement', action: 'Extract crates & evade pursuing NPCs' },
      { key: 'Interact', action: 'Deposit crate into timed base slot' },
    ],
    screenshots: [
      {
        label: 'District Progression Reference',
        src: greyboxCourtImg,
        note: 'Spatial atmosphere plate representing escalating district boundaries.',
      },
    ],
    updateLog: [
      {
        version: 'Archived Design',
        dateLabel: 'Earlier Project',
        note: 'Six-area loop documented: Broke Block through Elite Estate.',
      },
    ],
  },
];

export function filterVaultGames(
  games: VaultGameEntry[],
  category: VaultCategory
): VaultGameEntry[] {
  return filterVaultEntries(games, category);
}
