import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';

export type IntroStage = 1 | 2 | 3 | 4 | 5 | 'done';

interface DigitalFieldCanvasProps {
  mode: 'intro' | 'hero';
  introStage?: IntroStage;
  activeSection?: number;
  className?: string;
}

function easeOutQuart(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 4);
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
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
    normX: number;
    normY: number;
    active: boolean;
  }>({
    normX: 0,
    normY: 0,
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
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Offscreen static foundation cache for crisp, low-overhead rendering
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

    const scheduleNext = (renderMs: number) => {
      if (!isInView || !isTabVisible || prefersReduced) return;
      if (isSoftwareRenderer || renderMs > 6) {
        paceTimerId = window.setTimeout(() => {
          paceTimerId = 0;
          if (isInView && isTabVisible) {
            rafId = window.requestAnimationFrame(tick);
          }
        }, Math.max(70, Math.min(120, Math.round(renderMs * 4))));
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
        pointerRef.current.normX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        pointerRef.current.normY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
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

    // Choreographed entrance state:
    // Holds cleanly in dark rest while CinematicIntro stages 1..4 play,
    // then transitions over ~2.3s into settled architectural alignment.
    let entranceClock =
      stageRef.current === 'done' || stageRef.current === 5 ? (prefersReduced ? 1 : 0.08) : 0;
    let ambientTime = 0;
    let smoothPx = 0;
    let smoothPy = 0;
    let smoothScroll = 0;
    let lastTs = performance.now();

    const drawFoundation = () => {
      if (!baseCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}:${isMobile ? 1 : 0}`;
      if (key === lastBaseKey) return;
      lastBaseKey = key;

      // Deep midnight-navy & charcoal foundation — darkest on left for headline readability
      const baseGrad = baseCtx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#0A1017');
      baseGrad.addColorStop(0.48, '#0E1620');
      baseGrad.addColorStop(1, '#121B26');
      baseCtx.fillStyle = baseGrad;
      baseCtx.fillRect(0, 0, width, height);

      // Subtle architectural overhead shadow vignette keeping center-left calm
      const leftShadow = baseCtx.createRadialGradient(
        width * 0.25,
        height * 0.48,
        20,
        width * 0.25,
        height * 0.48,
        Math.max(width, height) * 0.72
      );
      leftShadow.addColorStop(0, 'rgba(9, 14, 20, 0.56)');
      leftShadow.addColorStop(0.6, 'rgba(11, 17, 24, 0.22)');
      leftShadow.addColorStop(1, 'rgba(11, 17, 24, 0)');
      baseCtx.fillStyle = leftShadow;
      baseCtx.fillRect(0, 0, width, height);
    };

    const drawCrosshair = (cx: number, cy: number, size: number, alpha: number) => {
      if (alpha <= 0.005) return;
      ctx.strokeStyle = `rgba(196, 204, 212, ${alpha.toFixed(3)})`;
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
        entranceClock = Math.min(1, entranceClock + clampedDt / 2.35);
      } else {
        entranceClock = Math.max(0, entranceClock - clampedDt * 2);
      }

      ambientTime += clampedDt;

      // Heavily damped weighted architectural parallax
      const targetPx = pointerRef.current.active && !isMobile ? pointerRef.current.normX : 0;
      const targetPy = pointerRef.current.active && !isMobile ? pointerRef.current.normY : 0;
      const pointerDamp = 1 - Math.exp(-3.2 * clampedDt);
      smoothPx += (targetPx - smoothPx) * pointerDamp;
      smoothPy += (targetPy - smoothPy) * pointerDamp;
      smoothScroll += (scrollRef.value - smoothScroll) * (1 - Math.exp(-5.0 * clampedDt));

      // Staged architectural reveal curves
      const datumReveal = prefersReduced ? 1 : easeOutCubic(smoothStep(0.0, 0.48, entranceClock));
      const planesReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.1, 0.82, entranceClock));
      const lightReveal = prefersReduced ? 1 : easeOutCubic(smoothStep(0.28, 1.0, entranceClock));

      // Gentle resting light pass (16s ultra-slow cycle, settles smoothly)
      const lightWave = prefersReduced ? 0.5 : (Math.sin(ambientTime * ((Math.PI * 2) / 16)) + 1) * 0.5;
      const scrollFade = Math.max(0.2, 1 - smoothScroll * 0.72);
      const sectionDim = Math.max(0.35, 1 - Math.min(3, sectionRef.current) * 0.14);
      const masterIntensity = scrollFade * sectionDim;

      // 1. Paint deep midnight/charcoal base
      drawFoundation();
      if (baseCtx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(baseCanvas, 0, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = '#0D141D';
        ctx.fillRect(0, 0, width, height);
      }

      // Geometry anchors tailored for Desktop vs Mobile readability
      // Desktop horizon sits cleanly below the Headquarters Index block (~0.80 * H)
      const horizonY = Math.round(height * (isMobile ? 0.82 : 0.80)) + smoothScroll * 16;
      const rightStartX = isMobile ? width * 0.775 : width * 0.545;
      const slitWidth = isMobile ? 14 : 26;
      const apertureX =
        Math.round(isMobile ? width * 0.895 : width * 0.788) +
        smoothPx * -7 -
        (1 - planesReveal) * 12;
      const frontMonolithX =
        apertureX + slitWidth + Math.round(smoothPx * -4 + (1 - planesReveal) * 10);
      const mobileAtten = isMobile ? 0.72 : 1;
      const intensity = masterIntensity * mobileAtten;

      // 2. Ground Architectural Plinth Below Horizon Datum
      if (planesReveal > 0.01) {
        const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
        floorGrad.addColorStop(0, `rgba(9, 14, 21, ${(0.88 * planesReveal).toFixed(3)})`);
        floorGrad.addColorStop(0.55, `rgba(8, 12, 18, ${(0.95 * planesReveal).toFixed(3)})`);
        floorGrad.addColorStop(1, `rgba(7, 10, 15, ${(0.99 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, horizonY, width, height - horizonY);
      }

      // 3. Controlled Ambient Bounce Light & Floor Specular Reflection
      if (lightReveal > 0.01) {
        const slitTop = Math.round(height * (isMobile ? 0.14 : 0.11));
        const slitBottom = horizonY;
        const slitCenterY = (slitTop + slitBottom) * 0.48 + smoothPy * 14;
        const pulseStrength = 0.86 + lightWave * 0.14;
        const glowAlpha = lightReveal * pulseStrength * intensity;

        // Soft diffused architectural bounce wash spilling leftward onto stepped walls
        const washSpan = isMobile ? width * 0.24 : width * 0.25;
        const washGrad = ctx.createRadialGradient(
          apertureX,
          slitCenterY,
          4,
          apertureX - washSpan * 0.15,
          slitCenterY,
          washSpan
        );
        washGrad.addColorStop(0, `rgba(114, 201, 232, ${(0.115 * glowAlpha).toFixed(3)})`);
        washGrad.addColorStop(0.36, `rgba(71, 125, 255, ${(0.055 * glowAlpha).toFixed(3)})`);
        washGrad.addColorStop(0.75, `rgba(28, 48, 76, ${(0.025 * glowAlpha).toFixed(3)})`);
        washGrad.addColorStop(1, 'rgba(11, 17, 24, 0)');
        ctx.fillStyle = washGrad;
        ctx.fillRect(
          Math.max(width * 0.42, apertureX - washSpan),
          0,
          washSpan * 1.65,
          horizonY
        );

        // Subtle vertical specular reflection cast on the dark floor plane beneath the aperture
        const floorRefWidth = isMobile ? 26 : 56;
        const floorReflect = ctx.createLinearGradient(0, horizonY, 0, height);
        floorReflect.addColorStop(0, `rgba(114, 201, 232, ${(0.105 * glowAlpha).toFixed(3)})`);
        floorReflect.addColorStop(0.45, `rgba(71, 125, 255, ${(0.038 * glowAlpha).toFixed(3)})`);
        floorReflect.addColorStop(1, 'rgba(11, 17, 24, 0)');

        const horizFade = ctx.createLinearGradient(
          apertureX - floorRefWidth,
          horizonY,
          apertureX + floorRefWidth,
          horizonY
        );
        horizFade.addColorStop(0, 'rgba(11, 17, 24, 0)');
        horizFade.addColorStop(0.5, `rgba(114, 201, 232, ${(0.08 * glowAlpha).toFixed(3)})`);
        horizFade.addColorStop(1, 'rgba(11, 17, 24, 0)');

        ctx.save();
        ctx.fillStyle = floorReflect;
        ctx.fillRect(
          apertureX - floorRefWidth * 0.35,
          horizonY,
          floorRefWidth * 0.85,
          height - horizonY
        );
        ctx.fillStyle = horizFade;
        ctx.fillRect(
          apertureX - floorRefWidth,
          horizonY,
          floorRefWidth * 2,
          Math.min(54, height - horizonY)
        );
        ctx.restore();
      }

      // 4. Recessed Back Architectural Monolith Plane (Plane C)
      if (planesReveal > 0.01) {
        const cX = Math.round(rightStartX + smoothPx * -3.5 - (1 - planesReveal) * 10);
        const cTop = Math.round(height * (isMobile ? 0.175 : 0.15));
        const cWidth = Math.max(28, apertureX - cX + 14);

        const cGrad = ctx.createLinearGradient(cX, cTop, cX + cWidth, horizonY);
        cGrad.addColorStop(0, `rgba(22, 31, 43, ${(0.76 * planesReveal).toFixed(3)})`);
        cGrad.addColorStop(0.65, `rgba(16, 24, 34, ${(0.88 * planesReveal).toFixed(3)})`);
        cGrad.addColorStop(1, `rgba(12, 18, 27, ${(0.95 * planesReveal).toFixed(3)})`);

        ctx.fillStyle = cGrad;
        ctx.fillRect(cX, cTop, cWidth, horizonY - cTop);

        // Crisp 1px top & left architectural bevel catchlight
        const bevelAlpha = (isMobile ? 0.1 : 0.145) * planesReveal * masterIntensity;
        ctx.strokeStyle = `rgba(196, 204, 212, ${bevelAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cX + 0.5, horizonY);
        ctx.lineTo(cX + 0.5, cTop + 0.5);
        ctx.lineTo(cX + cWidth, cTop + 0.5);
        ctx.stroke();

        // Subtle shadow cast leftward onto Plane C
        const dropGrad = ctx.createLinearGradient(cX - 24, cTop, cX, cTop);
        dropGrad.addColorStop(0, 'rgba(6, 10, 15, 0)');
        dropGrad.addColorStop(1, `rgba(6, 10, 15, ${(0.45 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = dropGrad;
        ctx.fillRect(cX - 24, cTop, 24, horizonY - cTop);
      }

      // 5. Mid Architectural Monolith Plane (Plane B) — Stepping inward toward Light Aperture
      if (planesReveal > 0.01) {
        const bX = Math.round(
          rightStartX + (isMobile ? width * 0.055 : width * 0.092) + smoothPx * -5.5
        );
        const bTop = Math.round(height * (isMobile ? 0.11 : 0.085));
        const bRight = apertureX;
        const bWidth = Math.max(18, bRight - bX);

        const bGrad = ctx.createLinearGradient(bX, bTop, bRight, horizonY);
        bGrad.addColorStop(0, `rgba(15, 22, 32, ${(0.94 * planesReveal).toFixed(3)})`);
        bGrad.addColorStop(0.72, `rgba(20, 30, 42, ${(0.94 * planesReveal).toFixed(3)})`);
        bGrad.addColorStop(1, `rgba(27, 41, 58, ${(0.92 * planesReveal).toFixed(3)})`);

        ctx.fillStyle = bGrad;
        ctx.fillRect(bX, bTop, bWidth, horizonY - bTop);

        // Subtle architectural horizontal joint seam across Plane B (sculpted panel relief)
        const seamY = Math.round(bTop + (horizonY - bTop) * 0.52);
        ctx.strokeStyle = `rgba(196, 204, 212, ${(0.045 * planesReveal * intensity).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bX, seamY + 0.5);
        ctx.lineTo(bRight, seamY + 0.5);
        ctx.stroke();

        // Soft cast shadow left of Plane B
        const bShadow = ctx.createLinearGradient(bX - 18, bTop, bX, bTop);
        bShadow.addColorStop(0, 'rgba(6, 10, 15, 0)');
        bShadow.addColorStop(1, `rgba(5, 8, 12, ${(0.55 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = bShadow;
        ctx.fillRect(bX - 18, bTop, 18, horizonY - bTop);

        // Grazing cyan-silver catchlight along the right edge adjacent to the aperture
        const rightCatch = ctx.createLinearGradient(bRight, bTop, bRight, horizonY);
        const highlightIntensity = (0.21 + lightWave * 0.14) * lightReveal * intensity;
        rightCatch.addColorStop(0, 'rgba(114, 201, 232, 0.03)');
        rightCatch.addColorStop(
          0.42 + smoothPy * 0.08,
          `rgba(114, 201, 232, ${highlightIntensity.toFixed(3)})`
        );
        rightCatch.addColorStop(0.86, `rgba(71, 125, 255, ${(highlightIntensity * 0.45).toFixed(3)})`);
        rightCatch.addColorStop(1, 'rgba(114, 201, 232, 0.01)');
        ctx.strokeStyle = rightCatch;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(bRight - 0.5, bTop + 10);
        ctx.lineTo(bRight - 0.5, horizonY);
        ctx.stroke();

        // Crisp top & left bevel on Plane B
        ctx.strokeStyle = `rgba(196, 204, 212, ${(0.115 * planesReveal * intensity).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bX + 0.5, horizonY);
        ctx.lineTo(bX + 0.5, bTop + 0.5);
        ctx.lineTo(bRight, bTop + 0.5);
        ctx.stroke();
      }

      // 6. Narrow Controlled Architectural Light Aperture (Recessed Vertical Slit)
      if (lightReveal > 0.01) {
        const slitTop = Math.round(height * (isMobile ? 0.11 : 0.095));
        const cavityWidth = Math.max(8, frontMonolithX - apertureX);

        // Horizontal spill gradient inside narrow recess + vertical soft fade at top/bottom
        const cavityHoriz = ctx.createLinearGradient(apertureX, 0, frontMonolithX, 0);
        const cavityPeak = (0.34 + lightWave * 0.1) * lightReveal * intensity;
        cavityHoriz.addColorStop(0, `rgba(114, 201, 232, ${(cavityPeak * 0.82).toFixed(3)})`);
        cavityHoriz.addColorStop(0.45, `rgba(71, 125, 255, ${(cavityPeak * 0.36).toFixed(3)})`);
        cavityHoriz.addColorStop(1, 'rgba(11, 17, 24, 0.92)');

        ctx.fillStyle = cavityHoriz;
        ctx.fillRect(apertureX, slitTop, cavityWidth, horizonY - slitTop);

        // Vertical atmospheric attenuation so aperture integrates smoothly into ceiling & plinth
        const cavityVertMask = ctx.createLinearGradient(0, slitTop, 0, horizonY);
        cavityVertMask.addColorStop(0, 'rgba(13, 20, 29, 0.85)');
        cavityVertMask.addColorStop(0.18, 'rgba(13, 20, 29, 0)');
        cavityVertMask.addColorStop(0.84, 'rgba(13, 20, 29, 0)');
        cavityVertMask.addColorStop(1, 'rgba(10, 16, 23, 0.55)');
        ctx.fillStyle = cavityVertMask;
        ctx.fillRect(apertureX, slitTop, cavityWidth, horizonY - slitTop);

        // Moving subtle vertical light filament inside the aperture (16s ultra-slow pass)
        const sweepCenterY =
          slitTop + (horizonY - slitTop) * (0.24 + lightWave * 0.46 + smoothPy * 0.06);
        const filamentGrad = ctx.createLinearGradient(0, slitTop, 0, horizonY);
        filamentGrad.addColorStop(0, 'rgba(114, 201, 232, 0)');
        filamentGrad.addColorStop(
          Math.max(0.08, Math.min(0.92, (sweepCenterY - slitTop) / Math.max(1, horizonY - slitTop))),
          `rgba(205, 238, 250, ${(0.52 * lightReveal * intensity).toFixed(3)})`
        );
        filamentGrad.addColorStop(1, 'rgba(71, 125, 255, 0)');

        ctx.strokeStyle = filamentGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(apertureX + 1.5, slitTop + 12);
        ctx.lineTo(apertureX + 1.5, horizonY - 4);
        ctx.stroke();
      }

      // 7. Foreground Architectural Monolith (Plane A — Right Margin Anchor with Sculpted Tonal Mass)
      if (planesReveal > 0.01) {
        const aTop = Math.round(height * 0.035);
        const aGrad = ctx.createLinearGradient(frontMonolithX, aTop, width, height);
        aGrad.addColorStop(0, `rgba(17, 25, 36, ${(0.98 * planesReveal).toFixed(3)})`);
        aGrad.addColorStop(0.55, `rgba(14, 21, 30, ${(0.98 * planesReveal).toFixed(3)})`);
        aGrad.addColorStop(1, `rgba(10, 15, 22, ${(0.99 * planesReveal).toFixed(3)})`);

        ctx.fillStyle = aGrad;
        ctx.fillRect(frontMonolithX, aTop, width - frontMonolithX + 20, height - aTop + 20);

        // Architectural horizontal reveal seam across Plane A aligned to Plane B/horizon proportion
        const aSeamY = Math.round(aTop + (horizonY - aTop) * 0.38);
        ctx.strokeStyle = `rgba(196, 204, 212, ${(0.04 * planesReveal * intensity).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(frontMonolithX, aSeamY + 0.5);
        ctx.lineTo(width, aSeamY + 0.5);
        ctx.stroke();

        // Crisp bevel reflection along Plane A left edge facing the light aperture
        const edgeGrad = ctx.createLinearGradient(0, aTop, 0, horizonY);
        const edgePeak = (0.24 + lightWave * 0.1) * lightReveal * intensity;
        edgeGrad.addColorStop(0, 'rgba(196, 204, 212, 0.06)');
        edgeGrad.addColorStop(0.48 + smoothPy * 0.07, `rgba(114, 201, 232, ${edgePeak.toFixed(3)})`);
        edgeGrad.addColorStop(1, 'rgba(40, 53, 66, 0.35)');
        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(frontMonolithX + 0.5, height);
        ctx.lineTo(frontMonolithX + 0.5, aTop + 0.5);
        ctx.lineTo(width, aTop + 0.5);
        ctx.stroke();
      }

      // 8. Intentional Architectural Drafting Datum Lines & Registration Ticks
      if (datumReveal > 0.01) {
        const lineAlpha = (isMobile ? 0.07 : 0.095) * datumReveal * masterIntensity;
        const secondaryAlpha = (isMobile ? 0.04 : 0.05) * datumReveal * masterIntensity;

        // Horizontal horizon architectural datum sweeping cleanly beneath hero content
        const hSpan = width * datumReveal;
        const horizGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
        horizGrad.addColorStop(0, 'rgba(40, 53, 66, 0)');
        horizGrad.addColorStop(0.22, `rgba(168, 177, 187, ${secondaryAlpha.toFixed(3)})`);
        horizGrad.addColorStop(0.78, `rgba(114, 201, 232, ${(lineAlpha * 1.45).toFixed(3)})`);
        horizGrad.addColorStop(1, `rgba(40, 53, 66, ${secondaryAlpha.toFixed(3)})`);

        ctx.strokeStyle = horizGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(width - hSpan, horizonY + 0.5);
        ctx.lineTo(width, horizonY + 0.5);
        ctx.stroke();

        // Subtle secondary architectural vertical datum axis on desktop
        if (!isMobile) {
          const axisX = Math.round(width * 0.598 + smoothPx * -2.5);
          const vSpan = height * datumReveal;
          ctx.strokeStyle = `rgba(168, 177, 187, ${secondaryAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(axisX + 0.5, 0);
          ctx.lineTo(axisX + 0.5, vSpan);
          ctx.stroke();

          // Architectural corner registration ticks at key datum intersections
          drawCrosshair(axisX + 0.5, horizonY + 0.5, 5, lineAlpha * 1.9);
          drawCrosshair(apertureX, horizonY + 0.5, 5, lineAlpha * 2.1);
        } else {
          drawCrosshair(apertureX, horizonY + 0.5, 4, lineAlpha * 1.8);
        }
      }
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
      className={`pointer-events-none select-none overflow-hidden bg-[#0D141D] ${className}`}
    >
      {canvasFailed ? (
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(125deg, #0A1017 0%, #101923 55%, #162333 100%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
