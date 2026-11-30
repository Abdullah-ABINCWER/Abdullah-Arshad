import { ReactNode, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

/* -------------------------------------------------------------------------- */
/* Shared Motion Language Tokens                                              */
/* -------------------------------------------------------------------------- */
export const MOTION_TOKENS = {
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeInOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  easeExit: [0.4, 0, 1, 1] as [number, number, number, number],
  spring: {
    indicator: { type: 'spring' as const, stiffness: 460, damping: 36, mass: 0.8 },
    stiff: { type: 'spring' as const, stiffness: 420, damping: 34, mass: 0.85 },
    smooth: { type: 'spring' as const, stiffness: 300, damping: 30, mass: 0.9 },
  },
  duration: {
    press: 0.1,
    micro: 0.13,
    fast: 0.15,
    ui: 0.19,
    swap: 0.16,
    expand: 0.24,
    reveal: 0.36,
    mask: 0.3,
    page: 0.18,
    pageOut: 0.1,
    pageIn: 0.18,
  },
};

/* -------------------------------------------------------------------------- */
/* Section Eyebrow Micro-Accent                                               */
/* -------------------------------------------------------------------------- */
export function SectionEyebrow({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const textTone = tone === 'light' ? 'text-[#2563EB]' : 'text-[#72C9E8]';
  const lineTone = tone === 'light' ? 'bg-[#2563EB]' : 'bg-[#477DFF]';

  return (
    <div className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase ${textTone} ${className}`}>
      {prefersReduced ? (
        <span aria-hidden="true" className={`inline-block w-4 h-[1.5px] ${lineTone}`} />
      ) : (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: MOTION_TOKENS.ease }}
          className={`inline-block w-4 h-[1.5px] ${lineTone} origin-left`}
        />
      )}
      <span>{children}</span>
    </div>
  );
}

export function FrameTicks({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const borderClass = tone === 'light' ? 'border-[#2563EB]/30' : 'border-[#72C9E8]/26';
  return (
    <>
      <span aria-hidden="true" className={`pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border-t border-l ${borderClass} z-10 transition-opacity duration-300`} />
      <span aria-hidden="true" className={`pointer-events-none absolute top-2.5 right-2.5 w-2 h-2 border-t border-r ${borderClass} z-10 transition-opacity duration-300`} />
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-2.5 left-2.5 w-2 h-2 border-b border-l ${borderClass} z-10 transition-opacity duration-300`} />
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r ${borderClass} z-10 transition-opacity duration-300`} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Scroll Entrance Primitives (Never block critical interaction or reading)   */
/* -------------------------------------------------------------------------- */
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
  y = 12,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.15, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01, margin: '180px 0px' }}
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

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.05,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.15, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_TOKENS.duration.reveal,
            ease: MOTION_TOKENS.ease,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Typographic Mask Reveal                                                    */
/* -------------------------------------------------------------------------- */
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
            initial={{ y: '34%', opacity: 0.01 }}
            animate={active ? { y: '0%', opacity: 1 } : { y: '34%', opacity: 0.01 }}
            transition={{
              duration: 0.42,
              delay: active ? delay + lineIdx * 0.07 : 0,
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

/* -------------------------------------------------------------------------- */
/* Varied Image Clip-Path & Mask Reveals                                      */
/* -------------------------------------------------------------------------- */
export type ImageRevealVariant = 'curtain' | 'aperture' | 'horizontal' | 'pan';

interface ImageClipRevealProps {
  children: ReactNode;
  delay?: number;
  variant?: ImageRevealVariant;
  className?: string;
}

const IMAGE_CLIP_VARIANTS: Record<
  ImageRevealVariant,
  { initialClip: string; initialScale: number }
> = {
  curtain: { initialClip: 'inset(6% 0% 6% 0%)', initialScale: 1.02 },
  aperture: { initialClip: 'inset(4% 4% 4% 4%)', initialScale: 1.03 },
  horizontal: { initialClip: 'inset(0% 7% 0% 0%)', initialScale: 1.015 },
  pan: { initialClip: 'inset(0% 0% 8% 0%)', initialScale: 1.02 },
};

export function ImageClipReveal({
  children,
  delay = 0,
  variant = 'curtain',
  className = '',
}: ImageClipRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const preset = IMAGE_CLIP_VARIANTS[variant];

  return (
    <motion.div
      initial={{
        clipPath: preset.initialClip,
        opacity: 0.92,
        scale: preset.initialScale,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.01, margin: '180px 0px' }}
      transition={{
        duration: 0.56,
        delay,
        ease: MOTION_TOKENS.ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Animated Hairline Divider                                                  */
/* -------------------------------------------------------------------------- */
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

/* -------------------------------------------------------------------------- */
/* Controlled Scroll Parallax                                                 */
/* -------------------------------------------------------------------------- */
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

/* -------------------------------------------------------------------------- */
/* Unified Directional Page Transition System                                 */
/* -------------------------------------------------------------------------- */
interface PageTransitionProps {
  routeKey: string;
  direction?: 1 | -1;
  onExitComplete?: () => void;
  children: ReactNode;
}

const pageVariants = {
  initial: (dir: number) => ({
    opacity: 0,
    y: dir >= 0 ? 8 : -8,
  }),
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.22,
      ease: MOTION_TOKENS.ease,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir >= 0 ? -5 : 5,
    transition: {
      duration: 0.12,
      ease: MOTION_TOKENS.easeExit,
    },
  }),
};

export function PageTransition({
  routeKey,
  direction = 1,
  onExitComplete,
  children,
}: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      custom={direction}
      onExitComplete={onExitComplete}
    >
      <motion.div
        key={routeKey}
        custom={direction}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
