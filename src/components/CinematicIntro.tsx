import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, INTRO_SEQUENCE } from '../data/siteContent';
import {
  getNextIntroStage,
  INTRO_STAGE_TIMINGS_MS,
  IntroStage,
} from '../utils/introLifecycle';
import { MOTION_TOKENS } from './MotionPrimitives';

interface CinematicIntroProps {
  stage: IntroStage;
  onStageChange: (stage: IntroStage) => void;
  onComplete: () => void;
}

export function CinematicIntro({
  stage,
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

    const delay = INTRO_STAGE_TIMINGS_MS[stage];
    const timer = window.setTimeout(() => {
      if (stage === 5) {
        onComplete();
      } else {
        onStageChange(getNextIntroStage(stage));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [stage, prefersReduced, onStageChange, onComplete]);

  useEffect(() => {
    if (stage === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStageChange(5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, onStageChange]);

  const stepNum =
    stage === 1
      ? '01'
      : stage === 2
      ? '02'
      : stage === 3
      ? '03'
      : stage === 4
      ? '04'
      : '05';

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Abdullah Arshad opening sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 5 ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.56, ease: MOTION_TOKENS.ease }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101923] text-[#F0F2F4] p-6 sm:p-10 overflow-hidden"
        >
          {/* Subtle Architectural Horizon Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0.4 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: MOTION_TOKENS.ease }}
            className="pointer-events-none absolute inset-x-0 bottom-20 sm:bottom-24 h-px bg-[#354452]/60 origin-center"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 border border-[#354452] bg-[#151B22] text-xs font-semibold tracking-wider text-[#72C9E8]">
                {BRAND.monogram}
              </span>
              <span className="text-xs text-[#A8B1BB] tabular-nums">
                {stepNum} / 05
              </span>
            </div>

            <button
              type="button"
              onClick={() => onStageChange(5)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#F0F2F4] bg-[#151B22] border border-[#354452] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{INTRO_SEQUENCE.skipLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Central Identity Reveal (Zero portraits, avatars, or decorative shapes) */}
          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-5 my-auto px-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '105%', opacity: 0 }}
                animate={stage >= 2 ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                transition={{ duration: 0.62, ease: MOTION_TOKENS.ease }}
                className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] uppercase text-[#F0F2F4]"
              >
                {INTRO_SEQUENCE.brandLabel}
              </motion.p>
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={stage >= 2 ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: MOTION_TOKENS.ease }}
              className="mx-auto h-[2px] w-16 bg-[#477DFF] origin-center"
            />

            <div className="space-y-4 pt-2 min-h-[140px]">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '105%', opacity: 0 }}
                  animate={stage >= 3 ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  transition={{ duration: 0.64, ease: MOTION_TOKENS.ease }}
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#F0F2F4]"
                >
                  {INTRO_SEQUENCE.statement}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={stage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.52, ease: MOTION_TOKENS.ease }}
                className="text-sm sm:text-base leading-relaxed text-[#A8B1BB] max-w-xl mx-auto"
              >
                {INTRO_SEQUENCE.supportingLine}
              </motion.p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs text-[#A8B1BB]">
            <span>{BRAND.tagline}</span>
            <button
              type="button"
              onClick={() => onStageChange(5)}
              className="font-medium text-[#72C9E8] hover:text-[#F0F2F4] transition-colors whitespace-nowrap"
            >
              {INTRO_SEQUENCE.enterLabel}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
