import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import { GAMES_CONFIG } from '../data/games';

interface NavbarProps {
  currentBase: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentBase, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const isHomeHeroTop = currentBase === '/' && !scrolled;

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
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isHomeHeroTop
            ? 'bg-[#102820]/30 backdrop-blur-xs text-[#F4F1E8] border-b border-[#F4F1E8]/12'
            : 'bg-[#F4F1E8]/95 backdrop-blur-sm text-[#242923] border-b border-[#DEDCCF]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Custom text-based brand logo */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="font-serif text-xl sm:text-[1.35rem] font-medium tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {BRAND.name}
          </a>

          {/* Zone 2: Horizontal navigation with active indicator */}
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
                    isHomeHeroTop
                      ? isActive
                        ? 'text-[#F4F1E8]'
                        : 'text-[#DEDCCF]/85 hover:text-[#F4F1E8]'
                      : isActive
                      ? 'text-[#173D32]'
                      : 'text-[#525A4E] hover:text-[#242923]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-200 origin-left ${
                      isHomeHeroTop ? 'bg-[#C6A45D]' : 'bg-[#173D32]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary Contact action + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                isHomeHeroTop
                  ? 'bg-[#F4F1E8] text-[#102820] hover:bg-[#DEDCCF]'
                  : currentBase === '/contact'
                  ? 'bg-[#102820] text-[#F4F1E8]'
                  : 'bg-[#173D32] text-[#F4F1E8] hover:bg-[#102820]'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors ${
                isHomeHeroTop
                  ? 'text-[#F4F1E8] hover:bg-[#F4F1E8]/10'
                  : 'text-[#242923] hover:bg-[#DEDCCF]/60'
              }`}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#102820] text-[#F4F1E8] flex flex-col justify-between p-6 sm:p-8 md:hidden"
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
                className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F4F1E8] hover:bg-[#173D32] transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 my-auto">
              {[...navItems, { label: 'Contact', path: '/contact' }, { label: 'Interactive Archive', path: '/games' }].map(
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
                      className={`py-3 flex items-baseline justify-between border-b border-[#1E3F33] transition-colors ${
                        isActive ? 'text-[#C6A45D]' : 'text-[#F4F1E8] hover:text-[#A6B49B]'
                      }`}
                    >
                      <span className="font-serif text-3xl font-medium">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[#A6B49B] tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                }
              )}
            </nav>

            <div className="pt-6 border-t border-[#1E3F33] flex items-center justify-between text-xs text-[#A6B49B]">
              <span>{BRAND.tagline}</span>
              <span>{BRAND.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
