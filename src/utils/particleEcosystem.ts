export type ParticleLayer = 'back' | 'mid' | 'front' | 'trunk' | 'spore';

export type ParticleTone = 'evergreen' | 'forest' | 'sage' | 'ivory' | 'champagne' | 'gold';

export interface TreeParticle {
  id: number;
  /** Normalized position relative to tree center: x in [-0.5, 0.5], y in [-0.6, 0.5] */
  homeX: number;
  homeY: number;
  /** Depth in [-1, 1], where +1 is closest to viewer */
  z: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  alpha: number;
  phase: number;
  driftSpeed: number;
  driftRadius: number;
  layer: ParticleLayer;
  tone: ParticleTone;
  /** 0..1 emergence order for intro reveal */
  revealOrder: number;
}

export interface TreeBranchSegment {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  thickness: number;
  depth: number;
}

export interface WingCurve {
  /** Quadratic/cubic bezier control points in normalized wing coordinates (right side, x >= 0) */
  points: [number, number][];
  kind: 'rim' | 'primary' | 'secondary' | 'cell';
  weight: number;
  phaseOffset: number;
  tone: 'sage' | 'gold' | 'ivory';
}

export interface EcosystemSceneData {
  particles: TreeParticle[];
  branches: TreeBranchSegment[];
  rightWings: WingCurve[];
}

export interface EcosystemConfig {
  isMobile: boolean;
  seed?: number;
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function evalQuadBezier(
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  t: number
): { x: number; y: number } {
  const u = 1 - t;
  return {
    x: u * u * p0x + 2 * u * t * cx + t * t * p1x,
    y: u * u * p0y + 2 * u * t * cy + t * t * p1y,
  };
}

export function buildTreeBranches(): TreeBranchSegment[] {
  // Normalized to tree height/width unit around origin (0, 0) = lower crown / upper trunk junction
  // Base of roots at y ≈ +0.34, top of canopy crown at y ≈ -0.37
  return [
    // Main sculpted trunk with slight organic lean
    { x0: -0.011, y0: 0.34, cx: 0.014, cy: 0.21, x1: -0.006, y1: 0.04, thickness: 3.6, depth: 0 },
    { x0: 0.011, y0: 0.34, cx: 0.022, cy: 0.20, x1: 0.011, y1: 0.04, thickness: 3.1, depth: 0 },
    { x0: 0.0, y0: 0.34, cx: 0.016, cy: 0.19, x1: 0.002, y1: 0.02, thickness: 2.8, depth: 0 },
    // Grounded root buttresses
    { x0: -0.011, y0: 0.33, cx: -0.042, cy: 0.348, x1: -0.084, y1: 0.358, thickness: 1.8, depth: 1 },
    { x0: 0.011, y0: 0.33, cx: 0.046, cy: 0.348, x1: 0.09, y1: 0.358, thickness: 1.8, depth: 1 },
    { x0: 0.0, y0: 0.335, cx: 0.005, cy: 0.354, x1: -0.022, y1: 0.365, thickness: 1.4, depth: 1 },

    // Primary boughs splitting gracefully into the broad canopy
    { x0: -0.003, y0: 0.085, cx: -0.075, cy: 0.02, x1: -0.155, y1: -0.065, thickness: 2.2, depth: 1 },
    { x0: 0.006, y0: 0.075, cx: 0.078, cy: 0.012, x1: 0.162, y1: -0.055, thickness: 2.2, depth: 1 },
    { x0: 0.002, y0: 0.055, cx: -0.016, cy: -0.045, x1: 0.006, y1: -0.175, thickness: 2.0, depth: 1 },
    { x0: -0.006, y0: 0.105, cx: -0.105, cy: 0.062, x1: -0.19, y1: 0.004, thickness: 1.5, depth: 2 },
    { x0: 0.009, y0: 0.098, cx: 0.108, cy: 0.052, x1: 0.192, y1: -0.002, thickness: 1.5, depth: 2 },

    // Secondary canopy twigs reaching toward upper crown domes
    { x0: -0.078, y0: 0.008, cx: -0.102, cy: -0.085, x1: -0.085, y1: -0.195, thickness: 1.15, depth: 2 },
    { x0: 0.078, y0: 0.004, cx: 0.105, cy: -0.09, x1: 0.095, y1: -0.19, thickness: 1.15, depth: 2 },
    { x0: 0.002, y0: -0.05, cx: -0.052, cy: -0.135, x1: -0.036, y1: -0.245, thickness: 1.05, depth: 2 },
    { x0: 0.006, y0: -0.055, cx: 0.056, cy: -0.14, x1: 0.048, y1: -0.248, thickness: 1.05, depth: 2 },
  ];
}

interface CanopyLobe {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  weight: number;
}

const CANOPY_LOBES: CanopyLobe[] = [
  // Broad central lush oak-like crown core
  { cx: 0.0, cy: -0.115, rx: 0.175, ry: 0.138, weight: 0.28 },
  // Upper crown apex dome (rounded, organic)
  { cx: 0.006, cy: -0.205, rx: 0.135, ry: 0.102, weight: 0.2 },
  // Upper-left secondary dome
  { cx: -0.095, cy: -0.155, rx: 0.108, ry: 0.088, weight: 0.12 },
  // Upper-right secondary dome
  { cx: 0.102, cy: -0.152, rx: 0.112, ry: 0.092, weight: 0.12 },
  // Wide left foliage shoulder
  { cx: -0.152, cy: -0.068, rx: 0.108, ry: 0.084, weight: 0.11 },
  // Wide right foliage shoulder
  { cx: 0.158, cy: -0.064, rx: 0.108, ry: 0.086, weight: 0.11 },
  // Lower flanking bough clusters
  { cx: -0.185, cy: -0.008, rx: 0.068, ry: 0.054, weight: 0.03 },
  { cx: 0.188, cy: -0.006, rx: 0.068, ry: 0.054, weight: 0.03 },
];

function pickCanopyLobe(r: number): CanopyLobe {
  let acc = 0;
  for (const lobe of CANOPY_LOBES) {
    acc += lobe.weight;
    if (r <= acc) return lobe;
  }
  return CANOPY_LOBES[0];
}

export function buildSymmetricalRightWings(): WingCurve[] {
  // Anatomically clean, non-overlapping right-side cicada/botanical wing venation (mirrored across x = 0).
  // Coordinates relative to wing root (0, -0.01), extending outward to x ≈ 0.51.
  const curves: WingCurve[] = [
    // Forewing sweeping outer costal rim (root -> graceful apex -> outer margin -> inner trailing edge)
    {
      points: [
        [0.018, -0.025],
        [0.165, -0.145],
        [0.355, -0.232],
        [0.495, -0.205],
      ],
      kind: 'rim',
      weight: 1.25,
      phaseOffset: 0.0,
      tone: 'sage',
    },
    {
      points: [
        [0.495, -0.205],
        [0.522, -0.182],
        [0.495, -0.092],
        [0.398, -0.028],
      ],
      kind: 'rim',
      weight: 1.1,
      phaseOffset: 0.35,
      tone: 'gold',
    },
    {
      points: [
        [0.398, -0.028],
        [0.278, 0.032],
        [0.145, 0.036],
        [0.024, 0.016],
      ],
      kind: 'rim',
      weight: 1.0,
      phaseOffset: 0.7,
      tone: 'sage',
    },

    // Crisp sub-costal double rim & inner border vein (gives delicate insect-wing margin)
    {
      points: [
        [0.026, -0.02],
        [0.172, -0.132],
        [0.348, -0.212],
        [0.478, -0.188],
      ],
      kind: 'primary',
      weight: 0.8,
      phaseOffset: 0.18,
      tone: 'ivory',
    },
    {
      points: [
        [0.478, -0.188],
        [0.498, -0.165],
        [0.47, -0.092],
        [0.382, -0.036],
      ],
      kind: 'secondary',
      weight: 0.7,
      phaseOffset: 0.48,
      tone: 'ivory',
    },

    // Forewing primary longitudinal radiating veins (5 clean fanning veins)
    {
      points: [
        [0.028, -0.016],
        [0.155, -0.098],
        [0.305, -0.162],
        [0.482, -0.158],
      ],
      kind: 'primary',
      weight: 0.95,
      phaseOffset: 0.4,
      tone: 'sage',
    },
    {
      points: [
        [0.032, -0.008],
        [0.158, -0.062],
        [0.295, -0.105],
        [0.468, -0.11],
      ],
      kind: 'primary',
      weight: 0.9,
      phaseOffset: 0.85,
      tone: 'gold',
    },
    {
      points: [
        [0.032, 0.0],
        [0.142, -0.025],
        [0.268, -0.052],
        [0.428, -0.062],
      ],
      kind: 'primary',
      weight: 0.85,
      phaseOffset: 1.2,
      tone: 'sage',
    },
    {
      points: [
        [0.028, 0.008],
        [0.122, 0.008],
        [0.225, -0.004],
        [0.355, -0.022],
      ],
      kind: 'primary',
      weight: 0.8,
      phaseOffset: 1.55,
      tone: 'sage',
    },

    // Secondary apical bifurcation veins (splitting outer half into graceful long cells)
    {
      points: [
        [0.275, -0.152],
        [0.345, -0.172],
        [0.415, -0.178],
        [0.488, -0.175],
      ],
      kind: 'secondary',
      weight: 0.68,
      phaseOffset: 1.0,
      tone: 'sage',
    },
    {
      points: [
        [0.258, -0.095],
        [0.332, -0.118],
        [0.402, -0.132],
        [0.475, -0.135],
      ],
      kind: 'secondary',
      weight: 0.68,
      phaseOffset: 1.45,
      tone: 'sage',
    },
    {
      points: [
        [0.238, -0.045],
        [0.308, -0.065],
        [0.378, -0.082],
        [0.448, -0.086],
      ],
      kind: 'secondary',
      weight: 0.65,
      phaseOffset: 1.9,
      tone: 'gold',
    },

    // Tier 1 & Tier 2 cellular cross-veins creating enclosed organic wing chambers
    {
      points: [
        [0.138, -0.09],
        [0.156, -0.062],
        [0.154, -0.03],
        [0.138, 0.004],
      ],
      kind: 'cell',
      weight: 0.72,
      phaseOffset: 0.5,
      tone: 'sage',
    },
    {
      points: [
        [0.205, -0.125],
        [0.228, -0.088],
        [0.224, -0.046],
        [0.198, -0.008],
      ],
      kind: 'cell',
      weight: 0.72,
      phaseOffset: 0.9,
      tone: 'gold',
    },
    {
      points: [
        [0.275, -0.152],
        [0.298, -0.112],
        [0.292, -0.064],
        [0.264, -0.018],
      ],
      kind: 'cell',
      weight: 0.72,
      phaseOffset: 1.3,
      tone: 'sage',
    },
    {
      points: [
        [0.345, -0.184],
        [0.368, -0.142],
        [0.362, -0.088],
        [0.328, -0.032],
      ],
      kind: 'cell',
      weight: 0.7,
      phaseOffset: 1.7,
      tone: 'ivory',
    },
    {
      points: [
        [0.408, -0.194],
        [0.428, -0.156],
        [0.418, -0.104],
        [0.386, -0.048],
      ],
      kind: 'cell',
      weight: 0.68,
      phaseOffset: 2.05,
      tone: 'gold',
    },

    // Hindwing cleanly tucked beneath forewing trailing margin (no awkward crossing)
    {
      points: [
        [0.024, 0.016],
        [0.118, 0.068],
        [0.228, 0.095],
        [0.305, 0.062],
      ],
      kind: 'rim',
      weight: 0.98,
      phaseOffset: 0.45,
      tone: 'sage',
    },
    {
      points: [
        [0.305, 0.062],
        [0.324, 0.044],
        [0.308, 0.018],
        [0.268, 0.008],
      ],
      kind: 'rim',
      weight: 0.88,
      phaseOffset: 0.95,
      tone: 'gold',
    },
    {
      points: [
        [0.028, 0.022],
        [0.115, 0.048],
        [0.202, 0.056],
        [0.288, 0.038],
      ],
      kind: 'secondary',
      weight: 0.68,
      phaseOffset: 1.4,
      tone: 'sage',
    },
    {
      points: [
        [0.145, 0.036],
        [0.168, 0.054],
        [0.172, 0.068],
        [0.164, 0.078],
      ],
      kind: 'cell',
      weight: 0.6,
      phaseOffset: 1.9,
      tone: 'sage',
    },
    {
      points: [
        [0.215, 0.026],
        [0.238, 0.045],
        [0.242, 0.062],
        [0.232, 0.074],
      ],
      kind: 'cell',
      weight: 0.6,
      phaseOffset: 2.3,
      tone: 'gold',
    },
  ];

  return curves;
}

export function generateEcosystemScene(config: EcosystemConfig): EcosystemSceneData {
  const rng = createSeededRng(config.seed ?? 20261127);
  const branches = buildTreeBranches();
  const rightWings = buildSymmetricalRightWings();

  const canopyCount = config.isMobile ? 760 : 1780;
  const trunkCount = config.isMobile ? 160 : 380;
  const sporeCount = config.isMobile ? 45 : 100;

  const particles: TreeParticle[] = [];
  let idCounter = 1;

  // 1. Trunk, Root Mound & Branch Fibrous Particle Formations
  for (let i = 0; i < trunkCount; i++) {
    const isRootMound = i < trunkCount * 0.22;
    let hx: number;
    let hy: number;
    if (isRootMound) {
      const moundAngle = (rng() - 0.5) * Math.PI;
      const moundSpread = Math.pow(rng(), 0.7) * 0.095;
      hx = Math.sin(moundAngle) * moundSpread;
      hy = 0.342 + (rng() - 0.35) * 0.028;
    } else {
      const branch = branches[Math.floor(rng() * branches.length)];
      const t = rng();
      const pos = evalQuadBezier(
        branch.x0,
        branch.y0,
        branch.cx,
        branch.cy,
        branch.x1,
        branch.y1,
        t
      );
      const spread = (0.0035 + (1 - t * 0.4) * 0.0065) * (branch.depth === 0 ? 1.45 : 0.95);
      const angle = rng() * Math.PI * 2;
      const dist = rng() * spread;
      hx = pos.x + Math.cos(angle) * dist;
      hy = pos.y + Math.sin(angle) * dist;
    }
    const z = (rng() - 0.5) * 0.45;

    const toneRoll = rng();
    const tone: ParticleTone =
      isRootMound
        ? toneRoll < 0.45
          ? 'sage'
          : toneRoll < 0.78
          ? 'forest'
          : 'gold'
        : toneRoll < 0.34
        ? 'sage'
        : toneRoll < 0.68
        ? 'ivory'
        : toneRoll < 0.88
        ? 'champagne'
        : 'gold';

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius: 0.75 + rng() * 1.1,
      alpha: isRootMound ? 0.28 + rng() * 0.38 : 0.36 + rng() * 0.48,
      phase: rng() * Math.PI * 2,
      driftSpeed: 0.32 + rng() * 0.42,
      driftRadius: 0.0016 + rng() * 0.0026,
      layer: 'trunk',
      tone,
      revealOrder: Math.max(0, Math.min(1, ((0.36 - hy) / 0.75) * 0.62 + rng() * 0.14)),
    });
  }

  // 2. Multi-layered Volumetric Canopy Particles
  for (let i = 0; i < canopyCount; i++) {
    const lobe = pickCanopyLobe(rng());
    const theta = rng() * Math.PI * 2;
    const radialPower = Math.pow(rng(), 0.52);
    const clumpAngle = theta * 3 + lobe.cx * 14;
    const clumpOffset = 0.016 * Math.sin(clumpAngle);

    const hx = lobe.cx + Math.cos(theta) * lobe.rx * radialPower + clumpOffset;
    const hy = lobe.cy + Math.sin(theta) * lobe.ry * radialPower;

    const z = (rng() * 2 - 1) * Math.sqrt(Math.max(0.05, 1 - radialPower * radialPower * 0.7));

    let layer: ParticleLayer = 'mid';
    if (z < -0.24) layer = 'back';
    else if (z > 0.3) layer = 'front';

    // Volumetric lighting: shaded lower-left core vs sunlit upper-right champagne & gold crown
    const sunlightScore = hx * 1.35 - hy * 1.25 + z * 0.62 + (rng() - 0.5) * 0.38;
    let tone: ParticleTone;
    if (layer === 'back') {
      tone = rng() < 0.58 ? 'forest' : rng() < 0.88 ? 'sage' : 'evergreen';
    } else if (sunlightScore > 0.36) {
      tone = rng() < 0.48 ? 'gold' : rng() < 0.84 ? 'champagne' : 'ivory';
    } else if (sunlightScore > 0.04) {
      tone = rng() < 0.46 ? 'ivory' : rng() < 0.82 ? 'champagne' : 'sage';
    } else {
      tone = rng() < 0.62 ? 'sage' : rng() < 0.88 ? 'forest' : 'ivory';
    }

    const sizeBoost = layer === 'front' ? 1.15 : layer === 'mid' ? 0.92 : 1.08;
    const baseRadius = (0.7 + rng() * 1.4) * sizeBoost;
    const alpha =
      layer === 'back'
        ? 0.2 + rng() * 0.26
        : layer === 'mid'
        ? 0.38 + rng() * 0.38
        : 0.52 + rng() * 0.42;

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius,
      alpha,
      phase: rng() * Math.PI * 2,
      driftSpeed: 0.25 + rng() * 0.62,
      driftRadius: 0.0028 + rng() * (radialPower > 0.82 ? 0.012 : 0.006),
      layer,
      tone,
      revealOrder: 0.16 + Math.min(0.84, radialPower * 0.64 + rng() * 0.2),
    });
  }

  // 3. Surrounding Atmospheric Spores / Floating Dust
  for (let i = 0; i < sporeCount; i++) {
    const hx = (rng() - 0.5) * 0.96;
    const hy = (rng() - 0.52) * 0.78;
    const z = rng() * 1.4 - 0.5;
    const tone: ParticleTone = rng() < 0.38 ? 'gold' : rng() < 0.74 ? 'sage' : 'ivory';

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius: 0.65 + rng() * 1.15,
      alpha: 0.16 + rng() * 0.28,
      phase: rng() * Math.PI * 2,
      driftSpeed: 0.16 + rng() * 0.32,
      driftRadius: 0.015 + rng() * 0.026,
      layer: 'spore',
      tone,
      revealOrder: 0.35 + rng() * 0.65,
    });
  }

  return {
    particles,
    branches,
    rightWings,
  };
}

export interface StepInput {
  time: number;
  dt: number;
  /** Normalized cursor position relative to tree origin (same normalized space as homeX/homeY), or null */
  pointerX: number | null;
  pointerY: number | null;
  pointerActive: boolean;
}

export function stepParticles(particles: TreeParticle[], input: StepInput): void {
  const clampedDt = Math.min(Math.max(input.dt, 0.001), 0.05);
  const springStrength = 3.2;
  const damping = Math.exp(-4.8 * clampedDt);
  const interactionRadius = 0.16;
  const interactionRadiusSq = interactionRadius * interactionRadius;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // Organic harmonic flow target around home anchor
    const swayX =
      Math.sin(input.time * p.driftSpeed + p.phase) * p.driftRadius +
      Math.cos(input.time * 0.42 + p.homeY * 7.5) * p.driftRadius * 0.35;
    const swayY =
      Math.cos(input.time * (p.driftSpeed * 0.84) + p.phase * 1.3) * p.driftRadius * 0.85;

    const targetX = p.homeX + swayX;
    const targetY = p.homeY + swayY;

    // Gentle spring toward living target
    p.vx += (targetX - p.x) * springStrength * clampedDt;
    p.vy += (targetY - p.y) * springStrength * clampedDt;

    // Subtle desktop cursor repulsion & lateral swirl (never aggressive)
    if (input.pointerActive && input.pointerX !== null && input.pointerY !== null) {
      const dx = p.x - input.pointerX;
      const dy = p.y - input.pointerY;
      const distSq = dx * dx + dy * dy;
      if (distSq > 1e-6 && distSq < interactionRadiusSq) {
        const dist = Math.sqrt(distSq);
        const falloff = 1 - dist / interactionRadius;
        const push = falloff * falloff * (p.layer === 'spore' ? 0.32 : 0.19) * clampedDt;
        const nx = dx / dist;
        const ny = dy / dist;
        // Soft outward radial push + subtle tangential curl
        p.vx += (nx - ny * 0.25) * push;
        p.vy += (ny + nx * 0.25) * push;
      }
    }

    p.vx *= damping;
    p.vy *= damping;
    p.x += p.vx;
    p.y += p.vy;

    // Hard safety leash so particles retain the organic tree silhouette
    const leash = p.layer === 'spore' ? 0.08 : 0.048;
    const ox = p.x - p.homeX;
    const oy = p.y - p.homeY;
    const offsetSq = ox * ox + oy * oy;
    if (offsetSq > leash * leash) {
      const offsetDist = Math.sqrt(offsetSq);
      p.x = p.homeX + (ox / offsetDist) * leash;
      p.y = p.homeY + (oy / offsetDist) * leash;
    }
  }
}
