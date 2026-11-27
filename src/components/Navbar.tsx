import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND, CONTACT_NAV_ITEM, PRIMARY_NAV } from '../data/siteContent';

interface NavbarProps {
  currentBase: string;
  onNavigate: (path: string) => void;
  hiddenDuringIntro?: boolean;
}

export function Navbar({ currentBase, onNavigate, hiddenDuringIntro = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  // Sub-page headers also begin on dark evergreen editorial heroes before transitioning to warm ivory on scroll
  const isDarkHeroTop = !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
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

  const mobileLinks = [...PRIMARY_NAV, CONTACT_NAV_ITEM];

  return (
    <>
      <header
        aria-hidden={hiddenDuringIntro}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          hiddenDuringIntro
            ? 'opacity-0 pointer-events-none -translate-y-2'
            : 'opacity-100 translate-y-0'
        } ${
          isDarkHeroTop
            ? 'bg-[#102B23]/92 text-[#F3F0E7] border-b border-[#F3F0E7]/12'
            : 'bg-[#F3F0E7] text-[#222822] border-b border-[#C9C4B4]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Custom editorial monogram + wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center w-8 h-8 border text-[11px] font-mono tracking-widest ${
                isDarkHeroTop
                  ? 'border-[#D5B477]/55 text-[#D5B477] bg-[#193C30]/50'
                  : 'border-[#193C30]/35 text-[#102B23] bg-[#DCD8CB]/45'
              }`}
            >
              {BRAND.monogram}
            </span>
            <span className="font-serif text-lg sm:text-[1.25rem] font-medium tracking-tight">
              {BRAND.name}
            </span>
          </a>

          {/* Zone 2: Minimal Single-Line Desktop Destinations */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium"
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
                  className={`relative py-1.5 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isDarkHeroTop
                      ? isActive
                        ? 'text-[#F3F0E7]'
                        : 'text-[#DCD8CB]/80 hover:text-[#F3F0E7]'
                      : isActive
                      ? 'text-[#102B23]'
                      : 'text-[#4A5349] hover:text-[#222822]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isDarkHeroTop
                        ? isActive
                          ? 'text-[#D5B477]'
                          : 'text-[#A6B59F]/70'
                        : isActive
                        ? 'text-[#193C30]'
                        : 'text-[#4A5349]/70'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-200 origin-left ${
                      isDarkHeroTop ? 'bg-[#D5B477]' : 'bg-[#193C30]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Contact Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              aria-current={currentBase === '/contact' ? 'page' : undefined}
              className={`hidden lg:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                isDarkHeroTop
                  ? currentBase === '/contact'
                    ? 'bg-[#D5B477] text-[#102B23]'
                    : 'bg-[#F3F0E7] text-[#102B23] hover:bg-[#D5B477]'
                  : currentBase === '/contact'
                  ? 'bg-[#102B23] text-[#F3F0E7]'
                  : 'bg-[#193C30] text-[#F3F0E7] hover:bg-[#102B23]'
              }`}
            >
              <span className="font-mono text-[10px] opacity-75">07</span>
              <span>Contact</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors ${
                isDarkHeroTop
                  ? 'border-[#F3F0E7]/20 text-[#F3F0E7] hover:bg-[#F3F0E7]/10'
                  : 'border-[#C9C4B4] text-[#222822] hover:bg-[#DCD8CB]/60'
              }`}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#102B23] text-[#F3F0E7] flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-12 shrink-0">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#D5B477]/55 text-[11px] font-mono text-[#D5B477]">
                  {BRAND.monogram}
                </span>
                <span className="font-serif text-xl font-medium tracking-tight">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#244B3D] text-[#F3F0E7] hover:bg-[#193C30] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col my-auto py-6">
              {mobileLinks.map((item, idx) => {
                const isActive = currentBase === item.path;
                return (
                  <motion.a
                    key={item.path}
                    href={`#${item.path}`}
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.path);
                    }}
                    className={`py-3.5 flex items-baseline justify-between border-b border-[#244B3D] transition-colors ${
                      isActive ? 'text-[#D5B477]' : 'text-[#F3F0E7] hover:text-[#A6B59F]'
                    }`}
                  >
                    <span className="font-serif text-3xl font-medium tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#A6B59F] tabular-nums">
                      {item.index}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-[#244B3D] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A6B59F] shrink-0">
              <span>{BRAND.tagline}</span>
              <span className="font-mono">{BRAND.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
