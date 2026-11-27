import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BRAND, PRIMARY_NAV } from '../data/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
  onReplayIntro: () => void;
}

export function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  return (
    <footer className="bg-[#0B1118] text-[#A8B1BB] border-t border-[#283542]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#283542]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-[#F0F2F4] hover:opacity-85 transition-opacity"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#477DFF]/70 bg-[#151B22] text-[11px] font-mono text-[#72C9E8]">
                {BRAND.monogram}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight uppercase">
                {BRAND.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#A8B1BB] max-w-sm">
              Independent personal platform exploring Roblox systems development, physics & cyclotron theory, original game concepts, and creative motion craft.
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-1"
            >
              <RotateCcw size={12} />
              <span>Replay Opening Sequence</span>
            </button>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F0F2F4]">
              Destinations
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {PRIMARY_NAV.map((item) => (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="inline-flex items-baseline gap-2 text-[#A8B1BB] hover:text-[#72C9E8] transition-colors whitespace-nowrap"
                >
                  <span className="font-mono text-[10px] text-[#477DFF] tabular-nums">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F0F2F4]">
              Platforms & Note
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex flex-col gap-2">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#A8B1BB] hover:text-[#F0F2F4] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
              <div className="pt-2 border-t border-[#283542]">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-xs font-mono text-[#A8B1BB] hover:text-[#72C9E8] transition-colors"
                >
                  Contact / Feedback Note
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8B1BB]">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <p className="font-mono text-[11px] text-[#72C9E8]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
