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
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {INNOVATION_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
              {INNOVATION_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-xl">
              {INNOVATION_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Cyclotron Laboratory Reference',
                  caption: INNOVATION_CONTENT.heroCaption,
                  src: INNOVATION_CONTENT.heroImage,
                  alt: INNOVATION_CONTENT.heroImageAlt,
                })
              }
              className="w-full text-left block group relative border border-[#283542] bg-[#0B1118] overflow-hidden"
            >
              <div className="aspect-[5/4] w-full">
                <ResilientImage
                  src={INNOVATION_CONTENT.heroImage}
                  alt={INNOVATION_CONTENT.heroImageAlt}
                  fallbackTitle="Cyclotron Reference"
                  variant="dark"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923]/95 text-[#F0F2F4] border border-[#283542]">
                <ZoomIn size={13} />
                <span>Inspect Plate</span>
              </span>
            </button>
            <p className="text-xs text-[#A8B1BB]">
              {INNOVATION_CONTENT.heroCaption}
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — PHYSICS INQUIRY & LORENTZ SCHEMATIC                      */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {INNOVATION_CONTENT.physicsSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {INNOVATION_CONTENT.physicsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {INNOVATION_CONTENT.physicsSection.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 divide-y divide-[#283542] border-y border-[#283542]">
              {INNOVATION_CONTENT.physicsSection.topics.map((topic) => (
                <div
                  key={topic.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                >
                  <span className="sm:col-span-1 font-mono text-xs text-[#477DFF] tabular-nums">
                    {topic.index}
                  </span>
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                      {topic.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#72C9E8] mt-0.5">
                      {topic.formula}
                    </p>
                  </div>
                  <p className="sm:col-span-6 text-sm leading-relaxed text-[#A8B1BB]">
                    {topic.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-[#101923] border border-[#283542] p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#72C9E8]">
                <span>Fig. 01 · Lorentz Deflection Geometry</span>
                <span>B ⊥ v</span>
              </div>
              <svg
                viewBox="0 0 360 280"
                className="w-full h-auto bg-[#0B1118] border border-[#283542]"
                role="img"
                aria-label="Conceptual diagram of opposing cyclotron dees, perpendicular magnetic field crosses, and expanding spiral orbit"
              >
                {[60, 120, 180, 240, 300].map((x) =>
                  [55, 115, 175, 235].map((y) => (
                    <g key={`${x}-${y}`} stroke="rgba(168,177,187,0.22)" strokeWidth="1">
                      <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
                      <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
                    </g>
                  ))
                )}

                <path
                  d="M 170 40 A 100 100 0 0 0 170 240 Z"
                  fill="rgba(21,27,34,0.75)"
                  stroke="#72C9E8"
                  strokeWidth="1.2"
                />
                <path
                  d="M 190 40 A 100 100 0 0 1 190 240 Z"
                  fill="rgba(21,27,34,0.75)"
                  stroke="#72C9E8"
                  strokeWidth="1.2"
                />

                <line
                  x1="180"
                  y1="30"
                  x2="180"
                  y2="250"
                  stroke="#477DFF"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />

                <path
                  d="M 180 140
                     A 14 14 0 0 1 180 112
                     A 22 22 0 0 1 180 156
                     A 34 34 0 0 1 180 88
                     A 48 48 0 0 1 180 184
                     A 66 66 0 0 1 180 52
                     A 86 86 0 0 1 258 176"
                  fill="none"
                  stroke="#477DFF"
                  strokeWidth="2"
                />
                <circle cx="258" cy="176" r="4" fill="#F0F2F4" />
              </svg>
              <p className="text-xs leading-relaxed text-[#A8B1BB]">
                Alternating electric potential accelerates charge only across the central gap while the perpendicular magnetic field curves each semicircular arc at constant classical period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION B — CYCLOTRON RESEARCH & INTERACTIVE SIMULATOR               */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {INNOVATION_CONTENT.cyclotronFeature.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {INNOVATION_CONTENT.cyclotronFeature.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB]">
              {INNOVATION_CONTENT.cyclotronFeature.description}
            </p>
          </Reveal>

          <Reveal className="bg-[#151B22] border border-[#E5A94C]/55 p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-10 h-10 border border-[#E5A94C]/65 flex items-center justify-center text-[#E5A94C] shrink-0">
              <ShieldAlert size={18} />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F0F2F4]">
                {INNOVATION_CONTENT.cyclotronFeature.honestyNoticeTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#A8B1BB]">
                {INNOVATION_CONTENT.cyclotronFeature.honestyNoticeBody}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#283542] border border-[#283542]">
            {INNOVATION_CONTENT.cyclotronFeature.researchAreas.map((area) => (
              <div key={area.number} className="bg-[#151B22] p-7 space-y-3">
                <p className="font-mono text-xs text-[#477DFF] tabular-nums">
                  Area {area.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{area.summary}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#151B22] border border-[#283542] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#283542]">
              <div>
                <p className="font-mono text-xs text-[#72C9E8]">
                  Research Area 06 · Live Simulation
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                  Cyclotron Trajectory & Resonance Model
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A8B1BB]">
                Adjust Magnetic Field (B) & Dee Voltage
              </span>
            </div>

            <CyclotronSimulator />
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — BROADER ENGINEERING & MATH INQUIRY                       */}
      {/* ==================================================================== */}
      <section className="bg-[#151B22] py-18 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {INNOVATION_CONTENT.otherInterests.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {INNOVATION_CONTENT.otherInterests.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {INNOVATION_CONTENT.otherInterests.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-[#283542] border-y border-[#283542]">
              {INNOVATION_CONTENT.otherInterests.pillars.map((pillar) => (
                <div key={pillar.index} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <span className="sm:col-span-1 font-mono text-xs text-[#477DFF]">
                    {pillar.index}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-xl font-bold text-[#F0F2F4]">
                    {pillar.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-[#A8B1BB]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[4/3] border border-[#283542] bg-[#0B1118] overflow-hidden">
                <ResilientImage
                  src={INNOVATION_CONTENT.otherInterests.editableObservationSlot.src}
                  alt={INNOVATION_CONTENT.otherInterests.editableObservationSlot.title}
                  fallbackTitle={INNOVATION_CONTENT.otherInterests.editableObservationSlot.title}
                  fallbackSubtitle={INNOVATION_CONTENT.otherInterests.editableObservationSlot.caption}
                  variant="dark"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 flex justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/creative-lab')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
                >
                  <span>Explore Signal & Wave Lab</span>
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
