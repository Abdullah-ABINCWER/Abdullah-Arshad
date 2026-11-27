import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, INTRO_SEQUENCE } from '../data/siteContent';
import { IntroStage, ParticleEcosystemCanvas } from './ParticleEcosystemCanvas';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CinematicIntroProps {
  stage: IntroStage;
  isHomeRoute: boolean;
  onStageChange: (stage: IntroStage) => void;
  onComplete: () => void;
}

export function CinematicIntro({
  stage,
  isHomeRoute,
  onStageChange,
  onComplete,
}: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      if (stage !== 'done') {
        onComplete();
      }
      return;
    }
    if (stage === 'done') return;

    const timers: number[] = [];
    if (stage === 1) {
      timers.push(window.setTimeout(() => onStageChange(2), 820));
    } else if (stage === 2) {
      timers.push(window.setTimeout(() => onStageChange(3), 1050));
    } else if (stage === 3) {
      timers.push(window.setTimeout(() => onStageChange(4), 3400));
    } else if (stage === 4) {
      timers.push(window.setTimeout(() => onComplete(), 650));
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [stage, prefersReduced, onStageChange, onComplete]);

  useEffect(() => {
    if (stage === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStageChange(4);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, onStageChange]);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Website introduction sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 4 ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className={`fixed inset-0 z-50 flex flex-col justify-between text-[#F3F0E7] p-6 sm:p-10 overflow-hidden ${
            isHomeRoute ? 'bg-transparent' : 'bg-[#102B23]'
          }`}
        >
          {!isHomeRoute && (
            <ParticleEcosystemCanvas
              mode="intro"
              introStage={stage}
              className="absolute inset-0 w-full h-full"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(16, 43, 35, 0.56) 0%, rgba(16, 43, 35, 0.28) 55%, rgba(10, 29, 23, 0.46) 100%)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 border border-[#A6B59F]/45 bg-[#102B23]/80 text-xs font-serif tracking-wider text-[#F3F0E7]">
                {BRAND.monogram}
              </span>
              <span className="font-mono text-[11px] text-[#A6B59F] tabular-nums">
                {stage === 1 && '01 · Ecosystem'}
                {stage === 2 && '02 · Identity'}
                {stage === 3 && '03 · Statement'}
                {stage === 4 && '04 · Entering'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onStageChange(4)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#F3F0E7] bg-[#102B23]/85 border border-[#A6B59F]/35 hover:border-[#D5B477] hover:text-[#D5B477] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{INTRO_SEQUENCE.skipLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-5 my-auto px-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={stage >= 2 ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D5B477]"
              >
                {INTRO_SEQUENCE.brandLabel}
              </motion.p>
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={stage >= 2 ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mx-auto h-px w-20 bg-[#D5B477]/80 origin-center"
            />

            <div className="space-y-5 pt-1 min-h-[175px]">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%', opacity: 0 }}
                  animate={stage >= 3 ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                  className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] text-[#F3F0E7]"
                >
                  {INTRO_SEQUENCE.statement}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={stage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="text-sm sm:text-base leading-relaxed text-[#DCD8CB] max-w-xl mx-auto"
              >
                {INTRO_SEQUENCE.supportingLine}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={stage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
                className="pt-2"
              >
                <button
                  type="button"
                  onClick={() => onStageChange(4)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-medium bg-[#F3F0E7] text-[#102B23] hover:bg-[#D5B477] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{INTRO_SEQUENCE.enterLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </motion.div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-[#A6B59F]">
            <span>{BRAND.tagline}</span>
            <span className="hidden sm:inline font-mono text-[11px] text-[#A6B59F]/80">
              Press Enter or Skip to continue
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
