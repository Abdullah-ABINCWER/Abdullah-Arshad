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
  activeSection?: number;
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

function cubicBezierPoint(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

export function DigitalFieldCanvas({
  mode,
  introStage = 'done',
  activeSection = 0,
  className = '',
}: DigitalFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [canvasFailed, setCanvasFailed] = useState(false);

  const modeRef = useRef(mode);
  const stageRef = useRef(introStage);
  const sectionRef = useRef(activeSection);
  modeRef.current = mode;
  stageRef.current = introStage;
  sectionRef.current = activeSection;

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

    let latticeNodes = scene.particles.filter(
      (_p, idx) => _p.layer === 'lattice' && idx % 3 === 0
    );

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
        latticeNodes = scene.particles.filter(
          (p, idx) => p.layer === 'lattice' && idx % 3 === 0
        );
      }
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.35);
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
    let isTabVisible =
      typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;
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
        }, Math.max(85, Math.min(130, Math.round(renderMs * 4))));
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
              if (
                isInView &&
                isTabVisible &&
                !prefersReduced &&
                rafId === 0 &&
                paceTimerId === 0
              ) {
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
      if (
        isTabVisible &&
        isInView &&
        !prefersReduced &&
        rafId === 0 &&
        paceTimerId === 0
      ) {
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

    const scrollRef = { value: 0 };
    const onScroll = () => {
      scrollRef.value = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(400, window.innerHeight))
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const initialMode = modeRef.current;
    let currentCenterXFrac = initialMode === 'intro' ? 0.5 : width >= 1024 ? 0.68 : 0.5;
    let currentFieldReveal = stageRef.current === 1 ? 0.25 : 1;
    let currentTrailReveal = stageRef.current === 1 || stageRef.current === 2 ? 0.15 : 1;
    let smoothParallaxX = 0;
    let smoothParallaxY = 0;
    let smoothScroll = 0;
    let smoothSectionShift = 0;
    let simTime = 0;
    let lastTs = performance.now();

    const updateBgCache = (
      centerX: number,
      centerY: number,
      fieldScale: number,
      reveal: number
    ) => {
      if (!bgCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}:${Math.round(centerX)}:${Math.round(centerY)}:${Math.round(reveal * 20)}`;
      if (key === lastBgKey) return;
      lastBgKey = key;

      const bgGrad = bgCtx.createRadialGradient(
        centerX,
        centerY,
        fieldScale * 0.04,
        centerX,
        centerY,
        Math.max(width, height) * 0.92
      );
      bgGrad.addColorStop(0, '#162436');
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
        fieldScale * 0.48
      );
      coreGlow.addColorStop(0, `rgba(71, 125, 255, ${(0.2 * reveal).toFixed(3)})`);
      coreGlow.addColorStop(0.5, `rgba(114, 201, 232, ${(0.075 * reveal).toFixed(3)})`);
      coreGlow.addColorStop(1, 'rgba(16, 25, 35, 0)');
      bgCtx.fillStyle = coreGlow;
      bgCtx.fillRect(0, 0, width, height);
    };

    const drawTrailAndPulse = (
      trail: OrbitalTrail,
      idx: number,
      originX: number,
      originY: number,
      span: number,
      time: number,
      reveal: number,
      distortionOffset: number
    ) => {
      if (reveal <= 0.02) return;
      const pts = trail.points;
      const waveA = Math.sin(time * 0.55 + trail.phaseOffset + distortionOffset) * 0.015 * span;
      const waveB = Math.cos(time * 0.44 + trail.phaseOffset * 1.3 - distortionOffset) * 0.014 * span;

      const p0x = originX + pts[0][0] * span;
      const p0y = originY + pts[0][1] * span;
      const p1x = originX + pts[1][0] * span;
      const p1y = originY + pts[1][1] * span + waveA;
      const p2x = originX + pts[2][0] * span;
      const p2y = originY + pts[2][1] * span + waveB;
      const p3x = originX + pts[3][0] * span;
      const p3y = originY + pts[3][1] * span + waveA * 0.6;

      const baseAlpha =
        trail.kind === 'primary' ? 0.36 : trail.kind === 'harmonic' ? 0.24 : 0.16;
      const shimmer = 0.85 + 0.15 * Math.sin(time * 0.9 + trail.phaseOffset);
      const alpha = Math.min(0.5, baseAlpha * shimmer * reveal);

      const rgb = TONE_RGB[trail.tone];
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = trail.weight;
      ctx.stroke();

      if (!prefersReduced && (trail.kind === 'primary' || trail.kind === 'harmonic')) {
        const u = (time * (0.14 + idx * 0.02) + trail.phaseOffset) % 1;
        const px = cubicBezierPoint(u, p0x, p1x, p2x, p3x);
        const py = cubicBezierPoint(u, p0y, p1y, p2y, p3y);
        const pulseAlpha = Math.sin(u * Math.PI) * 0.85 * reveal;
        if (pulseAlpha > 0.04) {
          ctx.drawImage(sprites.cyan, px - 5, py - 5, 10, 10);
        }
      }
    };

    const drawFrame = (dt: number) => {
      simTime += dt;

      const activeMode = modeRef.current;
      const activeStage = stageRef.current;
      const targetSectionShift = Math.min(4, Math.max(0, sectionRef.current)) * 0.25;

      const targetCenterXFrac =
        activeMode === 'intro' ? 0.5 : width >= 1024 ? 0.68 : 0.5;
      const targetFieldReveal =
        activeStage === 1 ? 0.35 : activeStage === 2 ? 0.65 : 1.0;
      const targetTrailReveal =
        activeStage === 1 ? 0.18 : activeStage === 2 ? 0.48 : 1.0;

      const lerpFactor = prefersReduced ? 1 : Math.min(1, dt * 3.4);
      currentCenterXFrac += (targetCenterXFrac - currentCenterXFrac) * lerpFactor;
      currentFieldReveal += (targetFieldReveal - currentFieldReveal) * Math.min(1, dt * 2.5);
      currentTrailReveal += (targetTrailReveal - currentTrailReveal) * Math.min(1, dt * 2.2);
      smoothSectionShift += (targetSectionShift - smoothSectionShift) * Math.min(1, dt * 3);

      const rawPx = pointerRef.current.active
        ? (pointerRef.current.clientX / width - 0.5) * 2
        : 0;
      const rawPy = pointerRef.current.active
        ? (pointerRef.current.clientY / height - 0.5) * 2
        : 0;
      smoothParallaxX += (rawPx - smoothParallaxX) * Math.min(1, dt * 4);
      smoothParallaxY += (rawPy - smoothParallaxY) * Math.min(1, dt * 4);
      smoothScroll += (scrollRef.value - smoothScroll) * Math.min(1, dt * 5);

      const centerX =
        width * currentCenterXFrac +
        smoothParallaxX * 16 -
        smoothScroll * 20 -
        smoothSectionShift * 18;
      const centerY =
        height * (activeMode === 'intro' ? 0.5 : 0.52) +
        smoothParallaxY * 12 +
        smoothScroll * 36;
      const fieldScale = Math.min(width * 1.08, height * 1.16) * (1 - smoothScroll * 0.05);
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
          refractionPhase: smoothSectionShift * 1.4 + smoothScroll * 0.9,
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

      // Desktop cursor atmospheric optical illumination
      if (pointerRef.current.active && !isMobile) {
        const px = pointerRef.current.clientX;
        const py = pointerRef.current.clientY;
        const cursorGlow = ctx.createRadialGradient(px, py, 2, px, py, 195);
        cursorGlow.addColorStop(0, 'rgba(114, 201, 232, 0.13)');
        cursorGlow.addColorStop(0.45, 'rgba(71, 125, 255, 0.055)');
        cursorGlow.addColorStop(1, 'rgba(16, 25, 35, 0)');
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(px - 200, py - 200, 400, 400);
      }

      // 1. Architectural Calibration Crosshairs & Concentric Light Refraction Rings
      ctx.save();
      ctx.lineWidth = 0.85;
      const anchorStroke = (0.28 * currentTrailReveal).toFixed(3);
      for (let i = 0; i < scene.anchors.length; i++) {
        const anchor = scene.anchors[i];
        const ax = centerX + anchor.x * fieldScale;
        const ay = centerY + anchor.y * fieldScale;
        const arm = anchor.axisSize * fieldScale * 0.45;
        ctx.strokeStyle = anchor.highlight
          ? `rgba(114, 201, 232, ${anchorStroke})`
          : `rgba(40, 53, 66, ${(0.55 * currentTrailReveal).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(ax - arm, ay);
        ctx.lineTo(ax + arm, ay);
        ctx.moveTo(ax, ay - arm);
        ctx.lineTo(ax, ay + arm);
        ctx.stroke();
      }

      // Refractive optical ellipse shells around the core
      const radii = [0.16, 0.255, 0.355];
      for (let rIdx = 0; rIdx < radii.length; rIdx++) {
        const rad = radii[rIdx] * fieldScale;
        const tiltShift = prefersReduced
          ? 0
          : Math.sin(simTime * 0.16 + rIdx) * 0.035 +
            smoothParallaxX * 0.025 +
            smoothSectionShift * 0.08;
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          rad * 1.15,
          rad * 0.72,
          (rIdx === 1 ? 0.22 : -0.24) + tiltShift,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          rIdx === 1
            ? `rgba(71, 125, 255, ${(0.22 * currentTrailReveal).toFixed(3)})`
            : `rgba(40, 53, 66, ${(0.58 * currentTrailReveal).toFixed(3)})`;
        ctx.stroke();

        // Thin specular refraction arc segment along outer shell
        if (!isMobile && rIdx !== 0) {
          const arcStart =
            (prefersReduced ? 0.3 : simTime * 0.11 + rIdx * 1.6) + smoothScroll * 1.2;
          ctx.beginPath();
          ctx.ellipse(
            centerX,
            centerY,
            rad * 1.15,
            rad * 0.72,
            (rIdx === 1 ? 0.22 : -0.24) + tiltShift,
            arcStart,
            arcStart + 0.65
          );
          ctx.strokeStyle = `rgba(114, 201, 232, ${(0.34 * currentTrailReveal).toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.stroke();
          ctx.lineWidth = 0.85;
        }
      }
      ctx.restore();

      // 2. Fine Geometric Spatial Constellation Connections (Desktop)
      if (!isMobile && !isSoftwareRenderer && currentTrailReveal > 0.1) {
        ctx.save();
        ctx.lineWidth = 0.75;
        const maxDist = 0.085;
        const maxDistSq = maxDist * maxDist;
        for (let i = 0; i < latticeNodes.length; i++) {
          const a = latticeNodes[i];
          const ax = centerX + a.x * fieldScale;
          const ay = centerY + a.y * fieldScale;
          for (let j = i + 1; j < latticeNodes.length; j++) {
            const b = latticeNodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < maxDistSq) {
              const strength = 1 - Math.sqrt(dSq) / maxDist;
              const lineAlpha = strength * 0.16 * currentTrailReveal;
              ctx.strokeStyle = `rgba(114, 201, 232, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(centerX + b.x * fieldScale, centerY + b.y * fieldScale);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // 3. Flowing Digital Light Trails + Traveling Signal Pulses
      ctx.save();
      ctx.lineCap = 'round';
      const distortionOffset = smoothScroll * 1.4 + smoothSectionShift * 1.1;
      for (let i = 0; i < scene.trails.length; i++) {
        drawTrailAndPulse(
          scene.trails[i],
          i,
          centerX,
          centerY,
          trailSpan,
          simTime,
          currentTrailReveal,
          distortionOffset
        );
      }
      ctx.restore();

      // 4. Multi-Depth Spatial Particle Nodes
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
          if (pd < 0.18) {
            alpha = Math.min(0.96, alpha + (1 - pd / 0.18) * 0.3);
          }
        }

        const radius = p.baseRadius * scaleFactor * (p.layer === 'deep' ? 2.6 : 2.15);
        const size = Math.max(2, Math.round(radius * 2));
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprites[p.tone],
          Math.round(px - radius),
          Math.round(py - radius),
          size,
          size
        );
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
      window.removeEventListener('scroll', onScroll);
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
