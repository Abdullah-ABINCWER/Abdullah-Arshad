import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-18 sm:pb-24 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight">
              {ABOUT_CONTENT.headline}
            </h1>
            <blockquote className="pt-4 border-t border-[#244B3D] font-serif italic text-xl sm:text-2xl leading-relaxed text-[#DCD8CB]">
              “{ABOUT_CONTENT.quote}”
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] border border-[#244B3D] bg-[#0A1D17] overflow-hidden">
              <ResilientImage
                src={BRAND.aboutVisual}
                alt={BRAND.aboutVisualAlt}
                fallbackTitle={BRAND.name}
                variant="evergreen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* EDITORIAL CHAPTERS                                                   */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
          {ABOUT_CONTENT.chapters.map((chapter, idx) => (
            <Reveal key={chapter.index} delay={idx * 0.04}>
              <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs text-[#193C30]">
                  <span className="tabular-nums">{chapter.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{chapter.label}</span>
                </div>

                <div className="lg:col-span-4">
                  <h2 className="font-serif text-3xl font-medium tracking-tight text-[#102B23]">
                    {chapter.title}
                  </h2>
                </div>

                <p className="lg:col-span-6 text-base leading-[1.75] text-[#4A5349] max-w-2xl">
                  {chapter.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* GUIDING PRINCIPLES & PORTRAIT PLATE                                  */}
      {/* ==================================================================== */}
      <section className="bg-[#DCD8CB] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] border border-[#B9B3A1] bg-[#C9C4B4] overflow-hidden max-w-md">
              <ResilientImage
                src={BRAND.portraitVisual}
                alt={BRAND.portraitVisualAlt}
                fallbackTitle={BRAND.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2 border-b border-[#B9B3A1] pb-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                Working Principles
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#102B23]">
                How Ideas Move Forward
              </h2>
            </div>

            <ul className="divide-y divide-[#B9B3A1] border-b border-[#B9B3A1]">
              {ABOUT_CONTENT.principles.map((principle, idx) => (
                <li
                  key={idx}
                  className="py-4 flex items-baseline gap-5 text-sm sm:text-base text-[#222822]"
                >
                  <span className="font-mono text-xs text-[#193C30] tabular-nums">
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
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#102B23] text-[#F3F0E7] hover:bg-[#193C30] transition-colors whitespace-nowrap"
              >
                <span>Explore Roblox Work</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-[#193C30] text-[#102B23] hover:bg-[#F3F0E7] transition-colors whitespace-nowrap"
              >
                <span>Get in Touch</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
