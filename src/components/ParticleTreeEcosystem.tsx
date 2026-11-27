import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface Particle {
  hx: number; // normalized home X (-0.5 to 0.5 around tree center)
  hy: number; // normalized home Y (0 top to 1 bottom)
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  layer: 0 | 1 | 2; // 0 = deep sage shadow, 1 = warm ivory/champagne core, 2 = golden drifting spore
  color: string;
  alpha: number;
  phase: number;
  speed: number;
  driftRange: number;
  isSpore: boolean;
  sporeLife: number;
}

interface ParticleTreeEcosystemProps {
  /** 0..1 reveal intensity during the opening sequence; defaults to 1 */
  revealStage?: number;
  /** Whether this layer is currently active in the viewport */
  active?: boolean;
  className?: string;
}

// Deterministic pseudo-random generator so the tree silhouette is balanced & repeatable
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildOrganicTreeParticles(isMobile: boolean): Particle[] {
  const rand = mulberry32(20261127);
  const particles: Particle[] = [];

  const scaleFactor = isMobile ? 0.45 : 1;

  const pushParticle = (
    hx: number,
    hy: number,
    radius: number,
    layer: 0 | 1 | 2,
    color: string,
    alpha: number,
    driftRange: number,
    isSpore = false
  ) => {
    particles.push({
      hx,
      hy,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      radius,
      layer,
      color,
      alpha,
      phase: rand() * Math.PI * 2,
      speed: 0.4 + rand() * 0.9,
      driftRange,
      isSpore,
      sporeLife: rand(),
    });
  };

  // 1. Grounded Root Mound & Subtle Base Filament
  const moundCount = Math.floor(220 * scaleFactor);
  for (let i = 0; i < moundCount; i++) {
    const t = (rand() - 0.5) * 2;
    const hx = t * 0.16 * (0.4 + rand() * 0.6);
    const moundArch = Math.cos(t * 1.35) * 0.035;
    const hy = 0.89 - Math.max(0, moundArch) + (rand() - 0.5) * 0.018;
    const isChampagne = rand() > 0.7;
    pushParticle(
      hx,
      hy,
      0.8 + rand() * 1.4,
      0,
      isChampagne ? '#A8B6A0' : '#4D6B5A',
      0.28 + rand() * 0.35,
      0.0025
    );
  }

  // 2. Recursive Trunk & Organic Bough Skeleton (sculpted out of luminous dust)
  interface BranchTip {
    x: number;
    y: number;
    weight: number;
  }
  const tips: BranchTip[] = [];

  const traceBranch = (
    x0: number,
    y0: number,
    angle: number,
    length: number,
    thickness: number,
    depth: number
  ) => {
    const x1 = x0 + Math.cos(angle) * length;
    const y1 = y0 + Math.sin(angle) * length;
    const ctrlX = (x0 + x1) / 2 + (rand() - 0.5) * length * 0.28;
    const ctrlY = (y0 + y1) / 2 + (rand() - 0.5) * length * 0.14;

    const steps = Math.max(8, Math.floor((depth * 14 + 10) * scaleFactor));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      const bx = omt * omt * x0 + 2 * omt * t * ctrlX + t * t * x1;
      const by = omt * omt * y0 + 2 * omt * t * ctrlY + t * t * y1;
      const spread = thickness * (1 - t * 0.45);
      const jitterX = (rand() - 0.5) * spread;
      const jitterY = (rand() - 0.5) * spread * 0.7;

      const toneRoll = rand();
      const color =
        toneRoll > 0.86
          ? '#C7A559'
          : toneRoll > 0.5
          ? '#EAE0C8'
          : '#A8B6A0';

      pushParticle(
        bx + jitterX,
        by + jitterY,
        0.75 + rand() * (depth >= 3 ? 1.45 : 1.05),
        depth <= 1 ? 1 : 0,
        color,
        0.35 + rand() * 0.45,
        0.0022
      );
    }

    if (depth <= 1) {
      tips.push({ x: x1, y: y1, weight: depth === 0 ? 1.1 : 0.85 });
      return;
    }

    // Main continuation + asymmetric organic split
    const spreadAngle = 0.34 + rand() * 0.24;
    traceBranch(
      x1,
      y1,
      angle - spreadAngle * (0.7 + rand() * 0.4),
      length * (0.68 + rand() * 0.12),
      thickness * 0.62,
      depth - 1
    );
    traceBranch(
      x1,
      y1,
      angle + spreadAngle * (0.7 + rand() * 0.4),
      length * (0.66 + rand() * 0.14),
      thickness * 0.62,
      depth - 1
    );
    if (depth >= 3 && rand() > 0.35) {
      traceBranch(
        x1,
        y1,
        angle + (rand() - 0.5) * 0.25,
        length * 0.64,
        thickness * 0.55,
        depth - 2
      );
    }
  };

  // Primary trunk rising from y = 0.88 upward (-PI/2)
  traceBranch(0, 0.88, -Math.PI / 2 + 0.02, 0.21, 0.028, 4);
  // Secondary root-flare roots
  traceBranch(-0.008, 0.88, -Math.PI / 2 - 0.45, 0.075, 0.015, 2);
  traceBranch(0.008, 0.88, -Math.PI / 2 + 0.48, 0.075, 0.015, 2);

  // 3. Sculpted Canopy Clusters (multi-layered volumetric botanical puffs like the reference)
  tips.forEach((tip) => {
    const clusterParticles = Math.floor((68 + rand() * 44) * tip.weight * scaleFactor);
    const clusterRadius = 0.048 + rand() * 0.046;

    for (let i = 0; i < clusterParticles; i++) {
      // Soft radial bell distribution for velvety volumetric depth
      const r = Math.pow(rand(), 0.62) * clusterRadius;
      const theta = rand() * Math.PI * 2;
      const px = tip.x + Math.cos(theta) * r * 1.22;
      const py = tip.y + Math.sin(theta) * r * 0.88;

      // Subtle directional golden sunlight from upper-right
      const sunlitBias = px * 1.8 - (py - 0.35) * 1.2 + rand() * 0.35;

      let layer: 0 | 1 | 2 = 1;
      let color = '#F3F0E6';
      let alpha = 0.5 + rand() * 0.42;
      let radius = 0.85 + rand() * 1.85;

      if (sunlitBias < -0.05) {
        // Deep evergreen / sage shaded side for 3D dimensionality
        layer = 0;
        color = rand() > 0.45 ? '#2B5B49' : '#6A8372';
        alpha = 0.42 + rand() * 0.35;
        radius = 1.1 + rand() * 2.1;
      } else if (sunlitBias > 0.22 && rand() > 0.55) {
        // Champagne & subtle golden sunlight crown highlights
        layer = 2;
        color = rand() > 0.4 ? '#EADEC2' : '#C7A559';
        alpha = 0.52 + rand() * 0.42;
        radius = 0.75 + rand() * 1.55;
      } else {
        // Warm ivory & muted sage mid-canopy
        layer = 1;
        color = rand() > 0.32 ? '#F3F0E6' : '#A8B6A0';
        alpha = 0.46 + rand() * 0.44;
      }

      pushParticle(px, py, radius, layer, color, alpha, 0.004 + rand() * 0.004);
    }
  });

  // 4. Outer Atmospheric Dispersion & Floating Spores (gentle dispersion & reformation)
  const sporeCount = Math.floor(150 * scaleFactor);
  for (let i = 0; i < sporeCount; i++) {
    const angle = -Math.PI * (0.1 + rand() * 0.8);
    const dist = 0.14 + rand() * 0.24;
    const hx = Math.cos(angle) * dist * 1.25;
    const hy = 0.44 + Math.sin(angle) * dist * 0.92;
    const isGold = rand() > 0.52;
    pushParticle(
      hx,
      hy,
      0.7 + rand() * 1.5,
      2,
      isGold ? '#C7A559' : '#EAE0C8',
      0.22 + rand() * 0.45,
      0.012 + rand() * 0.014,
      true
    );
  }

  return particles;
}

export function ParticleTreeEcosystem({
  revealStage = 4,
  active = true,
  className = '',
}: ParticleTreeEcosystemProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [canvasFailed, setCanvasFailed] = useState(false);

  const pointerRef = useRef({
    targetX: 0.5,
    targetY: 0.45,
    x: 0.5,
    y: 0.45,
    active: false,
  });

  // Pause animation when tab hidden or element scrolled out of viewport
  useEffect(() => {
    const onVisChange = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisChange);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(entry.isIntersecting && !document.hidden);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisChange);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      setCanvasFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const particles = buildOrganicTreeParticles(isMobile);

    let animId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      // Smoothly damp desktop cursor position
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.05;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.05;

      // Tree coordinate frame anchored gracefully in center-right/center
      const treeSpan = Math.min(w * 0.92, h * 0.92);
      const centerX = w * 0.5;
      const topOffset = h * 0.07;

      // Subtle atmospheric golden-sage halo behind the canopy
      const haloX =
        centerX + (pointerRef.current.active && !isMobile ? (pointerRef.current.x - 0.5) * 32 : 0);
      const haloY = topOffset + treeSpan * 0.42;
      const halo = ctx.createRadialGradient(
        haloX,
        haloY,
        treeSpan * 0.04,
        haloX,
        haloY,
        treeSpan * 0.52
      );
      halo.addColorStop(0, 'rgba(199, 165, 89, 0.14)');
      halo.addColorStop(0.45, 'rgba(168, 182, 160, 0.08)');
      halo.addColorStop(1, 'rgba(20, 45, 37, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Progressive gathering factor during Stage 1 intro
      const gatherSpread = revealStage <= 1 ? 0.06 : 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle living organic motion
        const swayX =
          Math.sin(time * p.speed + p.phase) * p.driftRange +
          Math.cos(time * 0.35 + p.hy * 4) * 0.002;
        let swayY = Math.cos(time * p.speed * 0.85 + p.phase) * p.driftRange * 0.8;

        let alpha = p.alpha;
        if (p.isSpore) {
          // Dispersing upward and reforming seamlessly
          const cycle = (p.sporeLife + time * 0.045 * p.speed) % 1;
          swayY -= cycle * 0.075;
          alpha *= Math.sin(cycle * Math.PI);
        }

        let nx = p.hx + swayX + (gatherSpread > 0 ? Math.cos(p.phase) * gatherSpread : 0);
        let ny = p.hy + swayY + (gatherSpread > 0 ? Math.sin(p.phase) * gatherSpread : 0);

        // Screen pixel coordinate
        let px = centerX + nx * treeSpan;
        let py = topOffset + ny * treeSpan;

        // Subtle desktop pointer displacement (gentle breeze, never aggressive)
        if (!isMobile && !prefersReduced && pointerRef.current.active) {
          const mx = pointerRef.current.x * w;
          const my = pointerRef.current.y * h;
          const dx = px - mx;
          const dy = py - my;
          const distSq = dx * dx + dy * dy;
          const influenceR = 135;
          if (distSq < influenceR * influenceR && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = Math.pow(1 - dist / influenceR, 2) * 16;
            px += (dx / dist) * force;
            py += (dy / dist) * force;
          }
        }

        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!prefersReduced && active && isVisible) {
        time += 0.016;
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [active, isVisible, prefersReduced, revealStage]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointerRef.current.targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
        pointerRef.current.active = true;
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className={`relative w-full h-full overflow-hidden bg-[#142D25] ${className}`}
    >
      {/* Subtle radial vignette depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(29, 68, 53, 0.42) 0%, rgba(20, 45, 37, 0.92) 70%, rgba(13, 30, 24, 1) 100%)',
        }}
      />

      {/* Symmetrical Wing-Like Contour Structures (Adapted from Reference Video) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ${
          revealStage >= 2 ? 'opacity-100' : 'opacity-55'
        } ${prefersReduced ? '' : 'animate-subtle-drift'}`}
      >
        <g stroke="#A8B6A0" strokeOpacity="0.24" strokeWidth="1">
          {/* LEFT PRIMARY FORE-WING & CELLULAR VENATION */}
          <path d="M775 470 C 660 320, 420 205, 165 215 C 65 220, 28 280, 62 365 C 102 465, 290 520, 520 515 C 640 512, 725 495, 775 470 Z" />
          <path d="M760 462 C 610 345, 385 265, 125 275" strokeOpacity="0.28" />
          <path d="M745 472 C 565 390, 340 340, 108 355" strokeOpacity="0.22" />
          <path d="M735 480 C 570 442, 365 425, 178 445" strokeOpacity="0.2" />
          {/* Wing internal anatomical veins */}
          <path d="M490 295 C 435 335, 390 365, 345 415" strokeOpacity="0.16" />
          <path d="M365 262 C 305 305, 265 340, 225 405" strokeOpacity="0.16" />
          <path d="M240 245 C 195 292, 165 335, 145 395" strokeOpacity="0.15" />
          <path d="M580 390 C 525 435, 480 468, 435 505" strokeOpacity="0.15" />
          <path d="M430 375 C 375 420, 340 458, 305 495" strokeOpacity="0.14" />

          {/* LEFT SECONDARY HIND-WING */}
          <path
            d="M775 495 C 665 510, 500 545, 360 615 C 295 648, 300 715, 385 725 C 495 738, 665 655, 775 520"
            stroke="#C7A559"
            strokeOpacity="0.18"
          />
          <path
            d="M750 510 C 610 565, 470 620, 368 685"
            stroke="#C7A559"
            strokeOpacity="0.14"
          />

          {/* RIGHT PRIMARY FORE-WING & CELLULAR VENATION (SYMMETRICAL) */}
          <path d="M825 470 C 940 320, 1180 205, 1435 215 C 1535 220, 1572 280, 1538 365 C 1498 465, 1310 520, 1080 515 C 960 512, 875 495, 825 470 Z" />
          <path d="M840 462 C 990 345, 1215 265, 1475 275" strokeOpacity="0.28" />
          <path d="M855 472 C 1035 390, 1260 340, 1492 355" strokeOpacity="0.22" />
          <path d="M865 480 C 1030 442, 1235 425, 1422 445" strokeOpacity="0.2" />
          {/* Wing internal anatomical veins */}
          <path d="M1110 295 C 1165 335, 1210 365, 1255 415" strokeOpacity="0.16" />
          <path d="M1235 262 C 1295 305, 1335 340, 1375 405" strokeOpacity="0.16" />
          <path d="M1360 245 C 1405 292, 1435 335, 1455 395" strokeOpacity="0.15" />
          <path d="M1020 390 C 1075 435, 1120 468, 1165 505" strokeOpacity="0.15" />
          <path d="M1170 375 C 1225 420, 1260 458, 1295 495" strokeOpacity="0.14" />

          {/* RIGHT SECONDARY HIND-WING */}
          <path
            d="M825 495 C 935 510, 1100 545, 1240 615 C 1305 648, 1300 715, 1215 725 C 1105 738, 935 655, 825 520"
            stroke="#C7A559"
            strokeOpacity="0.18"
          />
          <path
            d="M850 510 C 990 565, 1130 620, 1232 685"
            stroke="#C7A559"
            strokeOpacity="0.14"
          />
        </g>
      </svg>

      {/* Volumetric Particle Tree Canvas (or static fallback if unsupported) */}
      {!canvasFailed ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="relative z-10 w-full h-full block"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative z-10 w-full h-full flex items-center justify-center opacity-50"
        >
          <div className="w-64 h-64 rounded-full bg-gradient-to-t from-[#1D4435] via-[#A8B6A0]/30 to-[#F3F0E6]/25 blur-2xl" />
        </div>
      )}
    </div>
  );
}
