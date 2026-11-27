import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BRAND, CONTACT_NAV_ITEM, PRIMARY_NAV } from '../data/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
  onReplayIntro: () => void;
}

export function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  const allLinks = [...PRIMARY_NAV, CONTACT_NAV_ITEM];

  return (
    <footer className="bg-[#102B23] text-[#DCD8CB] border-t border-[#244B3D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#244B3D]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-[#F3F0E7] hover:opacity-85 transition-opacity"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#D5B477]/55 text-[11px] font-mono text-[#D5B477]">
                {BRAND.monogram}
              </span>
              <span className="font-serif text-2xl font-medium tracking-tight">
                {BRAND.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#A6B59F] max-w-sm">
              Independent personal platform bringing together Roblox systems development, physics & cyclotron exploration, original game concepts, and creative craft.
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D5B477] hover:text-[#F3F0E7] transition-colors pt-1"
            >
              <RotateCcw size={12} />
              <span>Replay Opening Sequence</span>
            </button>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A6B59F]">
              Destinations
            </p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {allLinks.map((item) => (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="inline-flex items-baseline gap-2 text-[#F3F0E7]/85 hover:text-[#D5B477] transition-colors whitespace-nowrap"
                >
                  <span className="font-mono text-[10px] text-[#A6B59F] tabular-nums">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A6B59F]">
              Correspondence
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                className="block text-[#F3F0E7] hover:text-[#D5B477] transition-colors break-all"
              >
                {BRAND.email}
              </a>
              <div className="pt-2 flex flex-col gap-2">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A6B59F] hover:text-[#F3F0E7] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A6B59F]">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <p className="font-mono text-[11px]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
