import { MEDIA_ASSETS } from './mediaAssets';
import tacticalArenaImg from '../assets/images/v4_tactical_arena_1795799827390.jpg';
import greyboxCourtImg from '../assets/images/interest_game_world_1795787623002.jpg';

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
  title: 'WORLDS ARE BUILT. EXPERIENCES ARE ENGINEERED.',
  subtitle:
    'Designing tactical gameplay mechanics, movement systems, spatial arenas, and modular Lua / Luau architectures inside Roblox Studio.',
  logo: MEDIA_ASSETS.robloxLogo,
  logoAlt: 'Roblox Studio emblem',

  interestsSection: {
    eyebrow: 'Section A · Focus Areas',
    heading: 'Core Roblox Disciplines',
    intro:
      'Systems and design disciplines actively explored inside Roblox Studio — connecting spatial arenas, Lua / Luau gameplay logic, combat feel, and clear player HUDs.',
    groups: [
      {
        index: '01',
        label: 'Combat & Movement',
        items: [
          'FPS systems',
          'Character movement',
          'Combat mechanics',
          'Interactive UI',
        ],
      },
      {
        index: '02',
        label: 'Systems & Worlds',
        items: [
          'Roblox Studio',
          'Lua / Luau & gameplay architecture',
          'NPC systems',
          'World-building',
          'Game progression',
        ],
      },
      {
        index: '03',
        label: 'Workflow & Iteration',
        items: [
          'AI-assisted development',
          'Rojo + VS Code modular pipelines',
        ],
      },
    ],
  },

  tacticalFps: {
    eyebrow: 'Section B · Featured Project',
    title: 'TACTICAL FPS — GAME SYSTEMS',
    status: 'In Development',
    summary:
      'An active tactical first-person shooter project built around prepared map geometry and spawn placements inside Roblox Studio. While I direct map layout, spawn architecture, and gameplay structure, modular Lua / Luau systems are actively explored and iterated using AI-assisted workflows.',
    ownershipNote:
      'Current status: In Development — all systems below represent active mechanics in exploration and prototyping, not a finished commercial release.',
    systemGroups: [
      {
        id: 'combat',
        label: 'Arsenal & Combat',
        items: [
          { name: 'Assault rifle', detail: 'Primary automatic weapon module calibrated for mid-range sightlines and recoil recovery.' },
          { name: 'Handgun', detail: 'Fast-draw sidearm backup with clean close-range handling and swap responsiveness.' },
          { name: 'First-person combat', detail: 'Viewmodel alignment, fire feedback, hit registration logic, and camera responsiveness.' },
          { name: 'Fist melee', detail: 'Unarmed close-quarters option integrated directly with agile movement states.' },
          { name: 'Grenade utility', detail: 'Thrown tactical utility built around bounce timing, area pressure, and cover clearing.' },
        ],
      },
      {
        id: 'movement',
        label: 'Movement & Mobility',
        items: [
          { name: 'Sprint', detail: 'Responsive sprint cadence balanced against weapon raise and engagement timing.' },
          { name: 'Dash', detail: 'Short directional impulse to cross angles or disengage safely behind arena cover.' },
          { name: 'Conditional double jump', detail: 'Fist-equipped vertical double jump rewarding tactical weapon stowing for traversal.' },
        ],
      },
      {
        id: 'match',
        label: 'Match Loop & Structure',
        items: [
          { name: 'Deployment', detail: 'Structured entry pipeline moving players cleanly onto prepared Studio map spawns.' },
          { name: 'Match timer', detail: 'Round countdown structure pacing tactical engagements and round resets.' },
          { name: 'Score system', detail: 'Session scoring loop tracking eliminations and round momentum.' },
          { name: 'Map boundaries', detail: 'Spatial boundary containment aligned cleanly with outer arena architecture.' },
        ],
      },
    ],
    screenshotSlots: [
      {
        id: 'fps-slot-1',
        label: 'Plate 01 · Arena Layout & Spatial Sightlines',
        caption: 'Tactical arena level geometry & cover blockout for first-person sightlines.',
        src: tacticalArenaImg,
        isConceptPlate: true,
      },
      {
        id: 'fps-slot-2',
        label: 'Plate 02 · Workspace & Match Telemetry Architecture',
        caption: 'Modular Studio system layout coordinating spawns, round clock & HUD state.',
        src: greyboxCourtImg,
        isConceptPlate: false,
      },
    ],
  },

  stealAFortune: {
    eyebrow: 'Earlier Project (Archived)',
    title: 'STEAL A FORTUNE',
    status: 'Archived Concept · Early Design',
    summary:
      'An earlier original game concept centered on risk-and-reward stealth extraction: infiltrate escalating urban districts guarded by pursuing NPCs, steal money crates, escape back to a personal base, unlock timed rewards, and reinvest earnings into movement speed and base progression.',
    loopSteps: [
      { step: '01', title: 'Infiltrate & Steal', detail: 'Target NPC-guarded money crates positioned across tiered city blocks.' },
      { step: '02', title: 'NPC Chase', detail: 'Trigger active pursuit requiring quick escape routing back toward base.' },
      { step: '03', title: 'Personal Base', detail: 'Deposit carried crates onto base pads to initiate timed unlocks.' },
      { step: '04', title: 'Timers & Progression', detail: 'Open rarity crates to fund player speed progression and base upgrades.' },
    ],
    areas: [
      { tier: '01', name: 'Broke Block', note: 'Starter district introducing basic money crates and forgiving escape routes.' },
      { tier: '02', name: 'Working Town', note: 'Increased NPC patrol awareness and tighter crate extraction timing.' },
      { tier: '03', name: 'Business City', note: 'Multi-lane urban streets built for higher movement speed upgrades.' },
      { tier: '04', name: 'Millionaire Heights', note: 'Higher-rarity crate tiers protected by faster NPC pursuit rules.' },
      { tier: '05', name: 'Billionaire Boulevard', note: 'High-stakes extraction loops built around upgraded mobility.' },
      { tier: '06', name: 'Elite Estate', note: 'Endgame vault compound holding top-tier crate progression targets.' },
    ],
  },

  workflow: {
    eyebrow: 'Section D · Development Pipeline',
    heading: 'How Studio Builds Come Together',
    intro:
      'Bridging spatial world creation inside Roblox Studio with structured file trees and responsible AI-assisted systems iteration.',
    stages: [
      {
        step: '01',
        tool: 'Roblox Studio',
        role: 'Level Geometry & Testing',
        detail: 'Constructing playable arena proportions, lighting, spawns, and direct runtime playtests.',
      },
      {
        step: '02',
        tool: 'Rojo Sync',
        role: 'Workspace Bridge',
        detail: 'Synchronizing external source directories straight into Roblox Studio Services cleanly.',
      },
      {
        step: '03',
        tool: 'VS Code',
        role: 'Luau Module Editing',
        detail: 'Structuring server, client, and shared gameplay constants in readable text files.',
      },
      {
        step: '04',
        tool: 'AI-Assisted Systems',
        role: 'Rapid Exploration',
        detail: 'Testing gameplay ideas, debugging edge cases, and iterating faster with AI coding assistance.',
      },
    ],
  },

  gallery: [
    {
      slug: 'tactical-fps-systems',
      index: '01',
      title: 'Tactical FPS — Combat & Movement Architecture',
      category: 'Current Build',
      status: 'In Development',
      image: tacticalArenaImg,
      imageAlt: '3D tactical greybox arena environment with spatial cover blocks',
      placeholderSlot: 'Tactical arena geometry & sightline planning study',
      summary:
        'Prepared Studio map geometry and spawn setup paired with 12 planned combat, mobility, and match-loop systems under active prototyping.',
      notes: [
        'Prepared map layout and spawn locations built directly inside Roblox Studio.',
        'Combat, fist-mode conditional double jump, dash, and match systems actively in development.',
        'Built around Rojo + VS Code modular code organization.',
      ],
    },
    {
      slug: 'steal-a-fortune-concept',
      index: '02',
      title: 'Steal A Fortune — Zone & Crate Progression',
      category: 'Archive Concept',
      status: 'Archived Concept',
      image: greyboxCourtImg,
      imageAlt: 'Architectural multi-tier courtyard layout reference for Steal A Fortune',
      placeholderSlot: 'Archived progression layout study across six urban zones',
      summary:
        'Six-district urban stealth-and-chase design spanning Broke Block through Elite Estate with timed base unlocks and speed progression.',
      notes: [
        'Archived earlier original game concept documenting full core loop and zone hierarchy.',
        'Includes NPC stealing, chase pressure, crate opening timers, and base upgrades.',
      ],
    },
    {
      slug: 'rojo-studio-workflow',
      index: '03',
      title: 'Rojo & Luau Project Workspace',
      category: 'Workflow Study',
      status: 'Active Pipeline',
      image: MEDIA_ASSETS.robloxLogo,
      imageAlt: 'Roblox Studio emblem',
      placeholderSlot: 'Modular Roblox Studio + Rojo + VS Code development structure',
      summary:
        'Modular workspace organization connecting VS Code scripts and Rojo sync into Roblox Studio runtime testing.',
      notes: [
        'Clean separation between shared tables, client viewmodels/UI, and server authority.',
        'Supports methodical experimentation without spaghetti Studio scripts.',
      ],
    },
  ] as RobloxGalleryItem[],
};
