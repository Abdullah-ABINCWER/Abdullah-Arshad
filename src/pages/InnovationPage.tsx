import { useState } from 'react';
import { ArrowRight, ShieldAlert, ZoomIn } from 'lucide-react';
import { INNOVATION_CONTENT } from '../data/innovation';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { CyclotronSimulator } from '../components/InteractiveExperiments';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface InnovationPageProps {
  onNavigate: (path: string) => void;
}

export function InnovationPage({ onNavigate }: InnovationPageProps) {
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-18 sm:pb-22 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
              {INNOVATION_CONTENT.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight">
              {INNOVATION_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#DCD8CB] max-w-xl">
              {INNOVATION_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Cyclotron Laboratory Photograph',
                  caption: INNOVATION_CONTENT.heroCaption,
                  src: INNOVATION_CONTENT.heroImage,
                  alt: INNOVATION_CONTENT.heroImageAlt,
                })
              }
              className="w-full text-left block group relative border border-[#244B3D] bg-[#0A1D17] overflow-hidden"
            >
              <div className="aspect-[5/4] w-full">
                <ResilientImage
                  src={INNOVATION_CONTENT.heroImage}
                  alt={INNOVATION_CONTENT.heroImageAlt}
                  fallbackTitle="Cyclotron Reference"
                  variant="evergreen"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#102B23]/95 text-[#F3F0E7] border border-[#244B3D]">
                <ZoomIn size={13} />
                <span>Inspect Plate</span>
              </span>
            </button>
            <p className="font-serif italic text-xs text-[#A6B59F]">
              {INNOVATION_CONTENT.heroCaption}
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — PHYSICS MONOGRAPH & LORENTZ DIAGRAM                      */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#C9C4B4]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {INNOVATION_CONTENT.physicsSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {INNOVATION_CONTENT.physicsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {INNOVATION_CONTENT.physicsSection.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
              {INNOVATION_CONTENT.physicsSection.topics.map((topic) => (
                <div
                  key={topic.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                >
                  <span className="sm:col-span-1 font-mono text-xs text-[#193C30] tabular-nums">
                    {topic.index}
                  </span>
                  <div className="sm:col-span-5">
                    <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                      {topic.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#193C30] mt-0.5">
                      {topic.formula}
                    </p>
                  </div>
                  <p className="sm:col-span-6 text-sm leading-relaxed text-[#4A5349]">
                    {topic.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Scientific Conceptual SVG Diagram */}
            <div className="lg:col-span-5 bg-[#102B23] text-[#F3F0E7] border border-[#244B3D] p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#D5B477]">
                <span>Fig. 01 · Lorentz Deflection Geometry</span>
                <span>B ⊥ v</span>
              </div>
              <svg
                viewBox="0 0 360 280"
                className="w-full h-auto bg-[#0A1D17] border border-[#244B3D]"
                role="img"
                aria-label="Conceptual diagram of opposing cyclotron dees, perpendicular magnetic field crosses, and expanding spiral orbit"
              >
                {/* Magnetic field crosses */}
                {[60, 120, 180, 240, 300].map((x) =>
                  [55, 115, 175, 235].map((y) => (
                    <g key={`${x}-${y}`} stroke="rgba(166,181,159,0.28)" strokeWidth="1">
                      <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
                      <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
                    </g>
                  ))
                )}

                {/* Left & Right Dees */}
                <path
                  d="M 170 40 A 100 100 0 0 0 170 240 Z"
                  fill="rgba(25,60,48,0.45)"
                  stroke="#A6B59F"
                  strokeWidth="1.2"
                />
                <path
                  d="M 190 40 A 100 100 0 0 1 190 240 Z"
                  fill="rgba(25,60,48,0.45)"
                  stroke="#A6B59F"
                  strokeWidth="1.2"
                />

                {/* Alternating Gap Potential Arrow */}
                <line
                  x1="180"
                  y1="30"
                  x2="180"
                  y2="250"
                  stroke="#D5B477"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {/* Idealized spiral orbit */}
                <path
                  d="M 180 140
                     A 14 14 0 0 1 180 112
                     A 22 22 0 0 1 180 156
                     A 34 34 0 0 1 180 88
                     A 48 48 0 0 1 180 184
                     A 66 66 0 0 1 180 52
                     A 86 86 0 0 1 258 176"
                  fill="none"
                  stroke="#D5B477"
                  strokeWidth="1.8"
                />
                <circle cx="258" cy="176" r="4" fill="#F3F0E7" />
              </svg>
              <p className="text-xs leading-relaxed text-[#DCD8CB]">
                Alternating electric potential accelerates charge only across the central gap while the perpendicular magnetic field bends each semicircular arc cleanly at constant classical period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION B — FEATURED RESEARCH: EXPLORING THE CYCLOTRON               */}
      {/* ==================================================================== */}
      <section className="bg-[#DCD8CB] text-[#222822] py-18 sm:py-24 border-b border-[#B9B3A1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
              {INNOVATION_CONTENT.cyclotronFeature.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
              {INNOVATION_CONTENT.cyclotronFeature.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#222822]">
              {INNOVATION_CONTENT.cyclotronFeature.description}
            </p>
          </Reveal>

          {/* Explicit Safety & Scientific Honesty Callout */}
          <Reveal className="bg-[#102B23] text-[#F3F0E7] border border-[#244B3D] p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-10 h-10 border border-[#D5B477]/55 flex items-center justify-center text-[#D5B477] shrink-0">
              <ShieldAlert size={18} />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-medium text-[#F3F0E7]">
                {INNOVATION_CONTENT.cyclotronFeature.honestyNoticeTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#DCD8CB]">
                {INNOVATION_CONTENT.cyclotronFeature.honestyNoticeBody}
              </p>
            </div>
          </Reveal>

          {/* 6 Research Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#B9B3A1] border border-[#B9B3A1]">
            {INNOVATION_CONTENT.cyclotronFeature.researchAreas.map((area) => (
              <div key={area.number} className="bg-[#F3F0E7] p-7 space-y-3">
                <p className="font-mono text-xs text-[#193C30] tabular-nums">
                  Area {area.number}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5349]">{area.summary}</p>
              </div>
            ))}
          </div>

          {/* 06 Interactive Cyclotron Simulator */}
          <div className="bg-[#F3F0E7] border border-[#C9C4B4] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#C9C4B4]">
              <div>
                <p className="font-mono text-xs text-[#193C30]">
                  Research Area 06 · Interactive Simulation
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#102B23]">
                  Cyclotron Trajectory & Resonance Model
                </h3>
              </div>
              <span className="font-mono text-xs text-[#4A5349]">
                Adjust Magnetic Field (B) & Dee Voltage
              </span>
            </div>

            <CyclotronSimulator />
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — OTHER SCIENTIFIC & ENGINEERING INTERESTS                 */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#C9C4B4]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {INNOVATION_CONTENT.otherInterests.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                {INNOVATION_CONTENT.otherInterests.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {INNOVATION_CONTENT.otherInterests.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
              {INNOVATION_CONTENT.otherInterests.pillars.map((pillar) => (
                <div key={pillar.index} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <span className="sm:col-span-1 font-mono text-xs text-[#193C30]">
                    {pillar.index}
                  </span>
                  <h3 className="sm:col-span-4 font-serif text-2xl font-medium text-[#102B23]">
                    {pillar.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-[#4A5349]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[4/3] border border-[#C9C4B4] bg-[#DCD8CB] overflow-hidden">
                <ResilientImage
                  src={INNOVATION_CONTENT.otherInterests.editableObservationSlot.src}
                  alt={INNOVATION_CONTENT.otherInterests.editableObservationSlot.title}
                  fallbackTitle={INNOVATION_CONTENT.otherInterests.editableObservationSlot.title}
                  fallbackSubtitle={INNOVATION_CONTENT.otherInterests.editableObservationSlot.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 flex justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/creative-lab')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#193C30] hover:underline"
                >
                  <span>Explore Algorithmic Lab</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
