import { MEDIA_ASSETS } from './mediaAssets';
import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';
import { filterVaultEntries } from '../utils/platformLogic';

export type VaultCategory =
  | 'All'
  | 'Browser Playable'
  | 'Roblox Experiences'
  | 'Concepts & Prototypes';

export type VaultStatus = 'Coming Soon' | 'In Development' | 'Concept Archive' | 'Architecture Ready';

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
  subtitle: 'Interactive experiences, original games and worlds waiting to be explored.',
  architectureNotes: [
    {
      index: '01',
      title: 'Browser-Playable HTML5 Host',
      detail:
        'Dedicated sandboxed iframe stage prepared to mount WebGL, Canvas, or HTML5 builds directly inside individual game pages.',
    },
    {
      index: '02',
      title: 'Fullscreen & Responsive Controls',
      detail:
        'Native Fullscreen API toggle with responsive viewport containment and clean keyboard/mouse control guides.',
    },
    {
      index: '03',
      title: 'Platform-Honest Launching',
      detail:
        'Browser games launch in-page once uploaded, while Roblox Studio creations launch cleanly via official Roblox platform links rather than faked browser embeds.',
    },
  ],
};

export const VAULT_GAMES: VaultGameEntry[] = [
  {
    slug: 'vault-flagship-slot',
    index: '01',
    title: 'Original Web Prototype — Flagship Slot',
    category: 'Browser Playable',
    status: 'Coming Soon',
    featured: true,
    platformNote: 'HTML5 / WebGL Browser Container (Ready for Build Upload)',
    coverImage: MEDIA_ASSETS.gameHostingPlaceholder,
    coverAlt: 'Featured Game Vault artwork placeholder at /images/image-3.png',
    placeholderNote:
      'Awaiting cover upload at /images/image-3.png — add image-3.png to public/images/ or update src/data/mediaAssets.ts',
    summary:
      'Flagship showcase slot prepared for an original browser-playable game — complete with cover framing, HTML5 iframe mount, fullscreen toggle, and update notes.',
    description:
      'The Game Vault is architected so original HTML5, Three.js, or WebGL games can be uploaded cleanly and launched directly in the browser without redesigning the site. Once a build URL is attached to embedUrl in src/data/gameVault.ts, the stage below switches seamlessly into a live interactive game.',
    controls: [
      { key: 'WASD / Arrows', action: 'Movement & directional control (configured per build)' },
      { key: 'Space / Shift', action: 'Jump, dash, or primary mechanic' },
      { key: 'F / Button', action: 'Toggle Fullscreen stage mode' },
    ],
    screenshots: [
      {
        label: 'Featured Cover Plate (/images/image-3.png)',
        src: MEDIA_ASSETS.gameHostingPlaceholder,
        note: 'Primary featured cover slot awaiting /images/image-3.png upload.',
      },
    ],
    updateLog: [
      {
        version: 'Vault v1.0 Shell',
        dateLabel: 'Current',
        note: 'Prepared individual game route, HTML5 embed host container, fullscreen control bar, and category filters.',
      },
    ],
  },
  {
    slug: 'tactical-fps',
    index: '02',
    title: 'Tactical FPS — Game Systems',
    category: 'Roblox Experiences',
    status: 'In Development',
    platformNote: 'Roblox Studio Experience · Requires Roblox Client',
    coverImage: MEDIA_ASSETS.robloxLogo,
    coverAlt: 'Roblox Studio emblem for Tactical FPS',
    summary:
      'First-person tactical arena built around prepared Studio map geometry, assault rifle & handgun loadouts, fist-mode conditional double jump, dashes, and match HUD systems.',
    description:
      'Built inside Roblox Studio with Rojo and VS Code tooling. Because Roblox experiences run natively through the Roblox Client rather than embedded HTML5 iframes, this entry documents the live development loop, controls, and screenshots cleanly.',
    controls: [
      { key: 'W A S D', action: 'Directional locomotion & sprint' },
      { key: 'Double Space (Fists)', action: 'Conditional double jump while unarmed' },
      { key: 'Q / Shift', action: 'Tactical dash maneuver' },
      { key: '1 / 2 / 3', action: 'Assault rifle, sidearm, or fist equip' },
    ],
    externalUrl: 'https://create.roblox.com/',
    externalLabel: 'Roblox Studio Project Space',
    screenshots: [
      {
        label: 'Arena Concept Sightlines',
        src: gameWorldImg,
        note: 'Spatial greybox atmosphere reference while Studio screenshots are prepared.',
      },
    ],
    updateLog: [
      {
        version: 'Systems Exploration',
        dateLabel: 'Active',
        note: 'Map layout and spawn points prepared; iteratively testing weapon switching, fist double jump, and match loop UI.',
      },
    ],
  },
  {
    slug: 'steal-a-fortune',
    index: '03',
    title: 'Steal A Fortune',
    category: 'Concepts & Prototypes',
    status: 'Concept Archive',
    platformNote: 'Roblox Progression Concept · Pre-Release Design',
    coverImage: gameWorldImg,
    coverAlt: 'Architectural progression zone concept for Steal A Fortune',
    summary:
      'Earlier progression-economy concept spanning six urban zones from Broke Block to Elite Estate with NPC crate steals, chase evasion, and base upgrades.',
    description:
      'Preserved in The Game Vault as a documented design prototype illustrating zone scaling, crate rarity tiers, timed base openings, and NPC chase tension.',
    controls: [
      { key: 'Movement', action: 'Steal crates & evade pursuing NPCs back to home base' },
      { key: 'Interact', action: 'Deposit crate into personal base timer slot' },
    ],
    screenshots: [
      {
        label: 'Progression Zone Ladder Reference',
        src: gameWorldImg,
        note: 'Spatial reference illustrating tiered urban zone boundaries.',
      },
    ],
    updateLog: [
      {
        version: 'Design Archive',
        dateLabel: 'Earlier Concept',
        note: 'Documented full six-area progression hierarchy: Broke Block -> Working Town -> Business City -> Millionaire Heights -> Billionaire Boulevard -> Elite Estate.',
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
