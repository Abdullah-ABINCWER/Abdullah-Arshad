import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, INTRO_SEQUENCE } from '../data/siteContent';

const INTRO_STORAGE_KEY = 'abdullah_arshad_intro_completed';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CinematicIntroProps {
  forcePlayNonce?: number;
  onComplete?: () => void;
}

export function CinematicIntro({ forcePlayNonce = 0, onComplete }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1' ? 'done' : 1;
    } catch {
      return 1;
    }
  });

  // Allow replaying from footer
  useEffect(() => {
    if (forcePlayNonce > 0 && !prefersReduced) {
      setStage(1);
    }
  }, [forcePlayNonce, prefersReduced]);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Storage blocked in private contexts; continue gracefully
    }
    setStage('done');
    onComplete?.();
  };

  useEffect(() => {
    if (prefersReduced) {
      finishIntro();
      return;
    }
    if (stage === 'done') return;

    const timers: number[] = [];
    if (stage === 1) {
      timers.push(window.setTimeout(() => setStage(2), 620));
    } else if (stage === 2) {
      timers.push(window.setTimeout(() => setStage(3), 850));
    } else if (stage === 3) {
      timers.push(window.setTimeout(() => setStage(4), 1950));
    } else if (stage === 4) {
      timers.push(window.setTimeout(() => finishIntro(), 680));
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [stage, prefersReduced]);

  useEffect(() => {
    if (stage === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setStage(4);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage]);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Website introduction sequence"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          animate={
            stage === 4
              ? { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.96 }
              : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          }
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#142D25] text-[#F3F0E6] p-6 sm:p-10 overflow-hidden"
        >
          {/* Atmospheric radial light and subtle organic contour geometry */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(199, 165, 89, 0.13) 0%, rgba(29, 68, 53, 0.38) 42%, rgba(20, 45, 37, 0.96) 78%)',
            }}
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          >
            <motion.circle
              cx="500"
              cy="500"
              r="240"
              stroke="#A8B6A0"
              strokeWidth="0.75"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
            />
            <motion.circle
              cx="500"
              cy="500"
              r="360"
              stroke="#C7A559"
              strokeWidth="0.6"
              strokeDasharray="4 8"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1.02, opacity: 0.65 }}
              transition={{ duration: 2.0, ease: EASE_OUT_EXPO }}
            />
          </svg>

          {/* Top Bar inside Intro: Stage Progress + Skip Control */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#A8B6A0]/40 text-xs font-serif tracking-wider text-[#F3F0E6]">
                {BRAND.monogram}
              </span>
              <span className="font-mono text-[11px] text-[#A8B6A0] tabular-nums">
                {stage === 1 && '01 / Arrival'}
                {stage === 2 && '02 / Identity'}
                {stage === 3 && '03 / Thesis'}
                {stage === 4 && '04 / Entering'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStage(4)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#D9D6C9] border border-[#A8B6A0]/30 hover:border-[#F3F0E6] hover:text-[#F3F0E6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{INTRO_SEQUENCE.skipLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Center Choreographed Stage Sequence */}
          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-6 my-auto">
            {/* Stage 1 & 2: Brand Identity Masked Reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={
                  stage >= 2
                    ? { y: '0%', opacity: 1 }
                    : { y: '110%', opacity: 0 }
                }
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#F3F0E6]"
              >
                {INTRO_SEQUENCE.brandLabel}
              </motion.p>
            </div>

            {/* Thin Expanding Sunlight Line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                stage >= 2
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mx-auto h-px w-24 bg-[#C7A559] origin-center"
            />

            {/* Stage 3: Identity Statement & Supporting Line */}
            <div className="space-y-4 pt-2 min-h-[110px]">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '110%', opacity: 0 }}
                  animate={
                    stage >= 3
                      ? { y: '0%', opacity: 1 }
                      : { y: '110%', opacity: 0 }
                  }
                  transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                  className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#C7A559]"
                >
                  {INTRO_SEQUENCE.statement}
                </motion.p>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={
                  stage >= 3
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="text-sm sm:text-base leading-relaxed text-[#D9D6C9] max-w-xl mx-auto"
              >
                {INTRO_SEQUENCE.supportingLine}
              </motion.p>
            </div>
          </div>

          {/* Bottom Bar inside Intro: Enter Button */}
          <div className="relative z-10 flex items-center justify-between text-xs text-[#A8B6A0]">
            <span>{BRAND.tagline}</span>
            <button
              type="button"
              onClick={() => setStage(4)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#F3F0E6] hover:text-[#C7A559] transition-colors"
            >
              <span>{INTRO_SEQUENCE.enterLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
