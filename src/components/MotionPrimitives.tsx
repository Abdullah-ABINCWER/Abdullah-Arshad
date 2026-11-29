import { ReactNode, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

export const MOTION_TOKENS = {
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeExit: [0.4, 0, 1, 1] as [number, number, number, number],
  spring: {
    stiff: { type: 'spring' as const, stiffness: 440, damping: 34, mass: 0.8 },
    smooth: { type: 'spring' as const, stiffness: 320, damping: 30, mass: 0.9 },
  },
  duration: {
    micro: 0.14,
    fast: 0.18,
    ui: 0.24,
    swap: 0.24,
    reveal: 0.48,
    mask: 0.42,
    page: 0.19,
  },
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 10,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: MOTION_TOKENS.duration.reveal,
        delay,
        ease: MOTION_TOKENS.ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedTextRevealProps {
  lines: { text: string; accent?: boolean }[];
  delay?: number;
  active?: boolean;
  className?: string;
}

export function MaskedTextReveal({
  lines,
  delay = 0,
  active = true,
  className = '',
}: MaskedTextRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span className={className}>
        {lines.map((line, lineIdx) => (
          <span
            key={line.text}
            className={`block ${line.accent ? 'text-[#72C9E8]' : ''}`}
          >
            {line.text}
            {lineIdx < lines.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => (
        <span
          key={`${line.text}-${lineIdx}`}
          className={`block overflow-hidden py-[0.03em] ${
            line.accent ? 'text-[#72C9E8]' : ''
          }`}
        >
          <motion.span
            initial={{ y: '102%', opacity: 0 }}
            animate={active ? { y: '0%', opacity: 1 } : { y: '102%', opacity: 0 }}
            transition={{
              duration: MOTION_TOKENS.duration.mask,
              delay: active ? delay + lineIdx * 0.08 : 0,
              ease: MOTION_TOKENS.ease,
            }}
            className="block"
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface ImageClipRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageClipReveal({
  children,
  delay = 0,
  className = '',
}: ImageClipRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        clipPath: 'inset(5% 0% 5% 0%)',
        opacity: 0.01,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
      }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.58,
        delay,
        ease: MOTION_TOKENS.ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedDividerProps {
  className?: string;
  accentWidth?: string;
  tone?: 'dark' | 'light';
}

export function AnimatedDivider({
  className = '',
  accentWidth = 'w-16',
  tone = 'dark',
}: AnimatedDividerProps) {
  const prefersReduced = useReducedMotion();
  const baseTrack = tone === 'light' ? 'bg-[#CFD7E2]' : 'bg-[#354452]';
  const trackFade = tone === 'light' ? 'bg-[#CFD7E2]/55' : 'bg-[#354452]/45';

  if (prefersReduced) {
    return (
      <div className={`relative h-px w-full ${baseTrack} ${className}`}>
        <div className={`h-px ${accentWidth} bg-[#477DFF]`} />
      </div>
    );
  }

  return (
    <div className={`relative h-px w-full overflow-hidden ${trackFade} ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.62, ease: MOTION_TOKENS.ease }}
        className={`h-full w-full ${baseTrack} origin-left`}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.48, delay: 0.1, ease: MOTION_TOKENS.ease }}
        className={`absolute left-0 top-0 h-full ${accentWidth} bg-[#477DFF] origin-left`}
      />
    </div>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  offset = 10,
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={routeKey}
        initial={{ opacity: 0.02, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0.02, y: -6 }}
        transition={{
          duration: MOTION_TOKENS.duration.page,
          ease: MOTION_TOKENS.ease,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
