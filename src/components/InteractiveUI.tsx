import { ReactNode, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { MOTION_TOKENS } from './MotionPrimitives';

/* -------------------------------------------------------------------------- */
/* SegmentedTabs: Shared sliding indicator + keyboard arrow navigation        */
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
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      {options.map((tab, idx) => {
        const active = value === tab.id;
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
            onKeyDown={(e) => handleKeyDown(e, idx)}
            whileTap={prefersReduced ? undefined : { scale: 0.975 }}
            transition={{ duration: MOTION_TOKENS.duration.micro }}
            className={`relative px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              active
                ? isLight
                  ? 'text-[#F0F2F4] border-[#101923]'
                  : 'text-[#F0F2F4] border-[#477DFF]'
                : isLight
                  ? 'bg-[#EEF1F5] text-[#455261] border-[#CFD7E2] hover:border-[#2563EB] hover:text-[#101923]'
                  : 'bg-[#151B22] text-[#A8B1BB] border-[#354452] hover:text-[#F0F2F4] hover:border-[#72C9E8]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : MOTION_TOKENS.spring.stiff
                }
                aria-hidden="true"
                className={`absolute inset-0 ${
                  isLight ? 'bg-[#101923]' : 'bg-[#477DFF]'
                }`}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`tabular-nums text-[11px] ${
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
/* DirectionalSwap: Smooth directional transition tied to active index        */
/* -------------------------------------------------------------------------- */
interface DirectionalSwapProps {
  itemKey: string;
  direction?: number;
  children: ReactNode;
  className?: string;
}

export function DirectionalSwap({
  itemKey,
  direction = 1,
  children,
  className = '',
}: DirectionalSwapProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = direction >= 0 ? 14 : -14;

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={itemKey}
        custom={direction}
        initial={{ opacity: 0, x: offset }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -offset * 0.65 }}
        transition={{
          duration: MOTION_TOKENS.duration.swap,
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
/* ExpandablePanel: Smooth height + opacity accordion body                    */
/* -------------------------------------------------------------------------- */
interface ExpandablePanelProps {
  open: boolean;
  children: ReactNode;
  className?: string;
}

export function ExpandablePanel({
  open,
  children,
  className = '',
}: ExpandablePanelProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
          transition={{
            duration: MOTION_TOKENS.duration.ui,
            ease: MOTION_TOKENS.ease,
          }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* InteractiveDropdown: Accessible animated select menu with keyboard nav     */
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
  className?: string;
}

export function InteractiveDropdown({
  label,
  options,
  value,
  onChange,
  className = '',
}: InteractiveDropdownProps) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listId = useId();
  const labelId = useId();

  const activeOption = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setHighlightedIdx(Math.max(0, options.findIndex((o) => o.value === value)));
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + options.length) % options.length);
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

      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          setHighlightedIdx(Math.max(0, options.findIndex((o) => o.value === value)));
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleKeyDown}
        className={`interactive-press w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border flex items-center justify-between gap-3 text-left ${
          open
            ? 'border-[#477DFF] text-[#F0F2F4]'
            : 'border-[#354452] text-[#F0F2F4] hover:border-[#72C9E8]'
        }`}
      >
        <span className="truncate">{activeOption?.label}</span>
        <ChevronDown
          size={15}
          className={`text-[#72C9E8] transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4, scaleY: 0.97 }}
            transition={{
              duration: MOTION_TOKENS.duration.fast,
              ease: MOTION_TOKENS.ease,
            }}
            className="absolute z-30 left-0 right-0 mt-1 bg-[#101923] border border-[#477DFF] shadow-[0_18px_40px_rgba(0,0,0,0.55)] origin-top divide-y divide-[#354452]/70"
          >
            {options.map((opt, idx) => {
              const selected = opt.value === value;
              const highlighted = idx === highlightedIdx;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`px-3.5 py-2.5 text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    highlighted
                      ? 'bg-[#202B36] text-[#F0F2F4]'
                      : 'text-[#A8B1BB] hover:bg-[#151B22]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className={selected ? 'text-[#72C9E8] font-semibold' : ''}>
                      {opt.label}
                    </span>
                    {opt.hint && (
                      <span className="block text-[11px] text-[#A8B1BB]">{opt.hint}</span>
                    )}
                  </div>
                  {selected && <Check size={14} className="text-[#477DFF] shrink-0" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
