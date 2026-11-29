import { ArrowUpRight } from 'lucide-react';
import { BRAND, PRIMARY_NAV } from '../data/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1118] text-[#A8B1BB] border-t border-[#354452]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#354452]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-[#F0F2F4] hover:text-[#72C9E8] transition-colors"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#151B22] text-[11px] font-semibold text-[#72C9E8]">
                {BRAND.monogram}
              </span>
              <span className="font-display text-lg font-semibold tracking-[0.04em] uppercase">
                {BRAND.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#A8B1BB] max-w-sm">
              Independent personal platform exploring Roblox systems development, physics & cyclotron inquiry, original game concepts, and creative motion craft.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F0F2F4]">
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
                  className="interactive-press group inline-flex items-baseline gap-2 text-[#A8B1BB] hover:text-[#72C9E8] whitespace-nowrap w-fit"
                >
                  <span className="text-[11px] text-[#477DFF] tabular-nums">
                    {item.index}
                  </span>
                  <span className="link-underline">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F0F2F4]">
              Platforms & Note
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col gap-2">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={
                      social.label === 'Roblox Creator'
                        ? 'https://www.roblox.com/users/8327708510/profile'
                        : social.href
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-press group inline-flex items-center gap-1.5 text-[#A8B1BB] hover:text-[#F0F2F4] w-fit"
                  >
                    <span className="link-underline">{social.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
              <div className="pt-3 border-t border-[#354452]">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="interactive-press link-underline text-xs text-[#A8B1BB] hover:text-[#72C9E8]"
                >
                  Contact / Feedback Note
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8B1BB]">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <p className="text-xs font-medium text-[#72C9E8]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
