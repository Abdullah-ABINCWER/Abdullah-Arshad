import consoleVisualImg from '../assets/images/v4_studio_console_1795799848985.jpg';
import tacticalArenaImg from '../assets/images/v4_tactical_arena_1795799827390.jpg';
import vfxMotionImg from '../assets/images/v4_vfx_motion_1795799827220.jpg';
import vaultStageImg from '../assets/images/vault_stage_preview_1795804597989.jpg';
import { MEDIA_ASSETS } from './mediaAssets';

export const BRAND = {
  name: 'Abdullah Arshad',
  monogram: 'AA',
  tagline: "Think Beyond. Build What's Next.",
  socials: [
    { label: 'Roblox Creator', href: 'https://create.roblox.com/', handle: 'Roblox Studio' },
    { label: 'GitHub', href: 'https://github.com/', handle: 'GitHub' },
  ],
};

export interface NavItem {
  index: string;
  label: string;
  path: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { index: '01', label: 'Home', path: '/' },
  { index: '02', label: 'Roblox', path: '/roblox' },
  { index: '03', label: 'Innovation', path: '/innovation' },
  { index: '04', label: 'Game Vault', path: '/game-vault' },
  { index: '05', label: 'Creative Lab', path: '/creative-lab' },
  { index: '06', label: 'About', path: '/about' },
];

export const INTRO_SEQUENCE = {
  brandLabel: 'Abdullah Arshad',
  statement: "THINK BEYOND. BUILD WHAT'S NEXT.",
  supportingLine:
    'Exploring technology, developing interactive experiences and turning ambitious ideas into reality.',
  skipLabel: 'Skip Intro',
  enterLabel: 'Enter Platform',
};

export const HOME_CONTENT = {
  eyebrow: 'Abdullah Arshad · Digital Creator Platform',
  headlineLine1: 'THINK BEYOND.',
  headlineLine2: "BUILD WHAT'S NEXT.",
  supportingDescription:
    'Game development, technology, innovation and creative experimentation — a space for ideas that become real experiences.',
  primaryCta: 'EXPLORE MY WORK',
  secondaryCta: 'ENTER THE GAME VAULT',

  introduction: {
    eyebrow: '01 · Core Direction',
    heading: 'Where game mechanics, scientific inquiry, and digital design meet.',
    lead: 'This platform brings together my active explorations across Roblox development, physics and cyclotron theory, original game concepts, and visual motion craft — treated as connected engineering problems rather than isolated hobbies.',
    secondary:
      'Every project is documented honestly around how it actually works, what stage it is in, and where the next iteration leads.',
    pillars: [
      {
        index: '01',
        title: 'EXPLORE',
        description: 'Breaking open how game loops, physical laws, and software architectures operate beneath the surface.',
      },
      {
        index: '02',
        title: 'EXPERIMENT',
        description: 'Iterating mechanics, physics simulations, and velocity curves directly inside live workspaces.',
      },
      {
        index: '03',
        title: 'BUILD',
        description: 'Turning raw prototypes into playable worlds, clear systems, and focused digital craft.',
      },
    ],
  },

  areasOfExploration: {
    eyebrow: '02 · Disciplines',
    heading: 'Four Domains Driving the Platform',
    intro:
      'Each track reinforces the next — gameplay responsiveness sharpens UI clarity, while physics modeling keeps interactive software grounded.',
    items: [
      {
        number: '01',
        id: 'game-development',
        title: 'Roblox & Game Development',
        subtitle: 'Gameplay Systems & World Architecture',
        route: '/roblox',
        routeLabel: 'Open Roblox Space',
        summary:
          'Developing original FPS mechanics, movement feel, combat interactions, and progression economies inside Roblox Studio — pairing clean map geometry with modular Lua / Luau experimentation.',
        focusPoints: [
          'Roblox Studio & Lua / Luau Systems',
          'First-Person Combat & Movement Feel',
          'NPC Behavior & Progression Loops',
          'AI-Assisted Systems Prototyping',
        ],
        image: tacticalArenaImg,
        imageAlt: '3D tactical greybox arena environment with electric blue spatial grid lines',
      },
      {
        number: '02',
        id: 'science-innovation',
        title: 'Innovation & Science',
        subtitle: 'Electromagnetism, Cyclotrons & Physics',
        route: '/innovation',
        routeLabel: 'Open Innovation Lab',
        summary:
          'Investigating how magnetic fields steer charged particles — uniting Lorentz force equations and cyclotron resonance study with a low-voltage educational demonstrator concept and live orbit simulation.',
        focusPoints: [
          'Electromagnetism & Field Geometry',
          'Cyclotron Resonance Principles',
          'Quantum Concepts & Calculations',
          'Safe Low-Voltage Demonstrator Study',
        ],
        image: MEDIA_ASSETS.cyclotronPhoto,
        imageAlt: 'Historical laboratory photograph of researchers next to a cyclotron apparatus',
      },
      {
        number: '03',
        id: 'technology-experimentation',
        title: 'Systems & Technical Tooling',
        subtitle: 'Rojo, VS Code & Future Hosting',
        route: '/game-vault',
        routeLabel: 'Inspect The Game Vault',
        summary:
          'Connecting local development environments like VS Code and Rojo with structured game vault architecture built to host future original browser prototypes seamlessly.',
        focusPoints: [
          'Rojo + VS Code Sync Architecture',
          'HTML5 / WebGL Vault Staging',
          'Fullscreen Interactive Stage Shell',
          'Iterative AI-Assisted Debugging',
        ],
        image: consoleVisualImg,
        imageAlt: 'Minimalist dark developer hardware station displaying 3D wireframe geometry',
      },
      {
        number: '04',
        id: 'digital-creativity',
        title: 'Creative Lab & VFX',
        subtitle: 'Velocity Editing, Motion & Typography',
        route: '/creative-lab',
        routeLabel: 'Enter Creative Lab',
        summary:
          'Exploring graphic design, velocity speed-ramp timing curves, visual effects layering, and interactive wave/harmonic canvases.',
        focusPoints: [
          'Velocity Editing & Speed Ramps',
          'Graphic Design & Digital Branding',
          'Visual Effects & Lighting Restraint',
          'Typography & Presentation Craft',
        ],
        image: vfxMotionImg,
        imageAlt: 'Abstract digital motion design composition with electric blue and cyan refractions',
      },
    ],
  },

  featuredWork: {
    eyebrow: '03 · Active Work',
    heading: 'Builds, Research & Prototypes',
    intro:
      'Focused modules across Roblox systems, cyclotron research, original game hosting, and visual craft.',
    entries: [
      {
        index: '01',
        title: 'Tactical FPS — Game Systems',
        category: 'Roblox Development',
        status: 'In Development',
        summary:
          'First-person combat foundation featuring prepared Studio map geometry, assault rifle & handgun switching, fist-mode double jump, dash utility, and match HUD.',
        image: MEDIA_ASSETS.robloxLogo,
        imageAlt: 'Roblox Studio emblem',
        imageKind: 'squircle' as const,
        route: '/roblox',
        cta: 'Inspect FPS Systems',
      },
      {
        index: '02',
        title: 'Exploring the Cyclotron',
        category: 'Innovation & Science',
        status: 'Theory & Interactive Model',
        summary:
          'Examining electromagnetic particle confinement, Lorentz force trajectories, and safe low-voltage educational demonstrator architecture.',
        image: MEDIA_ASSETS.cyclotronPhoto,
        imageAlt: 'Researchers standing beside an early electromagnetic cyclotron',
        imageKind: 'editorial' as const,
        route: '/innovation',
        cta: 'Open Research Page',
      },
      {
        index: '03',
        title: 'The Game Vault',
        category: 'Original Game Hosting',
        status: 'Architecture Ready · Coming Soon',
        summary:
          'Dedicated browser game showcase built to launch future HTML5/WebGL prototypes cleanly with controls documentation and fullscreen viewport mode.',
        image: vaultStageImg,
        imageAlt: 'Architectural dark stone game stage courtyard illuminated with subtle blue and cyan rim lines',
        imageKind: 'vault' as const,
        route: '/game-vault',
        cta: 'Open The Game Vault',
      },
      {
        index: '04',
        title: 'Velocity, VFX & Visual Systems',
        category: 'Creative Lab',
        status: 'Interactive Studies',
        summary:
          'Live speed-ramp timing curves, pointer-reactive vector interference fields, harmonic phase matrices, and graphic layout studies.',
        image: vfxMotionImg,
        imageAlt: 'Abstract electric blue and cyan geometric VFX visual study',
        imageKind: 'editorial' as const,
        route: '/creative-lab',
        cta: 'Visit Creative Lab',
      },
    ],
  },

  currentDirection: {
    eyebrow: '04 · Trajectory',
    heading: 'Focused on what ships next.',
    summary:
      'Advancing gameplay system mastery inside Roblox Studio, grounding electromagnetic curiosity in interactive simulations, and preparing The Game Vault for original releases.',
    tracks: [
      {
        code: 'TRACK 01',
        title: 'Tactical FPS Mechanics & Arena Flow',
        detail:
          'Connecting prepared map spawns with responsive fist-mode double jump, dash bursts, weapon handling, and combat HUD clarity.',
      },
      {
        code: 'TRACK 02',
        title: 'Cyclotron & Field Equations',
        detail:
          'Deepening notes on dee-gap alternating phase resonance while maintaining strict clarity on low-voltage educational demonstrators.',
      },
      {
        code: 'TRACK 03',
        title: 'Browser Game Vault Infrastructure',
        detail:
          'Finalizing embed wrappers, control maps, and release logging so upcoming HTML5 prototypes mount cleanly.',
      },
      {
        code: 'TRACK 04',
        title: 'Motion Curves & Creative Direction',
        detail:
          'Refining timing curves, geometric visual systems, and sharp typographic contrast across edits and interfaces.',
      },
    ],
  },

  closing: {
    headline: 'EXPLORE THE PLATFORM.',
    copy: 'Jump directly into active Roblox systems, physics exploration, the future Game Vault, or interactive visual experiments.',
    destinations: [
      { index: '01', label: 'Roblox Systems', path: '/roblox' },
      { index: '02', label: 'Innovation & Science', path: '/innovation' },
      { index: '03', label: 'The Game Vault', path: '/game-vault' },
      { index: '04', label: 'Creative Lab', path: '/creative-lab' },
      { index: '05', label: 'About Abdullah', path: '/about' },
    ],
  },
};

export const ABOUT_CONTENT = {
  eyebrow: '06 · About Abdullah Arshad',
  headline: 'BEHIND THE IDEAS.',
  quote:
    'I enjoy looking past the surface of technology and games — figuring out how systems work, testing what happens when rules change, and building ideas into interactive form.',
  studioVisual: consoleVisualImg,
  studioVisualAlt: 'Dark developer workstation displaying 3D wireframe mesh on monitor',
  chapters: [
    {
      index: '01',
      label: 'Interests',
      title: 'Driven by games, physics, and interactive systems',
      body: 'My curiosity lives where game development, physical science, software experimentation, and creative design overlap. Whether breaking down why movement feels sharp in an FPS or tracing how magnetic fields bend moving charges, I want to understand the mechanics underneath.',
    },
    {
      index: '02',
      label: 'Design Language',
      title: 'Clarity, geometry, and deliberate contrast',
      body: 'Effective digital platforms feel engineered rather than decorated. Clean spatial layout, legible type hierarchy, restrained lighting, and purposeful motion ensure each build or experiment communicates immediately without noise.',
    },
    {
      index: '03',
      label: 'Workflow',
      title: 'Pairing Studio design with modern tooling',
      body: 'Across Roblox Studio, Rojo, VS Code, and web prototypes, I pair spatial level building and system direction with AI-assisted coding workflows — accelerating iteration while critically reviewing how each mechanic behaves.',
    },
    {
      index: '04',
      label: 'First Principles',
      title: 'Honest exploration over inflated claims',
      body: 'Complex fields like electromagnetism, cyclotron geometry, or networked gameplay require step-by-step rigor. Every section here documents active progress, educational demonstrators, and works-in-progress candidly.',
    },
    {
      index: '05',
      label: 'Forward Path',
      title: 'Built to evolve with upcoming releases',
      body: 'As Tactical FPS advances, physics experiments expand, and original browser builds land inside The Game Vault, this platform serves as the live hub for everything built next.',
    },
  ],
  principles: [
    'Understand core mechanics or physical laws before adding surface polish.',
    'Document development stages and experimental limits honestly.',
    'Treat responsiveness, motion curves, and layout precision as functional craft.',
    'Build modular foundations ready for future expansion.',
  ],
};
