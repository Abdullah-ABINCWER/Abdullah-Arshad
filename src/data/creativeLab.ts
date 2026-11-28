import vfxMotionImg from '../assets/images/v4_vfx_motion_1795799827220.jpg';
import consoleVisualImg from '../assets/images/v4_studio_console_1795799848985.jpg';
import tacticalArenaImg from '../assets/images/v4_tactical_arena_1795799827390.jpg';

export interface VisualArtworkSlot {
  id: string;
  index: string;
  title: string;
  discipline: string;
  status: string;
  image: string;
  imageAlt: string;
  summary: string;
  editableNote: string;
}

export const CREATIVE_LAB_CONTENT = {
  eyebrow: '05 · Creative Lab',
  title: 'THE CREATIVE LAB',
  subtitle: 'Visual design, velocity motion, VFX and interactive digital experiments.',
  disciplines: [
    'Graphic design',
    'Video editing',
    'Velocity editing',
    'Visual effects',
    'Typography',
    'Digital branding',
    'Creative presentations',
    'Visual storytelling',
  ],

  visualDesign: {
    eyebrow: '01 — VISUAL DESIGN & BRANDING',
    heading: 'Graphic Systems, Typography & Visual Storytelling',
    intro:
      'Exploring visual hierarchy, geometric composition, digital branding, and visual storytelling. Each slot below pairs study plates with clean frames ready to swap as new graphic design or presentation projects ship.',
    items: [
      {
        id: 'vd-vfx-geometry',
        index: '01',
        title: 'Refractive Motion & VFX Composition',
        discipline: 'Visual Effects · Graphic Design',
        status: 'Ongoing Visual Study',
        image: vfxMotionImg,
        imageAlt: 'Abstract refractive glass and electric blue geometric vector study',
        summary:
          'Layering sharp light trajectories, metallic grid structures, and high-contrast Midnight Navy surfaces for game branding and motion graphics.',
        editableNote: 'Focus — Layered geometric refraction, glow restraint & Midnight Navy surfaces.',
      },
      {
        id: 'vd-branding-system',
        index: '02',
        title: 'Technical Identity & Presentation Decks',
        discipline: 'Digital Branding · Creative Presentations',
        status: 'System Exploration',
        image: consoleVisualImg,
        imageAlt: 'Dark minimalist developer console displaying wireframe polyhedron',
        summary:
          'Structuring typographic rhythm, tabular specification plates, and dark-mode presentation layouts where whitespace and accent blue direct attention.',
        editableNote: 'Focus — Grid proportion, hairline rhythm & dark-surface typography.',
      },
      {
        id: 'vd-environmental-story',
        index: '03',
        title: 'Spatial Framing & Visual Storytelling',
        discipline: 'Typography · Scene Composition',
        status: 'Ongoing Study',
        image: tacticalArenaImg,
        imageAlt: '3D tactical concrete arena framed with cyan grid lighting',
        summary:
          'Applying cinematic camera framing, directional rim lighting, and clean depth haze to game environments and promotional visuals.',
        editableNote: 'Focus — Environmental camera staging, depth cues & clean spatial readability.',
      },
    ] as VisualArtworkSlot[],
  },

  videoMotion: {
    eyebrow: '02 — VIDEO & VELOCITY EDITING',
    heading: 'Velocity Ramps, Pacing & Visual Effects',
    intro:
      'Investigating how speed-ramp curves build kinetic impact across video edits, transitions, and UI choreography. Scrub the live curve below to compare linear travel against tuned velocity ramps.',
    notes: [
      {
        index: '01',
        title: 'Velocity Curve Control',
        detail: 'Pinning keyframe impact beats so rapid acceleration hits cleanly on frame changes before settling smoothly.',
      },
      {
        index: '02',
        title: 'Layered VFX Restraint',
        detail: 'Using depth glow, subtle refraction, and clean directional light streaks rather than noisy clutter.',
      },
      {
        index: '03',
        title: 'Pacing Across Mediums',
        detail: 'Carrying identical ease-out timing curves from timeline editors straight into interactive interfaces.',
      },
    ],
  },

  digitalExperiments: {
    eyebrow: '03 — INTERACTIVE EXPERIMENTS',
    heading: 'Browser-Native Signal & Harmonic Studies',
    intro:
      'Live browser instruments combining wave interference, pointer deflection, and standing harmonic phase geometry.',
  },
};
