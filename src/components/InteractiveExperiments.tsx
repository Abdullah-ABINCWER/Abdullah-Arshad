import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { computeCyclotronMetrics } from '../utils/platformLogic';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';

/* -------------------------------------------------------------------------- */
/* EXP-01: Cyclotron Orbit & Magnetic Field Simulator                         */
/* -------------------------------------------------------------------------- */
export function CyclotronSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [magneticField, setMagneticField] = useState(1.2);
  const [deeVoltage, setDeeVoltage] = useState(1.0);
  const [running, setRunning] = useState(true);
  const [resetNonce, setResetNonce] = useState(0);

  const metrics = useMemo(() => computeCyclotronMetrics(magneticField), [magneticField]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isSoftware = detectSoftwareRenderer();
    let isInView = true;
    let isTabVisible = typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;
    let animId = 0;
    let paceTimer = 0;
    let theta = 0;
    let radius = 14;
    const trail: { x: number; y: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let lastSide = 1;

    const scheduleNext = (renderMs: number) => {
      if (!running || prefersReduced || !isInView || !isTabVisible) return;
      if (isSoftware || renderMs > 6) {
        paceTimer = window.setTimeout(() => {
          paceTimer = 0;
          if (running && isInView && isTabVisible) {
            animId = window.requestAnimationFrame(render);
          }
        }, 95);
      } else {
        animId = window.requestAnimationFrame(render);
      }
    };

    const render = () => {
      animId = 0;
      const start = performance.now();
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const maxRadius = Math.min(w, h) * 0.41;

      ctx.fillStyle = '#102B23';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(166, 181, 159, 0.22)';
      const step = 34;
      for (let gx = step; gx < w; gx += step) {
        for (let gy = step; gy < h; gy += step) {
          ctx.fillRect(gx - 1, gy - 1, 2, 2);
        }
      }

      const gap = 14;
      ctx.strokeStyle = 'rgba(166, 181, 159, 0.45)';
      ctx.lineWidth = 1.25;

      ctx.beginPath();
      ctx.arc(cx - gap / 2, cy, maxRadius, Math.PI * 0.5, Math.PI * 1.5);
      ctx.closePath();
      ctx.fillStyle = 'rgba(25, 60, 48, 0.48)';
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx + gap / 2, cy, maxRadius, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(213, 180, 119, 0.42)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - maxRadius);
      ctx.lineTo(cx, cy + maxRadius);
      ctx.stroke();
      ctx.setLineDash([]);

      if (running && !prefersReduced) {
        const angularVelocity = 0.045 * magneticField;
        theta += angularVelocity;
        const side = Math.cos(theta) >= 0 ? 1 : -1;
        if (side !== lastSide) {
          radius += (3.8 * deeVoltage) / Math.sqrt(Math.max(0.6, magneticField));
          lastSide = side;
        }
        if (radius >= maxRadius - 6) {
          radius = 14;
          trail.length = 0;
        }
      }

      const px = cx + Math.cos(theta) * radius;
      const py = cy + Math.sin(theta) * radius;

      if (running || trail.length === 0) {
        trail.push({ x: px, y: py });
        if (trail.length > 260) trail.shift();
      }

      if (trail.length > 1) {
        ctx.beginPath();
        for (let i = 0; i < trail.length; i++) {
          if (i === 0) ctx.moveTo(trail[i].x, trail[i].y);
          else ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.strokeStyle = 'rgba(213, 180, 119, 0.88)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F3F0E7';
      ctx.fill();

      scheduleNext(performance.now() - start);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInView = entries[0] ? entries[0].isIntersecting : true;
              if (isInView && isTabVisible && running && !prefersReduced && animId === 0 && paceTimer === 0) {
                animId = window.requestAnimationFrame(render);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible && isInView && running && !prefersReduced && animId === 0 && paceTimer === 0) {
        animId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    render();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (animId) window.cancelAnimationFrame(animId);
      if (paceTimer) window.clearTimeout(paceTimer);
    };
  }, [magneticField, deeVoltage, running, resetNonce, prefersReduced]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-[#244B3D] bg-[#102B23]">
        <canvas
          ref={canvasRef}
          aria-label="Interactive Cyclotron particle acceleration simulation"
          className="w-full h-64 sm:h-72 block"
        />
        <div className="px-4 py-3 border-t border-[#244B3D] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A6B59F]">
          <span>Theoretical Lorentz Orbit Model · f = qB / 2πm</span>
          <span className="font-mono tabular-nums text-[#F3F0E7]">
            f = {metrics.cyclotronFreqMHz.toFixed(2)} MHz · T = {metrics.orbitalPeriodNs.toFixed(1)} ns · E(0.28m) = {metrics.maxKineticEnergyMeV.toFixed(2)} MeV
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#DCD8CB] border border-[#C9C4B4] p-4 items-center">
        <label className="sm:col-span-4 block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Magnetic Field (B)</span>
            <span className="font-mono tabular-nums text-[#4A5349]">{magneticField.toFixed(1)} T</span>
          </span>
          <input
            type="range"
            min={0.6}
            max={2.4}
            step={0.1}
            value={magneticField}
            onChange={(e) => setMagneticField(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>

        <label className="sm:col-span-4 block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Dee Gap Voltage</span>
            <span className="font-mono tabular-nums text-[#4A5349]">{deeVoltage.toFixed(1)}x</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={deeVoltage}
            onChange={(e) => setDeeVoltage(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>

        <div className="sm:col-span-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#102B23] text-[#F3F0E7] hover:bg-[#193C30] transition-colors whitespace-nowrap shrink-0"
          >
            {running ? <Pause size={13} /> : <Play size={13} />}
            <span>{running ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            type="button"
            onClick={() => setResetNonce((n) => n + 1)}
            aria-label="Reset particle orbit"
            className="inline-flex items-center justify-center w-9 h-9 border border-[#B9B3A1] text-[#222822] hover:border-[#102B23] transition-colors"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EXP-02: Velocity Curve & Motion Timing Lab                                 */
/* -------------------------------------------------------------------------- */
function cubicBezierY(t: number, y1: number, y2: number): number {
  const u = 1 - t;
  return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
}

export function VelocityCurveStudy() {
  const [peakTension, setPeakTension] = useState(0.88);
  const [tailSettle, setTailSettle] = useState(0.98);
  const [scrub, setScrub] = useState(0.45);

  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const yVal = cubicBezierY(t, peakTension, tailSettle);
      const sx = 24 + t * 272;
      const sy = 156 - yVal * 124;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [peakTension, tailSettle]);

  const activeProgress = cubicBezierY(scrub, peakTension, tailSettle);

  return (
    <div className="space-y-4">
      <div className="bg-[#102B23] border border-[#244B3D] p-5 sm:p-6 text-[#F3F0E7] space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <svg
            viewBox="0 0 320 180"
            className="sm:col-span-7 w-full h-44 bg-[#0A1D17] border border-[#244B3D]"
            role="img"
            aria-label="Velocity timing curve graph"
          >
            <line x1="24" y1="156" x2="296" y2="156" stroke="rgba(166,181,159,0.22)" strokeWidth="1" />
            <line x1="24" y1="32" x2="296" y2="32" stroke="rgba(166,181,159,0.14)" strokeDasharray="3 4" strokeWidth="1" />
            <line x1="24" y1="156" x2="296" y2="32" stroke="rgba(166,181,159,0.2)" strokeDasharray="2 4" strokeWidth="1" />

            <polyline
              fill="none"
              stroke="#D5B477"
              strokeWidth="2"
              points={curvePoints}
            />

            <circle
              cx={(24 + scrub * 272).toFixed(1)}
              cy={(156 - activeProgress * 124).toFixed(1)}
              r="4.5"
              fill="#F3F0E7"
            />
          </svg>

          <div className="sm:col-span-5 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#D5B477] tabular-nums">
                t = {scrub.toFixed(2)} · displacement = {(activeProgress * 100).toFixed(0)}%
              </p>
              <p className="text-xs leading-relaxed text-[#DCD8CB]">
                Compare uniform linear motion against velocity-edit speed ramps along a timeline track:
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#A6B59F]">Linear</span>
                <div className="h-2 bg-[#0A1D17] relative">
                  <div
                    className="w-3 h-2 bg-[#A6B59F] absolute top-0"
                    style={{ left: `calc(${scrub * 100}% - 6px)` }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#D5B477]">Velocity Ramp</span>
                <div className="h-2 bg-[#0A1D17] relative">
                  <div
                    className="w-3 h-2 bg-[#D5B477] absolute top-0"
                    style={{ left: `calc(${Math.min(1, Math.max(0, activeProgress)) * 100}% - 6px)` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F3F0E7] border border-[#C9C4B4] p-4">
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Timeline Scrub</span>
            <span className="font-mono tabular-nums">{(scrub * 100).toFixed(0)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={scrub}
            onChange={(e) => setScrub(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Initial Snap</span>
            <span className="font-mono tabular-nums">{peakTension.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.1}
            max={1.0}
            step={0.02}
            value={peakTension}
            onChange={(e) => setPeakTension(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Settle Tail</span>
            <span className="font-mono tabular-nums">{tailSettle.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.3}
            max={1.0}
            step={0.02}
            value={tailSettle}
            onChange={(e) => setTailSettle(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EXP-03: Sunlight & Topographic Contour Flow Field                          */
/* -------------------------------------------------------------------------- */
export function ContourFlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const prefersReduced = useReducedMotion();
  const [lineCount, setLineCount] = useState(14);
  const [amplitude, setAmplitude] = useState(26);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isSoftware = detectSoftwareRenderer();
    let isInView = true;
    let isTabVisible = typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;
    let animationId = 0;
    let paceTimer = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const scheduleNext = (renderMs: number) => {
      if (prefersReduced || !isInView || !isTabVisible) return;
      if (isSoftware || renderMs > 6) {
        paceTimer = window.setTimeout(() => {
          paceTimer = 0;
          if (isInView && isTabVisible) {
            animationId = window.requestAnimationFrame(drawFrame);
          }
        }, 95);
      } else {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const drawFrame = () => {
      animationId = 0;
      const start = performance.now();
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = '#102B23';
      ctx.fillRect(0, 0, width, height);

      const glowX = pointerRef.current.x * width;
      const glowY = pointerRef.current.y * height;
      const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.44);
      glow.addColorStop(0, 'rgba(213, 180, 119, 0.16)');
      glow.addColorStop(0.6, 'rgba(25, 60, 48, 0.14)');
      glow.addColorStop(1, 'rgba(16, 43, 35, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < lineCount; i++) {
        const progress = i / Math.max(1, lineCount - 1);
        const baseY = height * (0.15 + progress * 0.72);
        const isGolden = i === Math.floor(lineCount * 0.45);

        ctx.beginPath();
        ctx.lineWidth = isGolden ? 1.5 : 1;
        ctx.strokeStyle = isGolden
          ? 'rgba(213, 180, 119, 0.82)'
          : `rgba(166, 181, 159, ${0.18 + progress * 0.34})`;

        const steps = 60;
        for (let s = 0; s <= steps; s++) {
          const nx = s / steps;
          const x = nx * width;
          const dx = nx - pointerRef.current.x;
          const dy = baseY / height - pointerRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pointerLift = Math.exp(-dist * 5.2) * (pointerRef.current.active ? 22 : 8);

          const wave =
            Math.sin(nx * 4.2 + time * 0.7 + i * 0.45) * amplitude * 0.55 +
            Math.cos(nx * 2.1 - time * 0.4 + i * 0.28) * amplitude * 0.45 -
            pointerLift;

          const y = baseY + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        time += 0.025;
        scheduleNext(performance.now() - start);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInView = entries[0] ? entries[0].isIntersecting : true;
              if (isInView && isTabVisible && !prefersReduced && animationId === 0 && paceTimer === 0) {
                animationId = window.requestAnimationFrame(drawFrame);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible && isInView && !prefersReduced && animationId === 0 && paceTimer === 0) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (animationId) window.cancelAnimationFrame(animationId);
      if (paceTimer) window.clearTimeout(paceTimer);
    };
  }, [amplitude, lineCount, prefersReduced]);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden border border-[#244B3D] bg-[#102B23]">
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: (e.clientX - rect.left) / rect.width,
              y: (e.clientY - rect.top) / rect.height,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          aria-label="Interactive topographic contour wave field"
          className="w-full h-64 sm:h-72 block cursor-crosshair"
        />
        <div className="px-4 py-2.5 border-t border-[#244B3D] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A6B59F]">
          <span>Move cursor across canvas to bend elevation contours</span>
          <span className="font-mono tabular-nums">
            {lineCount} Isolines · {amplitude}px Relief
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#DCD8CB] border border-[#C9C4B4] p-4">
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Contour Density</span>
            <span className="font-mono tabular-nums text-[#4A5349]">{lineCount}</span>
          </span>
          <input
            type="range"
            min={6}
            max={24}
            value={lineCount}
            onChange={(e) => setLineCount(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#222822]">
            <span>Wave Relief</span>
            <span className="font-mono tabular-nums text-[#4A5349]">{amplitude}px</span>
          </span>
          <input
            type="range"
            min={8}
            max={50}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full accent-[#193C30]"
          />
        </label>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EXP-04: Golden-Angle Phyllotaxis Lattice                                   */
/* -------------------------------------------------------------------------- */
export function BotanicalLatticeStudy() {
  const [angleDeg, setAngleDeg] = useState(137.5);
  const [nodeCount, setNodeCount] = useState(140);

  const nodes = useMemo(() => {
    const angleRad = (angleDeg * Math.PI) / 180;
    return Array.from({ length: nodeCount }, (_, idx) => {
      const radius = 9.2 * Math.sqrt(idx + 1);
      const theta = idx * angleRad;
      const x = 160 + radius * Math.cos(theta);
      const y = 160 + radius * Math.sin(theta);
      const size = 1.6 + (idx / nodeCount) * 2.2;
      const isHighlight = idx % 8 === 0;
      return { x, y, size, isHighlight, idx };
    });
  }, [angleDeg, nodeCount]);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#102B23] border border-[#244B3D] p-6">
      <svg
        viewBox="0 0 320 320"
        className="w-56 h-56 sm:w-64 sm:h-64 shrink-0"
        role="img"
        aria-label="Phyllotaxis golden angle botanical spiral simulation"
      >
        <circle
          cx="160"
          cy="160"
          r="142"
          fill="none"
          stroke="rgba(166,181,159,0.22)"
          strokeWidth="1"
        />
        {nodes.map((node) => (
          <circle
            key={node.idx}
            cx={node.x.toFixed(2)}
            cy={node.y.toFixed(2)}
            r={node.size.toFixed(2)}
            fill={node.isHighlight ? '#D5B477' : '#A6B59F'}
            fillOpacity={node.isHighlight ? 0.94 : 0.65}
          />
        ))}
      </svg>

      <div className="flex-1 w-full space-y-5 text-[#F3F0E7]">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#D5B477] tabular-nums">
            θ = {angleDeg.toFixed(1)}° · n = {nodeCount}
          </p>
          <p className="text-sm leading-relaxed text-[#DCD8CB]">
            Adjust the divergence angle around 137.5° to observe how irrational angular spacing maintains balanced organic packing.
          </p>
        </div>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#A6B59F]">
            <span>Divergence Angle</span>
            <span className="font-mono tabular-nums">{angleDeg.toFixed(1)}°</span>
          </span>
          <input
            type="range"
            min={130}
            max={145}
            step={0.1}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-[#D5B477]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#A6B59F]">
            <span>Seed Nodes</span>
            <span className="font-mono tabular-nums">{nodeCount}</span>
          </span>
          <input
            type="range"
            min={40}
            max={220}
            step={5}
            value={nodeCount}
            onChange={(e) => setNodeCount(Number(e.target.value))}
            className="w-full accent-[#D5B477]"
          />
        </label>

        <button
          type="button"
          onClick={() => {
            setAngleDeg(137.5);
            setNodeCount(140);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F3F0E7] border border-[#244B3D] hover:bg-[#193C30] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw size={13} />
          <span>Reset to Golden Angle (137.5°)</span>
        </button>
      </div>
    </div>
  );
}
