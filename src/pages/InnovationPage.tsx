import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ShieldAlert, ZoomIn } from 'lucide-react';
import { INNOVATION_CONTENT } from '../data/innovation';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  Reveal,
} from '../components/MotionPrimitives';
import { CyclotronSimulator } from '../components/InteractiveExperiments';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface InnovationPageProps {
  onNavigate: (path: string) => void;
}

export function InnovationPage({ onNavigate }: InnovationPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(1);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const activeTopic =
    INNOVATION_CONTENT.physicsSection.topics[selectedTopicIdx] ??
    INNOVATION_CONTENT.physicsSection.topics[0];

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO — SCIENTIFIC EXHIBITION & ARCHIVAL PLATE                        */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {INNOVATION_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal lines={[{ text: INNOVATION_CONTENT.title }]} />
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-xl">
              {INNOVATION_CONTENT.subtitle}
            </p>

            <div className="pt-4 border-t border-[#283542] flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#A8B1BB] tabular-nums">
              <span>07 Physics Inquiries</span>
              <span aria-hidden="true">·</span>
              <span>Lorentz Orbit Schematic</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#72C9E8]">Interactive Cyclotron Model</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <button
              type="button"
              data-cursor="interactive"
              data-cursor-label="Inspect"
              onClick={() =>
                setLightbox({
                  title: 'Cyclotron Laboratory Reference',
                  caption: INNOVATION_CONTENT.heroCaption,
                  src: INNOVATION_CONTENT.heroImage,
                  alt: INNOVATION_CONTENT.heroImageAlt,
                })
              }
              className="w-full text-left block group relative border border-[#283542] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors"
            >
              <ImageClipReveal>
                <div className="aspect-[5/4] w-full overflow-hidden">
                  <ResilientImage
                    src={INNOVATION_CONTENT.heroImage}
                    alt={INNOVATION_CONTENT.heroImageAlt}
                    fallbackTitle="Cyclotron Reference"
                    variant="dark"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </ImageClipReveal>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923]/95 text-[#F0F2F4] border border-[#283542] group-hover:border-[#477DFF] transition-colors">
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
      {/* SECTION A — ARCHIVAL MONOGRAPH: PHYSICS & LORENTZ SCHEMATIC          */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-20 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#2563EB]">
                {INNOVATION_CONTENT.physicsSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101923]">
                {INNOVATION_CONTENT.physicsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#3B4652]">
              {INNOVATION_CONTENT.physicsSection.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" tone="light" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 divide-y divide-[#CFD7E2] border-y border-[#CFD7E2]">
              {INNOVATION_CONTENT.physicsSection.topics.map((topic, idx) => {
                const isSelected = idx === selectedTopicIdx;
                return (
                  <button
                    key={topic.index}
                    type="button"
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`w-full text-left py-5 px-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline transition-colors ${
                      isSelected
                        ? 'bg-[#FFFFFF] text-[#101923]'
                        : 'hover:bg-[#E4E9EF] text-[#3B4652]'
                    }`}
                  >
                    <span className="sm:col-span-1 font-mono text-xs text-[#2563EB] tabular-nums">
                      {topic.index}
                    </span>
                    <div className="sm:col-span-5">
                      <h3
                        className={`font-display text-xl font-bold ${
                          isSelected ? 'text-[#2563EB]' : 'text-[#101923]'
                        }`}
                      >
                        {topic.title}
                      </h3>
                      <p className="font-mono text-[11px] text-[#3B4652] mt-0.5 tabular-nums">
                        {topic.formula}
                      </p>
                    </div>
                    <p className="sm:col-span-6 text-sm leading-relaxed text-[#3B4652]">
                      {topic.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Geometric Lorentz Deflection Schematic */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#101923] text-[#F0F2F4] border border-[#283542] p-6 space-y-4">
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
                  stroke={selectedTopicIdx === 1 || selectedTopicIdx === 2 ? '#72C9E8' : '#283542'}
                  strokeWidth="1.3"
                />
                <path
                  d="M 190 40 A 100 100 0 0 1 190 240 Z"
                  fill="rgba(21,27,34,0.75)"
                  stroke={selectedTopicIdx === 1 || selectedTopicIdx === 2 ? '#72C9E8' : '#283542'}
                  strokeWidth="1.3"
                />

                <line
                  x1="180"
                  y1="30"
                  x2="180"
                  y2="250"
                  stroke={selectedTopicIdx === 0 ? '#72C9E8' : '#477DFF'}
                  strokeDasharray="4 4"
                  strokeWidth={selectedTopicIdx === 0 ? '1.8' : '1.2'}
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
                  stroke="rgba(71, 125, 255, 0.25)"
                  strokeWidth="2"
                />

                <motion.path
                  d="M 180 140
                     A 14 14 0 0 1 180 112
                     A 22 22 0 0 1 180 156
                     A 34 34 0 0 1 180 88
                     A 48 48 0 0 1 180 184
                     A 66 66 0 0 1 180 52
                     A 86 86 0 0 1 258 176"
                  fill="none"
                  stroke="#72C9E8"
                  strokeWidth="2.2"
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 1.8, ease: MOTION_TOKENS.ease }}
                />

                <circle cx="180" cy="140" r="3" fill="#477DFF" />
                <circle cx="258" cy="176" r="4" fill="#F0F2F4" />
              </svg>

              <div className="pt-2 border-t border-[#283542] space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#72C9E8]">
                  <span>{activeTopic.title}</span>
                  <span>{activeTopic.formula}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#A8B1BB]">
                  {activeTopic.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION B — CYCLOTRON STUDY & INTERACTIVE SIMULATOR                  */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-20 sm:py-24 border-b border-[#283542]">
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

          {/* Editorial Distinction Banner (Zero border-l-4 stripe) */}
          <Reveal className="border-y border-[#E5A94C]/55 bg-[#151B22] py-6 px-5 sm:px-7 flex flex-col sm:flex-row gap-5 items-start">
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

          {/* Hairline-Divided 6-Area Research Ledger */}
          <div className="border-y border-[#283542] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-x divide-[#283542]">
            {INNOVATION_CONTENT.cyclotronFeature.researchAreas.map((area, idx) => (
              <Reveal key={area.number} delay={idx * 0.04} className="p-6 sm:p-7 space-y-2.5 bg-[#101923]">
                <p className="font-mono text-xs text-[#477DFF] tabular-nums">
                  Area {area.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{area.summary}</p>
              </Reveal>
            ))}
          </div>

          <div className="bg-[#151B22] border border-[#283542] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#283542]">
              <div>
                <p className="font-mono text-xs text-[#72C9E8]">
                  Research Area 06 · Interactive Model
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
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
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

          <AnimatedDivider accentWidth="w-24" />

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
              <div className="border border-[#283542] bg-[#0B1118] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#72C9E8]">
                  <span>Fig. 02 · Low-Voltage Timing Principle</span>
                  <span>DC → Pulsed Phase</span>
                </div>
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto bg-[#101923] border border-[#283542]"
                  role="img"
                  aria-label="Educational low-voltage electromagnetic coil timing schematic showing alternating drive coils around a circular demonstration track"
                >
                  <circle cx="180" cy="110" r="76" fill="none" stroke="rgba(168,177,187,0.22)" strokeWidth="1" />
                  <circle cx="180" cy="110" r="52" fill="none" stroke="#477DFF" strokeWidth="1.4" strokeDasharray="5 4" />
                  {[0, 90, 180, 270].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const x = 180 + Math.cos(rad) * 76;
                    const y = 110 + Math.sin(rad) * 76;
                    return (
                      <g key={deg}>
                        <rect
                          x={x - 10}
                          y={y - 10}
                          width="20"
                          height="20"
                          fill="#151B22"
                          stroke={deg % 180 === 0 ? '#72C9E8' : '#477DFF'}
                          strokeWidth="1.4"
                        />
                        <circle cx={x} cy={y} r="3" fill={deg % 180 === 0 ? '#72C9E8' : '#477DFF'} />
                      </g>
                    );
                  })}
                  <text x="180" y="106" textAnchor="middle" fill="#F0F2F4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    EDUCATIONAL MODEL
                  </text>
                  <text x="180" y="124" textAnchor="middle" fill="#72C9E8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    LOW-VOLTAGE SWITCHING
                  </text>
                </svg>
                <div className="space-y-1 pt-1">
                  <p className="font-display text-lg font-bold text-[#F0F2F4]">
                    {INNOVATION_CONTENT.otherInterests.editableObservationSlot.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#A8B1BB]">
                    {INNOVATION_CONTENT.otherInterests.editableObservationSlot.caption}
                  </p>
                </div>
              </div>
              <div className="pt-2 flex justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/creative-lab')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
                >
                  <span className="link-underline">Explore Signal & Wave Lab</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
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
