import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { IntroStage } from '../utils/introLifecycle';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';
import { computeArchitecturalMetrics } from '../utils/heroArchitecture';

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
 * Architectural Spatial Hero Environment (2.0)
 * Multi-depth obsidian pavilion with 1-point architectural perspective,
 * cantilevered structural louvers, beveled light-well aperture,
 * specular floor bounce, and restrained slow luminance drift.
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

    let width = 0;
    let height = 0;
    let dpr = 1;

    // Pre-baked offscreen foundation (deep vault gradient + perspective grid + subtle slate grain)
    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d', { alpha: false });
    let lastBaseKey = '';

    // Pre-generated subtle deterministic architectural matte noise pattern (128x128)
    const grainTile = document.createElement('canvas');
    grainTile.width = 128;
    grainTile.height = 128;
    const grainCtx = grainTile.getContext('2d');
    if (grainCtx) {
      const imgData = grainCtx.createImageData(128, 128);
      const data = imgData.data;
      let seed = 1337;
      for (let i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const val = (seed >>> 24) & 0xff;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = Math.min(255, val + 12);
        data[i + 3] = 7; // Ultra-subtle ~2.7% matte texture
      }
      grainCtx.putImageData(imgData, 0, 0);
    }

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const isMobile = width < 768;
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

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || width < 768 || e.pointerType !== 'mouse') return;
      const nx = (e.clientX / Math.max(1, width) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, height) - 0.5) * 2;
      pointerTargetX = Math.max(-1, Math.min(1, nx));
      pointerTargetY = Math.max(-1, Math.min(1, ny));
    };
    const onPointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let entranceClock =
      stageRef.current === 'done' || stageRef.current === 5 ? (prefersReduced ? 1 : 0.24) : 0;
    let ambientTime = 0;
    let lastTs = performance.now();

    const drawFoundation = () => {
      if (!baseCtx) return;
      const key = `${Math.round(width)}:${Math.round(height)}`;
      if (key === lastBaseKey) return;
      lastBaseKey = key;

      const m = computeArchitecturalMetrics(width, height);
      const isMobile = m.mode === 'mobile';

      // 1. Deep Obsidian-to-Midnight Vault Foundation
      const skyGrad = baseCtx.createLinearGradient(0, 0, width, height);
      skyGrad.addColorStop(0, '#070C12');
      skyGrad.addColorStop(0.45, '#0C141E');
      skyGrad.addColorStop(0.85, '#101923');
      skyGrad.addColorStop(1, '#101923');
      baseCtx.fillStyle = skyGrad;
      baseCtx.fillRect(0, 0, width, height);

      // Soft architectural chamber depth radiance anchored near the vanishing point
      const roomGlow = baseCtx.createRadialGradient(
        m.vanishingX,
        m.horizonY * 0.62,
        24,
        m.vanishingX,
        m.horizonY * 0.62,
        Math.max(width, height) * 0.78
      );
      roomGlow.addColorStop(0, 'rgba(38, 56, 78, 0.36)');
      roomGlow.addColorStop(0.5, 'rgba(18, 28, 40, 0.18)');
      roomGlow.addColorStop(1, 'rgba(7, 12, 18, 0)');
      baseCtx.fillStyle = roomGlow;
      baseCtx.fillRect(0, 0, width, height);

      // 2. Subtle 1-Point Perspective Ceiling Vault & Coffered Soffit Beams
      baseCtx.save();
      baseCtx.lineWidth = 1;
      const ceilingRays = isMobile
        ? [-0.1, 0.28, 0.62, 0.96]
        : [-0.22, 0.04, 0.24, 0.44, 0.64, 0.86, 1.08];
      ceilingRays.forEach((rx, idx) => {
        const rayGrad = baseCtx.createLinearGradient(width * rx, 0, m.vanishingX, m.vanishingY);
        rayGrad.addColorStop(0, idx % 2 === 0 ? 'rgba(92, 118, 148, 0.12)' : 'rgba(114, 201, 232, 0.05)');
        rayGrad.addColorStop(0.7, 'rgba(53, 68, 82, 0.03)');
        rayGrad.addColorStop(1, 'rgba(53, 68, 82, 0)');
        baseCtx.strokeStyle = rayGrad;
        baseCtx.beginPath();
        baseCtx.moveTo(width * rx, 0);
        baseCtx.lineTo(m.vanishingX, m.vanishingY);
        baseCtx.stroke();
      });

      // Stepped receding transverse overhead soffit beams
      const soffitDepths = isMobile ? [0.055, 0.11, 0.165] : [0.048, 0.092, 0.138];
      soffitDepths.forEach((frac, i) => {
        const y = Math.round(height * frac);
        baseCtx.fillStyle = `rgba(8, 13, 20, ${(0.42 - i * 0.1).toFixed(2)})`;
        baseCtx.fillRect(0, 0, width, y);
        const beamEdge = baseCtx.createLinearGradient(0, 0, width, 0);
        beamEdge.addColorStop(0, 'rgba(53, 68, 82, 0.05)');
        beamEdge.addColorStop(0.65, `rgba(92, 118, 148, ${(0.22 - i * 0.04).toFixed(2)})`);
        beamEdge.addColorStop(1, 'rgba(114, 201, 232, 0.06)');
        baseCtx.strokeStyle = beamEdge;
        baseCtx.beginPath();
        baseCtx.moveTo(0, y + 0.5);
        baseCtx.lineTo(width, y + 0.5);
        baseCtx.stroke();
      });

      // Calm left sanctuary architectural bay reveal (subtle spatial scale behind text)
      const leftBayX = Math.round(width * (isMobile ? 0.16 : 0.19));
      const bayGrad = baseCtx.createLinearGradient(leftBayX - 60, 0, leftBayX + 2, 0);
      bayGrad.addColorStop(0, 'rgba(7, 12, 18, 0)');
      bayGrad.addColorStop(1, 'rgba(24, 35, 48, 0.3)');
      baseCtx.fillStyle = bayGrad;
      baseCtx.fillRect(leftBayX - 60, 0, 62, m.horizonY);

      baseCtx.strokeStyle = 'rgba(72, 92, 114, 0.14)';
      baseCtx.beginPath();
      baseCtx.moveTo(leftBayX + 0.5, 0);
      baseCtx.lineTo(leftBayX + 0.5, m.horizonY);
      baseCtx.stroke();

      // Secondary deep sanctuary cornice datum on the left background wall
      if (!isMobile) {
        const leftWallHorizon = Math.round(height * 0.24);
        const corniceGrad = baseCtx.createLinearGradient(0, leftWallHorizon, m.bayLeftX, leftWallHorizon + 28);
        corniceGrad.addColorStop(0, 'rgba(53, 68, 82, 0.04)');
        corniceGrad.addColorStop(1, 'rgba(84, 108, 134, 0.16)');
        baseCtx.strokeStyle = corniceGrad;
        baseCtx.beginPath();
        baseCtx.moveTo(0, leftWallHorizon);
        baseCtx.lineTo(m.bayLeftX, leftWallHorizon + 32);
        baseCtx.stroke();
      }
      baseCtx.restore();

      // 3. Tile architectural matte slate micro-grain to eliminate flat banding
      const pattern = baseCtx.createPattern(grainTile, 'repeat');
      if (pattern) {
        baseCtx.fillStyle = pattern;
        baseCtx.fillRect(0, 0, width, height);
      }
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

      // Damped pointer parallax interpolation for smooth architectural camera response
      const damp = prefersReduced ? 1 : Math.min(1, clampedDt * 4.5);
      pointerX += (pointerTargetX - pointerX) * damp;
      pointerY += (pointerTargetY - pointerY) * damp;

      const datumReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.0, 0.52, entranceClock));
      const planesReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.1, 0.86, entranceClock));
      const lightReveal = prefersReduced ? 1 : easeOutQuart(smoothStep(0.24, 1.0, entranceClock));

      // Dual-harmonic architectural luminance breath + edge travel
      const lightCycle = prefersReduced
        ? 0.5
        : (Math.sin(ambientTime * ((Math.PI * 2) / 14)) + 1) * 0.5;
      const counterHarmonic = prefersReduced
        ? 0.5
        : (Math.cos(ambientTime * ((Math.PI * 2) / 23)) + 1) * 0.5;
      const edgeSweep = prefersReduced ? 0.35 : (ambientTime % 15) / 15;
      const scrollAtten = Math.max(0.32, 1 - scrollFrac * 0.58);

      // Gentle multi-depth scroll + pointer parallax (bg subtle, mid medium, fg distinct)
      const bgShiftY = prefersReduced ? 0 : -scrollFrac * 12 - pointerY * 3;
      const midShiftY = prefersReduced ? 0 : -scrollFrac * 26 - pointerY * 6;
      const fgShiftY = prefersReduced ? 0 : -scrollFrac * 46 - pointerY * 10;
      const midShiftX = prefersReduced || width < 768 ? 0 : -pointerX * 6;
      const fgShiftX = prefersReduced || width < 768 ? 0 : -pointerX * 11;

      const m = computeArchitecturalMetrics(width, height);
      const isMobile = m.mode === 'mobile';

      // Draw static deep foundation with subtle vertical parallax
      drawFoundation();
      if (baseCtx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#070C12';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(baseCanvas, Math.round((midShiftX * 0.35) * dpr), Math.round(bgShiftY * dpr));
        ctx.restore();
      } else {
        ctx.fillStyle = '#101923';
        ctx.fillRect(0, 0, width, height);
      }

      const horizonY = m.horizonY + midShiftY * 0.55;
      const apertureX = m.apertureX + midShiftX * 0.6;
      const apertureWidth = m.apertureWidth;
      const monolithX = m.monolithX + fgShiftX;
      const slitTop = m.apertureTop + midShiftY;

      // ------------------------------------------------------------------
      // LAYER 2 — MIDGROUND: Perspective Floor Plinth + Sloped Architectural Bays
      // ------------------------------------------------------------------
      if (planesReveal > 0.01) {
        // 2A. Perspective Architectural Floor Plinth
        const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
        floorGrad.addColorStop(0, `rgba(11, 17, 25, ${(0.95 * planesReveal).toFixed(3)})`);
        floorGrad.addColorStop(0.55, `rgba(14, 21, 30, ${(0.98 * planesReveal).toFixed(3)})`);
        floorGrad.addColorStop(1, '#101923');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, horizonY, width, height - horizonY + 8);

        // Subtle perspective floor expansion joints radiating from vanishing point
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, horizonY, monolithX, height - horizonY);
        ctx.clip();
        const floorRays = isMobile ? [0.15, 0.48, 0.78] : [0.04, 0.25, 0.45, 0.64, 0.85];
        ctx.strokeStyle = `rgba(68, 88, 108, ${(0.24 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        floorRays.forEach((fx) => {
          ctx.beginPath();
          ctx.moveTo(m.vanishingX, m.vanishingY + midShiftY * 0.55);
          ctx.lineTo(width * fx, height);
          ctx.stroke();
        });
        ctx.restore();

        // 2B. Outer Perspective Recessed Chamber Wall (Sloped Top Cornice & Bevel Return)
        const bayX = m.bayLeftX + midShiftX * 0.35;
        const bayTopLeft = m.bayTopY + midShiftY;
        const bayTopRight = bayTopLeft + (isMobile ? 16 : 28); // Recedes inward toward vanishing point
        const bayBottomLeft = horizonY + (isMobile ? 3 : 6);
        const bayBottomRight = horizonY;
        const returnWidth = isMobile ? 12 : 24;
        const bevelInsetTop = isMobile ? 16 : 32;

        // Angled left bevel return catching subtle ambient depth
        const returnGrad = ctx.createLinearGradient(bayX - returnWidth, bayTopLeft, bayX, horizonY);
        returnGrad.addColorStop(0, `rgba(10, 15, 22, ${(0.84 * planesReveal).toFixed(3)})`);
        returnGrad.addColorStop(1, `rgba(22, 33, 45, ${(0.94 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = returnGrad;
        ctx.beginPath();
        ctx.moveTo(bayX - returnWidth, bayTopLeft + bevelInsetTop);
        ctx.lineTo(bayX, bayTopLeft);
        ctx.lineTo(bayX, bayBottomLeft);
        ctx.lineTo(bayX - returnWidth, bayBottomLeft - 4);
        ctx.closePath();
        ctx.fill();

        // Outer bay main wall surface (perspective trapezoid)
        const bayGrad = ctx.createLinearGradient(bayX, bayTopLeft, apertureX, horizonY);
        bayGrad.addColorStop(0, `rgba(16, 24, 34, ${(0.89 * planesReveal).toFixed(3)})`);
        bayGrad.addColorStop(0.65, `rgba(25, 36, 49, ${(0.95 * planesReveal).toFixed(3)})`);
        bayGrad.addColorStop(1, `rgba(34, 48, 64, ${(0.97 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = bayGrad;
        ctx.beginPath();
        ctx.moveTo(bayX, bayTopLeft);
        ctx.lineTo(apertureX, bayTopRight);
        ctx.lineTo(apertureX, bayBottomRight);
        ctx.lineTo(bayX, bayBottomLeft);
        ctx.closePath();
        ctx.fill();

        // Crisp bevel corner edge & sloped cornice highlight
        ctx.strokeStyle = `rgba(98, 122, 148, ${(0.34 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bayX + 0.5, bayBottomLeft);
        ctx.lineTo(bayX + 0.5, bayTopLeft + 0.5);
        ctx.lineTo(apertureX, bayTopRight + 0.5);
        ctx.stroke();

        // 2C. Midground Cantilevered Monolith & Recessed Perspective Louvers
        const midX = m.midWallX + midShiftX * 0.55;
        const midTopLeft = m.midWallTopY + midShiftY;
        const midTopRight = midTopLeft + (isMobile ? 12 : 22);
        const midBottomLeft = horizonY + (isMobile ? 2 : 4);
        const midBottomRight = horizonY;

        // Recessed shadow gap left of Midground wall
        ctx.fillStyle = `rgba(5, 9, 14, ${(0.88 * planesReveal).toFixed(3)})`;
        ctx.fillRect(midX - 6, midTopLeft + 2, 6, midBottomLeft - midTopLeft);

        // Midground sloped wall plane
        const midGrad = ctx.createLinearGradient(midX, midTopLeft, apertureX, horizonY);
        midGrad.addColorStop(0, `rgba(18, 28, 40, ${(0.94 * planesReveal).toFixed(3)})`);
        midGrad.addColorStop(0.6, `rgba(27, 40, 56, ${(0.97 * planesReveal).toFixed(3)})`);
        midGrad.addColorStop(1, `rgba(36, 53, 74, ${(0.99 * planesReveal).toFixed(3)})`);
        ctx.fillStyle = midGrad;
        ctx.beginPath();
        ctx.moveTo(midX, midTopLeft);
        ctx.lineTo(apertureX, midTopRight);
        ctx.lineTo(apertureX, midBottomRight);
        ctx.lineTo(midX, midBottomLeft);
        ctx.closePath();
        ctx.fill();

        // Subtle animated sheen across midground titanium-slate panels
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(midX, midTopLeft);
        ctx.lineTo(apertureX, midTopRight);
        ctx.lineTo(apertureX, midBottomRight);
        ctx.lineTo(midX, midBottomLeft);
        ctx.closePath();
        ctx.clip();

        if (lightReveal > 0.05) {
          const sheenPos = 0.22 + lightCycle * 0.5;
          const sheenGrad = ctx.createLinearGradient(midX, midTopLeft, apertureX, horizonY);
          sheenGrad.addColorStop(Math.max(0, sheenPos - 0.28), 'rgba(71, 125, 255, 0)');
          sheenGrad.addColorStop(
            sheenPos,
            `rgba(114, 201, 232, ${(0.065 * lightReveal * scrollAtten).toFixed(3)})`
          );
          sheenGrad.addColorStop(Math.min(1, sheenPos + 0.28), 'rgba(71, 125, 255, 0)');
          ctx.fillStyle = sheenGrad;
          ctx.fillRect(midX, midTopLeft, apertureX - midX, midBottomLeft - midTopLeft);
        }

        // Perspective-tilted horizontal shadow-gap panel joints on Midground wall
        [0.34, 0.67].forEach((jointFrac) => {
          const jyLeft = Math.round(midTopLeft + (midBottomLeft - midTopLeft) * jointFrac);
          const jyRight = Math.round(midTopRight + (midBottomRight - midTopRight) * jointFrac);
          ctx.strokeStyle = `rgba(5, 9, 15, ${(0.78 * planesReveal).toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(midX, jyLeft);
          ctx.lineTo(apertureX, jyRight);
          ctx.stroke();

          ctx.strokeStyle = `rgba(114, 201, 232, ${(0.1 * planesReveal * scrollAtten).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(midX, jyLeft + 2);
          ctx.lineTo(apertureX, jyRight + 2);
          ctx.stroke();
        });

        // Precision vertical architectural louvers / structural ribs stepping toward the aperture
        const span = apertureX - midX;
        for (let i = 1; i <= m.finCount; i++) {
          const t = i / (m.finCount + 1);
          const easedT = Math.pow(t, 1.32);
          const finX = Math.round(midX + span * easedT);
          const finThickness = isMobile ? 3.5 : Math.max(5, Math.round(9 - t * 4));
          const finTop = Math.round(midTopLeft + (midTopRight - midTopLeft) * easedT);
          const finBottom = Math.round(midBottomLeft + (midBottomRight - midBottomLeft) * easedT);

          // Cast shadow behind louver leftward
          const finShadow = ctx.createLinearGradient(finX - 20, 0, finX, 0);
          finShadow.addColorStop(0, 'rgba(5, 9, 15, 0)');
          finShadow.addColorStop(1, `rgba(5, 9, 15, ${(0.58 * planesReveal).toFixed(3)})`);
          ctx.fillStyle = finShadow;
          ctx.fillRect(finX - 20, finTop, 20, finBottom - finTop);

          // Louver body
          ctx.fillStyle = `rgba(13, 20, 29, ${(0.96 * planesReveal).toFixed(3)})`;
          ctx.fillRect(finX, finTop, finThickness, finBottom - finTop);

          // Grazing blue-cyan light edge on the right side facing the aperture
          const edgeAlpha = (0.1 + t * 0.24 + lightCycle * 0.05) * planesReveal * scrollAtten;
          ctx.strokeStyle = `rgba(114, 201, 232, ${edgeAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(finX + finThickness + 0.5, finTop);
          ctx.lineTo(finX + finThickness + 0.5, finBottom);
          ctx.stroke();
        }
        ctx.restore();

        // Top & left crisp rim on Midground structure
        ctx.strokeStyle = `rgba(168, 177, 187, ${(0.18 * planesReveal * scrollAtten).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(midX + 0.5, midBottomLeft);
        ctx.lineTo(midX + 0.5, midTopLeft + 0.5);
        ctx.lineTo(apertureX, midTopRight + 0.5);
        ctx.stroke();

        // Overhead architectural lintel beam capping the aperture light-well
        if (slitTop > 4) {
          const lintelGrad = ctx.createLinearGradient(midX, 0, monolithX, slitTop);
          lintelGrad.addColorStop(0, `rgba(12, 19, 27, ${(0.95 * planesReveal).toFixed(3)})`);
          lintelGrad.addColorStop(1, `rgba(21, 30, 41, ${(0.98 * planesReveal).toFixed(3)})`);
          ctx.fillStyle = lintelGrad;
          ctx.fillRect(midX, 0, monolithX - midX, slitTop);

          ctx.strokeStyle = `rgba(71, 125, 255, ${(0.24 * lightReveal * scrollAtten).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(midX, slitTop + 0.5);
          ctx.lineTo(monolithX, slitTop + 0.5);
          ctx.stroke();
        }
      }

      // ------------------------------------------------------------------
      // LAYER 3 — ATMOSPHERIC LIGHTING, VOLUMETRIC SCATTER & FLOOR REFLECTION
      // ------------------------------------------------------------------
      if (lightReveal > 0.01) {
        const glowStrength = (0.86 + lightCycle * 0.16 + counterHarmonic * 0.08) * lightReveal * scrollAtten;
        const mobileHeadlineSoftener = isMobile ? 0.62 : 1;

        // 3A. Diagonal architectural volumetric spill cone fanning leftward from the aperture
        const coneLeftTop = apertureX - width * (isMobile ? 0.13 : 0.27);
        const coneLeftBottom = apertureX - width * (isMobile ? 0.2 : 0.39);
        const spillGrad = ctx.createLinearGradient(coneLeftBottom, horizonY, apertureX, slitTop);
        spillGrad.addColorStop(0, 'rgba(16, 25, 35, 0)');
        spillGrad.addColorStop(
          0.52,
          `rgba(71, 125, 255, ${(0.048 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        spillGrad.addColorStop(
          0.86,
          `rgba(71, 125, 255, ${(0.115 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        spillGrad.addColorStop(
          1,
          `rgba(114, 201, 232, ${(0.175 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        ctx.fillStyle = spillGrad;
        ctx.beginPath();
        ctx.moveTo(coneLeftTop, slitTop);
        ctx.lineTo(apertureX, slitTop);
        ctx.lineTo(apertureX, horizonY);
        ctx.lineTo(coneLeftBottom, horizonY);
        ctx.closePath();
        ctx.fill();

        // 3B. Deep Recessed Vertical Light-Well Cavity
        const slitGrad = ctx.createLinearGradient(apertureX, 0, monolithX, 0);
        slitGrad.addColorStop(
          0,
          `rgba(114, 201, 232, ${(0.38 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        slitGrad.addColorStop(
          0.32,
          `rgba(71, 125, 255, ${(0.25 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        slitGrad.addColorStop(0.72, `rgba(24, 42, 70, ${(0.45 * glowStrength).toFixed(3)})`);
        slitGrad.addColorStop(1, 'rgba(8, 13, 20, 0.98)');
        ctx.fillStyle = slitGrad;
        ctx.fillRect(apertureX, slitTop, Math.max(4, monolithX - apertureX), horizonY - slitTop);

        // 3C. Soft vertical filament catchlight along the recessed inner chamfer
        const edgeGrad = ctx.createLinearGradient(0, slitTop, 0, horizonY);
        edgeGrad.addColorStop(0, 'rgba(114, 201, 232, 0.06)');
        edgeGrad.addColorStop(
          0.24,
          `rgba(114, 201, 232, ${(0.46 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        edgeGrad.addColorStop(
          0.52,
          `rgba(220, 244, 255, ${(0.64 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
        );
        edgeGrad.addColorStop(0.82, `rgba(71, 125, 255, ${(0.38 * glowStrength).toFixed(3)})`);
        edgeGrad.addColorStop(1, 'rgba(71, 125, 255, 0.06)');
        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(apertureX + 0.5, slitTop + 4);
        ctx.lineTo(apertureX + 0.5, horizonY);
        ctx.stroke();

        // Restrained traveling light glint along the aperture edge (15s cycle)
        if (!prefersReduced) {
          const glintY = slitTop + (horizonY - slitTop) * edgeSweep;
          const glintRadius = (horizonY - slitTop) * 0.16;
          const glintGrad = ctx.createLinearGradient(0, glintY - glintRadius, 0, glintY + glintRadius);
          glintGrad.addColorStop(0, 'rgba(114, 201, 232, 0)');
          glintGrad.addColorStop(
            0.5,
            `rgba(232, 248, 255, ${(0.32 * glowStrength * mobileHeadlineSoftener).toFixed(3)})`
          );
          glintGrad.addColorStop(1, 'rgba(114, 201, 232, 0)');
          ctx.strokeStyle = glintGrad;
          ctx.lineWidth = 1.75;
          ctx.beginPath();
          ctx.moveTo(apertureX + 0.5, Math.max(slitTop, glintY - glintRadius));
          ctx.lineTo(apertureX + 0.5, Math.min(horizonY, glintY + glintRadius));
          ctx.stroke();
        }

        // 3D. Controlled Specular Floor Bounce Reflection beneath the Aperture (occluded by monolithX)
        const refHeight = height - horizonY;
        if (refHeight > 8) {
          const refSpanLeft = isMobile ? 36 : 86;
          const refGrad = ctx.createLinearGradient(0, horizonY, 0, height);
          refGrad.addColorStop(0, `rgba(114, 201, 232, ${(0.18 * glowStrength).toFixed(3)})`);
          refGrad.addColorStop(0.28, `rgba(71, 125, 255, ${(0.08 * glowStrength).toFixed(3)})`);
          refGrad.addColorStop(0.74, 'rgba(16, 25, 35, 0.02)');
          refGrad.addColorStop(1, 'rgba(16, 25, 35, 0)');

          ctx.fillStyle = refGrad;
          ctx.beginPath();
          ctx.moveTo(apertureX - 2, horizonY);
          ctx.lineTo(monolithX, horizonY);
          ctx.lineTo(monolithX, height);
          ctx.lineTo(apertureX - refSpanLeft, height);
          ctx.closePath();
          ctx.fill();
        }
      }

      // ------------------------------------------------------------------
      // LAYER 4 — FOREGROUND: Precision Monolithic Pier (Occludes Horizon)
      // ------------------------------------------------------------------
      if (planesReveal > 0.01) {
        const frontTopInner = Math.round(height * (isMobile ? 0.028 : 0.04)) + fgShiftY;
        const frontTopOuter = Math.max(0, frontTopInner - (isMobile ? 10 : 18));

        const frontGrad = ctx.createLinearGradient(monolithX, frontTopInner, width, height);
        frontGrad.addColorStop(0, `rgba(16, 24, 33, ${(0.985 * planesReveal).toFixed(3)})`);
        frontGrad.addColorStop(0.45, `rgba(12, 18, 26, ${(0.995 * planesReveal).toFixed(3)})`);
        frontGrad.addColorStop(1, '#080D14');
        ctx.fillStyle = frontGrad;
        ctx.beginPath();
        ctx.moveTo(monolithX, frontTopInner);
        ctx.lineTo(width + 6, frontTopOuter);
        ctx.lineTo(width + 6, height + 8);
        ctx.lineTo(monolithX, height + 8);
        ctx.closePath();
        ctx.fill();

        // Horizontal recessed shadow reveal on foreground monolith (angled slightly with perspective)
        const fgJointY = Math.round(horizonY - (horizonY - frontTopInner) * 0.34);
        ctx.strokeStyle = 'rgba(5, 8, 13, 0.88)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(monolithX, fgJointY);
        ctx.lineTo(width + 4, fgJointY - (isMobile ? 2 : 5));
        ctx.stroke();

        // Subtle reflected cyan catchlight along the inner edge of the foreground pier
        const rimGrad = ctx.createLinearGradient(0, frontTopInner, 0, height);
        rimGrad.addColorStop(0, `rgba(68, 88, 108, ${(0.6 * planesReveal * scrollAtten).toFixed(3)})`);
        rimGrad.addColorStop(
          0.48,
          `rgba(114, 201, 232, ${(0.28 * lightReveal * scrollAtten).toFixed(3)})`
        );
        rimGrad.addColorStop(1, 'rgba(53, 68, 82, 0.14)');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(monolithX + 0.5, height);
        ctx.lineTo(monolithX + 0.5, frontTopInner + 0.5);
        ctx.lineTo(width, frontTopOuter + 0.5);
        ctx.stroke();
      }

      // ------------------------------------------------------------------
      // LAYER 5 — ARCHITECTURAL DATUM (Terminates at Foreground Pier) & SEAMLESS TRANSITION
      // ------------------------------------------------------------------
      if (datumReveal > 0.01) {
        const lineSpan = monolithX * datumReveal;
        const horizonGrad = ctx.createLinearGradient(monolithX - lineSpan, 0, monolithX, 0);
        horizonGrad.addColorStop(0, 'rgba(53, 68, 82, 0)');
        horizonGrad.addColorStop(0.45, `rgba(53, 68, 82, ${(0.42 * datumReveal * scrollAtten).toFixed(3)})`);
        horizonGrad.addColorStop(0.88, `rgba(114, 201, 232, ${(0.3 * datumReveal * scrollAtten).toFixed(3)})`);
        horizonGrad.addColorStop(1, `rgba(114, 201, 232, ${(0.48 * datumReveal * scrollAtten).toFixed(3)})`);

        ctx.strokeStyle = horizonGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(monolithX - lineSpan, horizonY + 0.5);
        ctx.lineTo(monolithX, horizonY + 0.5);
        ctx.stroke();

        if (!isMobile) {
          drawTick(m.bayLeftX + 0.5, horizonY + 0.5, 4, 0.24 * datumReveal * scrollAtten);
          drawTick(m.midWallX + 0.5, horizonY + 0.5, 4, 0.28 * datumReveal * scrollAtten);
          drawTick(apertureX + 0.5, horizonY + 0.5, 5, 0.44 * datumReveal * scrollAtten);
        }
      }

      // Seamless bottom blend into #101923 so hero flows naturally into next section
      const bottomBlendHeight = Math.round(height * 0.16);
      const bottomFade = ctx.createLinearGradient(0, height - bottomBlendHeight, 0, height);
      bottomFade.addColorStop(0, 'rgba(16, 25, 35, 0)');
      bottomFade.addColorStop(0.75, 'rgba(16, 25, 35, 0.88)');
      bottomFade.addColorStop(1, '#101923');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height - bottomBlendHeight, width, bottomBlendHeight + 2);
    };

    const scheduleNext = (renderMs: number) => {
      if (!isInView || !isTabVisible || prefersReduced) return;
      const settled = entranceClock >= 0.999;
      if (isSoftwareRenderer || settled || renderMs > 6) {
        paceTimerId = window.setTimeout(() => {
          paceTimerId = 0;
          if (isInView && isTabVisible) {
            rafId = window.requestAnimationFrame(tick);
          }
        }, settled ? 110 : 70);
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
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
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
            background:
              'radial-gradient(circle at 75% 45%, rgba(71, 125, 255, 0.14), transparent 55%), linear-gradient(125deg, #070C12 0%, #0C141E 55%, #101923 100%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
