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
    id: 'connecting-physics-and-games',
    slug: 'connecting-physics-and-games',
    title: 'What Physics & Game Systems Teach Each Other',
    date: 'Starter Entry',
    category: 'Science & Games',
    readingTime: '4 min read',
    excerpt:
      'Notes on how studying forces, momentum, and constrained fields sharpens the way we design responsive movement and mechanics in interactive worlds.',
    pullQuote:
      'Whether modeling a charged particle in a magnetic field or a player crossing an arena, believable motion always begins with clear rules.',
    paragraphs: [
      'Studying electromagnetism and classical mechanics changes how you look at interactive software. Instead of treating movement on screen as arbitrary animation, you start thinking in terms of vectors, thresholds, fields, and conservation.',
      'In game development—from Roblox Studio movement controllers to combat timing—players sense inconsistency immediately when acceleration, friction, or sightlines contradict physical intuition.',
      'This starter article is editable in src/data/journal.ts so you can document your own notes across physics, game design, AI workflows, and creative experiments.',
    ],
    editableNote: 'Editable starter article — customize or replace in src/data/journal.ts.',
  },
  {
    id: 'rhythm-in-edits-and-interfaces',
    slug: 'rhythm-in-edits-and-interfaces',
    title: 'From Velocity Edits to Interface Choreography',
    date: 'Starter Entry',
    category: 'Creative Design',
    readingTime: '3 min read',
    excerpt:
      'Why the keyframe timing instincts learned in video editing and visual effects translate naturally into refined web transitions.',
    pullQuote:
      'Motion becomes memorable not when everything moves at once, but when stillness frames a single decisive acceleration.',
    paragraphs: [
      'Anyone who has spent hours dialing in velocity ramps in a video timeline knows that a transition feels right only when the build-up, peak frame, and settle share a single rhythmic intent.',
      'Web interfaces benefit from the exact same discipline. Masked typography reveals, quiet scroll transitions, and restrained hover movements work best when they respect pause and contrast.',
      'Edit this entry in src/data/journal.ts to share your own breakdowns on video editing, branding, or visual direction.',
    ],
    editableNote: 'Editable starter article — customize or replace in src/data/journal.ts.',
  },
  {
    id: 'nature-inspired-minimalism',
    slug: 'nature-inspired-minimalism',
    title: 'Nature as Underlying Structure, Not Surface Ornament',
    date: 'Starter Entry',
    category: 'Design Philosophy',
    readingTime: '4 min read',
    excerpt:
      'Designing dark evergreen and warm ivory digital spaces shaped by atmospheric light, proportion, and quiet restraint.',
    pullQuote:
      'The calmest digital spaces borrow the lighting and equilibrium of natural environments without imitating them literally.',
    paragraphs: [
      'Nature-inspired minimalism avoids decorative clutter. Instead of scattering icons or heavy gradients, it uses deep grounded shadows, warm paper tones, and controlled organic geometry.',
      'By keeping the architecture modular and clean, the website remains calm today while staying ready to host interactive prototypes, technical articles, and original games in the future.',
    ],
    editableNote: 'Editable starter article — customize or replace in src/data/journal.ts.',
  },
];
