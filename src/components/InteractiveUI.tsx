import { ReactNode, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { MOTION_TOKENS } from './MotionPrimitives';

/* -------------------------------------------------------------------------- */
/* SegmentedTabs: Sliding active bar, hover anticipation & keyboard nav       */
/* -------------------------------------------------------------------------- */
export interface TabOption<T extends string> {
  id: T;
  label: string;
  badge?: string;
}

interface SegmentedTabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  tone?: 'dark' | 'light';
  className?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  tone = 'dark',
  className = '',
}: SegmentedTabsProps<T>) {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<T | null>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isLight = tone === 'light';

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % options.length;
      onChange(options[next].id);
      btnRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + options.length) % options.length;
      onChange(options[prev].id);
      btnRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(options[0].id);
      btnRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = options.length - 1;
      onChange(options[last].id);
      btnRefs.current[last]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onMouseLeave={() => setHoveredId(null)}
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      {options.map((tab, idx) => {
        const active = value === tab.id;
        const isHovered = hoveredId === tab.id && !active;

        return (
          <motion.button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onMouseEnter={() => setHoveredId(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            whileTap={prefersReduced ? undefined : { scale: 0.975, y: 1 }}
            transition={{ duration: MOTION_TOKENS.duration.press }}
            className={`relative min-h-[40px] px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 overflow-hidden inline-flex items-center ${
              active
                ? isLight
                  ? 'text-[#F0F2F4] border-[#101923] shadow-[0_4px_12px_rgba(16,25,35,0.14)]'
                  : 'text-[#F0F2F4] border-[#477DFF] shadow-[inset_0_1px_0_rgba(240,242,244,0.12)]'
                : isLight
                  ? 'bg-[#EEF1F5] text-[#455261] border-[#CFD7E2] hover:border-[#2563EB] hover:text-[#101923]'
                  : 'bg-[#151B22] text-[#A8B1BB] border-[#354452] hover:text-[#F0F2F4] hover:border-[#72C9E8]'
            }`}
          >
            {isHovered && !prefersReduced && (
              <motion.span
                layoutId={`${layoutId}-hover`}
                transition={MOTION_TOKENS.spring.indicator}
                aria-hidden="true"
                className={`absolute inset-0 ${
                  isLight ? 'bg-[#E2E7EE]' : 'bg-[#202B36]/85'
                }`}
              />
            )}

            {active && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : MOTION_TOKENS.spring.indicator
                }
                aria-hidden="true"
                className={`absolute inset-0 ${
                  isLight ? 'bg-[#101923]' : 'bg-[#477DFF]'
                }`}
              >
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    isLight ? 'bg-[#2563EB]' : 'bg-[#72C9E8]'
                  }`}
                />
              </motion.span>
            )}

            <span className="relative z-10 inline-flex items-center gap-2">
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`tabular-nums text-[11px] transition-colors duration-150 ${
                    active ? 'text-[#72C9E8]' : 'opacity-70'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DirectionalSwap: Content-aware tab & selector transitions                  */
/* -------------------------------------------------------------------------- */
export type SwapVariant = 'showcase' | 'ledger' | 'panel';

interface DirectionalSwapProps {
  itemKey: string;
  direction?: number;
  variant?: SwapVariant;
  children: ReactNode;
  className?: string;
}

export function DirectionalSwap({
  itemKey,
  direction = 1,
  variant = 'showcase',
  children,
  className = '',
}: DirectionalSwapProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const getMotionStates = () => {
    const dir = direction >= 0 ? 1 : -1;
    if (variant === 'panel') {
      return {
        initial: { opacity: 0, x: 8 * dir },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -6 * dir },
        duration: 0.13,
      };
    }
    if (variant === 'ledger') {
      return {
        initial: { opacity: 0, y: 6 * dir },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -4 * dir },
        duration: 0.15,
      };
    }
    // showcase: directional slide + crisp edge clip-path wipe
    return {
      initial: {
        opacity: 0,
        x: 12 * dir,
        clipPath: dir > 0 ? 'inset(0% 0% 0% 2%)' : 'inset(0% 2% 0% 0%)',
      },
      animate: {
        opacity: 1,
        x: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
      exit: {
        opacity: 0,
        x: -10 * dir,
      },
      duration: MOTION_TOKENS.duration.swap,
    };
  };

  const states = getMotionStates();

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={itemKey}
        custom={direction}
        initial={states.initial}
        animate={states.animate}
        exit={states.exit}
        transition={{
          duration: states.duration,
          ease: MOTION_TOKENS.ease,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* ExpandablePanel: Smooth height + inner sequence + inert when collapsed     */
/* -------------------------------------------------------------------------- */
interface ExpandablePanelProps {
  id?: string;
  open: boolean;
  children: ReactNode;
  className?: string;
}

export function ExpandablePanel({
  id,
  open,
  children,
  className = '',
}: ExpandablePanelProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          aria-hidden={!open}
          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
          transition={{
            height: { duration: MOTION_TOKENS.duration.expand, ease: MOTION_TOKENS.ease },
            opacity: { duration: MOTION_TOKENS.duration.fast, ease: MOTION_TOKENS.ease },
          }}
          className="overflow-hidden"
        >
          <motion.div
            initial={prefersReduced ? false : { y: -4, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: -3, opacity: 0 }}
            transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease }}
            className={className}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* InteractiveDropdown: Pointer + keyboard + viewport-safe animated listbox   */
/* -------------------------------------------------------------------------- */
export interface DropdownOption {
  value: string;
  label: string;
  hint?: string;
}

interface InteractiveDropdownProps {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function InteractiveDropdown({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: InteractiveDropdownProps) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [openAbove, setOpenAbove] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listId = useId();
  const labelId = useId();

  const activeOption = options.find((o) => o.value === value) ?? options[0];

  const evaluatePlacement = () => {
    if (!containerRef.current || typeof window === 'undefined') return;
    const rect = containerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    setOpenAbove(spaceBelow < 240 && rect.top > 240);
  };

  useEffect(() => {
    if (disabled && open) {
      setOpen(false);
    }
  }, [disabled, open]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === 'Tab') {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const openMenu = () => {
    if (disabled) return;
    evaluatePlacement();
    setHighlightedIdx(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHighlightedIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setHighlightedIdx(options.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const target = options[highlightedIdx];
      if (target) {
        onChange(target.value);
      }
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div ref={containerRef} className={`relative space-y-1.5 ${className}`}>
      <span id={labelId} className="block text-xs font-medium text-[#F0F2F4]">
        {label}
      </span>

      <motion.button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-opt-${highlightedIdx}` : undefined}
        whileTap={prefersReduced || disabled ? undefined : { scale: 0.99 }}
        transition={{ duration: MOTION_TOKENS.duration.press }}
        onClick={() => {
          if (disabled) return;
          if (open) setOpen(false);
          else openMenu();
        }}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[42px] px-3.5 py-2.5 text-sm bg-[#0B1118] border flex items-center justify-between gap-3 text-left transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed ${
          open
            ? 'border-[#477DFF] text-[#F0F2F4] bg-[#101923] shadow-[inset_0_1px_0_rgba(240,242,244,0.06)]'
            : 'border-[#354452] text-[#F0F2F4] hover:border-[#72C9E8] hover:bg-[#101923]/60'
        }`}
      >
        <span className="truncate">{activeOption?.label}</span>
        <ChevronDown
          size={15}
          className={`text-[#72C9E8] transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    y: openAbove ? 6 : -6,
                    scaleY: 0.96,
                    clipPath: openAbove ? 'inset(12% 0% 0% 0%)' : 'inset(0% 0% 12% 0%)',
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scaleY: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: openAbove ? 4 : -4,
                    scaleY: 0.97,
                  }
            }
            transition={{
              duration: MOTION_TOKENS.duration.fast,
              ease: MOTION_TOKENS.ease,
            }}
            className={`absolute z-40 left-0 right-0 ${
              openAbove ? 'bottom-full mb-1 origin-bottom' : 'top-full mt-1 origin-top'
            } bg-[#101923] border border-[#477DFF] shadow-[0_18px_40px_rgba(0,0,0,0.58)] divide-y divide-[#354452]/70`}
          >
            {options.map((opt, idx) => {
              const selected = opt.value === value;
              const highlighted = idx === highlightedIdx;
              return (
                <li
                  key={opt.value}
                  id={`${listId}-opt-${idx}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="relative px-3.5 py-2.5 text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  {highlighted && !prefersReduced && (
                    <motion.span
                      layoutId={`${listId}-highlight`}
                      transition={MOTION_TOKENS.spring.indicator}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#202B36]"
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={`transition-colors duration-150 ${
                        selected
                          ? 'text-[#72C9E8] font-semibold'
                          : highlighted
                            ? 'text-[#F0F2F4]'
                            : 'text-[#A8B1BB]'
                      }`}
                    >
                      {opt.label}
                    </span>
                    {opt.hint && (
                      <span className="block text-[11px] text-[#A8B1BB]">{opt.hint}</span>
                    )}
                  </div>
                  {selected && (
                    <motion.span
                      initial={prefersReduced ? false : { scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: MOTION_TOKENS.duration.micro }}
                      className="relative z-10 shrink-0"
                    >
                      <Check size={14} className="text-[#477DFF]" />
                    </motion.span>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
