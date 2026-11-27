import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, INTRO_SEQUENCE } from '../data/siteContent';
import { DigitalFieldCanvas, IntroStage } from './DigitalFieldCanvas';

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
    // Stage 1: Dark Initialisation -> Stage 2: Brand Formation
    if (stage === 1) {
      timers.push(window.setTimeout(() => onStageChange(2), 700));
    } else if (stage === 2) {
      // Stage 2: Brand Formation -> Stage 3: Visual Environment
      timers.push(window.setTimeout(() => onStageChange(3), 900));
    } else if (stage === 3) {
      // Stage 3: Visual Environment -> Stage 4: Tagline Reveal
      timers.push(window.setTimeout(() => onStageChange(4), 1050));
    } else if (stage === 4) {
      // Stage 4: Tagline Reveal -> Stage 5: Smooth Transition into Homepage
      timers.push(window.setTimeout(() => onStageChange(5), 1850));
    } else if (stage === 5) {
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
        onStageChange(5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, onStageChange]);

  const stageLabel =
    stage === 1
      ? '01 · Initialisation'
      : stage === 2
      ? '02 · Identity'
      : stage === 3
      ? '03 · Field Active'
      : stage === 4
      ? '04 · Statement'
      : '05 · Entering';

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Website introduction sequence"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 5 ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className={`fixed inset-0 z-50 flex flex-col justify-between text-[#F0F2F4] p-6 sm:p-10 overflow-hidden ${
            isHomeRoute ? 'bg-transparent' : 'bg-[#101923]'
          }`}
        >
          {!isHomeRoute && (
            <DigitalFieldCanvas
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
                'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(16, 25, 35, 0.56) 0%, rgba(16, 25, 35, 0.28) 55%, rgba(11, 17, 24, 0.54) 100%)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 border border-[#477DFF]/55 bg-[#101923]/90 text-xs font-mono tracking-widest text-[#72C9E8]">
                {BRAND.monogram}
              </span>
              <span className="font-mono text-[11px] text-[#A8B1BB] tabular-nums">
                {stageLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onStageChange(5)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#F0F2F4] bg-[#101923]/90 border border-[#283542] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{INTRO_SEQUENCE.skipLabel}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-5 my-auto px-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0, filter: 'blur(6px)' }}
                animate={
                  stage >= 2
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : { y: '110%', opacity: 0, filter: 'blur(6px)' }
                }
                transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F0F2F4]"
              >
                {INTRO_SEQUENCE.brandLabel}
              </motion.p>
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={stage >= 2 ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mx-auto h-[2px] w-20 bg-[#477DFF] origin-center"
            />

            <div className="space-y-5 pt-1 min-h-[168px]">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%', opacity: 0, filter: 'blur(5px)' }}
                  animate={
                    stage >= 4
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '110%', opacity: 0, filter: 'blur(5px)' }
                  }
                  transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#F0F2F4]"
                >
                  {INTRO_SEQUENCE.statement}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={stage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="text-sm sm:text-base leading-relaxed text-[#A8B1BB] max-w-xl mx-auto"
              >
                {INTRO_SEQUENCE.supportingLine}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={stage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.55, delay: 0.25, ease: EASE_OUT_EXPO }}
                className="pt-2"
              >
                <button
                  type="button"
                  onClick={() => onStageChange(5)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{INTRO_SEQUENCE.enterLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </motion.div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-[#A8B1BB]">
            <span>{BRAND.tagline}</span>
            <span className="hidden sm:inline font-mono text-[11px] text-[#A8B1BB]/80">
              Press Enter or Skip to continue
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
