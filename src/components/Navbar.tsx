import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, PRIMARY_NAV } from '../data/siteContent';
import { MOTION_TOKENS } from './MotionPrimitives';

interface NavbarProps {
  currentBase: string;
  onNavigate: (path: string) => void;
  hiddenDuringIntro?: boolean;
}

export function Navbar({
  currentBase,
  onNavigate,
  hiddenDuringIntro = false,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        aria-hidden={hiddenDuringIntro}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          hiddenDuringIntro
            ? 'opacity-0 pointer-events-none -translate-y-2'
            : 'opacity-100 translate-y-0'
        } ${
          scrolled
            ? 'bg-[#0B1118]/92 backdrop-blur-xl border-b border-[#283542] shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
            : 'bg-[#101923]/55 backdrop-blur-md border-b border-[#283542]/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Integrated Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 border border-[#283542] bg-[#151B22]/90 text-[11px] font-mono tracking-widest text-[#72C9E8] transition-colors duration-200 group-hover:border-[#477DFF] group-hover:text-[#F0F2F4]"
            >
              {BRAND.monogram}
            </span>
            <span className="font-display text-sm sm:text-base font-semibold tracking-[0.07em] uppercase text-[#F0F2F4] transition-colors duration-200 group-hover:text-[#72C9E8]">
              {BRAND.name}
            </span>
          </a>

          {/* Zone 2: Six Cohesive Destinations with Kinetic Labels & Active Rail */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[12px] font-medium tracking-[0.11em] uppercase"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = currentBase === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-2.5 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F0F2F4]'
                      : 'text-[#A8B1BB] hover:text-[#F0F2F4]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors duration-200 ${
                      isActive
                        ? 'text-[#72C9E8]'
                        : 'text-[#A8B1BB]/55 group-hover:text-[#477DFF]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="relative inline-block overflow-hidden">
                    <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 inline-block translate-y-full text-[#72C9E8] transition-transform duration-300 ease-out group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>

                  {/* Active Shared Animated Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 36,
                      }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#477DFF]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Mobile Menu Button (No Contact CTA in Navbar) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-3.5 h-11 border border-[#283542] bg-[#151B22]/90 text-[#F0F2F4] hover:border-[#477DFF] transition-colors shrink-0"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#A8B1BB]">
              Menu
            </span>
            <Menu size={18} />
          </button>
        </div>

        {/* Scroll-Aware Hairline Reading Progress */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scaleProgress }}
            className="h-[1px] bg-gradient-to-r from-[#477DFF] via-[#72C9E8] to-[#477DFF]/60 origin-left"
          />
        )}
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: MOTION_TOKENS.ease }}
            className="fixed inset-0 z-50 bg-[#0B1118]/98 backdrop-blur-xl text-[#F0F2F4] flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-12 shrink-0">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#477DFF]/70 bg-[#151B22] text-[11px] font-mono text-[#72C9E8]">
                  {BRAND.monogram}
                </span>
                <span className="font-display text-base font-semibold tracking-[0.06em] uppercase">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#283542] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col my-auto py-6">
              {PRIMARY_NAV.map((item, idx) => {
                const isActive = currentBase === item.path;
                return (
                  <div key={item.path} className="overflow-hidden border-b border-[#283542]">
                    <motion.a
                      href={`#${item.path}`}
                      initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: '40%', opacity: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: idx * 0.04,
                        ease: MOTION_TOKENS.ease,
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`py-4 flex items-center justify-between transition-colors ${
                        isActive
                          ? 'text-[#72C9E8]'
                          : 'text-[#F0F2F4] hover:text-[#477DFF]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#477DFF] tabular-nums">
                          {item.index}
                        </span>
                        <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight uppercase">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className={isActive ? 'text-[#72C9E8]' : 'text-[#A8B1BB]/50'}
                      />
                    </motion.a>
                  </div>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-[#283542] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8B1BB] shrink-0">
              <span>{BRAND.tagline}</span>
              <span className="font-mono text-[#72C9E8]">{BRAND.name}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
