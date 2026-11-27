import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Page Header */}
        <Reveal className="pb-12 border-b border-[#D9D6C9] max-w-3xl space-y-4">
          <p className="font-mono text-xs text-[#1D4435]">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#142D25]">
            {ABOUT_CONTENT.leadHeadline}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#4E574D] max-w-2xl">
            {ABOUT_CONTENT.leadParagraph}
          </p>
        </Reveal>

        {/* Asymmetric Editorial Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Anchored Visual Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-3/4 overflow-hidden border border-[#D9D6C9] bg-[#E6E2D5]">
              <ResilientImage
                src={BRAND.aboutVisual}
                alt={BRAND.aboutVisualAlt}
                fallbackTitle={BRAND.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#4E574D]">
              <span className="font-serif italic">Quiet Workspace Study</span>
              <span>{BRAND.location}</span>
            </div>
          </Reveal>

          {/* Editorial Chapters */}
          <div className="lg:col-span-7 space-y-10">
            <div className="divide-y divide-[#D9D6C9]">
              {ABOUT_CONTENT.sections.map((section, idx) => (
                <Reveal key={section.index} delay={idx * 0.05} className="py-8 first:pt-0">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                    <span className="sm:col-span-2 font-mono text-xs text-[#1D4435] tabular-nums">
                      {section.index}
                    </span>
                    <div className="sm:col-span-10 space-y-3">
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#142D25]">
                        {section.title}
                      </h2>
                      <p className="text-[15px] sm:text-base leading-[1.78] text-[#3D453C]">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Guiding Principles Block */}
            <Reveal className="bg-[#D9D6C9] border border-[#BDB9A8] p-7 sm:p-9 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#142D25]">
                Guiding Principles
              </h2>
              <ul className="space-y-3">
                {ABOUT_CONTENT.principles.map((principle, index) => (
                  <li
                    key={index}
                    className="flex items-baseline gap-4 text-sm sm:text-[15px] leading-relaxed text-[#202520]"
                  >
                    <span className="font-mono text-xs text-[#1D4435] tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#142D25] text-[#F3F0E6] hover:bg-[#1D4435] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/experiments')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#142D25] border border-[#142D25]/35 hover:border-[#142D25] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Experiments</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
