import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, INTRO_SEQUENCE } from '../data/siteContent';
import { ParticleTreeEcosystem } from './ParticleTreeEcosystem';

const INTRO_STORAGE_KEY = 'abdullah_arshad_ecosystem_intro_v2';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CinematicIntroProps {
  /** True when the Homepage Hero below already hosts the live ParticleTreeEcosystem */
  sharedHeroCanvasActive: boolean;
  forcePlayNonce?: number;
  onStageChange?: (stage: 1 | 2 | 3 | 4 | 'done') => void;
}

export function CinematicIntro({
  sharedHeroCanvasActive,
  forcePlayNonce = 0,
  onStageChange,
}: CinematicIntroProps) {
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

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  useEffect(() => {
    if (forcePlayNonce > 0 && !prefersReduced) {
      setStage(1);
    }
  }, [forcePlayNonce, prefersReduced]);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setStage('done');
  };

  useEffect(() => {
    if (prefersReduced) {
      finishIntro();
      return;
    }
    if (stage === 'done') return;

    const timers: number[] = [];
    if (stage === 1) {
      timers.push(window.setTimeout(() => setStage(2), 750));
    } else if (stage === 2) {
      timers.push(window.setTimeout(() => setStage(3), 950));
    } else if (stage === 3) {
      // Give visitors a refined window to read the statement or click Enter Website
      timers.push(window.setTimeout(() => setStage(4), 2600));
    } else if (stage === 4) {
      timers.push(window.setTimeout(() => finishIntro(), 720));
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
          aria-label="Opening experience"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 4 ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 overflow-hidden text-[#F3F0E6] ${
            sharedHeroCanvasActive ? 'bg-[#142D25]/45' : 'bg-[#142D25]'
          }`}
        >
          {/* If user entered directly on a subpage without Hero mounted, host the ecosystem here */}
          {!sharedHeroCanvasActive && (
            <div className="absolute inset-0 pointer-events-none">
              <ParticleTreeEcosystem revealStage={stage} />
            </div>
          )}

          {/* Stage 1 Dark Evergreen Veil that gently parts to reveal the central particle tree */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.96 }}
            animate={{ opacity: stage === 1 ? 0.65 : stage === 2 ? 0.35 : 0.42 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="absolute inset-0 bg-[#142D25] pointer-events-none"
          />

          {/* Top Bar inside Opening Sequence */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#A8B6A0]/45 text-xs font-serif tracking-wider text-[#F3F0E6]">
                {BRAND.monogram}
              </span>
              <span className="font-mono text-[11px] text-[#A8B6A0] tabular-nums">
                {stage === 1 && '01 / Ecosystem Awakening'}
                {stage === 2 && '02 / Identity'}
                {stage === 3 && '03 / Exploration'}
                {stage === 4 && '04 / Entering Space'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStage(4)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F3F0E6] bg-[#142D25]/70 border border-[#A8B6A0]/35 hover:border-[#F3F0E6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{INTRO_SEQUENCE.skipLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Center Choreographed Typography over Living Particle Tree */}
          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-6 my-auto">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={
                  stage >= 2
                    ? { y: '0%', opacity: 1 }
                    : { y: '110%', opacity: 0 }
                }
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#C7A559]"
              >
                {INTRO_SEQUENCE.brandLabel}
              </motion.p>
            </div>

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

            <div className="space-y-4 pt-1">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '105%', opacity: 0 }}
                  animate={
                    stage >= 3
                      ? { y: '0%', opacity: 1 }
                      : { y: '105%', opacity: 0 }
                  }
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F3F0E6]"
                >
                  {INTRO_SEQUENCE.headline}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={
                  stage >= 3
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="text-sm sm:text-base leading-relaxed text-[#D9D6C9] max-w-xl mx-auto"
              >
                {INTRO_SEQUENCE.supportingLine}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={
                  stage >= 3
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT_EXPO }}
                className="pt-3"
              >
                <button
                  type="button"
                  onClick={() => setStage(4)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{INTRO_SEQUENCE.enterLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </motion.div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-[#A8B6A0]">
            <span>{BRAND.tagline}</span>
            <span className="hidden sm:inline font-mono text-[11px]">
              Nature × Technology × Exploration
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
