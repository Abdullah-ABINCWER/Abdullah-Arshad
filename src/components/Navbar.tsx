import { useEffect, useRef, useState } from 'react';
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
  routeKey: string;
  onNavigate: (path: string) => void;
  hiddenDuringIntro?: boolean;
}

export function Navbar({
  currentBase,
  routeKey,
  onNavigate,
  hiddenDuringIntro = false,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [navSweepId, setNavSweepId] = useState(0);
  const prefersReduced = useReducedMotion();

  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMountRef = useRef(true);

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }
    setNavSweepId((id) => id + 1);
  }, [routeKey]);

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
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (path: string) => {
    setNavSweepId((id) => id + 1);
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
            ? 'bg-[#0B1118]/95 backdrop-blur-md border-b border-[#354452] shadow-[0_10px_32px_rgba(6,10,16,0.42)]'
            : 'bg-[#101923]/78 backdrop-blur-sm border-b border-[#354452]/55'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean Brand Wordmark */}
          <motion.a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            transition={{ duration: MOTION_TOKENS.duration.press }}
            className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#151B22] text-[11px] font-semibold tracking-wider text-[#72C9E8] transition-all duration-200 group-hover:border-[#477DFF] group-hover:bg-[#202B36] group-hover:text-[#F0F2F4]"
            >
              {BRAND.monogram}
            </span>
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.06em] uppercase text-[#F0F2F4] transition-colors duration-200 group-hover:text-[#72C9E8]">
              {BRAND.name}
            </span>
          </motion.a>

          {/* Zone 2: Six Primary Destinations (Gliding Hover + Active Cobalt Indicator) */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex items-center gap-2 xl:gap-3.5 text-xs font-medium tracking-[0.09em] uppercase"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = currentBase === item.path;
              const isHovered = hoveredPath === item.path && !isActive;

              return (
                <motion.a
                  key={item.path}
                  href={`#${item.path}`}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97, y: 1 }}
                  transition={{ duration: MOTION_TOKENS.duration.press }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative px-3.5 py-2.5 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F0F2F4] font-semibold'
                      : 'text-[#A8B1BB] hover:text-[#F0F2F4]'
                  }`}
                >
                  {/* Subtle sliding hover surface wash & rail for inactive destinations */}
                  {isHovered && !prefersReduced && (
                    <motion.span
                      layoutId="nav-hover-indicator"
                      transition={MOTION_TOKENS.spring.indicator}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#202B36]/55 border-b border-[#72C9E8]/50"
                    />
                  )}

                  {/* Active destination subtle surface + cobalt indicator with cyan edge */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : MOTION_TOKENS.spring.indicator
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#151B22]/70 border-b-2 border-[#477DFF]"
                    >
                      <span className="absolute right-0 -bottom-[2px] h-[2px] w-3.5 bg-[#72C9E8]" />
                    </motion.span>
                  )}

                  <span
                    className={`relative z-10 text-[10px] tabular-nums transition-all duration-150 ${
                      isActive
                        ? 'text-[#72C9E8] font-semibold'
                        : 'text-[#A8B1BB]/60 group-hover:text-[#72C9E8] group-hover:-translate-y-px'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="relative z-10 transition-transform duration-150 group-hover:translate-x-[1px]">
                    {item.label}
                  </span>
                </motion.a>
              );
            })}
          </nav>

          {/* Zone 3: Mobile Drawer Trigger */}
          <motion.button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={{ duration: MOTION_TOKENS.duration.press }}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-3.5 h-10 border border-[#354452] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] transition-colors shrink-0"
          >
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#A8B1BB]">
              Menu
            </span>
            <Menu size={17} />
          </motion.button>
        </div>

        {/* Coordinated Route Sweep & Scroll Progress Hairline */}
        <div className="relative h-[1px] w-full overflow-hidden bg-transparent">
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scaleProgress }}
              className="h-full bg-[#477DFF]/80 origin-left"
            />
          )}
          <AnimatePresence>
            {navSweepId > 0 && !prefersReduced && (
              <motion.div
                key={navSweepId}
                aria-hidden="true"
                initial={{ x: '-100%', opacity: 0.95 }}
                animate={{ x: '100%', opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: MOTION_TOKENS.ease }}
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#72C9E8] to-[#477DFF]"
              />
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: 0.28, ease: MOTION_TOKENS.ease }}
            id="mobile-navigation-drawer"
            className="fixed inset-0 z-50 bg-[#0B1118] text-[#F0F2F4] flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-12 shrink-0">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#151B22] text-[11px] font-semibold text-[#72C9E8]">
                  {BRAND.monogram}
                </span>
                <span className="font-display text-base font-semibold tracking-[0.06em] uppercase">
                  {BRAND.name}
                </span>
              </div>
              <motion.button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuTriggerRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                className="inline-flex items-center justify-center w-11 h-11 border border-[#354452] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] transition-colors"
              >
                <X size={20} />
              </motion.button>
            </div>

            <nav className="flex flex-col my-auto py-4">
              {PRIMARY_NAV.map((item, idx) => {
                const isActive = currentBase === item.path;
                return (
                  <div key={item.path} className="overflow-hidden border-b border-[#354452] first:border-t">
                    <motion.a
                      href={`#${item.path}`}
                      initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: '40%', opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.03,
                        ease: MOTION_TOKENS.ease,
                      }}
                      whileTap={prefersReduced ? undefined : { x: 4, scale: 0.99 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`min-h-[56px] py-3.5 px-3 flex items-center justify-between transition-colors ${
                        isActive
                          ? 'text-[#72C9E8] bg-[#151B22]/90'
                          : 'text-[#F0F2F4] hover:bg-[#151B22]/45 active:text-[#72C9E8]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`text-xs tabular-nums shrink-0 ${
                            isActive ? 'text-[#72C9E8] font-semibold' : 'text-[#477DFF]'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-xl sm:text-3xl font-semibold tracking-tight uppercase truncate">
                          {item.label}
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-2.5 shrink-0">
                        {isActive && (
                          <span className="text-[11px] uppercase tracking-wider text-[#72C9E8] font-semibold">
                            Active
                          </span>
                        )}
                        <ArrowUpRight
                          size={18}
                          className={isActive ? 'text-[#72C9E8]' : 'text-[#A8B1BB]/60'}
                        />
                      </div>
                    </motion.a>
                  </div>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-[#354452] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A8B1BB] shrink-0">
              <span>{BRAND.tagline}</span>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/contact');
                }}
                className="font-medium text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
              >
                Contact / Feedback Note
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
