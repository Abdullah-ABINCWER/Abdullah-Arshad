import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { IntroStage } from './DigitalFieldCanvas';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DISPLAY_WORDS = ['ABDULLAH', 'ARSHAD'] as const;

interface CinematicIntroProps {
  stage: IntroStage;
  isHomeRoute: boolean;
  onStageChange: (stage: IntroStage) => void;
  onComplete: () => void;
}

export function CinematicIntro({
  stage,
  onStageChange,
  onComplete,
}: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();

  // Real browser readiness signals (no fake loading delays)
  const [fontsReady, setFontsReady] = useState(false);
  const [docReady, setDocReady] = useState(
    () => typeof document !== 'undefined' && document.readyState === 'complete'
  );
  const [progress, setProgress] = useState(() =>
    typeof document !== 'undefined' && document.readyState === 'complete' ? 0.5 : 0.1
  );
  const targetProgressRef = useRef(0.5);

  // Measure real document & font readiness
  useEffect(() => {
    if (stage === 'done') return;
    let cancelled = false;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    const handleLoad = () => {
      if (!cancelled) setDocReady(true);
    };

    if (typeof document !== 'undefined' && document.readyState === 'complete') {
      setDocReady(true);
    } else if (typeof window !== 'undefined') {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      cancelled = true;
      if (typeof window !== 'undefined') {
        window.removeEventListener('load', handleLoad);
      }
    };
  }, [stage]);

  // Reset visual progress when replaying from stage 1
  useEffect(() => {
    if (stage === 1) {
      setProgress(docReady && fontsReady ? 0.35 : 0.1);
    }
  }, [stage, docReady, fontsReady]);

  // Update real readiness target
  useEffect(() => {
    const score = (fontsReady ? 0.5 : 0.15) + (docReady ? 0.5 : 0.15);
    targetProgressRef.current = Math.min(1, score);
  }, [fontsReady, docReady]);

  // Smooth rAF interpolation toward actual readiness without artificial blocking
  useEffect(() => {
    if (stage === 'done') return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const target = targetProgressRef.current;
        if (Math.abs(target - prev) < 0.004) return target;
        return Math.min(1, prev + (target - prev) * Math.min(1, dt * 7.5));
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage]);

  // Respect prefers-reduced-motion immediately
  useEffect(() => {
    if (prefersReduced && stage !== 'done') {
      onComplete();
    }
  }, [prefersReduced, stage, onComplete]);

  const isAssetReady = fontsReady && docReady;

  // 5-stage sequence (~2.2s total when ready; holds gracefully in Stage 3 if still loading)
  useEffect(() => {
    if (prefersReduced || stage === 'done') return;

    let timerId = 0;
    if (stage === 1) {
      // Stage 1: Initial Darkness -> Stage 2: Light Activation
      timerId = window.setTimeout(() => onStageChange(2), 200);
    } else if (stage === 2) {
      // Stage 2: Light Sweep -> Stage 3: Name Reveal
      timerId = window.setTimeout(() => onStageChange(3), 360);
    } else if (stage === 3) {
      // Stage 3: Name Reveal -> Stage 4: Final Flash (only advance once real assets are ready)
      if (isAssetReady && progress >= 0.99) {
        timerId = window.setTimeout(() => onStageChange(4), 760);
      }
    } else if (stage === 4) {
      // Stage 4: Final Brightness Pulse -> Stage 5: Transition
      timerId = window.setTimeout(() => onStageChange(5), 420);
    } else if (stage === 5) {
      // Stage 5: Smooth fade/scale out -> Complete
      timerId = window.setTimeout(() => onComplete(), 480);
    }

    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [stage, isAssetReady, progress, prefersReduced, onStageChange, onComplete]);

  const handleSkip = useCallback(() => {
    if (stage !== 5 && stage !== 'done') {
      onStageChange(5);
    }
  }, [stage, onStageChange]);

  // Accessible keyboard skip (Escape / Enter / Space)
  useEffect(() => {
    if (stage === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, handleSkip]);

  const isLightActive = stage !== 1 && stage !== 'done';
  const isNameVisible = stage === 3 || stage === 4 || stage === 5;
  const isFlashing = stage === 4;
  const isExiting = stage === 5;
  const percent = Math.round(progress * 100);

  let runningIndex = 0;

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Loading Abdullah Arshad"
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.56, ease: EASE_OUT_EXPO }}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#101923] text-[#F0F2F4] overflow-hidden select-none px-6 ${
            isExiting ? 'pointer-events-none' : ''
          }`}
        >
          {/* Deep charcoal & midnight navy subtle atmospheric vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 72% 56% at 50% 50%, rgba(21, 27, 34, 0.88) 0%, rgba(16, 25, 35, 0.96) 58%, #0C131B 100%)',
            }}
          />

          {/* Stage 2+: Restrained blue-grey ambient horizon glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: isExiting ? 0 : isLightActive ? 1 : 0,
              scale: isLightActive ? 1 : 0.9,
            }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 52% 24% at 50% 50%, rgba(71, 125, 255, 0.1) 0%, rgba(114, 201, 232, 0.04) 48%, rgba(16, 25, 35, 0) 78%)',
            }}
          />

          {/* Stage 2: Subtle horizontal light activation sweep across centre */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: '-55%' }}
            animate={
              isLightActive
                ? { opacity: [0, 0.85, 0], x: ['-55%', '55%'] }
                : { opacity: 0, x: '-55%' }
            }
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-28 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,25,35,0) 0%, rgba(114,201,232,0.08) 42%, rgba(71,125,255,0.14) 50%, rgba(114,201,232,0.08) 58%, rgba(16,25,35,0) 100%)',
              filter: 'blur(18px)',
            }}
          />

          {/* Razor-thin horizontal centre light line during activation */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              stage === 2
                ? { scaleX: 1, opacity: 0.75 }
                : stage === 3 || stage === 4
                ? { scaleX: 1, opacity: 0.14 }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(72vw,520px)] h-px origin-center pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(71,125,255,0.45) 25%, rgba(114,201,232,0.85) 50%, rgba(71,125,255,0.45) 75%, transparent 100%)',
            }}
          />

          {/* Central Focal Stack: ONLY ABDULLAH ARSHAD + Minimal Loading Indicator */}
          <motion.div
            animate={
              isExiting
                ? { opacity: 0, scale: 1.025, filter: 'blur(3px)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl"
          >
            {/* Stage 3 & Stage 4: Masked letter-by-letter reveal + tracking settle + brief final flash */}
            <div className="relative inline-flex items-center justify-center px-2 py-2">
              <motion.h1
                animate={{
                  letterSpacing: isNameVisible ? '0.16em' : '0.26em',
                  filter: isFlashing ? 'brightness(1.25)' : 'brightness(1)',
                  textShadow: isFlashing
                    ? '0 0 28px rgba(114, 201, 232, 0.42), 0 0 12px rgba(240, 242, 244, 0.35)'
                    : '0 0 18px rgba(71, 125, 255, 0.12)',
                }}
                transition={{
                  letterSpacing: { duration: 0.85, ease: EASE_OUT_EXPO },
                  filter: { duration: 0.22, ease: 'easeInOut' },
                  textShadow: { duration: 0.25, ease: 'easeInOut' },
                }}
                className="font-display font-semibold uppercase text-[#F0F2F4] text-[1.35rem] sm:text-4xl md:text-5xl leading-none flex flex-wrap items-center justify-center gap-x-[0.55em] gap-y-2"
              >
                {DISPLAY_WORDS.map((word) => (
                  <span key={word} className="inline-flex whitespace-nowrap">
                    {word.split('').map((char) => {
                      const idx = runningIndex++;
                      return (
                        <span
                          key={`${word}-${idx}`}
                          className="inline-block overflow-hidden py-1"
                        >
                          <motion.span
                            initial={{
                              y: '110%',
                              opacity: 0,
                              filter: 'blur(7px)',
                            }}
                            animate={
                              isNameVisible
                                ? {
                                    y: '0%',
                                    opacity: 1,
                                    filter: 'blur(0px)',
                                  }
                                : {
                                    y: '110%',
                                    opacity: 0,
                                    filter: 'blur(7px)',
                                  }
                            }
                            transition={{
                              duration: 0.56,
                              delay: isNameVisible ? idx * 0.026 : 0,
                              ease: EASE_OUT_EXPO,
                            }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        </span>
                      );
                    })}
                  </span>
                ))}
              </motion.h1>

              {/* Stage 4: Subtle horizontal light sheen pulse across the full name */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: '-45%' }}
                animate={
                  isFlashing
                    ? { opacity: [0, 0.55, 0], x: ['-45%', '115%'] }
                    : { opacity: 0, x: '-45%' }
                }
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="absolute inset-y-0 w-24 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(114, 201, 232, 0.24) 50%, transparent 100%)',
                  filter: 'blur(10px)',
                }}
              />
            </div>

            {/* Minimal Loading Indicator Underneath the Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isLightActive && !isExiting ? 1 : 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col items-center gap-2.5"
            >
              <div
                aria-hidden="true"
                className="w-40 sm:w-52 h-[1.5px] bg-[#283542]/75 overflow-hidden"
              >
                <motion.div
                  className="h-full w-full origin-left"
                  style={{
                    transform: `scaleX(${progress})`,
                    background:
                      'linear-gradient(90deg, rgba(71, 125, 255, 0.75) 0%, rgba(114, 201, 232, 0.95) 100%)',
                  }}
                />
              </div>

              <span className="font-mono text-[11px] tracking-[0.22em] text-[#A8B1BB]/75 tabular-nums">
                {percent}%
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
