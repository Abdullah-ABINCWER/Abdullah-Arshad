import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  Reveal,
} from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal lines={[{ text: ABOUT_CONTENT.headline }]} />
            </h1>
            <blockquote className="pt-4 border-t border-[#283542] text-lg sm:text-2xl leading-relaxed text-[#A8B1BB]">
              “{ABOUT_CONTENT.quote}”
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] border border-[#283542] bg-[#0B1118] overflow-hidden">
              <ImageClipReveal>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={ABOUT_CONTENT.studioVisual}
                    alt={ABOUT_CONTENT.studioVisualAlt}
                    fallbackTitle={BRAND.name}
                    variant="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ImageClipReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* PERSONAL IDENTITY CHAPTERS — ARCHIVAL LIGHT RHYTHM (#EEF1F5)         */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-18 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#CFD7E2] border-y border-[#CFD7E2]">
          {ABOUT_CONTENT.chapters.map((chapter, idx) => (
            <Reveal key={chapter.index} delay={idx * 0.04}>
              <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs text-[#2563EB]">
                  <span className="tabular-nums">{chapter.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{chapter.label}</span>
                </div>

                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101923]">
                    {chapter.title}
                  </h2>
                </div>

                <p className="lg:col-span-6 text-base leading-[1.75] text-[#455261] max-w-2xl">
                  {chapter.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* AA GEOMETRIC MONOGRAM & WORKING PRINCIPLES                           */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            {/* Abstract Kinetic Typographic Composition (Zero generic avatar/portrait) */}
            <Reveal className="group aspect-square max-w-md border border-[#283542] hover:border-[#477DFF]/80 bg-[#0B1118] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#72C9E8]">
                <span>{BRAND.name}</span>
                <span className="tabular-nums">AA · 01</span>
              </div>

              <div className="relative flex items-center justify-center py-6">
                <svg
                  viewBox="0 0 240 240"
                  className="w-52 h-52 sm:w-60 sm:h-60"
                  role="img"
                  aria-label="Abdullah Arshad geometric monogram and kinetic vector lattice mark"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="102"
                    fill="none"
                    stroke="rgba(40,53,66,0.9)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="80"
                    fill="none"
                    stroke="rgba(71,125,255,0.55)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                    className="origin-center transition-transform duration-700 ease-out group-hover:rotate-12"
                  />
                  <polygon
                    points="120,26 201,73 201,167 120,214 39,167 39,73"
                    fill="rgba(21,27,34,0.65)"
                    stroke="#283542"
                    strokeWidth="1.2"
                    className="origin-center transition-transform duration-700 ease-out group-hover:-rotate-6"
                  />
                  <line
                    x1="20"
                    y1="120"
                    x2="220"
                    y2="120"
                    stroke="rgba(114,201,232,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="120"
                    y1="20"
                    x2="120"
                    y2="220"
                    stroke="rgba(114,201,232,0.22)"
                    strokeWidth="1"
                  />
                  <text
                    x="120"
                    y="134"
                    textAnchor="middle"
                    fill="#F0F2F4"
                    fontSize="44"
                    fontWeight="700"
                    fontFamily="Outfit, sans-serif"
                    letterSpacing="4"
                  >
                    {BRAND.monogram}
                  </text>
                </svg>
              </div>

              <div className="border-t border-[#283542] pt-4 flex items-center justify-between text-xs text-[#A8B1BB]">
                <span className="font-display font-semibold text-[#F0F2F4]">
                  Systems · Physics · Design
                </span>
                <span className="font-mono text-[11px] text-[#72C9E8]">
                  {BRAND.tagline}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Working Principles
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                How Ideas Move Forward
              </h2>
              <AnimatedDivider accentWidth="w-20" />
            </div>

            <ul className="divide-y divide-[#283542] border-b border-[#283542]">
              {ABOUT_CONTENT.principles.map((principle, idx) => (
                <li
                  key={idx}
                  className="py-4 flex items-baseline gap-5 text-sm sm:text-base text-[#F0F2F4]"
                >
                  <span className="font-mono text-xs text-[#477DFF] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/roblox')}
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
              >
                <span>Explore Roblox Work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/game-vault')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#283542] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors whitespace-nowrap"
              >
                <span>Visit The Game Vault</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
