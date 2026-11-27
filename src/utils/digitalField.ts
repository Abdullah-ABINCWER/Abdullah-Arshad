export type DigitalLayer = 'deep' | 'orbital' | 'lattice' | 'ambient';

export type DigitalTone = 'electric' | 'cyan' | 'white' | 'slate' | 'silver' | 'violet';

export interface FieldNode {
  id: number;
  homeX: number;
  homeY: number;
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
  layer: DigitalLayer;
  tone: DigitalTone;
  /** 0..1 staging index for Stage 1 -> Stage 3 emergence */
  revealOrder: number;
  ringIndex: number;
}

export interface OrbitalTrail {
  points: [number, number][];
  tone: 'electric' | 'cyan' | 'white' | 'violet';
  weight: number;
  phaseOffset: number;
  kind: 'primary' | 'harmonic' | 'vector';
}

export interface GridAnchor {
  x: number;
  y: number;
  axisSize: number;
  highlight: boolean;
}

export interface DigitalFieldScene {
  particles: FieldNode[];
  trails: OrbitalTrail[];
  anchors: GridAnchor[];
}

export interface DigitalFieldConfig {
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

export function buildGeometricAnchors(isMobile: boolean): GridAnchor[] {
  const anchors: GridAnchor[] = [];
  const stepX = isMobile ? 0.18 : 0.125;
  const stepY = isMobile ? 0.18 : 0.125;
  for (let gx = -0.5; gx <= 0.501; gx += stepX) {
    for (let gy = -0.45; gy <= 0.451; gy += stepY) {
      const dist = Math.hypot(gx, gy);
      if (dist > 0.56) continue;
      anchors.push({
        x: Number(gx.toFixed(4)),
        y: Number(gy.toFixed(4)),
        axisSize: dist < 0.24 ? 0.011 : 0.0065,
        highlight: Math.abs(Math.round(gx / stepX) + Math.round(gy / stepY)) % 3 === 0,
      });
    }
  }
  return anchors;
}

export function buildHarmonicTrails(): OrbitalTrail[] {
  // Architectural flowing coordinate trajectories sweeping around an angled geometric core
  return [
    {
      points: [
        [-0.48, 0.24],
        [-0.22, 0.04],
        [0.08, -0.14],
        [0.46, -0.26],
      ],
      tone: 'electric',
      weight: 1.4,
      phaseOffset: 0.0,
      kind: 'primary',
    },
    {
      points: [
        [-0.44, 0.18],
        [-0.18, 0.01],
        [0.12, -0.16],
        [0.42, -0.31],
      ],
      tone: 'cyan',
      weight: 1.05,
      phaseOffset: 0.45,
      kind: 'harmonic',
    },
    {
      points: [
        [-0.46, -0.22],
        [-0.16, -0.06],
        [0.15, 0.08],
        [0.48, 0.22],
      ],
      tone: 'electric',
      weight: 1.2,
      phaseOffset: 0.9,
      kind: 'primary',
    },
    {
      points: [
        [-0.36, 0.34],
        [-0.08, 0.15],
        [0.18, -0.02],
        [0.45, -0.08],
      ],
      tone: 'white',
      weight: 0.85,
      phaseOffset: 1.35,
      kind: 'vector',
    },
    {
      points: [
        [-0.39, -0.05],
        [-0.14, -0.21],
        [0.14, -0.25],
        [0.39, -0.06],
      ],
      tone: 'cyan',
      weight: 0.95,
      phaseOffset: 1.8,
      kind: 'harmonic',
    },
    {
      points: [
        [-0.35, 0.06],
        [-0.12, 0.23],
        [0.15, 0.25],
        [0.37, 0.06],
      ],
      tone: 'violet',
      weight: 0.85,
      phaseOffset: 2.2,
      kind: 'vector',
    },
    {
      points: [
        [-0.25, -0.34],
        [-0.04, -0.14],
        [0.16, 0.11],
        [0.34, 0.33],
      ],
      tone: 'cyan',
      weight: 0.78,
      phaseOffset: 2.65,
      kind: 'vector',
    },
  ];
}

export function generateDigitalField(config: DigitalFieldConfig): DigitalFieldScene {
  const rng = createSeededRng(config.seed ?? 20261127);
  const anchors = buildGeometricAnchors(config.isMobile);
  const trails = buildHarmonicTrails();

  const orbitalCount = config.isMobile ? 420 : 960;
  const latticeCount = config.isMobile ? 220 : 520;
  const ambientCount = config.isMobile ? 55 : 130;

  const particles: FieldNode[] = [];
  let idCounter = 1;

  // 1. Central Harmonic Orbital Torus / Constellation Field (layered in depth)
  const rings = [
    { rx: 0.14, ry: 0.09, tilt: -0.32, weight: 0.28 },
    { rx: 0.23, ry: 0.145, tilt: 0.24, weight: 0.36 },
    { rx: 0.33, ry: 0.205, tilt: -0.18, weight: 0.36 },
  ];

  for (let i = 0; i < orbitalCount; i++) {
    const rPick = rng();
    const ringIdx = rPick < rings[0].weight ? 0 : rPick < rings[0].weight + rings[1].weight ? 1 : 2;
    const ring = rings[ringIdx];

    const angle = rng() * Math.PI * 2;
    const jitter = (rng() - 0.5) * (0.025 + ringIdx * 0.015);
    const lx = Math.cos(angle) * (ring.rx + jitter);
    const ly = Math.sin(angle) * (ring.ry + jitter);

    const cosT = Math.cos(ring.tilt);
    const sinT = Math.sin(ring.tilt);
    const hx = lx * cosT - ly * sinT;
    const hy = lx * sinT + ly * cosT;
    const z = Math.sin(angle + ringIdx * 1.1) * 0.72 + (rng() - 0.5) * 0.28;

    const layer: DigitalLayer = z < -0.25 ? 'deep' : z > 0.25 ? 'orbital' : 'lattice';
    const toneRoll = rng();
    const tone: DigitalTone =
      toneRoll < 0.36
        ? 'electric'
        : toneRoll < 0.64
        ? 'cyan'
        : toneRoll < 0.84
        ? 'white'
        : toneRoll < 0.94
        ? 'silver'
        : 'violet';

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius: layer === 'orbital' ? 1.15 + rng() * 1.35 : 0.75 + rng() * 1.1,
      alpha: layer === 'deep' ? 0.22 + rng() * 0.24 : 0.45 + rng() * 0.45,
      phase: angle + rng() * 0.8,
      driftSpeed: 0.28 + rng() * 0.44,
      driftRadius: 0.004 + rng() * 0.008,
      layer,
      tone,
      revealOrder: ringIdx * 0.24 + rng() * 0.28,
      ringIndex: ringIdx,
    });
  }

  // 2. Structured Spatial Lattice Nodes (aligned along angled coordinate lines)
  const cols = config.isMobile ? 14 : 22;
  const rows = config.isMobile ? 12 : 18;
  for (let i = 0; i < latticeCount; i++) {
    const col = Math.floor(rng() * cols);
    const row = Math.floor(rng() * rows);
    const gx = (col / (cols - 1) - 0.5) * 0.84;
    const gy = (row / (rows - 1) - 0.5) * 0.64;

    // Slight perspective warp so grid feels spatial rather than flat graph paper
    const radial = Math.hypot(gx, gy);
    const warp = 1 - Math.min(0.24, radial * 0.28);
    const hx = gx * warp + (rng() - 0.5) * 0.012;
    const hy = gy * warp + (rng() - 0.5) * 0.012;
    const z = (rng() - 0.5) * 0.8;

    const toneRoll = rng();
    const tone: DigitalTone =
      toneRoll < 0.45
        ? 'slate'
        : toneRoll < 0.75
        ? 'silver'
        : toneRoll < 0.9
        ? 'electric'
        : 'cyan';

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius: 0.65 + rng() * 0.95,
      alpha: 0.2 + rng() * 0.36,
      phase: rng() * Math.PI * 2,
      driftSpeed: 0.22 + rng() * 0.35,
      driftRadius: 0.002 + rng() * 0.0045,
      layer: 'lattice',
      tone,
      revealOrder: Math.min(1, radial * 1.15 + rng() * 0.18),
      ringIndex: -1,
    });
  }

  // 3. Ambient Depth Signals
  for (let i = 0; i < ambientCount; i++) {
    const hx = (rng() - 0.5) * 0.96;
    const hy = (rng() - 0.5) * 0.84;
    const z = rng() * 1.4 - 0.5;
    const tone: DigitalTone = rng() < 0.45 ? 'cyan' : rng() < 0.8 ? 'electric' : 'white';

    particles.push({
      id: idCounter++,
      homeX: hx,
      homeY: hy,
      z,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      baseRadius: 0.75 + rng() * 1.25,
      alpha: 0.16 + rng() * 0.3,
      phase: rng() * Math.PI * 2,
      driftSpeed: 0.16 + rng() * 0.28,
      driftRadius: 0.014 + rng() * 0.022,
      layer: 'ambient',
      tone,
      revealOrder: 0.25 + rng() * 0.72,
      ringIndex: -1,
    });
  }

  return {
    particles,
    trails,
    anchors,
  };
}

export interface StepInput {
  time: number;
  dt: number;
  pointerX: number | null;
  pointerY: number | null;
  pointerActive: boolean;
}

export function stepDigitalField(particles: FieldNode[], input: StepInput): void {
  const clampedDt = Math.min(Math.max(input.dt, 0.001), 0.05);
  const springStrength = 3.6;
  const damping = Math.exp(-5.0 * clampedDt);
  const interactionRadius = 0.17;
  const interactionRadiusSq = interactionRadius * interactionRadius;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // Smooth wave propagation & subtle phase orbit around home coordinate
    const waveX =
      Math.sin(input.time * p.driftSpeed + p.phase) * p.driftRadius +
      Math.cos(input.time * 0.38 + p.homeY * 6.5) * p.driftRadius * 0.35;
    const waveY =
      Math.cos(input.time * (p.driftSpeed * 0.86) + p.phase * 1.2) * p.driftRadius * 0.85;

    const targetX = p.homeX + waveX;
    const targetY = p.homeY + waveY;

    p.vx += (targetX - p.x) * springStrength * clampedDt;
    p.vy += (targetY - p.y) * springStrength * clampedDt;

    if (input.pointerActive && input.pointerX !== null && input.pointerY !== null) {
      const dx = p.x - input.pointerX;
      const dy = p.y - input.pointerY;
      const distSq = dx * dx + dy * dy;
      if (distSq > 1e-6 && distSq < interactionRadiusSq) {
        const dist = Math.sqrt(distSq);
        const falloff = 1 - dist / interactionRadius;
        const push = falloff * falloff * (p.layer === 'ambient' ? 0.34 : 0.21) * clampedDt;
        const nx = dx / dist;
        const ny = dy / dist;
        p.vx += (nx - ny * 0.28) * push;
        p.vy += (ny + nx * 0.28) * push;
      }
    }

    p.vx *= damping;
    p.vy *= damping;
    p.x += p.vx;
    p.y += p.vy;

    const leash = p.layer === 'ambient' ? 0.085 : 0.052;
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
