import heroCanopyImg from '../assets/images/hero_sunlight_canopy_1795764260835.jpg';
import atelierDeskImg from '../assets/images/about_atelier_desk_1795764260763.jpg';

export type RoutePath =
  | '/'
  | '/about'
  | '/projects'
  | '/experiments'
  | '/journal'
  | '/contact'
  | '/games';

export const BRAND = {
  name: 'Abdullah Arshad',
  monogram: 'AA',
  tagline: 'Nature · Technology · Craft · Ambition',
  email: 'hello@abdullaharshad.example',
  location: 'Editable Location · Available Worldwide',
  heroVisual: heroCanopyImg,
  heroVisualAlt:
    'Minimalist dark timber and stone pavilion nestled among misty evergreen trees illuminated by warm morning sunlight',
  aboutVisual: atelierDeskImg,
  aboutVisualAlt:
    'Sunlit walnut workspace looking onto misty hills with an open linen sketchbook and stone vessel',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username', handle: '@your-username' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-profile', handle: 'in/your-profile' },
    { label: 'X / Twitter', href: 'https://x.com/your-handle', handle: '@your-handle' },
  ],
};

export const HOME_CONTENT = {
  eyebrow: 'Nature · Technology · Creativity',
  headline: 'Building digital systems with the patience of natural craft.',
  intro:
    'I am Abdullah Arshad—a builder, explorer, and technologist crafting thoughtful web experiences, interactive tools, and systems shaped by clarity, curiosity, and organic restraint.',
  featuredStatement:
    'Technology feels most alive when it borrows the calm logic of the natural world: clear structure beneath the surface, deliberate rhythm in motion, and nothing extraneous.',
  featuredElaboration:
    'This space serves as an evolving home for my software projects, interactive experiments, written notes, and future original games—built cleanly from first principles so every piece can grow over time.',
  pillars: [
    {
      index: '01',
      title: 'Thoughtful Software',
      detail: 'Interfaces and architectures designed for longevity, speed, and quiet precision.',
    },
    {
      index: '02',
      title: 'Interactive Studies',
      detail: 'Small-scale computational sketches exploring light, topography, and responsive motion.',
    },
    {
      index: '03',
      title: 'Future Worlds',
      detail: 'An extensible foundation prepared for original interactive experiences and browser games.',
    },
  ],
  closingHeadline: 'Always open to meaningful collaborations and ambitious builds.',
  closingCopy:
    'Whether you are exploring a new product idea, looking to collaborate on creative engineering, or simply want to exchange notes, feel free to write.',
};

export const ABOUT_CONTENT = {
  leadHeadline: 'Curious by instinct, disciplined by craft.',
  leadParagraph:
    'This biography uses clean starter copy so you can replace each section directly in src/data/siteContent.ts with your own authentic story—without fabricated credentials or inflated claims.',
  sections: [
    {
      index: '01',
      title: 'My Story',
      body: 'I started building on the web out of a simple desire to see ideas take tangible shape. Over time, that curiosity grew into a deeper appreciation for how engineering discipline and visual restraint work together to make complex tools feel effortless.',
    },
    {
      index: '02',
      title: 'What I Create',
      body: 'I focus on web applications, design systems, and interactive digital tools—alongside experimental studies that blend procedural geometry, tactile motion, and clean typographic hierarchy.',
    },
    {
      index: '03',
      title: 'What Inspires Me',
      body: 'Quiet natural environments, architectural photography, classic Swiss editorial design, and software crafted with care. Observing how light moves across stone or forest canopy informs how I think about contrast, pacing, and spatial balance.',
    },
    {
      index: '04',
      title: 'Approach to Learning & Building',
      body: 'I prefer learning in public through small, honest prototypes. Rather than chasing fleeting frameworks, I invest in fundamentals—data structures, typography, accessibility, and clear prose—and iterate until every interaction feels deliberate.',
    },
    {
      index: '05',
      title: 'Interests & Future Ambitions',
      body: 'Beyond everyday software engineering, I am drawn to interactive storytelling, real-time graphics, and independent game development. Over time, this website is built to host original playable experiences alongside long-form writing.',
    },
  ],
  principles: [
    'Build from first principles before reaching for abstraction.',
    'Respect the reader’s attention with generous space and clear hierarchy.',
    'Use motion to clarify spatial relationships, never to distract.',
    'Keep codebases modular so ideas can expand into tools or games.',
  ],
};
