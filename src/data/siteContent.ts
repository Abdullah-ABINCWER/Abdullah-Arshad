import heroCanopyImg from '../assets/images/hero_sunlight_canopy_1795764260835.jpg';
import atelierDeskImg from '../assets/images/about_atelier_desk_1795764260763.jpg';
import portraitImg from '../assets/images/abdullah_portrait_1795763312800.jpg';
import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';
import techTopographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import graphicEditorialImg from '../assets/images/interest_graphic_editorial_1795787625405.jpg';
import { MEDIA_ASSETS } from './mediaAssets';

export const BRAND = {
  name: 'Abdullah Arshad',
  monogram: 'AA',
  tagline: 'Nature · Technology · Science · Digital Creativity',
  email: 'hello@abdullaharshad.example',
  location: 'Editable Location · Open to Collaboration',
  heroVisual: heroCanopyImg,
  aboutVisual: atelierDeskImg,
  aboutVisualAlt:
    'Sunlit walnut desk overlooking misty hills with an open sketchbook and stone vessel',
  portraitVisual: portraitImg,
  portraitVisualAlt:
    'Editorial studio portrait frame reserved for Abdullah Arshad',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username', handle: '@your-username' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-profile', handle: 'in/your-profile' },
    { label: 'X / Twitter', href: 'https://x.com/your-handle', handle: '@your-handle' },
    { label: 'Roblox Creator', href: 'https://create.roblox.com/', handle: 'Roblox Studio' },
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

export const CONTACT_NAV_ITEM: NavItem = {
  index: '07',
  label: 'Contact',
  path: '/contact',
};

export const INTRO_SEQUENCE = {
  brandLabel: 'Abdullah Arshad',
  statement: 'CURIOUS BY NATURE. BUILT TO CREATE.',
  supportingLine:
    'Exploring technology, developing interactive experiences, questioning how things work and turning ambitious ideas into reality.',
  skipLabel: 'Skip Intro',
  enterLabel: 'Enter Platform',
};

export const HOME_CONTENT = {
  eyebrow: 'Personal Digital Platform · Abdullah Arshad',
  headlineLine1: 'CURIOUS BY NATURE.',
  headlineLine2: 'BUILT TO CREATE.',
  supportingDescription:
    'Exploring technology, developing interactive experiences, questioning how things work and turning ambitious ideas into reality.',
  primaryCta: 'Explore Roblox Work',
  secondaryCta: 'Discover Explorations',

  introduction: {
    eyebrow: '01 · Introduction',
    heading: 'An independent platform built around curiosity, systems, and craft.',
    lead: 'I am interested in game development, scientific innovation, emerging technology, and digital creativity — treating every subject as a workspace for asking how things function beneath the surface and building prototypes from first principles.',
    secondary:
      'Rather than separating art from mechanics or physics from software, this platform brings my active explorations together in one structured place.',
    pillars: [
      {
        index: '01',
        title: 'EXPLORE',
        description: 'Questioning underlying mechanisms before accepting surface explanations.',
      },
      {
        index: '02',
        title: 'EXPERIMENT',
        description: 'Testing physics models, Roblox mechanics, and visual timing in small iterations.',
      },
      {
        index: '03',
        title: 'BUILD',
        description: 'Shaping raw concepts into playable loops, clear tools, and expressive design.',
      },
    ],
  },

  areasOfExploration: {
    eyebrow: '02 · Areas of Exploration',
    heading: 'Four Disciplines Shaping My Work',
    intro:
      'Each discipline informs the others — spatial logic from world-building feeds interface structure, while physical laws sharpen how systems behave.',
    items: [
      {
        number: '01',
        id: 'game-development',
        title: 'Game Development',
        subtitle: 'Interactive Systems & Player Feel',
        route: '/roblox',
        routeLabel: 'Open Roblox Studio Space',
        summary:
          'Developing original game concepts and gameplay architecture inside Roblox Studio — focusing on movement responsiveness, combat pacing, NPC logic, spatial level design, and clear in-game UI.',
        focusPoints: [
          'Roblox Studio & Luau Architecture',
          'Tactical FPS Movement & Combat Loops',
          'World-Building & Progression Concepts',
          'AI-Assisted System Prototyping',
        ],
        image: gameWorldImg,
        imageAlt:
          'Architectural 3D level design greybox courtyard with twilight lighting and spatial sightlines',
      },
      {
        number: '02',
        id: 'science-innovation',
        title: 'Science & Innovation',
        subtitle: 'Electromagnetism, Cyclotrons & Inquiry',
        route: '/innovation',
        routeLabel: 'Open Innovation Lab',
        summary:
          'Investigating how electromagnetic fields guide charged particles — pairing theoretical physics research and Lorentz force equations with a safe, low-voltage educational cyclotron demonstrator and interactive trajectory simulation.',
        focusPoints: [
          'Electromagnetism & Magnetic Field Geometry',
          'Cyclotron Principles & Resonance',
          'Quantum Concepts & Calculations',
          'Low-Voltage Demonstrator Research',
        ],
        image: MEDIA_ASSETS.cyclotronPhoto,
        imageAlt:
          'Historical laboratory photograph of researchers standing alongside an electromagnetic cyclotron apparatus',
      },
      {
        number: '03',
        id: 'technology-experimentation',
        title: 'Technology & Experimentation',
        subtitle: 'Modern Tooling, Rojo & AI Workflows',
        route: '/creative-lab',
        routeLabel: 'Inspect Digital Experiments',
        summary:
          'Connecting local engineering tools such as VS Code and Rojo with AI-assisted coding and interactive browser canvases to accelerate solo prototyping without skipping structural understanding.',
        focusPoints: [
          'Rojo + VS Code Studio Synchronization',
          'AI-Assisted Systems Exploration',
          'Interactive Browser Simulations',
          'Structured Technical Documentation',
        ],
        image: techTopographyImg,
        imageAlt:
          'Precision-milled dark evergreen slate and brushed bronze plates engraved with topographic contour lines',
      },
      {
        number: '04',
        id: 'digital-creativity',
        title: 'Digital Creativity',
        subtitle: 'Motion Timing, Graphics & Storytelling',
        route: '/creative-lab',
        routeLabel: 'Enter Creative Lab',
        summary:
          'Exploring graphic design, typography, digital branding, video editing, velocity curves, and visual effects — treating timing and visual hierarchy as core parts of how ideas communicate.',
        focusPoints: [
          'Velocity Editing & Motion Curves',
          'Graphic Design & Editorial Layouts',
          'Digital Branding & Presentation Design',
          'Visual Storytelling & VFX Studies',
        ],
        image: graphicEditorialImg,
        imageAlt:
          'Minimalist Swiss typographic poster proofs on warm ivory paper alongside an optical loupe',
      },
    ],
  },

  featuredWork: {
    eyebrow: '03 · Featured Work',
    heading: 'Active Studies, Systems & Worlds',
    intro:
      'Selected destinations across Roblox development, physics research, original game hosting architecture, and visual motion studies.',
    entries: [
      {
        index: '01',
        title: 'Tactical FPS — Game Systems',
        category: 'Roblox Development',
        status: 'In Development / Exploration',
        summary:
          'A tactical first-person shooter foundation where map design and spawn placement meet modular AI-assisted combat, melee, dash, and match systems.',
        image: MEDIA_ASSETS.robloxLogo,
        imageAlt: 'Roblox Studio emblem representing Tactical FPS development',
        imageKind: 'squircle' as const,
        route: '/roblox',
        cta: 'Inspect FPS Systems',
      },
      {
        index: '02',
        title: 'Exploring the Cyclotron',
        category: 'Physics & Innovation',
        status: 'Ongoing Research & Simulation',
        summary:
          'Connecting magnetic-field theory, Lorentz force math, and an interactive spiral orbit model alongside safe low-voltage demonstrator planning.',
        image: MEDIA_ASSETS.cyclotronPhoto,
        imageAlt: 'Researchers standing next to an early cyclotron particle accelerator',
        imageKind: 'editorial' as const,
        route: '/innovation',
        cta: 'Open Research Page',
      },
      {
        index: '03',
        title: 'The Game Vault',
        category: 'Original Game Hosting',
        status: 'Coming Soon / Architecture Ready',
        summary:
          'A dedicated showcase prepared for original browser-playable prototypes, HTML5 game embeds, controls documentation, and fullscreen sessions.',
        image: MEDIA_ASSETS.gameHostingPlaceholder,
        imageAlt: 'Game Vault cover placeholder awaiting /images/image-3.png',
        imageKind: 'vault' as const,
        route: '/game-vault',
        cta: 'Enter The Game Vault',
      },
      {
        index: '04',
        title: 'Velocity & Visual Craft',
        category: 'Creative Lab',
        status: 'Interactive Motion Studies',
        summary:
          'Graphic layouts, visual storytelling concepts, and interactive timing-curve & contour tools translating editing rhythm into responsive software.',
        image: graphicEditorialImg,
        imageAlt: 'Typographic poster proofs and visual studies',
        imageKind: 'editorial' as const,
        route: '/creative-lab',
        cta: 'Visit Creative Lab',
      },
    ],
  },

  currentDirection: {
    eyebrow: '04 · Current Direction',
    heading: 'Where curiosity is pointing next.',
    summary:
      'Focusing on deeper mastery over modular game systems inside Roblox Studio, grounding physics curiosity in clear calculations and interactive simulations, and preparing original interactive projects for The Game Vault.',
    tracks: [
      {
        code: 'DIR — 01',
        title: 'Modular Combat & Movement Feel',
        detail:
          'Refining how fist-mode conditional double jumping, dashes, weapon switching, and HUD clarity reinforce one another in Tactical FPS.',
      },
      {
        code: 'DIR — 02',
        title: 'Cyclotron & Electromagnetic Modeling',
        detail:
          'Deepening theoretical notes on dee-gap resonance and magnetic containment while documenting safe low-voltage demonstrator principles.',
      },
      {
        code: 'DIR — 03',
        title: 'Playable Browser Vault Preparation',
        detail:
          'Building out clean HTML5/fullscreen embed infrastructure inside Game Vault so future original prototypes launch seamlessly.',
      },
      {
        code: 'DIR — 04',
        title: 'Editorial Motion & Brand Craft',
        detail:
          'Sharpening visual restraint, graphic typography, and velocity timing curves across video edits and interactive UI.',
      },
    ],
  },

  closing: {
    headline: "THERE'S ALWAYS SOMETHING NEW TO BUILD.",
    copy: 'Choose a destination to explore active systems, interactive physics tools, visual studies, or start a conversation.',
    destinations: [
      { index: '01', label: 'Roblox Systems', path: '/roblox' },
      { index: '02', label: 'Cyclotron & Science', path: '/innovation' },
      { index: '03', label: 'The Game Vault', path: '/game-vault' },
      { index: '04', label: 'Creative Lab', path: '/creative-lab' },
      { index: '05', label: 'Get in Touch', path: '/contact' },
    ],
  },
};

export const ABOUT_CONTENT = {
  eyebrow: '06 · About Abdullah Arshad',
  headline: "ALWAYS EXPLORING WHAT'S POSSIBLE.",
  quote:
    'I enjoy going beyond the surface of an idea — understanding how it works, experimenting with its possibilities and finding ways to turn it into something tangible.',
  chapters: [
    {
      index: '01',
      label: 'Interests',
      title: 'Where curiosity naturally gravitates',
      body: 'My curiosity sits at the intersection of interactive games, physics, software experimentation, and visual design. Whether analyzing why movement feels responsive in a level or tracing how magnetic fields bend a charged particle, I am drawn to systems with clear inner logic.',
    },
    {
      index: '02',
      label: 'Creative Approach',
      title: 'Structure, atmosphere, and restraint',
      body: 'Good creative work avoids clutter. Inspired by natural systems — proportion, lighting, rhythm, and balanced negative space — I aim to make digital interfaces, game environments, and visual designs feel intentional rather than assembled by chance.',
    },
    {
      index: '03',
      label: 'Development Mindset',
      title: 'Building with modern tools & clear thinking',
      body: 'In Roblox Studio and web development, I pair hands-on spatial and architectural design with modern workflows like Rojo, VS Code, and AI-assisted coding. Using AI thoughtfully helps test mechanics faster while leaving human taste and direction in charge.',
    },
    {
      index: '04',
      label: 'Learning Philosophy',
      title: 'Questioning first principles before scaling',
      body: 'When approaching complex subjects like electromagnetism, cyclotron principles, or progression economies, I prefer honest step-by-step exploration over inflated claims. Understanding the core calculation or game loop makes every iteration stronger.',
    },
    {
      index: '05',
      label: 'Future Direction',
      title: 'Expanding worlds, prototypes, and studies',
      body: 'This platform is structured to grow alongside my work — adding real gameplay screenshots as Tactical FPS matures, expanding physics demonstrators and notes in Innovation, and welcoming future original games inside The Game Vault.',
    },
  ],
  principles: [
    'Understand the mechanics or physics first before layering visual polish.',
    'Keep creative work honest about stage, scope, and intent.',
    'Treat pacing, motion timing, and typography as core functional elements.',
    'Build modular foundations that remain easy to expand over time.',
  ],
};
