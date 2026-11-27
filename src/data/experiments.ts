export type ExperimentInteractiveKind =
  | 'cyclotron-sim'
  | 'velocity-curve'
  | 'contour-field'
  | 'harmonic-grid';

export interface ExperimentEntry {
  id: string;
  number: string;
  title: string;
  discipline: string;
  year: string;
  status: string;
  summary: string;
  hypothesis: string;
  interactiveKind: ExperimentInteractiveKind;
  tags: string[];
}

export const EXPERIMENTS: ExperimentEntry[] = [
  {
    id: 'cyclotron-sim',
    number: 'EXP—01',
    title: 'Cyclotron Orbit & Magnetic Field Simulator',
    discipline: 'Science & Physics · Electromagnetism',
    year: 'Interactive',
    status: 'Live Canvas Study',
    summary:
      'A real-time simulation of a charged particle accelerating across alternating dee electrodes inside a perpendicular magnetic field. Adjust magnetic field strength (B) and gap voltage to observe orbital radius growth and cyclotron frequency.',
    hypothesis:
      'In the non-relativistic regime, orbital period remains independent of radius even as kinetic energy increases across every gap crossing.',
    interactiveKind: 'cyclotron-sim',
    tags: ['Cyclotron Theory', 'Lorentz Force', 'Canvas 2D'],
  },
  {
    id: 'velocity-curve',
    number: 'EXP—02',
    title: 'Velocity Curve & Motion Timing Lab',
    discipline: 'Graphic Design · Video & VFX Pacing',
    year: 'Interactive',
    status: 'Live Motion Study',
    summary:
      'Inspired by velocity edits and keyframe timing graphs—compare linear motion against speed-ramp acceleration envelopes and scrub frame-by-frame to study how anticipation and settling create weight.',
    hypothesis:
      'Perception of impact comes from sharp velocity contrast between peak acceleration and a quiet exponential settle.',
    interactiveKind: 'velocity-curve',
    tags: ['Velocity Edits', 'Keyframe Math', 'Easing Curves'],
  },
  {
    id: 'contour-field',
    number: 'EXP—03',
    title: 'Sunlight & Topographic Flow Field',
    discipline: 'Nature × Technology · Spatial Motion',
    year: 'Interactive',
    status: 'Live Canvas Study',
    summary:
      'An organic elevation wave surface rendered in deep evergreen and muted sunlight gold. Move your pointer across the canvas to warp contour isolines smoothly.',
    hypothesis:
      'Natural surfaces feel alive when driven by continuous phase harmonics rather than chaotic noise.',
    interactiveKind: 'contour-field',
    tags: ['Harmonic Waves', 'Pointer Physics', 'Atmospheric UI'],
  },
  {
    id: 'harmonic-grid',
    number: 'EXP—04',
    title: 'Golden-Angle Phyllotaxis Lattice',
    discipline: 'Mathematical Form · SVG Geometry',
    year: 'Interactive',
    status: 'Live SVG Study',
    summary:
      'Explore how small shifts around the golden angle (137.5°) transform natural seed-head spirals between dense botanical order and radial spokes.',
    hypothesis:
      'Irrational angular divergence prevents overlapping trajectories and produces balanced natural packing.',
    interactiveKind: 'harmonic-grid',
    tags: ['Golden Angle', 'Procedural Geometry', 'SVG'],
  },
];
