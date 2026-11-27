import heroCanopyImg from '../assets/images/hero_sunlight_canopy_1795764260835.jpg';
import atelierDeskImg from '../assets/images/about_atelier_desk_1795764260763.jpg';
import gameWorldImg from '../assets/images/interest_game_world_1795787623002.jpg';
import physicsCyclotronImg from '../assets/images/interest_physics_cyclotron_1795787624568.jpg';
import techTopographyImg from '../assets/images/project_topography_engine_1795764261571.jpg';
import graphicEditorialImg from '../assets/images/interest_graphic_editorial_1795787625405.jpg';

export const BRAND = {
  name: 'Abdullah Arshad',
  monogram: 'AA',
  tagline: 'Curious · Creative · Experimental · Technical',
  email: 'hello@abdullaharshad.example',
  location: 'Editable Location · Open to Collaboration',
  heroVisual: heroCanopyImg,
  heroVisualAlt:
    'Minimalist dark timber and stone architectural pavilion nestled in misty evergreen hills illuminated by golden morning sunlight',
  aboutVisual: atelierDeskImg,
  aboutVisualAlt:
    'Sunlit walnut desk overlooking misty hills with an open linen sketchbook and stone vessel',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username', handle: '@your-username' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-profile', handle: 'in/your-profile' },
    { label: 'X / Twitter', href: 'https://x.com/your-handle', handle: '@your-handle' },
    { label: 'Roblox / Studio', href: 'https://create.roblox.com/', handle: 'Creator Profile' },
  ],
};

export const INTRO_SEQUENCE = {
  brandLabel: 'Abdullah Arshad',
  headline: 'CURIOUS BY NATURE. BUILT TO CREATE.',
  supportingLine:
    "Exploring ideas, building experiences and experimenting with what's possible.",
  skipLabel: 'Skip Intro',
  enterLabel: 'Enter Website',
};

export const HOME_CONTENT = {
  eyebrow: 'Personal Digital Ecosystem · Abdullah Arshad',
  headlineLine1: 'CURIOUS BY NATURE.',
  headlineLine2: 'BUILT TO CREATE.',
  supportingDescription:
    "A space for experiments, ideas, digital creations and the things I'm constantly exploring.",
  primaryCta: 'Explore Projects',
  secondaryCta: 'Discover My Interests',

  mindset: [
    {
      index: '01',
      title: 'EXPLORE',
      description: 'Learning new concepts and discovering how things work.',
      note: 'From electromagnetism and cyclotron dynamics to spatial mechanics and visual pacing.',
    },
    {
      index: '02',
      title: 'EXPERIMENT',
      description: 'Testing ideas, understanding systems and exploring possibilities.',
      note: 'Prototyping interactive logic, AI-assisted workflows, and visual rhythm without fear of iteration.',
    },
    {
      index: '03',
      title: 'CREATE',
      description: 'Turning imagination into functional projects and experiences.',
      note: 'Shaping raw curiosity into playable worlds, clean web software, and cohesive visual narratives.',
    },
  ],

  interests: [
    {
      number: '01',
      id: 'game-development',
      title: 'GAME DEVELOPMENT',
      subtitle: 'Systems, Movement & Interactive Worlds',
      summary:
        'Focused on Roblox Studio, original game concepts, responsive FPS systems, character movement and combat feel, progression architecture, level design, interfaces, visual effects, and AI-assisted development.',
      focusPoints: [
        'Roblox Studio & Luau Architecture',
        'FPS Mechanics, Movement & Combat Feel',
        'World-Building, Level Design & Game UI',
        'VFX Integration & AI-Assisted Workflows',
      ],
      image: gameWorldImg,
      imageAlt:
        'Architectural 3D level design greybox courtyard with volumetric twilight illumination and spatial grid sightlines',
    },
    {
      number: '02',
      id: 'science-physics',
      title: 'SCIENCE & PHYSICS',
      subtitle: 'Electromagnetism, Cyclotrons & First Principles',
      summary:
        'Driven by a fascination with how physical laws govern reality—exploring electromagnetism, cyclotron particle acceleration theory, quantum concepts, mathematical problem-solving, and engineering design.',
      focusPoints: [
        'Electromagnetism & Magnetic Field Geometry',
        'Cyclotron Theory & Charged Particle Motion',
        'Quantum Physics & Mathematical Modeling',
        'Research-Oriented Technical Inquiry',
      ],
      image: physicsCyclotronImg,
      imageAlt:
        'Precision copper electromagnetic cyclotron coil and brass magnetic poles resting on dark evergreen slate',
    },
    {
      number: '03',
      id: 'technology',
      title: 'TECHNOLOGY',
      subtitle: 'AI-Assisted Craft & Digital Tools',
      summary:
        'Exploring emerging software, AI-powered engineering workflows, web systems, and practical tooling that bridge conceptual ideas with working, responsive digital experiences.',
      focusPoints: [
        'AI-Powered Development & Rapid Prototyping',
        'Modern Web Systems & TypeScript Craft',
        'Interactive Simulation Tools',
        'Translating Theory into Working Software',
      ],
      image: techTopographyImg,
      imageAlt:
        'Precision-milled dark evergreen slate and brushed bronze plates engraved with topographic contour lines',
    },
    {
      number: '04',
      title: 'DIGITAL CREATIVITY',
      id: 'digital-creativity',
      subtitle: 'Motion, Typography & Visual Storytelling',
      summary:
        'Expressing ideas visually through video editing, velocity edits, visual effects, graphic design, digital branding, typography, and structured creative presentations.',
      focusPoints: [
        'Video Editing & Velocity Rhythm',
        'Visual Effects & Motion Timing',
        'Graphic Design & Digital Branding',
        'Editorial Typography & Storytelling',
      ],
      image: graphicEditorialImg,
      imageAlt:
        'Minimalist Swiss typographic poster proofs on warm ivory paper alongside an optical loupe and evergreen swatches',
    },
  ],

  creationsShowcase: {
    heading: "IDEAS, EXPERIMENTS & THINGS I'M BUILDING",
    supportingText:
      'A collection of digital creations, experiments and interactive experiences exploring game development, technology and innovation.',
  },

  currentExplorations: {
    heading: 'Current Explorations',
    intro:
      'Editable study tracks representing subjects I am curious about and exploring—never exaggerated as finished credentials.',
    tracks: [
      {
        index: 'A',
        category: 'Game Systems',
        title: 'Responsive Movement, Combat Loops & Spatial Pacing',
        detail:
          'Studying how camera feedback, velocity curves, and clean HUD design shape player feel inside Roblox Studio and browser prototypes.',
        stateLabel: 'Editable Study Track',
      },
      {
        index: 'B',
        category: 'Physics Concepts',
        title: 'Cyclotron Resonance & Electromagnetic Field Visualization',
        detail:
          'Translating Lorentz force equations and spiral particle trajectories into intuitive interactive visual models.',
        stateLabel: 'Editable Study Track',
      },
      {
        index: 'C',
        category: 'AI Development Workflows',
        title: 'Human-Directed Engineering With Modern AI Tools',
        detail:
          'Experimenting with how structured prompting, modular codebases, and fast iteration accelerate solo creation.',
        stateLabel: 'Editable Study Track',
      },
      {
        index: 'D',
        category: 'Creative Experiments',
        title: 'Velocity Editing Curves, Typography & Visual Rhythm',
        detail:
          'Applying motion-curve timing from video editing directly to web transitions and graphic compositions.',
        stateLabel: 'Editable Study Track',
      },
    ],
  },

  closing: {
    headline: "THERE'S ALWAYS SOMETHING NEW TO BUILD.",
    copy: 'Explore the evolving collection of projects, interactive studies, and notes—or reach out to collaborate on something original.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Get in Touch',
  },
};

export const ABOUT_CONTENT = {
  eyebrow: 'About · Abdullah Arshad',
  leadHeadline: 'Where scientific curiosity, game worlds, and visual craft meet.',
  leadParagraph:
    'Every section below is written as an honest, editable foundation in src/data/siteContent.ts—capturing curiosity and direction without invented achievements or padded titles.',
  sections: [
    {
      index: '01',
      title: 'Who I Am & How I Think',
      body: 'I am drawn to understanding how systems work beneath the surface—whether that means tracing the path of a particle inside a magnetic field, refining movement feel in a 3D level, or adjusting the timing curve of a single visual transition.',
    },
    {
      index: '02',
      title: 'Game Development & World-Building',
      body: 'I enjoy working with Roblox Studio and interactive engines to explore original game mechanics, FPS systems, character movement, progression loops, level layout, UI clarity, and AI-assisted development workflows.',
    },
    {
      index: '03',
      title: 'Science, Physics & Engineering Curiosity',
      body: 'Electromagnetism, cyclotron theory, quantum concepts, and mathematical problem-solving continually sharpen how I think about structure, constraints, and experimentation.',
    },
    {
      index: '04',
      title: 'Graphic Design, Motion & Visual Storytelling',
      body: 'Alongside technical building, I explore video editing, velocity edits, visual effects, graphic branding, and editorial typography—treating presentation as an essential part of every creation.',
    },
    {
      index: '05',
      title: 'Ambition & What Comes Next',
      body: 'This website is designed as an expandable home studio: a place where written notes, software prototypes, visual experiments, and eventually original playable games can live together coherently.',
    },
  ],
  principles: [
    'Understand the underlying physics or logic before adding visual complexity.',
    'Treat every interface, frame, and mechanic as an intentional composition.',
    'Use AI and modern tools to amplify original thinking—never replace it.',
    'Build modularly so today’s small experiment can grow into tomorrow’s full world.',
  ],
};
