import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, PRIMARY_NAV } from '../data/siteContent';
import { AnimatedDivider, MOTION_TOKENS } from './MotionPrimitives';

interface FooterProps {
  currentBase?: string;
  onNavigate: (path: string) => void;
}

export function Footer({ currentBase, onNavigate }: FooterProps) {
  const prefersReduced = useReducedMotion();

  return (
    <footer className="relative bg-[#0B1118] text-[#A8B1BB] border-t border-[#354452]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#477DFF]/45 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-5 space-y-4">
            <motion.a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              transition={{ duration: MOTION_TOKENS.duration.press }}
              className="group inline-flex items-center gap-3 text-[#F0F2F4] hover:text-[#72C9E8] transition-colors"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#151B22] shadow-[inset_0_1px_0_rgba(240,242,244,0.06)] text-[11px] font-semibold text-[#72C9E8] transition-all duration-200 group-hover:border-[#477DFF] group-hover:bg-[#202B36] group-hover:text-[#F0F2F4]">
                {BRAND.monogram}
              </span>
              <span className="font-display text-lg font-semibold tracking-[0.04em] uppercase">
                {BRAND.name}
              </span>
            </motion.a>
            <p className="text-sm leading-relaxed text-[#A8B1BB] max-w-sm">
              Independent personal platform exploring Roblox systems development, physics & cyclotron inquiry, original game concepts, and creative motion craft.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F0F2F4]">
              Destinations
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {PRIMARY_NAV.map((item) => {
                const isActive = currentBase === item.path;
                return (
                  <motion.a
                    key={item.path}
                    href={`#${item.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    transition={{ duration: MOTION_TOKENS.duration.press }}
                    className={`group inline-flex items-baseline gap-2 whitespace-nowrap w-fit py-0.5 transition-colors duration-150 ${
                      isActive
                        ? 'text-[#F0F2F4] font-semibold'
                        : 'text-[#A8B1BB] hover:text-[#72C9E8]'
                    }`}
                  >
                    <span
                      className={`text-[11px] tabular-nums transition-transform duration-150 group-hover:translate-x-0.5 ${
                        isActive ? 'text-[#72C9E8]' : 'text-[#477DFF] group-hover:text-[#72C9E8]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="link-underline transition-transform duration-150 group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F0F2F4]">
              Platforms & Note
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col gap-2">
                {BRAND.socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={
                      social.label === 'Roblox Creator'
                        ? 'https://www.roblox.com/users/8327708510/profile'
                        : social.href
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    transition={{ duration: MOTION_TOKENS.duration.press }}
                    className="group inline-flex items-center gap-1.5 py-0.5 text-[#A8B1BB] hover:text-[#F0F2F4] w-fit transition-colors duration-150"
                  >
                    <span className="link-underline">{social.label}</span>
                    {social.label === 'Roblox Creator' && (
                      <span className="text-[11px] text-[#72C9E8]/80 font-medium">
                        · ABINCWER
                      </span>
                    )}
                    <ArrowUpRight
                      size={13}
                      className="text-[#477DFF] transition-all duration-200 group-hover:text-[#72C9E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.a>
                ))}
              </div>
              <div className="pt-3 border-t border-[#354452]">
                <motion.a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  aria-current={currentBase === '/contact' ? 'page' : undefined}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={{ duration: MOTION_TOKENS.duration.press }}
                  className={`group inline-flex items-center gap-1.5 py-0.5 text-xs transition-colors duration-150 ${
                    currentBase === '/contact'
                      ? 'text-[#72C9E8] font-semibold'
                      : 'text-[#A8B1BB] hover:text-[#72C9E8]'
                  }`}
                >
                  <span className="link-underline">Contact / Feedback Note</span>
                  <ArrowRight
                    size={12}
                    className="text-[#477DFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#72C9E8]"
                  />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <AnimatedDivider accentWidth="w-24" />

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8B1BB]">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <div className="flex flex-wrap items-center gap-5">
            <p className="text-xs font-medium text-[#72C9E8]">{BRAND.tagline}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="link-underline text-xs text-[#A8B1BB] hover:text-[#F0F2F4] transition-colors whitespace-nowrap"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
