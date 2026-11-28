import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function PrecisionCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState<string>('');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer =
      window.matchMedia?.('(pointer: fine) and (hover: hover)').matches &&
      window.innerWidth >= 1024;
    setEnabled(Boolean(finePointer));

    const onResize = () => {
      const nextFine =
        window.matchMedia?.('(pointer: fine) and (hover: hover)').matches &&
        window.innerWidth >= 1024;
      setEnabled(Boolean(nextFine));
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [role="button"], [data-cursor="interactive"]'
      ) as HTMLElement | null;

      if (target) {
        setInteractive(true);
        const customLabel = target.getAttribute('data-cursor-label') ?? '';
        setLabel(customLabel);
      } else {
        setInteractive(false);
        setLabel('');
      }
    };

    const onLeave = () => {
      setVisible(false);
      setInteractive(false);
      setLabel('');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[70] pointer-events-none hidden lg:block"
    >
      {/* Crisp central micro-reticle */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          scale: interactive ? 0.65 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#72C9E8]"
      />

      {/* Restrained orbital tracking ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: label ? 76 : interactive ? 36 : 24,
          height: label ? 28 : interactive ? 36 : 24,
          borderRadius: label ? '2px' : '9999px',
          borderColor: interactive ? 'rgba(114, 201, 232, 0.85)' : 'rgba(71, 125, 255, 0.45)',
          backgroundColor: label ? 'rgba(16, 25, 35, 0.92)' : 'rgba(71, 125, 255, 0)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 border flex items-center justify-center"
      >
        {label && (
          <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#72C9E8]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
