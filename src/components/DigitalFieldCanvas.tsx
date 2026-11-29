import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { IntroStage } from '../utils/introLifecycle';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';

export type { IntroStage };

interface DigitalFieldCanvasProps {
  mode: 'intro' | 'hero';
  introStage?: IntroStage;
  className?: string;
}

function easeOutQuart(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 4);
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Architectural Spatial Hero Canvas
 * Composes stepped depth planes, a controlled vertical light aperture,
 * and crisp architectural datum geometry in Midnight Navy & Steel tones.
 * Zero random particles, zero glowing spheres, zero cursor tracking.
 */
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

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      setCanvasFailed(true);
      return;
    }

    const isMobileViewport = () => window.innerWidth < 768;
    let isMobile = isMobileViewport();
    let width = 0;
    let height = 0;
    let dpr = 1;

    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d', { alpha: false });
    let lastBaseKey = '';

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      isMobile = isMobileViewport();
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      baseCanvas.width = Math.max(1, canvas.width);
      baseCanvas.height = Math.max(1, canvas.height);
      if (baseCtx) {
        baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      lastBaseKey = '';
    };

    resize();
    window.addEventListener('resize', resize);

    const isSoftwareRenderer = detectSoftwareRenderer();
    let isInView = true;
    let isTabVisible =
      typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;
    let rafId = 0;
    let paceTimerId = 0;

    let scrollFrac = 0;
    const onScroll = () => {
      scrollFrac = Math.min(1, Math.max(0, window.scrollY / Math.max(420, window.innerHeight)));
      if (prefersReduced) {
        drawFrame(0.016);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let entranceClock =
      stageRef.current === 'done' || stageRef.current === 5 ? (prefersReduced ? 1 : 0.15) : 0;
    let ambientTime = 0;
    let lastTs = performance.now();

    const drawFoundation = () => {
      if (!baseCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}`;
      if (key === lastBaseKey) return;
      lastBaseKey = key;

      const baseGrad = baseCtx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#0D141D');
      baseGrad.addColorStop(0.55, '#101923');
      baseGrad.addColorStop(1, '#151B22');
      baseCtx.fillStyle = baseGrad;
      baseCtx.fillRect(0, 0, width, height);
    };

    const drawTick = (cx: number, cy: number, size: number, alpha: number) => {
      if (alpha <= 0.01) return;
      ctx.strokeStyle = `rgba(168, 177, 187, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - size, cy);
      ctx.lineTo(cx + size, cy);
      ctx.moveTo(cx, cy - size);
      ctx.lineTo(cx, cy + size);
      ctx.stroke();
    };

    const drawFrame = (dt: number) => {
      const clampedDt = Math.min(0.05, Math.max(0.001, dt));
      const heroReady =
        stageRef.current === 'done' || stageRef.current === 5 || modeRef.current === 'hero';

      if (prefersReduced) {
        entranceClock = 1;
      } else if (heroReady) {
        entranceClock = Math.min(1, entranceClock + clampedDt / 1.9);
      } else {
        entranceClock = Math.max(0, entranceClock - clampedDt * 2.5);
      }

      ambientTime += clampedDt;

      const datumReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.0, 0.55, entranceClock));
      const planesReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.12, 0.88, entranceClock));
      const lightReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.28, 1.0, entranceClock));

      // Gentle 18s architectural daylight shift — completely composed even when still
      const lightCycle = prefersReduced ? 0.5 : (Math.sin(ambientTime * ((Math.PI * 2) / 18)) + 1) * 0.5;
      const scrollAtten = Math.max(0.28, 1 - scrollFrac * 0.65);

      drawFoundation();
      if (baseCtx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(baseCanvas, 0, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = '#101923';
        ctx.fillRect(0, 0, width, height);
      }

      const horizonY = Math.round(height * (isMobile ? 0.83 : 0.78));
      const apertureX = Math.round(width * (isMobile ? 0.91 : 0.74));
      const apertureWidth = isMobile ? 8 : 18;
      const rightMonolithX = apertureX + apertureWidth;

      // 1. Subtle Ground Datum Plinth
      if (planesReveal > 0.01) {
        ctx.fillStyle = `rgba(11, 17, 24, ${(0.92 * planesReveal).toFixed(3)})`;
        ctx.fillRect(0, horizonY, width, height - horizonY);
      }

      // 2. Stepped Architectural Walls (Right Side Perspective Depth)
      if (planesReveal > 0.01) {
        // Rear Plane (Deep Slate #202B36)
        const rearX = Math.round(width * (isMobile ? 0.78 : 0.56));
        const rearTop = Math.round(height * (isMobile ? 0.22 : 0.16));
        const rearGrad = ctx.createLinearGradient(rearX, rearTop, apertureX, horizonY);
        rearGrad.addColorStop(0, `rgba(21, 27, 34, ${(0.7 * planesReveal).toFixed(3)})`);
        rearGrad.addColorStop(1, `rgba(32, 43, 54, ${(0.88 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = rearGrad;
        ctx.fillRect(rearX, rearTop, Math.max(12, apertureX - rearX), horizonY - rearTop);

        // Crisp 1px top & left edge on Rear Plane
        ctx.strokeStyle = `rgba(53, 68, 82, ${(0.65 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rearX + 0.5, horizonY);
        ctx.lineTo(rearX + 0.5, rearTop + 0.5);
        ctx.lineTo(apertureX, rearTop + 0.5);
        ctx.stroke();

        // Mid Stepped Plane
        const midX = Math.round(width * (isMobile ? 0.85 : 0.64));
        const midTop = Math.round(height * (isMobile ? 0.14 : 0.095));
        const midGrad = ctx.createLinearGradient(midX, midTop, apertureX, horizonY);
        midGrad.addColorStop(0, `rgba(16, 25, 35, ${(0.9 * planesReveal).toFixed(3)})`);
        midGrad.addColorStop(1, `rgba(32, 43, 54, ${(0.96 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = midGrad;
        ctx.fillRect(midX, midTop, Math.max(12, apertureX - midX), horizonY - midTop);

        // Horizontal joint seam across Mid Plane
        const seamY = Math.round(midTop + (horizonY - midTop) * 0.48);
        ctx.strokeStyle = `rgba(53, 68, 82, ${(0.5 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(midX, seamY + 0.5);
        ctx.lineTo(apertureX, seamY + 0.5);
        ctx.stroke();

        ctx.strokeStyle = `rgba(168, 177, 187, ${(0.14 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(midX + 0.5, horizonY);
        ctx.lineTo(midX + 0.5, midTop + 0.5);
        ctx.lineTo(apertureX, midTop + 0.5);
        ctx.stroke();
      }

      // 3. Controlled Architectural Light Aperture & Grazing Wall Catchlight
      if (lightReveal > 0.01) {
        const slitTop = Math.round(height * (isMobile ? 0.14 : 0.095));
        const glowStrength = (0.85 + lightCycle * 0.15) * lightReveal * scrollAtten;

        // Soft ambient architectural spill leftward from slit
        const spillSpan = width * (isMobile ? 0.09 : 0.18);
        const spillGrad = ctx.createLinearGradient(apertureX - spillSpan, 0, apertureX, 0);
        spillGrad.addColorStop(0, 'rgba(16, 25, 35, 0)');
        spillGrad.addColorStop(1, `rgba(71, 125, 255, ${(0.085 * glowStrength).toFixed(3)})`);
        ctx.fillStyle = spillGrad;
        ctx.fillRect(apertureX - spillSpan, slitTop, spillSpan, horizonY - slitTop);

        // Recessed Light Aperture Slit
        const slitGrad = ctx.createLinearGradient(apertureX, 0, rightMonolithX, 0);
        slitGrad.addColorStop(0, `rgba(114, 201, 232, ${(0.28 * glowStrength).toFixed(3)})`);
        slitGrad.addColorStop(0.5, `rgba(71, 125, 255, ${(0.12 * glowStrength).toFixed(3)})`);
        slitGrad.addColorStop(1, 'rgba(11, 17, 24, 0.96)');
        ctx.fillStyle = slitGrad;
        ctx.fillRect(apertureX, slitTop, apertureWidth, horizonY - slitTop);

        // Crisp cyan-silver edge catchlight along the aperture reveal
        const edgeGrad = ctx.createLinearGradient(0, slitTop, 0, horizonY);
        edgeGrad.addColorStop(0, 'rgba(114, 201, 232, 0.04)');
        edgeGrad.addColorStop(0.45, `rgba(114, 201, 232, ${(0.45 * glowStrength).toFixed(3)})`);
        edgeGrad.addColorStop(1, 'rgba(71, 125, 255, 0.05)');
        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(apertureX + 0.5, slitTop + 8);
        ctx.lineTo(apertureX + 0.5, horizonY);
        ctx.stroke();

        // Quiet floor reflection beneath the aperture
        const refGrad = ctx.createLinearGradient(0, horizonY, 0, height);
        refGrad.addColorStop(0, `rgba(114, 201, 232, ${(0.08 * glowStrength).toFixed(3)})`);
        refGrad.addColorStop(0.45, 'rgba(71, 125, 255, 0.02)');
        refGrad.addColorStop(1, 'rgba(11, 17, 24, 0)');
        ctx.fillStyle = refGrad;
        ctx.fillRect(apertureX - 6, horizonY, apertureWidth + 14, height - horizonY);
      }

      // 4. Foreground Architectural Monolith (Right Margin Frame)
      if (planesReveal > 0.01) {
        const frontTop = Math.round(height * 0.04);
        const frontGrad = ctx.createLinearGradient(rightMonolithX, frontTop, width, height);
        frontGrad.addColorStop(0, `rgba(21, 27, 34, ${(0.97 * planesReveal).toFixed(3)})`);
        frontGrad.addColorStop(1, `rgba(11, 17, 24, ${(0.99 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = frontGrad;
        ctx.fillRect(rightMonolithX, frontTop, width - rightMonolithX + 4, height - frontTop + 4);

        ctx.strokeStyle = `rgba(53, 68, 82, ${(0.75 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rightMonolithX + 0.5, height);
        ctx.lineTo(rightMonolithX + 0.5, frontTop + 0.5);
        ctx.lineTo(width, frontTop + 0.5);
        ctx.stroke();
      }

      // 5. Intentional Architectural Datum Lines & Registration Ticks
      if (datumReveal > 0.01) {
        const lineSpan = width * datumReveal;
        ctx.strokeStyle = `rgba(53, 68, 82, ${(0.65 * datumReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(width - lineSpan, horizonY + 0.5);
        ctx.lineTo(width, horizonY + 0.5);
        ctx.stroke();

        if (!isMobile) {
          const verticalAxisX = Math.round(width * 0.56);
          drawTick(verticalAxisX + 0.5, horizonY + 0.5, 4, 0.22 * datumReveal * scrollAtten);
          drawTick(apertureX + 0.5, horizonY + 0.5, 5, 0.34 * datumReveal * scrollAtten);
        }
      }
    };

    const scheduleNext = (renderMs: number) => {
      if (!isInView || !isTabVisible || prefersReduced) return;
      // Once entrance settles, tick slowly so light stays calm without spinning CPU
      const settled = entranceClock >= 0.999;
      if (isSoftwareRenderer || settled || renderMs > 6) {
        paceTimerId = window.setTimeout(() => {
          paceTimerId = 0;
          if (isInView && isTabVisible) {
            rafId = window.requestAnimationFrame(tick);
          }
        }, settled ? 120 : 80);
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

    const tick = (now: number) => {
      rafId = 0;
      if (!isInView || !isTabVisible) return;
      const start = performance.now();
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      drawFrame(dt);
      scheduleNext(performance.now() - start);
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
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="architectural-hero-canvas"
      data-mode={mode}
      data-stage={String(introStage)}
      className={`pointer-events-none select-none overflow-hidden bg-[#101923] ${className}`}
    >
      {canvasFailed ? (
        <div
          className="w-full h-full"
          style={{
            background: 'linear-gradient(125deg, #0D141D 0%, #101923 55%, #151B22 100%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
