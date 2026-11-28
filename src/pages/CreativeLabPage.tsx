import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ZoomIn } from 'lucide-react';
import { CREATIVE_LAB_CONTENT } from '../data/creativeLab';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  ParallaxLayer,
  Reveal,
} from '../components/MotionPrimitives';
import {
  HarmonicPhaseMatrix,
  VectorWaveCanvas,
  VelocityCurveStudy,
} from '../components/InteractiveExperiments';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

export function CreativeLabPage() {
  const prefersReduced = useReducedMotion();
  const [expandedStudyId, setExpandedStudyId] = useState<string | null>(
    CREATIVE_LAB_CONTENT.visualDesign.items[0].id
  );
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {CREATIVE_LAB_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal lines={[{ text: CREATIVE_LAB_CONTENT.title }]} />
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#283542] flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#72C9E8]">
            {CREATIVE_LAB_CONTENT.disciplines.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-5">
                {idx > 0 && <span className="text-[#283542]" aria-hidden="true">/</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 01 — ASYMMETRIC EXPERIMENTAL GALLERY                                */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {CREATIVE_LAB_CONTENT.visualDesign.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.visualDesign.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.visualDesign.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-28" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {CREATIVE_LAB_CONTENT.visualDesign.items.map((item, idx) => {
              const isLead = idx === 0;
              const isStaggered = idx > 0 && idx % 2 === 0;
              const isExpanded = expandedStudyId === item.id;
              return (
                <div
                  key={item.id}
                  className={
                    isLead
                      ? 'lg:col-span-12'
                      : `lg:col-span-6 ${isStaggered ? 'lg:mt-16' : ''}`
                  }
                >
                  <ParallaxLayer offset={isLead ? 10 : idx % 2 === 1 ? 14 : 6}>
                    <article
                      className={`group ${
                        isLead
                          ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#283542]'
                          : 'flex flex-col border-b border-[#283542] pb-8'
                      }`}
                    >
                      <div className={isLead ? 'lg:col-span-7' : ''}>
                        <button
                          type="button"
                          data-cursor="interactive"
                          data-cursor-label="Inspect"
                          onClick={() =>
                            setLightbox({
                              title: item.title,
                              caption: item.editableNote,
                              src: item.image,
                              alt: item.imageAlt,
                            })
                          }
                          className="w-full text-left block relative bg-[#0B1118] border border-[#283542] group-hover:border-[#477DFF] overflow-hidden transition-colors"
                        >
                          <ImageClipReveal delay={idx * 0.06}>
                            <div
                              className={`${
                                isLead ? 'aspect-[16/10]' : 'aspect-[4/3]'
                              } w-full overflow-hidden`}
                            >
                              <ResilientImage
                                src={item.image}
                                alt={item.imageAlt}
                                fallbackTitle={item.title}
                                fallbackSubtitle={item.editableNote}
                                variant="dark"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                            </div>
                          </ImageClipReveal>
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923]/95 border border-[#283542] text-[#F0F2F4] group-hover:border-[#477DFF] transition-colors">
                            <ZoomIn size={13} />
                            <span>Inspect</span>
                          </span>
                        </button>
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
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                          {item.summary}
                        </p>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedStudyId((prev) => (prev === item.id ? null : item.id))
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-1"
                        >
                          <span>{isExpanded ? 'Hide Slot Details' : 'Inspect Slot Details'}</span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: MOTION_TOKENS.ease }}
                              className="overflow-hidden border-t border-[#283542] pt-3 space-y-1 text-xs text-[#A8B1BB]"
                            >
                              <p className="font-mono text-[#72C9E8]">{item.editableNote}</p>
                              <p>
                                Structured so new graphic spreads, typography sheets, or presentation stills append directly inside the data index.
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </article>
                  </ParallaxLayer>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 02 — ARCHIVAL LIGHT CONTRAST: VELOCITY & TIMING CURVES (#EEF1F5)     */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-18 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#2563EB]">
                {CREATIVE_LAB_CONTENT.videoMotion.eyebrow}
              </p>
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
                className="py-7 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2"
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
      <section className="bg-[#151B22] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {CREATIVE_LAB_CONTENT.digitalExperiments.eyebrow}
              </p>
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

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
