import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { computeCyclotronMetrics } from '../utils/platformLogic';
import { detectSoftwareRenderer } from '../utils/canvasRuntime';
import { MOTION_TOKENS } from './MotionPrimitives';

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

    const drawCurrentFrame = (advance: boolean) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w <= 0 || h <= 0) return;
      const cx = w / 2;
      const cy = h / 2;
      const maxRadius = Math.min(w, h) * 0.41;

      ctx.fillStyle = '#0B1118';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(168, 177, 187, 0.22)';
      const step = 34;
      for (let gx = step; gx < w; gx += step) {
        for (let gy = step; gy < h; gy += step) {
          ctx.fillRect(gx - 1, gy - 1, 2, 2);
        }
      }

      const gap = 14;
      ctx.strokeStyle = 'rgba(114, 201, 232, 0.62)';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.arc(cx - gap / 2, cy, maxRadius, Math.PI * 0.5, Math.PI * 1.5);
      ctx.closePath();
      ctx.fillStyle = 'rgba(21, 27, 34, 0.84)';
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx + gap / 2, cy, maxRadius, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(71, 125, 255, 0.65)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - maxRadius);
      ctx.lineTo(cx, cy + maxRadius);
      ctx.stroke();
      ctx.setLineDash([]);

      if (advance && running && !prefersReduced) {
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

      // Subtle alternating dee polarity labels matching current half-cycle
      const polarityRightPositive = Math.cos(theta) >= 0;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = polarityRightPositive ? 'rgba(114, 201, 232, 0.7)' : 'rgba(71, 125, 255, 0.65)';
      ctx.fillText(polarityRightPositive ? '−' : '+', cx - maxRadius * 0.62, cy);
      ctx.fillStyle = polarityRightPositive ? 'rgba(71, 125, 255, 0.65)' : 'rgba(114, 201, 232, 0.7)';
      ctx.fillText(polarityRightPositive ? '+' : '−', cx + maxRadius * 0.62, cy);

      const px = cx + Math.cos(theta) * radius;
      const py = cy + Math.sin(theta) * radius;

      if ((advance && running) || trail.length === 0) {
        trail.push({ x: px, y: py });
        if (trail.length > 260) trail.shift();
      }

      if (trail.length > 1) {
        ctx.beginPath();
        for (let i = 0; i < trail.length; i++) {
          if (i === 0) ctx.moveTo(trail[i].x, trail[i].y);
          else ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.strokeStyle = 'rgba(114, 201, 232, 0.9)';
        ctx.lineWidth = 1.75;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F0F2F4';
      ctx.fill();
    };

    const render = () => {
      animId = 0;
      const start = performance.now();
      drawCurrentFrame(true);
      scheduleNext(performance.now() - start);
    };

    const handleResize = () => {
      resize();
      drawCurrentFrame(false);
    };

    window.removeEventListener('resize', resize);
    window.addEventListener('resize', handleResize);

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
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (animId) window.cancelAnimationFrame(animId);
      if (paceTimer) window.clearTimeout(paceTimer);
    };
  }, [magneticField, deeVoltage, running, resetNonce, prefersReduced]);

  const CYCLOTRON_PRESETS = [
    { label: '0.8T Low', b: 0.8, v: 0.8 },
    { label: '1.2T Standard', b: 1.2, v: 1.0 },
    { label: '2.0T High', b: 2.0, v: 1.6 },
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-[#354452] bg-[#0B1118] surface-architect">
        <canvas
          ref={canvasRef}
          aria-label="Interactive Cyclotron particle acceleration simulation"
          className="w-full h-64 sm:h-72 block"
        />
        <div className="px-4 py-3 border-t border-[#354452] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A8B1BB]">
          <span className="inline-flex items-center gap-2">
            <span>Theoretical Lorentz Orbit Model · f = qB / 2πm</span>
            <span aria-hidden="true" className="text-[#354452]">·</span>
            <span className={running ? 'text-[#72C9E8] font-medium' : 'text-[#E5A94C] font-medium'}>
              {running ? 'Orbit Active' : 'Paused'}
            </span>
          </span>
          <span className="font-mono tabular-nums text-[#72C9E8]">
            f = {metrics.cyclotronFreqMHz.toFixed(2)} MHz · T = {metrics.orbitalPeriodNs.toFixed(1)} ns · E(0.28m) = {metrics.maxKineticEnergyMeV.toFixed(2)} MeV
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#101923] border border-[#354452] px-4 py-3 text-[#F0F2F4]">
        <span className="font-mono text-xs text-[#A8B1BB]">Field Regimes</span>
        <div className="flex flex-wrap items-center gap-2">
          {CYCLOTRON_PRESETS.map((preset) => {
            const isActive =
              Math.abs(magneticField - preset.b) < 0.05 &&
              Math.abs(deeVoltage - preset.v) < 0.05;
            return (
              <motion.button
                key={preset.label}
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => {
                  setMagneticField(preset.b);
                  setDeeVoltage(preset.v);
                }}
                className={`relative min-h-[36px] px-3 py-1.5 text-xs font-mono border transition-colors whitespace-nowrap inline-flex items-center ${
                  isActive
                    ? 'text-[#F0F2F4] border-[#477DFF]'
                    : 'bg-[#151B22] text-[#A8B1BB] border-[#354452] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cyclotron-preset-active"
                    transition={
                      prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.indicator
                    }
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#477DFF]"
                  />
                )}
                <span className="relative z-10">{preset.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#151B22] border border-[#354452] p-4 items-center text-[#F0F2F4]">
        <label className="sm:col-span-4 block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Magnetic Field (B)</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{magneticField.toFixed(1)} T</span>
          </span>
          <input
            type="range"
            min={0.6}
            max={2.4}
            step={0.1}
            value={magneticField}
            onChange={(e) => setMagneticField(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <label className="sm:col-span-4 block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Dee Gap Voltage</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{deeVoltage.toFixed(1)}x</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={deeVoltage}
            onChange={(e) => setDeeVoltage(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <div className="sm:col-span-4 flex flex-wrap items-center justify-between sm:justify-end gap-2">
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
          >
            {running ? <Pause size={13} /> : <Play size={13} />}
            <span>{running ? 'Pause' : 'Resume'}</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            onClick={() => setResetNonce((n) => n + 1)}
            aria-label="Reset particle orbit"
            className="inline-flex items-center justify-center w-[38px] h-[38px] border border-[#354452] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors"
          >
            <motion.span
              key={resetNonce}
              initial={prefersReduced || resetNonce === 0 ? false : { rotate: -180 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.32, ease: MOTION_TOKENS.ease }}
              className="inline-flex"
            >
              <RotateCcw size={13} />
            </motion.span>
          </motion.button>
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
  const prefersReduced = useReducedMotion();
  const [peakTension, setPeakTension] = useState(0.88);
  const [tailSettle, setTailSettle] = useState(0.98);
  const [scrub, setScrub] = useState(0.45);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (prefersReduced) {
      setScrub(1);
      setPlaying(false);
      return;
    }

    let rafId = 0;
    const durationMs = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      setScrub(Number(progress.toFixed(3)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPlaying(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [playing, prefersReduced]);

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

  const CURVE_PRESETS = [
    { label: 'Expo Out', snap: 0.88, settle: 0.98 },
    { label: 'Snap Impact', snap: 1.0, settle: 0.72 },
    { label: 'Linear Baseline', snap: 0.34, settle: 0.66 },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-[#101923] border border-[#354452] surface-architect p-5 sm:p-6 text-[#F0F2F4] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#354452] pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#72C9E8]">Curve Presets</span>
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={() => {
                if (playing) {
                  setPlaying(false);
                } else {
                  setScrub(0);
                  setPlaying(true);
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
            >
              {playing ? <Pause size={12} /> : <Play size={12} />}
              <span>{playing ? 'Stop Ramp' : 'Play Speed Ramp'}</span>
            </motion.button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {CURVE_PRESETS.map((preset) => {
              const isActive =
                Math.abs(peakTension - preset.snap) < 0.03 &&
                Math.abs(tailSettle - preset.settle) < 0.03;
              return (
                <motion.button
                  key={preset.label}
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  onClick={() => {
                    setPeakTension(preset.snap);
                    setTailSettle(preset.settle);
                  }}
                  className={`relative min-h-[36px] px-3 py-1.5 text-xs font-mono border transition-colors whitespace-nowrap inline-flex items-center ${
                    isActive
                      ? 'text-[#F0F2F4] border-[#477DFF]'
                      : 'bg-[#151B22] text-[#A8B1BB] border-[#354452] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="velocity-preset-active"
                      transition={
                        prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.indicator
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#477DFF]"
                    />
                  )}
                  <span className="relative z-10">{preset.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <svg
            viewBox="0 0 320 180"
            className="sm:col-span-7 w-full h-44 bg-[#0B1118] border border-[#354452]"
            role="img"
            aria-label="Velocity timing curve graph"
          >
            {/* Calibrated 25% / 50% / 75% vertical reference grid */}
            {[0.25, 0.5, 0.75].map((mark) => (
              <line
                key={mark}
                x1={(24 + mark * 272).toFixed(1)}
                y1="32"
                x2={(24 + mark * 272).toFixed(1)}
                y2="156"
                stroke="rgba(168,177,187,0.1)"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
            ))}
            <line x1="24" y1="156" x2="296" y2="156" stroke="rgba(168,177,187,0.22)" strokeWidth="1" />
            <line x1="24" y1="32" x2="296" y2="32" stroke="rgba(168,177,187,0.14)" strokeDasharray="3 4" strokeWidth="1" />
            <line x1="24" y1="156" x2="296" y2="32" stroke="rgba(168,177,187,0.2)" strokeDasharray="2 4" strokeWidth="1" />

            {/* Live scrub crosshair */}
            <line
              x1={(24 + scrub * 272).toFixed(1)}
              y1="32"
              x2={(24 + scrub * 272).toFixed(1)}
              y2="156"
              stroke="rgba(114,201,232,0.28)"
              strokeDasharray="2 3"
              strokeWidth="1"
            />
            <line
              x1="24"
              y1={(156 - activeProgress * 124).toFixed(1)}
              x2={(24 + scrub * 272).toFixed(1)}
              y2={(156 - activeProgress * 124).toFixed(1)}
              stroke="rgba(71,125,255,0.35)"
              strokeDasharray="2 3"
              strokeWidth="1"
            />

            <polyline
              fill="none"
              stroke="#477DFF"
              strokeWidth="2.2"
              points={curvePoints}
            />

            <circle
              cx={(24 + scrub * 272).toFixed(1)}
              cy={(156 - activeProgress * 124).toFixed(1)}
              r="7"
              fill="rgba(114, 201, 232, 0.16)"
            />
            <circle
              cx={(24 + scrub * 272).toFixed(1)}
              cy={(156 - activeProgress * 124).toFixed(1)}
              r="4.2"
              fill="#72C9E8"
            />
          </svg>

          <div className="sm:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#72C9E8] tabular-nums">
                t = {scrub.toFixed(2)} · displacement = {(activeProgress * 100).toFixed(0)}%
              </p>
              <p className="font-mono text-[11px] text-[#A8B1BB] tabular-nums">
                cubic-bezier(0.25, {peakTension.toFixed(2)}, 0.75, {tailSettle.toFixed(2)})
              </p>
              <p className="text-xs leading-relaxed text-[#A8B1BB]">
                Compare uniform linear motion against velocity-edit speed ramps along a timeline track:
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#A8B1BB]">Linear</span>
                <div className="h-2 bg-[#0B1118] relative overflow-hidden">
                  <div
                    className="h-2 w-full bg-[#A8B1BB]/75 origin-left"
                    style={{ transform: `scaleX(${Math.max(0.02, scrub)})` }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#72C9E8]">Velocity Ramp</span>
                <div className="h-2 bg-[#0B1118] relative overflow-hidden">
                  <div
                    className="h-2 w-full bg-[#477DFF] origin-left"
                    style={{
                      transform: `scaleX(${Math.max(0.02, Math.min(1, activeProgress))})`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#151B22] border border-[#354452] p-4 text-[#F0F2F4]">
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Timeline Scrub</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{(scrub * 100).toFixed(0)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={scrub}
            onChange={(e) => {
              setPlaying(false);
              setScrub(Number(e.target.value));
            }}
            className="range-engineered"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Initial Snap</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{peakTension.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.1}
            max={1.0}
            step={0.02}
            value={peakTension}
            onChange={(e) => setPeakTension(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Settle Tail</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{tailSettle.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.3}
            max={1.0}
            step={0.02}
            value={tailSettle}
            onChange={(e) => setTailSettle(Number(e.target.value))}
            className="range-engineered"
          />
        </label>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EXP-03: Vector Wave Interference Canvas                                    */
/* -------------------------------------------------------------------------- */
export function VectorWaveCanvas() {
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

    const paintWaves = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = '#0B1118';
      ctx.fillRect(0, 0, width, height);

      const glowX = pointerRef.current.x * width;
      const glowY = pointerRef.current.y * height;
      const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.44);
      glow.addColorStop(0, 'rgba(71, 125, 255, 0.22)');
      glow.addColorStop(0.55, 'rgba(114, 201, 232, 0.09)');
      glow.addColorStop(1, 'rgba(11, 17, 24, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < lineCount; i++) {
        const progress = i / Math.max(1, lineCount - 1);
        const baseY = height * (0.15 + progress * 0.72);
        const isPrimarySignal = i === Math.floor(lineCount * 0.45);

        ctx.beginPath();
        ctx.lineWidth = isPrimarySignal ? 1.75 : 1.1;
        ctx.strokeStyle = isPrimarySignal
          ? 'rgba(114, 201, 232, 0.9)'
          : `rgba(71, 125, 255, ${0.28 + progress * 0.42})`;

        const steps = 60;
        for (let s = 0; s <= steps; s++) {
          const nx = s / steps;
          const x = nx * width;
          const dx = nx - pointerRef.current.x;
          const dy = baseY / height - pointerRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pointerLift = Math.exp(-dist * 5.2) * (pointerRef.current.active ? 22 : 8);

          const wave =
            Math.sin(nx * 4.4 + time * 0.75 + i * 0.45) * amplitude * 0.55 +
            Math.cos(nx * 2.2 - time * 0.42 + i * 0.28) * amplitude * 0.45 -
            pointerLift;

          const y = baseY + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const drawFrame = () => {
      animationId = 0;
      const start = performance.now();
      paintWaves();

      if (!prefersReduced) {
        time += 0.025;
        scheduleNext(performance.now() - start);
      }
    };

    const handleResize = () => {
      resize();
      paintWaves();
    };

    window.removeEventListener('resize', resize);
    window.addEventListener('resize', handleResize);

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
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (animationId) window.cancelAnimationFrame(animationId);
      if (paceTimer) window.clearTimeout(paceTimer);
    };
  }, [amplitude, lineCount, prefersReduced]);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden border border-[#354452] bg-[#0B1118] surface-architect">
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
          aria-label="Interactive vector wave interference canvas"
          className="w-full h-64 sm:h-72 block cursor-crosshair"
        />
        <div className="px-4 py-2.5 border-t border-[#354452] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8B1BB]">
          <span>Move cursor across canvas to deflect vector field trajectories</span>
          <span className="font-mono tabular-nums text-[#72C9E8]">
            {lineCount} Vectors · {amplitude}px Modulation
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#151B22] border border-[#354452] p-4 text-[#F0F2F4]">
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Vector Channels</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{lineCount}</span>
          </span>
          <input
            type="range"
            min={6}
            max={24}
            value={lineCount}
            onChange={(e) => setLineCount(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium">
            <span>Signal Amplitude</span>
            <span className="font-mono tabular-nums text-[#72C9E8]">{amplitude}px</span>
          </span>
          <input
            type="range"
            min={8}
            max={50}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="range-engineered"
          />
        </label>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EXP-04: Lissajous & Harmonic Phase Interference Matrix                     */
/* -------------------------------------------------------------------------- */
export function HarmonicPhaseMatrix() {
  const prefersReduced = useReducedMotion();
  const [freqRatioX, setFreqRatioX] = useState(3);
  const [freqRatioY, setFreqRatioY] = useState(4);
  const [phaseShiftDeg, setPhaseShiftDeg] = useState(45);
  const [autoSweep, setAutoSweep] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    if (!autoSweep || prefersReduced) return;
    let rafId = 0;
    let last = performance.now();
    let acc = phaseShiftDeg;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      acc = (acc + dt * 28) % 180;
      setPhaseShiftDeg(Math.round(acc));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [autoSweep, prefersReduced]);

  const pathData = useMemo(() => {
    const delta = (phaseShiftDeg * Math.PI) / 180;
    const pts: string[] = [];
    const steps = 220;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = 160 + 116 * Math.sin(freqRatioX * t + delta);
      const y = 160 + 116 * Math.sin(freqRatioY * t);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [freqRatioX, freqRatioY, phaseShiftDeg]);

  const originNode = useMemo(() => {
    const delta = (phaseShiftDeg * Math.PI) / 180;
    return {
      x: 160 + 116 * Math.sin(delta),
      y: 160,
    };
  }, [phaseShiftDeg]);

  const HARMONIC_PRESETS = [
    { label: '3:4 Classic', x: 3, y: 4, phi: 45 },
    { label: '2:3 Knot', x: 2, y: 3, phi: 90 },
    { label: '5:6 Lattice', x: 5, y: 6, phi: 30 },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#101923] border border-[#354452] surface-architect p-5 sm:p-6 text-[#F0F2F4]">
      <svg
        viewBox="0 0 320 320"
        className="w-full max-w-[240px] aspect-square sm:w-64 sm:h-64 shrink-0 bg-[#0B1118] border border-[#354452]"
        role="img"
        aria-label="Interactive Lissajous harmonic phase pattern"
      >
        <line x1="160" y1="20" x2="160" y2="300" stroke="rgba(53,68,82,0.9)" strokeWidth="1" />
        <line x1="20" y1="160" x2="300" y2="160" stroke="rgba(53,68,82,0.9)" strokeWidth="1" />
        <circle cx="160" cy="160" r="116" fill="none" stroke="rgba(71,125,255,0.22)" strokeDasharray="3 5" strokeWidth="1" />
        <rect x="44" y="44" width="232" height="232" fill="none" stroke="rgba(168,177,187,0.18)" strokeWidth="1" />
        <polygon
          points={pathData}
          fill="none"
          stroke="#72C9E8"
          strokeWidth="1.65"
        />
        <circle cx={originNode.x} cy={originNode.y} r="4" fill="#F0F2F4" />
      </svg>

      <div className="flex-1 w-full space-y-5">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#72C9E8] tabular-nums">
            ωx:ωy = {freqRatioX}:{freqRatioY} · Δφ = {phaseShiftDeg}°
          </p>
          <p className="text-sm leading-relaxed text-[#A8B1BB]">
            Tune orthogonal frequency ratios and phase offset to observe standing harmonic interference geometry in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {HARMONIC_PRESETS.map((preset) => {
            const isActive =
              freqRatioX === preset.x &&
              freqRatioY === preset.y &&
              phaseShiftDeg === preset.phi;
            return (
              <motion.button
                key={preset.label}
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => {
                  setAutoSweep(false);
                  setFreqRatioX(preset.x);
                  setFreqRatioY(preset.y);
                  setPhaseShiftDeg(preset.phi);
                }}
                className={`relative min-h-[36px] px-3 py-1.5 text-xs font-mono border transition-colors whitespace-nowrap inline-flex items-center ${
                  isActive
                    ? 'text-[#F0F2F4] border-[#477DFF]'
                    : 'bg-[#151B22] text-[#A8B1BB] border-[#354452] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="harmonic-preset-active"
                    transition={
                      prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.indicator
                    }
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#477DFF]"
                  />
                )}
                <span className="relative z-10">{preset.label}</span>
              </motion.button>
            );
          })}
        </div>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#A8B1BB]">
            <span>X Harmonic (ωx)</span>
            <span className="font-mono tabular-nums text-[#F0F2F4]">{freqRatioX}</span>
          </span>
          <input
            type="range"
            min={1}
            max={7}
            step={1}
            value={freqRatioX}
            onChange={(e) => setFreqRatioX(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#A8B1BB]">
            <span>Y Harmonic (ωy)</span>
            <span className="font-mono tabular-nums text-[#F0F2F4]">{freqRatioY}</span>
          </span>
          <input
            type="range"
            min={1}
            max={7}
            step={1}
            value={freqRatioY}
            onChange={(e) => setFreqRatioY(Number(e.target.value))}
            className="range-engineered"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#A8B1BB]">
            <span>Phase Shift (Δφ)</span>
            <span className="font-mono tabular-nums text-[#F0F2F4]">{phaseShiftDeg}°</span>
          </span>
          <input
            type="range"
            min={0}
            max={180}
            step={5}
            value={phaseShiftDeg}
            onChange={(e) => {
              setAutoSweep(false);
              setPhaseShiftDeg(Number(e.target.value));
            }}
            className="range-engineered"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2.5">
          {!prefersReduced && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setAutoSweep((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                autoSweep
                  ? 'bg-[#477DFF] border-[#477DFF] text-[#F0F2F4]'
                  : 'bg-[#151B22] border-[#354452] text-[#72C9E8] hover:border-[#477DFF] hover:text-[#F0F2F4]'
              }`}
            >
              {autoSweep ? <Pause size={12} /> : <Play size={12} />}
              <span>{autoSweep ? 'Pause Sweep' : 'Sweep Phase'}</span>
            </motion.button>
          )}
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={() => {
              setAutoSweep(false);
              setFreqRatioX(3);
              setFreqRatioY(4);
              setPhaseShiftDeg(45);
              setResetCount((n) => n + 1);
            }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-2 text-xs font-medium text-[#F0F2F4] border border-[#354452] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors whitespace-nowrap shrink-0"
          >
            <motion.span
              key={resetCount}
              initial={prefersReduced || resetCount === 0 ? false : { rotate: -180 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.32, ease: MOTION_TOKENS.ease }}
              className="inline-flex"
            >
              <RotateCcw size={13} />
            </motion.span>
            <span>Reset Harmonic 3:4</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
