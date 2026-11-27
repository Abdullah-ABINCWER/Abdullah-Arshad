import { MEDIA_ASSETS } from './mediaAssets';
import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';

export interface RobloxGalleryItem {
  slug: string;
  index: string;
  title: string;
  category: 'Current Build' | 'Archive Concept' | 'Workflow Study';
  status: string;
  image?: string;
  imageAlt: string;
  placeholderSlot: string;
  summary: string;
  notes: string[];
}

export const ROBLOX_CONTENT = {
  eyebrow: '02 · Roblox Development',
  title: 'ROBLOX DEVELOPMENT',
  subtitle: 'From gameplay systems to entire interactive worlds.',
  logo: MEDIA_ASSETS.robloxLogo,
  logoAlt: 'Roblox Studio emblem',

  interestsSection: {
    eyebrow: 'Section A · Focus Taxonomy',
    heading: 'My Development Interests',
    intro:
      'The core areas I actively explore and refine across Roblox Studio — spanning player feel, spatial layout, systems design, and tooling.',
    groups: [
      {
        index: '01',
        label: 'Systems & Combat',
        items: [
          'Gameplay programming',
          'Game mechanics',
          'Character movement',
          'Combat systems',
        ],
      },
      {
        index: '02',
        label: 'Worlds & Loops',
        items: [
          'Roblox Studio',
          'NPC behaviour',
          'World-building',
          'Progression systems',
          'Game economy design',
        ],
      },
      {
        index: '03',
        label: 'Interface & Workflow',
        items: [
          'Interactive interfaces',
          'AI-assisted development',
        ],
      },
    ],
  },

  tacticalFps: {
    eyebrow: 'Section B · Current FPS Development',
    title: 'TACTICAL FPS — GAME SYSTEMS',
    status: 'In Development / Exploration',
    summary:
      'An active tactical first-person shooter project built around prepared map geometry and spawn placements inside Roblox Studio. While I lead the spatial map layout and overall design direction, gameplay systems are being prototyped and iterated with AI-assisted coding workflows.',
    ownershipNote:
      'Map design and spawn locations are prepared cleanly inside Studio; programming systems are actively in exploration rather than a finalized commercial release.',
    systemGroups: [
      {
        id: 'combat',
        label: 'Arsenal & Combat',
        items: [
          { name: 'Deployment system', detail: 'Structured entry flow moving players from lobby readiness onto prepared map spawn points.' },
          { name: 'Assault rifle & handgun', detail: 'Primary rifle and sidearm loadout switching with distinct fire pacing and recoil behavior.' },
          { name: 'First-person combat', detail: 'Viewmodel framing, hit registration foundations, and camera responsiveness.' },
          { name: 'Fist-based melee', detail: 'Unarmed close-quarters option paired directly with agile movement states.' },
          { name: 'Grenade utility', detail: 'Thrown tactical utility designed around spatial timing and map cover.' },
        ],
      },
      {
        id: 'movement',
        label: 'Movement & Mobility',
        items: [
          { name: 'Conditional double jump when using fists', detail: 'Mobility trade-off rewarding players who stow firearms for vertical traversal.' },
          { name: 'Dash mechanics', detail: 'Short directional burst to clear sightlines or reposition between cover.' },
          { name: 'Sprinting', detail: 'Paced movement state balanced against weapon readiness and stamina/flow.' },
        ],
      },
      {
        id: 'match',
        label: 'Match Loop & HUD',
        items: [
          { name: 'Match timer', detail: 'Clean round-duration structure anchoring objective urgency and resets.' },
          { name: 'Score system', detail: 'Tracking eliminations and round momentum across sessions.' },
          { name: 'Map boundaries', detail: 'Clear spatial containment boundaries integrated with arena architecture.' },
          { name: 'Combat-oriented UI', detail: 'Minimal HUD layout focused on ammo state, cooldown readability, and match clock.' },
        ],
      },
    ],
    screenshotSlots: [
      {
        id: 'fps-slot-1',
        label: 'Slot 01 · Arena Spawn & Sightlines',
        caption: 'Editable screenshot slot ready for Tactical FPS Roblox Studio map capture.',
        src: gameWorldImg,
        isConceptPlate: true,
      },
      {
        id: 'fps-slot-2',
        label: 'Slot 02 · First-Person Loadout & HUD',
        caption: 'Reserved for live Tactical FPS viewmodel and combat UI screenshots.',
        src: '/images/roblox-fps-hud-slot.png',
        isConceptPlate: false,
      },
    ],
  },

  stealAFortune: {
    eyebrow: 'Archive / Earlier Projects',
    title: 'STEAL A FORTUNE',
    status: 'Archive Game Concept · Pre-Release Design',
    summary:
      'An earlier original game concept structured around risk-and-reward stealth progression: players infiltrate zones guarded by pursuing NPCs, steal money crates, return safely to their personal base, unlock timed rewards, and reinvest earnings into speed upgrades and base progression.',
    loopSteps: [
      { step: '01', title: 'Infiltrate & Steal', detail: 'Target NPC-held money crates across tiered urban zones.' },
      { step: '02', title: 'NPC Chase', detail: 'Trigger pursuit mechanics requiring movement timing and escape routing.' },
      { step: '03', title: 'Return to Base', detail: 'Secure carried crates inside personal base before interception.' },
      { step: '04', title: 'Timed Unlocks & Upgrades', detail: 'Open rarity-tiered crates on timers to fund speed progression, base upgrades, and optional game monetisation.' },
    ],
    areas: [
      { tier: '01', name: 'Broke Block', note: 'Entry risk zone with basic crate payouts and forgiving escape routes.' },
      { tier: '02', name: 'Working Town', note: 'Increased patrol density introducing tighter crate-carry timing.' },
      { tier: '03', name: 'Business City', note: 'Multi-lane street geometry rewarding higher player speed tiers.' },
      { tier: '04', name: 'Millionaire Heights', note: 'Elevated crate rarities guarded by faster NPC pursuit behavior.' },
      { tier: '05', name: 'Billionaire Boulevard', note: 'High-stakes extraction loops built for upgraded movement builds.' },
      { tier: '06', name: 'Elite Estate', note: 'Top-tier vault compound anchoring endgame progression and rare drops.' },
    ],
    mechanicsSummary: [
      'Player speed progression loop',
      'NPC money-crate stealing & chase state machine',
      'Personal base crate storage & timed reward openings',
      'Crate rarity tiers, base upgrades & monetisation architecture',
    ],
  },

  workflow: {
    eyebrow: 'Section D · Development Pipeline',
    heading: 'Game Development Workflow',
    intro:
      'Exploring how modern local tooling connects with Roblox Studio to organize scripts cleanly and iterate responsibly with AI assistance.',
    stages: [
      {
        step: '01',
        tool: 'Roblox Studio',
        role: 'Spatial Scene & Testing',
        detail: 'Constructing arena geometry, lighting, spawn locations, and testing mechanics directly inside the engine.',
      },
      {
        step: '02',
        tool: 'Rojo Sync',
        role: 'Local-to-Studio Bridge',
        detail: 'Mapping local project directories cleanly into Roblox Studio Services in real time.',
      },
      {
        step: '03',
        tool: 'VS Code',
        role: 'Structured Project Files',
        detail: 'Organizing Luau modules, configuration tables, and shared constants in clean readable text files.',
      },
      {
        step: '04',
        tool: 'AI-Assisted Coding',
        role: 'Exploration & Iteration',
        detail: 'Using AI tools to brainstorm system architectures, debug state edge cases, and learn implementation patterns faster without claiming professional mastery.',
      },
    ],
  },

  gallery: [
    {
      slug: 'tactical-fps-systems',
      index: '01',
      title: 'Tactical FPS — Combat & Movement Architecture',
      category: 'Current Build',
      status: 'In Development / Exploration',
      image: gameWorldImg,
      imageAlt: 'Greybox architectural arena representing Tactical FPS spatial planning',
      placeholderSlot: 'Replace image in src/data/roblox.ts with Roblox Studio screenshot when captured',
      summary:
        'Arena geometry and spawn locations paired with modular first-person weapon, fist-mode conditional double jump, dash, grenade, and match timer exploration.',
      notes: [
        'Prepared map layout and spawn architecture built inside Roblox Studio.',
        'Combat and movement scripts currently being explored via Rojo + VS Code + AI assistance.',
        'Designed for future live gameplay captures and update logs.',
      ],
    },
    {
      slug: 'steal-a-fortune-concept',
      index: '02',
      title: 'Steal A Fortune — Progression Economy Map',
      category: 'Archive Concept',
      status: 'Archive Concept',
      image: '/images/steal-a-fortune-slot.png',
      imageAlt: 'Steal A Fortune zone progression concept slot',
      placeholderSlot: 'Editable cover slot — add concept map image when available',
      summary:
        'Six-zone urban progression loop moving players from Broke Block up through Elite Estate through NPC crate thefts, chases, base storage, and speed upgrades.',
      notes: [
        'Earlier original concept focusing on clear economic progression and risk/reward chase pacing.',
        'Documented honestly as a design archive rather than a published game.',
      ],
    },
    {
      slug: 'rojo-studio-workflow',
      index: '03',
      title: 'Rojo & Studio Modular Workspace',
      category: 'Workflow Study',
      status: 'Active Tooling Practice',
      image: MEDIA_ASSETS.robloxLogo,
      imageAlt: 'Roblox Studio emblem',
      placeholderSlot: 'Editable workflow capture slot',
      summary:
        'Connecting local Luau project trees in VS Code via Rojo into Roblox Studio for cleaner file structure and easier system iteration.',
      notes: [
        'Separates server, client, and shared modules clearly for modular experimentation.',
        'Supports iterative learning alongside AI-assisted debugging.',
      ],
    },
  ] as RobloxGalleryItem[],
};
