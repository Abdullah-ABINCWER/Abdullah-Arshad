import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, ShieldAlert } from 'lucide-react';
import { INNOVATION_CONTENT } from '../data/innovation';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';
import { DirectionalSwap } from '../components/InteractiveUI';
import { CyclotronSimulator } from '../components/InteractiveExperiments';

interface InnovationPageProps {
  onNavigate: (path: string) => void;
}

export function InnovationPage({ onNavigate }: InnovationPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(1);
  const [topicDirection, setTopicDirection] = useState(1);
  const [coilAxisPhase, setCoilAxisPhase] = useState<0 | 90>(0);
  const [autoCoilCycle, setAutoCoilCycle] = useState(false);

  useEffect(() => {
    if (!autoCoilCycle || prefersReduced) return;
    const timer = window.setInterval(() => {
      setCoilAxisPhase((prev) => (prev === 0 ? 90 : 0));
    }, 1250);
    return () => window.clearInterval(timer);
  }, [autoCoilCycle, prefersReduced]);

  const activeTopic =
    INNOVATION_CONTENT.physicsSection.topics[selectedTopicIdx] ??
    INNOVATION_CONTENT.physicsSection.topics[0];

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO — SCIENTIFIC EXHIBITION & ARCHIVAL PLATE                        */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-18 sm:pb-24 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionEyebrow>{INNOVATION_CONTENT.eyebrow}</SectionEyebrow>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
              <MaskedTextReveal lines={[{ text: INNOVATION_CONTENT.title }]} />
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-xl">
              {INNOVATION_CONTENT.subtitle}
            </p>

            <div className="pt-4 border-t border-[#354452] flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#A8B1BB] tabular-nums">
              <span>07 Inquiries</span>
              <span aria-hidden="true" className="text-[#354452]">·</span>
              <span>Lorentz Orbit Schematic</span>
              <span aria-hidden="true" className="text-[#354452]">·</span>
              <span className="text-[#72C9E8]">Interactive Cyclotron Model</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] surface-architect overflow-hidden transition-colors duration-200">
              <ImageClipReveal>
                <ResilientImage
                  src={INNOVATION_CONTENT.heroImage}
                  alt={INNOVATION_CONTENT.heroImageAlt}
                  fallbackTitle="Cyclotron Reference"
                  variant="dark"
                  priority
                  aspectClassName="aspect-[5/4]"
                  className="group-hover:scale-[1.02]"
                />
              </ImageClipReveal>
              <div className="px-4 py-3 border-t border-[#354452] bg-[#0D151F] flex items-baseline justify-between gap-4 text-xs text-[#A8B1BB]">
                <p>{INNOVATION_CONTENT.heroCaption}</p>
                <span className="font-mono text-[11px] text-[#72C9E8] shrink-0">Plate 00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — ARCHIVAL MONOGRAPH & LORENTZ GEOMETRY STAGE (NO SIDEBAR) */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-20 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow tone="light">
                {INNOVATION_CONTENT.physicsSection.eyebrow}
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101923]">
                {INNOVATION_CONTENT.physicsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#3B4652]">
              {INNOVATION_CONTENT.physicsSection.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" tone="light" />

          {/* Unified Horizontal Lorentz Deflection Stage */}
          <div className="bg-[#101923] text-[#F0F2F4] border border-[#354452] surface-architect p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-medium text-[#72C9E8]">
                <span>Fig. 01 · Lorentz Deflection Geometry</span>
                <span>B ⊥ v · Inquiry {activeTopic.index}</span>
              </div>
              <svg
                viewBox="0 0 360 260"
                className="w-full h-auto bg-[#0B1118] border border-[#354452]"
                role="img"
                aria-label="Conceptual diagram of opposing cyclotron dees, perpendicular magnetic field crosses, and expanding spiral orbit"
              >
                {[60, 120, 180, 240, 300].map((x) =>
                  [50, 105, 160, 215].map((y) => (
                    <g
                      key={`${x}-${y}`}
                      stroke={
                        selectedTopicIdx === 2
                          ? 'rgba(114,201,232,0.58)'
                          : 'rgba(168,177,187,0.22)'
                      }
                      strokeWidth={selectedTopicIdx === 2 ? '1.3' : '1'}
                    >
                      <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
                      <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
                    </g>
                  ))
                )}

                {selectedTopicIdx === 6 && (
                  <circle
                    cx="180"
                    cy="130"
                    r="112"
                    fill="none"
                    stroke="rgba(114, 201, 232, 0.45)"
                    strokeDasharray="4 5"
                    strokeWidth="1.2"
                  />
                )}

                <path
                  d="M 170 35 A 95 95 0 0 0 170 225 Z"
                  fill="rgba(21,27,34,0.75)"
                  stroke={selectedTopicIdx === 1 || selectedTopicIdx === 2 ? '#72C9E8' : '#354452'}
                  strokeWidth={selectedTopicIdx === 1 ? '1.8' : '1.3'}
                />
                <path
                  d="M 190 35 A 95 95 0 0 1 190 225 Z"
                  fill="rgba(21,27,34,0.75)"
                  stroke={selectedTopicIdx === 1 || selectedTopicIdx === 2 ? '#72C9E8' : '#354452'}
                  strokeWidth={selectedTopicIdx === 1 ? '1.8' : '1.3'}
                />

                <line
                  x1="180"
                  y1="25"
                  x2="180"
                  y2="235"
                  stroke={selectedTopicIdx === 0 ? '#72C9E8' : '#477DFF'}
                  strokeDasharray="4 4"
                  strokeWidth={selectedTopicIdx === 0 ? '2' : '1.2'}
                />

                {(selectedTopicIdx === 3 || selectedTopicIdx === 5) && (
                  <g>
                    <line
                      x1="180"
                      y1="130"
                      x2="254"
                      y2="164"
                      stroke="#72C9E8"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="224"
                      y="142"
                      fill="#72C9E8"
                      fontSize="10"
                      fontFamily="Manrope, sans-serif"
                      fontWeight="600"
                    >
                      {selectedTopicIdx === 5 ? 'R_ext' : 'r'}
                    </text>
                  </g>
                )}

                {selectedTopicIdx === 4 && (
                  <g stroke="rgba(114,201,232,0.55)" fill="none" strokeDasharray="2 6">
                    <circle cx="180" cy="130" r="32" strokeWidth="1.2" />
                    <circle cx="180" cy="130" r="62" strokeWidth="1.2" />
                  </g>
                )}

                <path
                  d="M 180 130
                     A 13 13 0 0 1 180 104
                     A 21 21 0 0 1 180 146
                     A 32 32 0 0 1 180 82
                     A 45 45 0 0 1 180 172
                     A 62 62 0 0 1 180 48
                     A 82 82 0 0 1 254 164"
                  fill="none"
                  stroke="rgba(71, 125, 255, 0.28)"
                  strokeWidth="2"
                />

                <motion.path
                  d="M 180 130
                     A 13 13 0 0 1 180 104
                     A 21 21 0 0 1 180 146
                     A 32 32 0 0 1 180 82
                     A 45 45 0 0 1 180 172
                     A 62 62 0 0 1 180 48
                     A 82 82 0 0 1 254 164"
                  fill="none"
                  stroke="#72C9E8"
                  strokeWidth={selectedTopicIdx === 3 ? '2.8' : '2.2'}
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 1.6, ease: MOTION_TOKENS.ease }}
                />

                <circle cx="180" cy="130" r="3" fill="#477DFF" />
                <circle cx="254" cy="164" r="4" fill="#F0F2F4" />
                {!prefersReduced && (
                  <circle r="3.4" fill="#72C9E8">
                    <animateMotion
                      dur="4.6s"
                      repeatCount="indefinite"
                      path="M 180 130 A 13 13 0 0 1 180 104 A 21 21 0 0 1 180 146 A 32 32 0 0 1 180 82 A 45 45 0 0 1 180 172 A 62 62 0 0 1 180 48 A 82 82 0 0 1 254 164"
                    />
                  </circle>
                )}
              </svg>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#A8B1BB]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[#72C9E8]">×</span>
                  <span>B-Field Into Plane</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-3 h-[2px] bg-[#72C9E8]" aria-hidden="true" />
                  <span>Expanding Orbit</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-3 border-t border-dashed border-[#477DFF]" aria-hidden="true" />
                  <span>Accelerating Dee Gap</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#354452]/75">
                <span className="text-[11px] font-medium text-[#A8B1BB] tabular-nums">
                  Principle {activeTopic.index} / 0{INNOVATION_CONTENT.physicsSection.topics.length}
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous principle"
                    onClick={() => {
                      const prev =
                        (selectedTopicIdx - 1 + INNOVATION_CONTENT.physicsSection.topics.length) %
                        INNOVATION_CONTENT.physicsSection.topics.length;
                      setTopicDirection(-1);
                      setSelectedTopicIdx(prev);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                  >
                    <ArrowLeft size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next principle"
                    onClick={() => {
                      const next =
                        (selectedTopicIdx + 1) % INNOVATION_CONTENT.physicsSection.topics.length;
                      setTopicDirection(1);
                      setSelectedTopicIdx(next);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              <DirectionalSwap itemKey={activeTopic.index} direction={topicDirection} className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                    Selected Principle · {activeTopic.index}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                    {activeTopic.title}
                  </h3>
                </div>
                <div className="p-3.5 bg-[#0B1118] border border-[#354452] text-sm font-semibold text-[#72C9E8] tabular-nums">
                  {activeTopic.formula}
                </div>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">
                  {activeTopic.detail}
                </p>
              </DirectionalSwap>
            </div>
          </div>

          {/* Balanced Physics Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#CFD7E2]">
            {INNOVATION_CONTENT.physicsSection.topics.map((topic, idx) => {
              const isSelected = idx === selectedTopicIdx;
              const isFinalFullSpan = idx === INNOVATION_CONTENT.physicsSection.topics.length - 1;
              return (
                <button
                  key={topic.index}
                  type="button"
                  onClick={() => {
                    setTopicDirection(idx >= selectedTopicIdx ? 1 : -1);
                    setSelectedTopicIdx(idx);
                  }}
                  className={`group interactive-press relative text-left p-6 border-r border-b border-[#CFD7E2] transition-colors space-y-2 ${
                    isFinalFullSpan ? 'md:col-span-2 lg:col-span-3' : ''
                  } ${
                    isSelected
                      ? 'text-[#101923]'
                      : 'bg-[#EEF1F5] hover:bg-[#E4E9EF] text-[#3B4652]'
                  }`}
                >
                  {isSelected && !prefersReduced && (
                    <motion.span
                      layoutId="innovation-topic-active"
                      transition={MOTION_TOKENS.spring.stiff}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#FFFFFF] surface-archival"
                    >
                      <span className="absolute inset-x-0 top-0 h-[2px] bg-[#2563EB]" />
                    </motion.span>
                  )}
                  {isSelected && prefersReduced && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#FFFFFF] border-t-2 border-[#2563EB]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      {topic.index}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#3B4652] tabular-nums">
                      {topic.formula}
                    </span>
                  </div>
                  <div
                    className={`relative z-10 ${
                      isFinalFullSpan
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-baseline'
                        : 'space-y-2'
                    }`}
                  >
                    <h3
                      className={`font-display text-xl font-bold transition-colors ${
                        isFinalFullSpan ? 'lg:col-span-4' : ''
                      } ${
                        isSelected ? 'text-[#2563EB]' : 'text-[#101923] group-hover:text-[#2563EB]'
                      }`}
                    >
                      {topic.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed text-[#3B4652] ${
                        isFinalFullSpan ? 'lg:col-span-8' : ''
                      }`}
                    >
                      {topic.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION B — CYCLOTRON STUDY & INTERACTIVE SIMULATOR                  */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-20 sm:py-24 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="space-y-4 max-w-3xl">
            <SectionEyebrow>
              {INNOVATION_CONTENT.cyclotronFeature.eyebrow}
            </SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {INNOVATION_CONTENT.cyclotronFeature.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB]">
              {INNOVATION_CONTENT.cyclotronFeature.description}
            </p>
          </Reveal>

          <Reveal className="border-y border-[#E5A94C]/55 bg-[#151B22] surface-architect py-6 px-5 sm:px-7 flex flex-col sm:flex-row gap-5 items-start">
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

          <div className="border-t border-l border-[#354452] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {INNOVATION_CONTENT.cyclotronFeature.researchAreas.map((area, idx) => (
              <Reveal
                key={area.number}
                delay={idx * 0.04}
                className="group relative p-6 sm:p-7 space-y-2.5 bg-[#101923] hover:bg-[#151B22] border-r border-b border-[#354452] transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#477DFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <p className="text-xs font-semibold text-[#477DFF] group-hover:text-[#72C9E8] transition-colors tabular-nums">
                  Area {area.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{area.summary}</p>
              </Reveal>
            ))}
          </div>

          <div className="bg-[#151B22] border border-[#354452] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#354452]">
              <div>
                <p className="text-xs font-medium text-[#72C9E8]">
                  Research Area 06 · Interactive Model
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                  Cyclotron Trajectory & Resonance Model
                </h3>
              </div>
              <span className="text-xs text-[#A8B1BB]">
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
              <SectionEyebrow>
                {INNOVATION_CONTENT.otherInterests.eyebrow}
              </SectionEyebrow>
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
            <div className="lg:col-span-7 divide-y divide-[#354452] border-y border-[#354452]">
              {INNOVATION_CONTENT.otherInterests.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 px-3 grid grid-cols-1 sm:grid-cols-12 gap-3 transition-colors duration-150 hover:bg-[#101923]/75"
                >
                  <span className="sm:col-span-1 text-xs font-semibold text-[#477DFF]">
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
              <div className="border border-[#354452] bg-[#0B1118] surface-architect p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#72C9E8]">
                  <span>Fig. 02 · Low-Voltage Timing Principle</span>
                  <div className="inline-flex items-center gap-1.5">
                    {!prefersReduced && (
                      <button
                        type="button"
                        onClick={() => setAutoCoilCycle((c) => !c)}
                        aria-pressed={autoCoilCycle}
                        className={`interactive-press inline-flex items-center gap-1 px-2 py-1 border text-[11px] font-mono transition-colors ${
                          autoCoilCycle
                            ? 'bg-[#477DFF] border-[#477DFF] text-[#F0F2F4]'
                            : 'bg-[#101923] border-[#354452] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]'
                        }`}
                      >
                        {autoCoilCycle ? <Pause size={10} /> : <Play size={10} />}
                        <span>{autoCoilCycle ? 'Auto' : 'Cycle'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setAutoCoilCycle(false);
                        setCoilAxisPhase((p) => (p === 0 ? 90 : 0));
                      }}
                      className="interactive-press px-2.5 py-1 border border-[#354452] bg-[#101923] text-[11px] font-mono text-[#72C9E8] hover:border-[#477DFF] hover:text-[#F0F2F4] transition-colors"
                    >
                      {coilAxisPhase === 0 ? 'Phase 0°/180° Active' : 'Phase 90°/270° Active'}
                    </button>
                  </div>
                </div>
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto bg-[#101923] border border-[#354452]"
                  role="img"
                  aria-label="Educational low-voltage electromagnetic coil timing schematic showing alternating drive coils around a circular demonstration track"
                >
                  <circle cx="180" cy="110" r="76" fill="none" stroke="rgba(168,177,187,0.22)" strokeWidth="1" />
                  <circle cx="180" cy="110" r="52" fill="none" stroke="#477DFF" strokeWidth="1.4" strokeDasharray="5 4" />
                  <line
                    x1={coilAxisPhase === 0 ? 104 : 180}
                    y1={coilAxisPhase === 0 ? 110 : 34}
                    x2={coilAxisPhase === 0 ? 256 : 180}
                    y2={coilAxisPhase === 0 ? 110 : 186}
                    stroke="rgba(114,201,232,0.32)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {[0, 90, 180, 270].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const x = 180 + Math.cos(rad) * 76;
                    const y = 110 + Math.sin(rad) * 76;
                    const isEnergized =
                      coilAxisPhase === 0 ? deg % 180 === 0 : deg % 180 !== 0;
                    return (
                      <g key={deg}>
                        <rect
                          x={x - 10}
                          y={y - 10}
                          width="20"
                          height="20"
                          fill={isEnergized ? '#202B36' : '#151B22'}
                          stroke={isEnergized ? '#72C9E8' : '#354452'}
                          strokeWidth={isEnergized ? '1.8' : '1.2'}
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r={isEnergized ? '3.5' : '2.5'}
                          fill={isEnergized ? '#72C9E8' : '#477DFF'}
                        />
                      </g>
                    );
                  })}
                  <text x="180" y="106" textAnchor="middle" fill="#F0F2F4" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">
                    EDUCATIONAL MODEL
                  </text>
                  <text x="180" y="124" textAnchor="middle" fill="#72C9E8" fontSize="10" fontFamily="Manrope, sans-serif">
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
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/creative-lab')}
                  className="interactive-press group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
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
    </div>
  );
}
