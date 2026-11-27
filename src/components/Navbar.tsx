import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import { GAMES_CONFIG } from '../data/games';

interface NavbarProps {
  currentBase: string;
  onNavigate: (path: string) => void;
  hiddenDuringIntro?: boolean;
}

export function Navbar({ currentBase, onNavigate, hiddenDuringIntro = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const isDarkHeroTop = currentBase === '/' && !scrolled;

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

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experiments', path: '/experiments' },
    { label: 'Journal', path: '/journal' },
    ...(GAMES_CONFIG.showInPrimaryNav ? [{ label: 'Games', path: '/games' }] : []),
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        aria-hidden={hiddenDuringIntro}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          hiddenDuringIntro ? 'opacity-0 pointer-events-none -translate-y-2' : 'opacity-100 translate-y-0'
        } ${
          isDarkHeroTop
            ? 'bg-[#142D25]/82 text-[#F3F0E6] border-b border-[#F3F0E6]/12'
            : 'bg-[#F3F0E6] text-[#202520] border-b border-[#D9D6C9]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Custom typographic brand mark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="inline-flex items-center gap-2.5 font-serif text-xl sm:text-[1.35rem] font-medium tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            <span>{BRAND.name}</span>
          </a>

          {/* Zone 2: Horizontal navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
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
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isDarkHeroTop
                      ? isActive
                        ? 'text-[#F3F0E6]'
                        : 'text-[#D9D6C9]/85 hover:text-[#F3F0E6]'
                      : isActive
                      ? 'text-[#142D25]'
                      : 'text-[#4E574D] hover:text-[#202520]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-200 origin-left ${
                      isDarkHeroTop ? 'bg-[#C7A559]' : 'bg-[#1D4435]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Contact CTA + Mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isDarkHeroTop
                  ? 'bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559]'
                  : currentBase === '/contact'
                  ? 'bg-[#142D25] text-[#F3F0E6]'
                  : 'bg-[#1D4435] text-[#F3F0E6] hover:bg-[#142D25]'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors ${
                isDarkHeroTop
                  ? 'text-[#F3F0E6] hover:bg-[#F3F0E6]/10'
                  : 'text-[#202520] hover:bg-[#D9D6C9]/60'
              }`}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#142D25] text-[#F3F0E6] flex flex-col justify-between p-6 sm:p-8 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between h-12">
              <span className="font-serif text-xl font-medium tracking-tight">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 text-[#F3F0E6] hover:bg-[#1D4435] transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 my-auto">
              {[...navItems, { label: 'Contact', path: '/contact' }, { label: 'Future Games', path: '/games' }].map(
                (item, idx) => {
                  const isActive = currentBase === item.path;
                  return (
                    <a
                      key={item.path}
                      href={`#${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`py-3 flex items-baseline justify-between border-b border-[#254A3D] transition-colors ${
                        isActive ? 'text-[#C7A559]' : 'text-[#F3F0E6] hover:text-[#A8B6A0]'
                      }`}
                    >
                      <span className="font-serif text-3xl font-medium">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[#A8B6A0] tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                }
              )}
            </nav>

            <div className="pt-6 border-t border-[#254A3D] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8B6A0]">
              <span>{BRAND.tagline}</span>
              <span>{BRAND.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
