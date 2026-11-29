import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { MOTION_TOKENS } from './MotionPrimitives';

export interface LightboxItem {
  title: string;
  caption?: string;
  src: string;
  alt: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  positionLabel?: string;
}

export function LightboxModal({
  item,
  onClose,
  onPrev,
  onNext,
  positionLabel,
}: LightboxModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: MOTION_TOKENS.duration.fast, ease: MOTION_TOKENS.ease }}
          className="fixed inset-0 z-50 bg-[#0B1118]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 4 }}
            transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease }}
            className="max-w-5xl w-full bg-[#151B22] border border-[#354452] text-[#F0F2F4] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
          >
            <div className="px-5 py-3.5 border-b border-[#354452] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  {positionLabel && (
                    <span className="text-xs font-semibold text-[#72C9E8] tabular-nums shrink-0">
                      {positionLabel}
                    </span>
                  )}
                  <p className="font-display text-lg sm:text-xl font-semibold truncate">
                    {item.title}
                  </p>
                </div>
                {item.caption && (
                  <p className="text-xs text-[#A8B1BB] truncate mt-0.5">
                    {item.caption}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous plate"
                    className="interactive-press inline-flex items-center justify-center w-9 h-9 border border-[#354452] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next plate"
                    className="interactive-press inline-flex items-center justify-center w-9 h-9 border border-[#354452] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8]"
                  >
                    <ChevronRight size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="interactive-press inline-flex items-center justify-center w-9 h-9 border border-[#354452] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="bg-[#0B1118] flex items-center justify-center max-h-[75vh] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.src + item.title}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0.25 }}
                  transition={{ duration: MOTION_TOKENS.duration.fast }}
                  className="w-full flex items-center justify-center"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.caption}
                    variant="dark"
                    className="max-h-[75vh] w-auto max-w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
