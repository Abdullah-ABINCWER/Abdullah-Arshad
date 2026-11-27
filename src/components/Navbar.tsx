import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND, PRIMARY_NAV } from '../data/siteContent';

interface NavbarProps {
  currentBase: string;
  onNavigate: (path: string) => void;
  hiddenDuringIntro?: boolean;
}

export function Navbar({ currentBase, onNavigate, hiddenDuringIntro = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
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
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          hiddenDuringIntro
            ? 'opacity-0 pointer-events-none -translate-y-2'
            : 'opacity-100 translate-y-0'
        } ${
          scrolled
            ? 'bg-[#0B1118] text-[#F0F2F4] border-b border-[#283542]'
            : 'bg-[#101923]/95 text-[#F0F2F4] border-b border-[#283542]/75'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 border border-[#477DFF]/70 bg-[#151B22] text-[11px] font-mono tracking-widest text-[#72C9E8]"
            >
              {BRAND.monogram}
            </span>
            <span className="font-display text-base sm:text-lg font-semibold tracking-tight uppercase">
              {BRAND.name}
            </span>
          </a>

          {/* Primary Single-Row Navigation — 6 Destinations, No Contact Button */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[12px] font-medium tracking-[0.08em] uppercase"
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
                  className={`relative py-2 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F0F2F4]'
                      : 'text-[#A8B1BB] hover:text-[#F0F2F4]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive ? 'text-[#72C9E8]' : 'text-[#A8B1BB]/60'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#477DFF] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#283542] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] transition-colors shrink-0"
          >
            <Menu size={19} />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#101923] text-[#F0F2F4] flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-12 shrink-0">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#477DFF]/70 bg-[#151B22] text-[11px] font-mono text-[#72C9E8]">
                  {BRAND.monogram}
                </span>
                <span className="font-display text-lg font-semibold tracking-tight uppercase">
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
                  <motion.a
                    key={item.path}
                    href={`#${item.path}`}
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.path);
                    }}
                    className={`py-4 flex items-baseline justify-between border-b border-[#283542] transition-colors ${
                      isActive ? 'text-[#72C9E8]' : 'text-[#F0F2F4] hover:text-[#477DFF]'
                    }`}
                  >
                    <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight uppercase">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#A8B1BB] tabular-nums">
                      {item.index}
                    </span>
                  </motion.a>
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
