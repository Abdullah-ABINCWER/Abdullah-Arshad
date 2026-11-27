export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  readingTime: string;
  excerpt: string;
  pullQuote: string;
  paragraphs: string[];
  editableNote: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'nature-as-architecture',
    slug: 'nature-as-architecture',
    title: 'Nature as Structural Inspiration, Not Surface Decoration',
    date: 'November 2026',
    category: 'Design Philosophy',
    readingTime: '4 min read',
    excerpt:
      'Why borrowing proportion, light, and seasonal restraint from the natural world produces far stronger digital work than literal botanical motifs.',
    pullQuote:
      'A forest does not announce its complexity with ornament; every branch solves a quiet problem of light, weight, and equilibrium.',
    paragraphs: [
      'When digital designers attempt to evoke nature, the first instinct is often literal: leaf silhouettes, vine borders, or saturated green gradients. Those gestures rarely age well because they treat nature as wallpaper rather than structure.',
      'A deeper approach looks at how natural environments handle contrast and pacing. Morning light through pine canopy creates deep, grounded shadow paired with warm, low-glare highlights. Translating that into warm ivory paper (#F4F1E8), deep evergreen surfaces (#102820), and restrained golden accents creates atmosphere without visual noise.',
      'This starter essay is structured in src/data/journal.ts so you can freely replace it with your own reflections on design, engineering, and creative work.',
    ],
    editableNote: 'Starter article — edit or add entries in src/data/journal.ts.',
  },
  {
    id: 'building-for-longevity',
    slug: 'building-for-longevity',
    title: 'Notes on Building Personal Websites That Grow With You',
    date: 'October 2026',
    category: 'Engineering',
    readingTime: '5 min read',
    excerpt:
      'Designing a clean static architecture that supports essays today and interactive canvases or original games tomorrow.',
    pullQuote:
      'The best personal website is a quiet studio you never outgrow—modular enough to host an essay one month and a playable experiment the next.',
    paragraphs: [
      'Personal sites often swing between two extremes: rigid templates that cannot accommodate new creative directions, or over-engineered platforms that require constant maintenance just to stay online.',
      'By separating content schemas from presentation components and keeping routing purely static-compatible, a personal brand site can live effortlessly on GitHub Pages while remaining ready for dynamic Canvas experiments or embedded games.',
      'Keep your core layout calm, keep your data typed, and let each new project earn its place.',
    ],
    editableNote: 'Starter article — edit or add entries in src/data/journal.ts.',
  },
  {
    id: 'calm-motion-systems',
    slug: 'calm-motion-systems',
    title: 'Designing Motion That Feels Physical Yet Unhurried',
    date: 'September 2026',
    category: 'Interaction',
    readingTime: '3 min read',
    excerpt:
      'Practical principles for easing curves, scroll pacing, and respecting reduced-motion preferences across modern interfaces.',
    pullQuote:
      'Good motion should feel like settling into a quiet room—noticeable in its smoothness, invisible in its restraint.',
    paragraphs: [
      'Animation earns its place when it communicates spatial continuity: where a panel came from, which filter is active, or how deeply you have scrolled through a page. When motion competes with the content for attention, it becomes friction.',
      'Sticking strictly to GPU-composited properties—opacity and transform—paired with crisp settling curves keeps interactions responsive on both high-refresh displays and modest mobile hardware.',
      'Equally essential is honoring prefers-reduced-motion so every visitor experiences the site comfortably.',
    ],
    editableNote: 'Starter article — edit or add entries in src/data/journal.ts.',
  },
];
