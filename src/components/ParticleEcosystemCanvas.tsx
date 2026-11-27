import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  generateEcosystemScene,
  ParticleTone,
  stepParticles,
  WingCurve,
} from '../utils/particleEcosystem';

export type IntroStage = 1 | 2 | 3 | 4 | 'done';

interface ParticleEcosystemCanvasProps {
  mode: 'intro' | 'hero';
  introStage?: IntroStage;
  className?: string;
}

const TONE_RGB: Record<ParticleTone, string> = {
  evergreen: '16, 43, 35',
  forest: '25, 60, 48',
  sage: '166, 181, 159',
  ivory: '243, 240, 231',
  champagne: '232, 223, 197',
  gold: '213, 180, 119',
};

function createGlowSprite(rgb: string, soft: boolean): HTMLCanvasElement {
  const size = soft ? 20 : 12;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  if (soft) {
    grad.addColorStop(0, `rgba(${rgb}, 0.88)`);
    grad.addColorStop(0.38, `rgba(${rgb}, 0.36)`);
    grad.addColorStop(0.74, `rgba(${rgb}, 0.08)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  } else {
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.32, `rgba(${rgb}, 0.86)`);
    grad.addColorStop(0.68, `rgba(${rgb}, 0.22)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
  }
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

function detectSoftwareRenderer(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl =
      (probe.getContext('webgl') as WebGLRenderingContext | null) ||
      (probe.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return /SwiftShader|llvmpipe|Software|Mesa/i.test(renderer);
  } catch {
    return false;
  }
}

export function ParticleEcosystemCanvas({
  mode,
  introStage = 'done',
  className = '',
}: ParticleEcosystemCanvasProps) {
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
    let scene = generateEcosystemScene({ isMobile, seed: 20261127 });

    const sprites: Record<ParticleTone, HTMLCanvasElement> = {
      evergreen: createGlowSprite(TONE_RGB.evergreen, true),
      forest: createGlowSprite(TONE_RGB.forest, true),
      sage: createGlowSprite(TONE_RGB.sage, false),
      ivory: createGlowSprite(TONE_RGB.ivory, false),
      champagne: createGlowSprite(TONE_RGB.champagne, false),
      gold: createGlowSprite(TONE_RGB.gold, false),
    };

    // Offscreen cached atmospheric backdrop to avoid recomputing radial gradients every frame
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
        scene = generateEcosystemScene({ isMobile, seed: 20261127 });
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
      // On real GPUs run native 60fps rAF; on software renderers or slow CPUs pace cleanly so UI & compositor never starve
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
    let currentCenterXFrac = initialMode === 'intro' ? 0.5 : width >= 1024 ? 0.65 : 0.5;
    let currentTreeReveal = stageRef.current === 1 ? 0.42 : 1;
    let currentWingReveal = stageRef.current === 1 ? 0.12 : 1;
    let simTime = 0;
    let lastTs = performance.now();

    const updateBgCache = (
      centerX: number,
      centerY: number,
      treeScale: number,
      treeReveal: number
    ) => {
      if (!bgCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}:${Math.round(centerX)}:${Math.round(treeReveal * 30)}`;
      if (key === lastBgKey) return;
      lastBgKey = key;

      const bgGrad = bgCtx.createRadialGradient(
        centerX,
        centerY - treeScale * 0.12,
        treeScale * 0.04,
        centerX,
        centerY,
        Math.max(width, height) * 0.78
      );
      bgGrad.addColorStop(0, '#193C30');
      bgGrad.addColorStop(0.45, '#102B23');
      bgGrad.addColorStop(1, '#0A1D17');
      bgCtx.fillStyle = bgGrad;
      bgCtx.fillRect(0, 0, width, height);

      const crownAura = bgCtx.createRadialGradient(
        centerX + treeScale * 0.02,
        centerY - treeScale * 0.13,
        4,
        centerX,
        centerY - treeScale * 0.1,
        treeScale * 0.34
      );
      crownAura.addColorStop(0, `rgba(213, 180, 119, ${(0.15 * treeReveal).toFixed(3)})`);
      crownAura.addColorStop(0.55, `rgba(166, 181, 159, ${(0.06 * treeReveal).toFixed(3)})`);
      crownAura.addColorStop(1, 'rgba(16, 43, 35, 0)');
      bgCtx.fillStyle = crownAura;
      bgCtx.fillRect(0, 0, width, height);

      const rootGlow = bgCtx.createRadialGradient(
        centerX,
        centerY + treeScale * 0.35,
        4,
        centerX,
        centerY + treeScale * 0.35,
        treeScale * 0.16
      );
      rootGlow.addColorStop(0, `rgba(166, 181, 159, ${(0.16 * treeReveal).toFixed(3)})`);
      rootGlow.addColorStop(1, 'rgba(16, 43, 35, 0)');
      bgCtx.fillStyle = rootGlow;
      bgCtx.fillRect(
        centerX - treeScale * 0.2,
        centerY + treeScale * 0.24,
        treeScale * 0.4,
        treeScale * 0.22
      );
    };

    const drawWingCurve = (
      curve: WingCurve,
      sign: -1 | 1,
      originX: number,
      originY: number,
      wingSpan: number,
      time: number,
      reveal: number,
      pointerNormX: number | null,
      pointerNormY: number | null,
      pointerActive: boolean
    ) => {
      if (reveal <= 0.01) return;

      const pts = curve.points;
      const flexAmp = curve.kind === 'rim' ? 0.0032 : 0.0022;

      const p0x = originX + sign * pts[0][0] * wingSpan;
      const p0y = originY + pts[0][1] * wingSpan;

      const flex1 = Math.sin(time * 0.42 + curve.phaseOffset) * flexAmp * wingSpan;
      const flex2 = Math.cos(time * 0.36 + curve.phaseOffset * 1.2) * flexAmp * wingSpan;

      const p1x = originX + sign * pts[1][0] * wingSpan;
      const p1y = originY + pts[1][1] * wingSpan + flex1;

      const p2x = originX + sign * pts[2][0] * wingSpan;
      const p2y = originY + pts[2][1] * wingSpan + flex2;

      const p3x = originX + sign * pts[3][0] * wingSpan;
      const p3y = originY + pts[3][1] * wingSpan + flex1 * 0.7;

      let pointerBoost = 0;
      if (pointerActive && pointerNormX !== null && pointerNormY !== null) {
        const midX = sign * ((pts[1][0] + pts[2][0]) * 0.5) * (wingSpan / Math.max(1, height));
        const midY = (pts[1][1] + pts[2][1]) * 0.5;
        const d = Math.hypot(pointerNormX - midX, pointerNormY - midY);
        if (d < 0.28) {
          pointerBoost = (1 - d / 0.28) * 0.14;
        }
      }

      const shimmer = 0.88 + 0.12 * Math.sin(time * 0.65 + curve.phaseOffset);
      const baseAlpha =
        curve.kind === 'rim'
          ? 0.34
          : curve.kind === 'primary'
          ? 0.24
          : curve.kind === 'secondary'
          ? 0.18
          : 0.17;

      const finalAlpha = Math.min(0.55, (baseAlpha * shimmer + pointerBoost) * reveal);
      if (finalAlpha <= 0.005) return;

      const strokeRgb =
        curve.tone === 'gold'
          ? TONE_RGB.gold
          : curve.tone === 'ivory'
          ? TONE_RGB.ivory
          : TONE_RGB.sage;

      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
      ctx.strokeStyle = `rgba(${strokeRgb}, ${finalAlpha.toFixed(3)})`;
      ctx.lineWidth = curve.weight * (curve.kind === 'rim' ? 1.15 : 0.92);
      ctx.stroke();
    };

    const drawFrame = (dt: number) => {
      simTime += dt;

      const activeMode = modeRef.current;
      const activeStage = stageRef.current;

      const targetCenterXFrac =
        activeMode === 'intro' ? 0.5 : width >= 1024 ? 0.65 : 0.5;
      const targetTreeReveal = activeStage === 1 ? 0.88 : 1.0;
      const targetWingReveal = activeStage === 1 ? 0.22 : 1.0;

      const lerpFactor = prefersReduced ? 1 : Math.min(1, dt * 3.4);
      currentCenterXFrac += (targetCenterXFrac - currentCenterXFrac) * lerpFactor;
      currentTreeReveal += (targetTreeReveal - currentTreeReveal) * Math.min(1, dt * 2.1);
      currentWingReveal += (targetWingReveal - currentWingReveal) * Math.min(1, dt * 1.8);

      const centerX = width * currentCenterXFrac;
      const centerY = height * (activeMode === 'intro' ? 0.54 : 0.56);
      const treeScale = Math.min(width * 1.06, height * 1.14);
      const wingSpan = Math.min(width * 0.98, height * 1.62);

      const pointerNormX = pointerRef.current.active
        ? (pointerRef.current.clientX - centerX) / treeScale
        : null;
      const pointerNormY = pointerRef.current.active
        ? (pointerRef.current.clientY - centerY) / treeScale
        : null;

      if (!prefersReduced) {
        stepParticles(scene.particles, {
          time: simTime,
          dt,
          pointerX: pointerNormX,
          pointerY: pointerNormY,
          pointerActive: pointerRef.current.active,
        });
      }

      // 1. Blit cached deep evergreen backdrop + crown aura + root glow at 1:1 device pixels
      updateBgCache(centerX, centerY, treeScale, currentTreeReveal);
      if (bgCtx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(bgCanvas, 0, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = '#142D25';
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle desktop pointer atmospheric light response
      if (pointerRef.current.active && !isMobile) {
        const pGlow = ctx.createRadialGradient(
          pointerRef.current.clientX,
          pointerRef.current.clientY,
          2,
          pointerRef.current.clientX,
          pointerRef.current.clientY,
          160
        );
        pGlow.addColorStop(0, 'rgba(199, 165, 89, 0.08)');
        pGlow.addColorStop(1, 'rgba(199, 165, 89, 0)');
        ctx.fillStyle = pGlow;
        ctx.fillRect(
          pointerRef.current.clientX - 160,
          pointerRef.current.clientY - 160,
          320,
          320
        );
      }

      // 2. Symmetrical Delicate Wing-Like Contour Outlines (left & right mirror)
      const wingOriginY = centerY - treeScale * 0.015;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < scene.rightWings.length; i++) {
        const curve = scene.rightWings[i];
        drawWingCurve(
          curve,
          1,
          centerX,
          wingOriginY,
          wingSpan,
          simTime,
          currentWingReveal,
          pointerNormX,
          pointerNormY,
          pointerRef.current.active
        );
        drawWingCurve(
          curve,
          -1,
          centerX,
          wingOriginY,
          wingSpan,
          simTime,
          currentWingReveal,
          pointerNormX,
          pointerNormY,
          pointerRef.current.active
        );
      }
      ctx.restore();

      // 3. Organic Trunk & Branch Skeleton Filaments
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < scene.branches.length; i++) {
        const b = scene.branches[i];
        const bx0 = centerX + b.x0 * treeScale;
        const by0 = centerY + b.y0 * treeScale;
        const bcx = centerX + b.cx * treeScale;
        const bcy = centerY + b.cy * treeScale;
        const bx1 = centerX + b.x1 * treeScale;
        const by1 = centerY + b.y1 * treeScale;

        ctx.beginPath();
        ctx.moveTo(bx0, by0);
        ctx.quadraticCurveTo(bcx, bcy, bx1, by1);
        ctx.strokeStyle =
          b.depth === 0
            ? `rgba(217, 214, 201, ${(0.24 * currentTreeReveal).toFixed(3)})`
            : `rgba(168, 182, 160, ${(0.16 * currentTreeReveal).toFixed(3)})`;
        ctx.lineWidth = b.thickness * Math.max(0.75, treeScale / 760);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Multi-layered Living Particles
      const scaleFactor = Math.max(0.75, Math.min(1.35, treeScale / 720));
      ctx.save();
      for (let i = 0; i < scene.particles.length; i++) {
        const p = scene.particles[i];
        const emerge = Math.max(
          0,
          Math.min(1, (currentTreeReveal - p.revealOrder * 0.55) / 0.45)
        );
        if (emerge <= 0.01) continue;

        const px = centerX + p.x * treeScale;
        const py = centerY + p.y * treeScale;
        if (px < -24 || px > width + 24 || py < -24 || py > height + 24) continue;

        const twinkle = 0.8 + 0.2 * Math.sin(simTime * 1.4 + p.phase);
        let alpha = p.alpha * twinkle * emerge;

        if (pointerRef.current.active && pointerNormX !== null && pointerNormY !== null) {
          const pd = Math.hypot(p.x - pointerNormX, p.y - pointerNormY);
          if (pd < 0.16) {
            alpha = Math.min(0.95, alpha + (1 - pd / 0.16) * 0.24);
          }
        }

        const radius = p.baseRadius * scaleFactor * (p.layer === 'back' ? 2.7 : 2.25);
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
      data-testid="particle-ecosystem-canvas"
      data-mode={mode}
      data-stage={String(introStage)}
      className={`pointer-events-none select-none overflow-hidden bg-[#102B23] ${className}`}
    >
      {canvasFailed ? (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 60% 48%, rgba(213, 180, 119, 0.16) 0%, rgba(25, 60, 48, 0.48) 38%, rgba(16, 43, 35, 0.98) 78%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
