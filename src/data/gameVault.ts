import { MEDIA_ASSETS } from './mediaAssets';
import tacticalArenaImg from '../assets/images/v4_tactical_arena_1795799827390.jpg';
import greyboxCourtImg from '../assets/images/interest_game_world_1795787623002.jpg';
import vaultStageImg from '../assets/images/vault_stage_preview_1795804597989.jpg';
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
  status?: VaultStatus;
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
  title: 'YOUR NEXT EXPERIENCE STARTS HERE.',
  subtitle:
    'An independent game discovery and hosting platform structured for upcoming HTML5/WebGL prototypes, Roblox worlds, and design archives.',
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
    platformNote: 'HTML5 / WebGL Browser Stage — Coming Soon',
    coverImage: vaultStageImg,
    coverAlt: 'Architectural 3D dark slate courtyard stage prepared for an upcoming browser game release',
    placeholderNote: 'Coming Soon — HTML5 / WebGL playable prototype stage prepared for launch.',
    summary:
      'Primary showcase slot prepared for an original browser-playable prototype — featuring cover framing, HTML5 stage wrapper, fullscreen toggle, and update tracking.',
    description:
      'The Game Vault is structured so original HTML5, WebGL, or interactive web builds launch cleanly inside the dedicated browser stage alongside keyboard controls, build logs, and fullscreen expansion.',
    controls: [
      { key: 'WASD / Arrows', action: 'Directional locomotion' },
      { key: 'Space / Shift', action: 'Jump, dash, or primary ability' },
      { key: 'F / Stage Button', action: 'Toggle Fullscreen Viewport' },
    ],
    screenshots: [
      {
        label: 'Stage Concept Architecture',
        src: vaultStageImg,
        note: 'Atmospheric geometric level concept prepared for the upcoming browser release.',
      },
    ],
    updateLog: [
      {
        version: 'Stage Architecture',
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
    platformNote: 'Roblox Studio Experience · Technical System Showcase',
    coverImage: MEDIA_ASSETS.robloxLogo,
    coverAlt: 'Roblox Studio emblem for Tactical FPS',
    summary:
      'First-person tactical shooter architecture built around prepared Studio map spawns, assault rifle & handgun switching, fist-mode conditional double jump, dashes, and match UI.',
    description:
      'Developed inside Roblox Studio with Rojo and VS Code synchronization. Because Roblox experiences run natively inside the Roblox Client rather than embedded HTML5 iframes, this Vault entry documents the live controls, arena visuals, and system interactions.',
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
        version: 'System Architecture',
        dateLabel: 'Documented Systems',
        note: 'Prepared Studio map spawns coordinated with assault rifle and handgun switching, fist-mode conditional double jump, directional dash, and match-loop HUD.',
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
