import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
  onReplayIntro: () => void;
}

export function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experiments', path: '/experiments' },
    { label: 'Journal', path: '/journal' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#142D25] text-[#D9D6C9] border-t border-[#23473B]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#23473B]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-serif text-2xl font-medium text-[#F3F0E6] tracking-tight inline-block"
            >
              {BRAND.name}
            </a>
            <p className="text-sm leading-relaxed text-[#A8B6A0] max-w-sm">
              A personal digital studio exploring game development, physics & electromagnetism, AI-assisted technology, and visual storytelling.
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-xs text-[#C7A559] hover:text-[#F3F0E6] transition-colors pt-1"
            >
              <RotateCcw size={12} />
              <span>Replay Opening Sequence</span>
            </button>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#A8B6A0]">Navigation</p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {links.map((item) => (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="text-[#F3F0E6]/85 hover:text-[#C7A559] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#/games"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/games');
                }}
                className="text-[#A8B6A0] hover:text-[#C7A559] transition-colors whitespace-nowrap"
              >
                Games (Roadmap)
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#A8B6A0]">Correspondence</p>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                className="block text-[#F3F0E6] hover:text-[#C7A559] transition-colors"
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
                    className="inline-flex items-center gap-1 text-[#A8B6A0] hover:text-[#F3F0E6] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8B6A0]">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
