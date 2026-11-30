import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CREATIVE_LAB_CONTENT } from '../data/creativeLab';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  FrameTicks,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  ParallaxLayer,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';
import { SegmentedTabs, TabOption } from '../components/InteractiveUI';
import {
  HarmonicPhaseMatrix,
  VectorWaveCanvas,
  VelocityCurveStudy,
} from '../components/InteractiveExperiments';

type LabFilter = 'All' | 'Visual Effects' | 'Digital Branding' | 'Typography';

const LAB_FILTER_OPTIONS: TabOption<LabFilter>[] = [
  { id: 'All', label: 'All Studies' },
  { id: 'Visual Effects', label: 'Visual Effects' },
  { id: 'Digital Branding', label: 'Digital Branding' },
  { id: 'Typography', label: 'Typography & Spatial' },
];

export function CreativeLabPage() {
  const prefersReduced = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<LabFilter>('All');

  const visibleStudies = useMemo(() => {
    const items = CREATIVE_LAB_CONTENT.visualDesign.items;
    if (selectedFilter === 'All') return items;
    return items.filter((item) => item.discipline.includes(selectedFilter));
  }, [selectedFilter]);

  const filterTabs = useMemo<TabOption<LabFilter>[]>(
    () =>
      LAB_FILTER_OPTIONS.map((opt) => ({
        ...opt,
        badge: String(
          opt.id === 'All'
            ? CREATIVE_LAB_CONTENT.visualDesign.items.length
            : CREATIVE_LAB_CONTENT.visualDesign.items.filter((item) =>
                item.discipline.includes(opt.id)
              ).length
        ),
      })),
    []
  );

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-18 sm:pb-22 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <SectionEyebrow>{CREATIVE_LAB_CONTENT.eyebrow}</SectionEyebrow>
              <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
                <MaskedTextReveal lines={[{ text: CREATIVE_LAB_CONTENT.title }]} />
              </h1>
              <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-2xl">
                {CREATIVE_LAB_CONTENT.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 hidden sm:flex lg:justify-end">
              <div className="relative w-full max-w-[260px] aspect-[4/3] bg-[#0B1118] border border-[#354452] surface-architect p-4 flex flex-col justify-between">
                <FrameTicks />
                <div className="flex items-center justify-between font-mono text-[10px] text-[#72C9E8]">
                  <span>LAB · SIGNAL STUDY</span>
                  <span>01–03</span>
                </div>
                <svg viewBox="0 0 180 80" className="w-full h-16" aria-hidden="true">
                  <line x1="0" y1="40" x2="180" y2="40" stroke="rgba(53,68,82,0.75)" strokeWidth="1" />
                  <path
                    d="M 8 40 Q 32 8, 56 40 T 104 40 T 152 40 L 172 40"
                    fill="none"
                    stroke="#477DFF"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 8 40 Q 44 70, 80 40 T 152 40 L 172 40"
                    fill="none"
                    stroke="#72C9E8"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                </svg>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A8B1BB]">
                  <a
                    href="#lab-velocity"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('lab-velocity')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="link-underline hover:text-[#72C9E8] transition-colors"
                  >
                    Velocity Curve
                  </a>
                  <a
                    href="#lab-experiments"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('lab-experiments')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="link-underline hover:text-[#72C9E8] transition-colors"
                  >
                    Harmonic Field
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#354452] flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#72C9E8]">
            {CREATIVE_LAB_CONTENT.disciplines.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-5">
                {idx > 0 && <span className="text-[#354452]" aria-hidden="true">/</span>}
                <span className="transition-colors duration-150 hover:text-[#F0F2F4]">{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 01 — ASYMMETRIC EXPERIMENTAL GALLERY                                */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow>{CREATIVE_LAB_CONTENT.visualDesign.eyebrow}</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.visualDesign.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.visualDesign.intro}
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <SegmentedTabs
              options={filterTabs}
              value={selectedFilter}
              onChange={(next) => setSelectedFilter(next)}
              layoutId="creative-lab-filter"
              ariaLabel="Filter visual design studies"
            />
            <span
              aria-live="polite"
              className="font-mono text-xs text-[#A8B1BB] tabular-nums"
            >
              {visibleStudies.length} {visibleStudies.length === 1 ? 'Study' : 'Studies'}
            </span>
          </div>

          <AnimatedDivider accentWidth="w-28" />

          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <AnimatePresence mode="popLayout">
              {visibleStudies.map((item, idx) => {
                const isLead = idx === 0;
                return (
                  <motion.div
                    key={item.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: MOTION_TOKENS.duration.ui,
                      ease: MOTION_TOKENS.ease,
                    }}
                    className={isLead ? 'lg:col-span-12' : 'lg:col-span-6'}
                  >
                    <ParallaxLayer offset={isLead ? 10 : idx % 2 === 1 ? 10 : 6}>
                      <article
                        className={`group ${
                          isLead
                            ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#354452]'
                            : 'flex flex-col border-b border-[#354452] pb-8'
                        }`}
                      >
                        <div className={isLead ? 'lg:col-span-7' : ''}>
                          <div className="surface-architect relative bg-[#0B1118] border border-[#354452] transition-colors duration-200 group-hover:border-[#477DFF] overflow-hidden">
                            <FrameTicks />
                            <ImageClipReveal delay={idx * 0.05}>
                              <div
                                className={`${
                                  item.id === 'vd-branding-system'
                                    ? 'aspect-[1672/941] h-auto bg-[#06090F]'
                                    : isLead
                                      ? 'aspect-[16/10]'
                                      : 'aspect-[4/3]'
                                } w-full overflow-hidden ${
                                  item.id === 'vd-vfx-geometry' ? 'bg-black' : ''
                                }`}
                              >
                                <ResilientImage
                                  src={item.image}
                                  alt={item.imageAlt}
                                  fallbackTitle={item.title}
                                  fallbackSubtitle={item.editableNote}
                                  variant="dark"
                                  className={`w-full h-full ${
                                    item.id === 'vd-vfx-geometry' ||
                                    item.id === 'vd-branding-system'
                                      ? 'object-contain object-center'
                                      : 'object-cover object-center'
                                  } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]`}
                                />
                              </div>
                            </ImageClipReveal>
                          </div>
                        </div>

                        <div
                          className={`${
                            isLead ? 'lg:col-span-5' : 'pt-6'
                          } space-y-4`}
                        >
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#A8B1BB]">
                            <span className="text-[#477DFF]">{item.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.discipline}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#72C9E8]">{item.status}</span>
                          </div>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4] transition-colors duration-200 group-hover:text-[#72C9E8]">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                            {item.summary}
                          </p>
                        </div>
                      </article>
                    </ParallaxLayer>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 02 — ARCHIVAL LIGHT CONTRAST: VELOCITY & TIMING CURVES (#EEF1F5)     */}
      {/* ==================================================================== */}
      <section id="lab-velocity" className="scroll-mt-20 bg-[#EEF1F5] text-[#101923] py-18 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow tone="light">{CREATIVE_LAB_CONTENT.videoMotion.eyebrow}</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101923]">
                {CREATIVE_LAB_CONTENT.videoMotion.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#455261]">
              {CREATIVE_LAB_CONTENT.videoMotion.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" tone="light" />

          <div className="border-y border-[#CFD7E2] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CFD7E2]">
            {CREATIVE_LAB_CONTENT.videoMotion.notes.map((note, idx) => (
              <Reveal
                key={note.index}
                delay={idx * 0.05}
                className="py-7 md:px-7 first:md:pl-4 last:md:pr-4 space-y-2 transition-colors duration-200 hover:bg-white/65"
              >
                <p className="font-mono text-xs text-[#2563EB] tabular-nums">{note.index}</p>
                <h3 className="font-display text-xl font-bold text-[#101923]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#455261]">{note.detail}</p>
              </Reveal>
            ))}
          </div>

          <VelocityCurveStudy />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 03 — INTERACTIVE SIGNAL & HARMONIC STUDIES                           */}
      {/* ==================================================================== */}
      <section id="lab-experiments" className="scroll-mt-20 bg-[#151B22] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow>{CREATIVE_LAB_CONTENT.digitalExperiments.eyebrow}</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.digitalExperiments.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.digitalExperiments.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" />

          <div className="space-y-14">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  A. Vector Wave Interference Canvas
                </h3>
                <span className="font-mono text-xs text-[#72C9E8]">
                  Pointer-reactive multi-channel signal field
                </span>
              </div>
              <VectorWaveCanvas />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  B. Harmonic Phase Interference Matrix
                </h3>
                <span className="font-mono text-xs text-[#72C9E8]">
                  Lissajous frequency-ratio visualizer
                </span>
              </div>
              <HarmonicPhaseMatrix />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
