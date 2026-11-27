import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-28 pb-24 bg-[#F4F1E8] text-[#242923]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Page Header */}
        <Reveal className="pb-12 border-b border-[#DEDCCF] max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#486B56]">
            About · {BRAND.name}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] tracking-tight text-[#102820]">
            {ABOUT_CONTENT.leadHeadline}
          </h1>
          <p className="text-sm leading-relaxed text-[#525A4E] max-w-2xl">
            {ABOUT_CONTENT.leadParagraph}
          </p>
        </Reveal>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Studio Visual Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-3/4 overflow-hidden rounded-lg border border-[#DEDCCF] bg-[#EAE6DA]">
              <ResilientImage
                src={BRAND.aboutVisual}
                alt={BRAND.aboutVisualAlt}
                fallbackTitle={BRAND.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#525A4E]">
              <span className="font-serif italic">Quiet Workspace Study</span>
              <span>{BRAND.location}</span>
            </div>
          </Reveal>

          {/* Editorial Story Chapters */}
          <div className="lg:col-span-7 space-y-10">
            <div className="divide-y divide-[#DEDCCF]">
              {ABOUT_CONTENT.sections.map((section, idx) => (
                <Reveal key={section.index} delay={idx * 0.05} className="py-8 first:pt-0">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                    <span className="sm:col-span-2 font-mono text-xs text-[#486B56] tabular-nums">
                      {section.index}
                    </span>
                    <div className="sm:col-span-10 space-y-3">
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#102820]">
                        {section.title}
                      </h2>
                      <p className="text-[15px] sm:text-base leading-[1.78] text-[#3F463D]">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Guiding Principles Block */}
            <Reveal className="bg-[#EAE6DA] border border-[#DEDCCF] rounded-lg p-7 sm:p-9 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#102820]">
                Working Principles
              </h2>
              <ul className="space-y-3">
                {ABOUT_CONTENT.principles.map((principle, index) => (
                  <li
                    key={index}
                    className="flex items-baseline gap-4 text-sm sm:text-[15px] leading-relaxed text-[#242923]"
                  >
                    <span className="font-mono text-xs text-[#486B56] tabular-nums shrink-0">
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
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#173D32] text-[#F4F1E8] rounded-md hover:bg-[#102820] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Selected Projects</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#173D32] border border-[#173D32]/30 rounded-md hover:border-[#173D32] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
