import { ReactNode, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const MOTION_TOKENS = {
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeSmooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
  duration: {
    micro: 0.14,
    ui: 0.24,
    reveal: 0.48,
    mask: 0.42,
    page: 0.16,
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
  y = 14,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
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

  let wordIdx = 0;

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.split(' ');
        return (
          <span
            key={`${line.text}-${lineIdx}`}
            className={`block ${line.accent ? 'text-[#72C9E8]' : ''}`}
          >
            {words.map((word, idxInLine) => {
              const currentWord = wordIdx++;
              const isLastWordInLine = idxInLine === words.length - 1;
              return (
                <span key={`${word}-${currentWord}`}>
                  <span className="inline-block overflow-hidden align-bottom py-[0.04em]">
                    <motion.span
                      initial={{ y: '104%', opacity: 0 }}
                      animate={
                        active
                          ? { y: '0%', opacity: 1 }
                          : { y: '104%', opacity: 0 }
                      }
                      transition={{
                        duration: MOTION_TOKENS.duration.mask,
                        delay: active ? delay + currentWord * 0.032 : 0,
                        ease: MOTION_TOKENS.ease,
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                  {!isLastWordInLine || lineIdx < lines.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </span>
        );
      })}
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
        clipPath: 'inset(10% 0% 10% 0%)',
        opacity: 0,
        scale: 1.03,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.78,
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
  const baseTrack = tone === 'light' ? 'bg-[#CFD7E2]' : 'bg-[#283542]';
  const trackFade = tone === 'light' ? 'bg-[#CFD7E2]/55' : 'bg-[#283542]/50';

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
        transition={{ duration: 0.72, ease: MOTION_TOKENS.ease }}
        className={`h-full w-full ${baseTrack} origin-left`}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.56, delay: 0.14, ease: MOTION_TOKENS.ease }}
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
  offset = 18,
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

interface MagneticBoxProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Restrained desktop-only magnetic hover shift (<= 6px displacement).
 * Falls back cleanly to static wrapper on coarse pointers or reduced motion.
 */
export function MagneticBox({
  children,
  className = '',
  strength = 0.22,
}: MagneticBoxProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 26, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 26, mass: 0.35 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        rawX.set(Math.max(-6, Math.min(6, dx)));
        rawY.set(Math.max(-6, Math.min(6, dy)));
        if (!hovering) setHovering(true);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
        setHovering(false);
      }}
      className={className}
    >
      {children}
    </motion.div>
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
        initial={{ opacity: 0.02, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0.02, y: -4 }}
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
