import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  DigitalTone,
  generateDigitalField,
  OrbitalTrail,
  stepDigitalField,
} from '../utils/digitalField';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';

export type IntroStage = 1 | 2 | 3 | 4 | 5 | 'done';

interface DigitalFieldCanvasProps {
  mode: 'intro' | 'hero';
  introStage?: IntroStage;
  className?: string;
}

const TONE_RGB: Record<DigitalTone, string> = {
  electric: '71, 125, 255',
  cyan: '114, 201, 232',
  white: '240, 242, 244',
  slate: '40, 53, 66',
  silver: '196, 204, 212',
  violet: '124, 107, 255',
};

function createNodeSprite(rgb: string, soft: boolean): HTMLCanvasElement {
  const size = soft ? 18 : 12;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  if (soft) {
    grad.addColorStop(0, `rgba(${rgb}, 0.85)`);
    grad.addColorStop(0.4, `rgba(${rgb}, 0.34)`);
    grad.addColorStop(0.76, `rgba(${rgb}, 0.08)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  } else {
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.32, `rgba(${rgb}, 0.86)`);
    grad.addColorStop(0.7, `rgba(${rgb}, 0.22)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  }
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

export function DigitalFieldCanvas({
  mode,
  introStage = 'done',
  className = '',
}: DigitalFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [canvasFailed, setCanvasFailed] = useState(false);

  const modeRef = useRef(mode);
  const stageRef = useRef(introStage);
  modeRef.current = mode;
  stageRef.current = introStage;

  const pointerRef = useRef<{
    clientX: number;
    clientY: number;
    active: boolean;
  }>({
    clientX: 0,
    clientY: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      setCanvasFailed(true);
      return;
    }

    const isMobileViewport = () =>
      window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)').matches;

    let isMobile = isMobileViewport();
    let scene = generateDigitalField({ isMobile, seed: 20261127 });

    const sprites: Record<DigitalTone, HTMLCanvasElement> = {
      electric: createNodeSprite(TONE_RGB.electric, false),
      cyan: createNodeSprite(TONE_RGB.cyan, false),
      white: createNodeSprite(TONE_RGB.white, false),
      slate: createNodeSprite(TONE_RGB.slate, true),
      silver: createNodeSprite(TONE_RGB.silver, false),
      violet: createNodeSprite(TONE_RGB.violet, true),
    };

    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d', { alpha: false });
    let lastBgKey = '';

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const nextMobile = isMobileViewport();
      if (nextMobile !== isMobile) {
        isMobile = nextMobile;
        scene = generateDigitalField({ isMobile, seed: 20261127 });
      }
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bgCanvas.width = Math.max(1, canvas.width);
      bgCanvas.height = Math.max(1, canvas.height);
      if (bgCtx) {
        bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      lastBgKey = '';
    };

    resize();
    window.addEventListener('resize', resize);

    const isSoftwareRenderer = detectSoftwareRenderer();
    let isInView = true;
    let isTabVisible = typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;
    let rafId = 0;
    let paceTimerId = 0;

    const scheduleNext = (renderMs: number) => {
      if (!isInView || !isTabVisible || prefersReduced) return;
      if (isSoftwareRenderer || renderMs > 6) {
        paceTimerId = window.setTimeout(() => {
          paceTimerId = 0;
          if (isInView && isTabVisible) {
            rafId = window.requestAnimationFrame(tick);
          }
        }, Math.max(95, Math.min(140, Math.round(renderMs * 4))));
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isInView = entry ? entry.isIntersecting : true;
              if (isInView && isTabVisible && !prefersReduced && rafId === 0 && paceTimerId === 0) {
                lastTs = performance.now();
                rafId = window.requestAnimationFrame(tick);
              }
            },
            { threshold: 0.02 }
          )
        : null;

    observer?.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible && isInView && !prefersReduced && rafId === 0 && paceTimerId === 0) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerRef.current.clientX = e.clientX - rect.left;
        pointerRef.current.clientY = e.clientY - rect.top;
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const initialMode = modeRef.current;
    let currentCenterXFrac = initialMode === 'intro' ? 0.5 : width >= 1024 ? 0.68 : 0.5;
    let currentFieldReveal = stageRef.current === 1 ? 0.25 : 1;
    let currentTrailReveal = stageRef.current === 1 || stageRef.current === 2 ? 0.15 : 1;
    let simTime = 0;
    let lastTs = performance.now();

    const updateBgCache = (
      centerX: number,
      centerY: number,
      fieldScale: number,
      reveal: number
    ) => {
      if (!bgCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}:${Math.round(centerX)}:${Math.round(reveal * 25)}`;
      if (key === lastBgKey) return;
      lastBgKey = key;

      const bgGrad = bgCtx.createRadialGradient(
        centerX,
        centerY,
        fieldScale * 0.04,
        centerX,
        centerY,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, '#162434');
      bgGrad.addColorStop(0.45, '#101923');
      bgGrad.addColorStop(1, '#0B1118');
      bgCtx.fillStyle = bgGrad;
      bgCtx.fillRect(0, 0, width, height);

      const coreGlow = bgCtx.createRadialGradient(
        centerX,
        centerY,
        4,
        centerX,
        centerY,
        fieldScale * 0.42
      );
      coreGlow.addColorStop(0, `rgba(71, 125, 255, ${(0.16 * reveal).toFixed(3)})`);
      coreGlow.addColorStop(0.55, `rgba(114, 201, 232, ${(0.06 * reveal).toFixed(3)})`);
      coreGlow.addColorStop(1, 'rgba(16, 25, 35, 0)');
      bgCtx.fillStyle = coreGlow;
      bgCtx.fillRect(0, 0, width, height);
    };

    const drawTrail = (
      trail: OrbitalTrail,
      originX: number,
      originY: number,
      span: number,
      time: number,
      reveal: number
    ) => {
      if (reveal <= 0.02) return;
      const pts = trail.points;
      const waveA = Math.sin(time * 0.55 + trail.phaseOffset) * 0.012 * span;
      const waveB = Math.cos(time * 0.44 + trail.phaseOffset * 1.3) * 0.012 * span;

      const p0x = originX + pts[0][0] * span;
      const p0y = originY + pts[0][1] * span;
      const p1x = originX + pts[1][0] * span;
      const p1y = originY + pts[1][1] * span + waveA;
      const p2x = originX + pts[2][0] * span;
      const p2y = originY + pts[2][1] * span + waveB;
      const p3x = originX + pts[3][0] * span;
      const p3y = originY + pts[3][1] * span + waveA * 0.6;

      const baseAlpha =
        trail.kind === 'primary' ? 0.34 : trail.kind === 'harmonic' ? 0.24 : 0.16;
      const shimmer = 0.85 + 0.15 * Math.sin(time * 0.9 + trail.phaseOffset);
      const alpha = Math.min(0.48, baseAlpha * shimmer * reveal);

      const rgb = TONE_RGB[trail.tone];
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = trail.weight;
      ctx.stroke();
    };

    const drawFrame = (dt: number) => {
      simTime += dt;

      const activeMode = modeRef.current;
      const activeStage = stageRef.current;

      const targetCenterXFrac =
        activeMode === 'intro' ? 0.5 : width >= 1024 ? 0.68 : 0.5;
      const targetFieldReveal =
        activeStage === 1 ? 0.32 : activeStage === 2 ? 0.62 : 1.0;
      const targetTrailReveal =
        activeStage === 1 ? 0.14 : activeStage === 2 ? 0.45 : 1.0;

      const lerpFactor = prefersReduced ? 1 : Math.min(1, dt * 3.4);
      currentCenterXFrac += (targetCenterXFrac - currentCenterXFrac) * lerpFactor;
      currentFieldReveal += (targetFieldReveal - currentFieldReveal) * Math.min(1, dt * 2.4);
      currentTrailReveal += (targetTrailReveal - currentTrailReveal) * Math.min(1, dt * 2.1);

      const centerX = width * currentCenterXFrac;
      const centerY = height * (activeMode === 'intro' ? 0.5 : 0.52);
      const fieldScale = Math.min(width * 1.08, height * 1.15);
      const trailSpan = Math.min(width * 1.12, height * 1.45);

      const pointerNormX = pointerRef.current.active
        ? (pointerRef.current.clientX - centerX) / fieldScale
        : null;
      const pointerNormY = pointerRef.current.active
        ? (pointerRef.current.clientY - centerY) / fieldScale
        : null;

      if (!prefersReduced) {
        stepDigitalField(scene.particles, {
          time: simTime,
          dt,
          pointerX: pointerNormX,
          pointerY: pointerNormY,
          pointerActive: pointerRef.current.active,
        });
      }

      updateBgCache(centerX, centerY, fieldScale, currentFieldReveal);
      if (bgCtx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(bgCanvas, 0, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = '#101923';
        ctx.fillRect(0, 0, width, height);
      }

      // Desktop cursor illumination field
      if (pointerRef.current.active && !isMobile) {
        const pGlow = ctx.createRadialGradient(
          pointerRef.current.clientX,
          pointerRef.current.clientY,
          2,
          pointerRef.current.clientX,
          pointerRef.current.clientY,
          170
        );
        pGlow.addColorStop(0, 'rgba(71, 125, 255, 0.14)');
        pGlow.addColorStop(0.55, 'rgba(114, 201, 232, 0.05)');
        pGlow.addColorStop(1, 'rgba(16, 25, 35, 0)');
        ctx.fillStyle = pGlow;
        ctx.fillRect(
          pointerRef.current.clientX - 170,
          pointerRef.current.clientY - 170,
          340,
          340
        );
      }

      // 1. Subtle Geometric Coordinate Grid & Crosshairs
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i < scene.anchors.length; i++) {
        const a = scene.anchors[i];
        const ax = centerX + a.x * fieldScale;
        const ay = centerY + a.y * fieldScale;
        const arm = a.axisSize * fieldScale;
        const alpha = (a.highlight ? 0.24 : 0.11) * currentTrailReveal;
        ctx.strokeStyle = a.highlight
          ? `rgba(114, 201, 232, ${alpha.toFixed(3)})`
          : `rgba(168, 177, 187, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(ax - arm, ay);
        ctx.lineTo(ax + arm, ay);
        ctx.moveTo(ax, ay - arm);
        ctx.lineTo(ax, ay + arm);
        ctx.stroke();
      }

      // Concentric technical orbital measurement rings
      const ringRadii = [0.155, 0.255, 0.365];
      for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
        const rad = ringRadii[rIdx] * fieldScale;
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          rad * 1.15,
          rad * 0.72,
          rIdx === 1 ? 0.22 : -0.24,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          rIdx === 1
            ? `rgba(71, 125, 255, ${(0.18 * currentTrailReveal).toFixed(3)})`
            : `rgba(40, 53, 66, ${(0.55 * currentTrailReveal).toFixed(3)})`;
        ctx.stroke();
      }
      ctx.restore();

      // 2. Flowing Digital Light Trails
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < scene.trails.length; i++) {
        drawTrail(scene.trails[i], centerX, centerY, trailSpan, simTime, currentTrailReveal);
      }
      ctx.restore();

      // 3. Multi-Depth Geometric Particle Nodes
      const scaleFactor = Math.max(0.75, Math.min(1.3, fieldScale / 740));
      ctx.save();
      for (let i = 0; i < scene.particles.length; i++) {
        const p = scene.particles[i];
        const emerge = Math.max(
          0,
          Math.min(1, (currentFieldReveal - p.revealOrder * 0.55) / 0.45)
        );
        if (emerge <= 0.01) continue;

        const px = centerX + p.x * fieldScale;
        const py = centerY + p.y * fieldScale;
        if (px < -24 || px > width + 24 || py < -24 || py > height + 24) continue;

        const pulse = 0.8 + 0.2 * Math.sin(simTime * 1.5 + p.phase);
        let alpha = p.alpha * pulse * emerge;

        if (pointerRef.current.active && pointerNormX !== null && pointerNormY !== null) {
          const pd = Math.hypot(p.x - pointerNormX, p.y - pointerNormY);
          if (pd < 0.17) {
            alpha = Math.min(0.95, alpha + (1 - pd / 0.17) * 0.28);
          }
        }

        const radius = p.baseRadius * scaleFactor * (p.layer === 'deep' ? 2.6 : 2.15);
        const size = Math.max(2, Math.round(radius * 2));
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[p.tone], Math.round(px - radius), Math.round(py - radius), size, size);
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isInView || !isTabVisible) {
        return;
      }
      const frameStart = performance.now();
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      drawFrame(dt);
      const renderMs = performance.now() - frameStart;
      scheduleNext(renderMs);
    };

    if (prefersReduced) {
      drawFrame(0.016);
    } else {
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (paceTimerId) window.clearTimeout(paceTimerId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="digital-field-canvas"
      data-mode={mode}
      data-stage={String(introStage)}
      className={`pointer-events-none select-none overflow-hidden bg-[#101923] ${className}`}
    >
      {canvasFailed ? (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 65% 48%, rgba(71, 125, 255, 0.18) 0%, rgba(21, 27, 34, 0.55) 42%, rgba(11, 17, 24, 0.98) 80%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
