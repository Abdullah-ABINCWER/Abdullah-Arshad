import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { IntroStage, ParticleEcosystemCanvas } from '../components/ParticleEcosystemCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedClosingIdx, setSelectedClosingIdx] = useState(0);

  const introActive = introStage !== 'done';
  const showHeroCopy = introStage === 'done' || introStage === 4;

  const [areaGames, areaScience, areaTech, areaCreative] =
    HOME_CONTENT.areasOfExploration.items;
  const activeClosingDest =
    HOME_CONTENT.closing.destinations[selectedClosingIdx] ??
    HOME_CONTENT.closing.destinations[0];

  return (
    <div>
      {/* ==================================================================== */}
      {/* HERO — PARTICLE TREE & DELICATE WING ECOSYSTEM                       */}
      {/* ==================================================================== */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#102B23] text-[#F3F0E7] overflow-hidden pt-24 pb-10">
        <ParticleEcosystemCanvas
          mode={introActive ? 'intro' : 'hero'}
          introStage={introStage}
          className="absolute inset-0 w-full h-full"
        />

        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B23]/92 via-[#102B23]/52 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102B23] via-transparent to-[#102B23]/35" />
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-12 sm:py-16 transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-mono text-xs tracking-[0.18em] uppercase text-[#D5B477]"
              >
                {HOME_CONTENT.eyebrow}
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.03] tracking-tight text-[#F3F0E7]"
              >
                <span className="block">{HOME_CONTENT.headlineLine1}</span>
                <span className="block text-[#A6B59F]">{HOME_CONTENT.headlineLine2}</span>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base sm:text-lg leading-[1.7] text-[#DCD8CB] max-w-xl"
              >
                {HOME_CONTENT.supportingDescription}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45 }}
                className="pt-3 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#/roblox"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/roblox');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F3F0E7] text-[#102B23] hover:bg-[#D5B477] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.primaryCta}</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="#explorations"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('explorations')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F3F0E7] bg-[#102B23]/80 border border-[#A6B59F]/45 hover:border-[#F3F0E7] hover:bg-[#F3F0E7]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.secondaryCta}</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="lg:col-span-4 hidden lg:block border-t border-[#A6B59F]/35 pt-4 space-y-2 text-xs text-[#DCD8CB] max-w-xs justify-self-end"
            >
              <p className="font-mono text-[#D5B477] uppercase tracking-wider">
                Platform Index
              </p>
              <p>01 Roblox Systems · 02 Science & Cyclotron</p>
              <p>03 The Game Vault · 04 Creative Lab</p>
            </motion.div>
          </div>
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between text-xs text-[#A6B59F] transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a
            href="#introduction"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('introduction')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 hover:text-[#F3F0E7] transition-colors"
          >
            <ArrowDown size={14} className="animate-scroll-line text-[#D5B477]" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline font-mono text-[11px] text-[#A6B59F]/80">
            {BRAND.name}
          </span>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 01: INTRODUCTION                                             */}
      {/* ==================================================================== */}
      <section
        id="introduction"
        className="scroll-mt-20 bg-[#F3F0E7] text-[#222822] py-20 sm:py-28 border-b border-[#C9C4B4]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {HOME_CONTENT.introduction.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#102B23]">
                {HOME_CONTENT.introduction.heading}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A5349] border-t lg:border-t-0 lg:border-l border-[#C9C4B4] pt-5 lg:pt-0 lg:pl-8">
              <p className="text-[#222822]">{HOME_CONTENT.introduction.lead}</p>
              <p>{HOME_CONTENT.introduction.secondary}</p>
            </div>
          </Reveal>

          <div className="divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
            {HOME_CONTENT.introduction.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.06}>
                <div className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                  <div className="lg:col-span-2 font-mono text-xs text-[#193C30] tabular-nums">
                    {pillar.index}
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 02: AREAS OF EXPLORATION — 4 ARCHITECTURAL ENVIRONMENTS      */}
      {/* ==================================================================== */}
      <section id="explorations" className="scroll-mt-20">
        <div className="bg-[#DCD8CB] text-[#222822]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#B9B3A1] pb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                  {HOME_CONTENT.areasOfExploration.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                  {HOME_CONTENT.areasOfExploration.heading}
                </h2>
              </div>
              <p className="text-sm text-[#4A5349] max-w-md">
                {HOME_CONTENT.areasOfExploration.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* 01 — GAME DEVELOPMENT (#102B23 Split) */}
        <div className="bg-[#102B23] text-[#F3F0E7] py-16 sm:py-22 border-b border-[#244B3D]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#D5B477]">
                  <span>{areaGames.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaGames.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                  {areaGames.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#DCD8CB]">
                  {areaGames.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#244B3D]">
                  {areaGames.focusPoints.map((point) => (
                    <p key={point} className="text-xs sm:text-sm text-[#A6B59F] py-1">
                      {point}
                    </p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(areaGames.route)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D5B477] hover:text-[#F3F0E7] transition-colors pt-2"
                >
                  <span>{areaGames.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-4/3 overflow-hidden border border-[#244B3D] bg-[#0A1D17]">
                  <ResilientImage
                    src={areaGames.image}
                    alt={areaGames.imageAlt}
                    fallbackTitle={areaGames.title}
                    variant="evergreen"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 02 — SCIENCE & INNOVATION (#F3F0E7 Exhibition Plate) */}
        <div className="bg-[#F3F0E7] text-[#222822] py-16 sm:py-22 border-b border-[#C9C4B4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="aspect-[5/4] overflow-hidden border border-[#C9C4B4] bg-[#DCD8CB]">
                  <ResilientImage
                    src={areaScience.image}
                    alt={areaScience.imageAlt}
                    fallbackTitle={areaScience.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#193C30]">
                  <span>{areaScience.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaScience.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                  {areaScience.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#4A5349]">
                  {areaScience.summary}
                </p>
                <ul className="space-y-2 pt-3 border-t border-[#C9C4B4] text-sm text-[#222822]">
                  {areaScience.focusPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate(areaScience.route)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#193C30] hover:text-[#102B23] hover:underline pt-1"
                >
                  <span>{areaScience.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 03 — TECHNOLOGY & EXPERIMENTATION (#DCD8CB Ledger) */}
        <div className="bg-[#DCD8CB] text-[#222822] py-16 sm:py-22 border-b border-[#B9B3A1]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#193C30]">
                  <span>{areaTech.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaTech.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                  {areaTech.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4A5349]">
                  {areaTech.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/roblox')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#193C30] hover:text-[#102B23] hover:underline pt-2"
                >
                  <span>Inspect Studio & Rojo Workflow</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-[#B9B3A1] pt-5 lg:pt-0 lg:pl-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                  Tooling & Methods
                </p>
                <div className="divide-y divide-[#B9B3A1]">
                  {areaTech.focusPoints.map((point) => (
                    <p key={point} className="py-2.5 text-sm text-[#222822]">
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="aspect-4/3 overflow-hidden border border-[#B9B3A1] bg-[#C9C4B4]">
                  <ResilientImage
                    src={areaTech.image}
                    alt={areaTech.imageAlt}
                    fallbackTitle={areaTech.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 04 — DIGITAL CREATIVITY (#193C30 Spread) */}
        <div className="bg-[#193C30] text-[#F3F0E7] py-16 sm:py-22">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#D5B477]">
                  <span>{areaCreative.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaCreative.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                  {areaCreative.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#DCD8CB]">
                  {areaCreative.summary}
                </p>
                <p className="font-mono text-xs text-[#A6B59F] leading-relaxed pt-3 border-t border-[#2A5545]">
                  {areaCreative.focusPoints.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(areaCreative.route)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D5B477] hover:text-[#F3F0E7] transition-colors pt-1"
                >
                  <span>{areaCreative.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-4/3 overflow-hidden border border-[#2A5545] bg-[#102B23]">
                  <ResilientImage
                    src={areaCreative.image}
                    alt={areaCreative.imageAlt}
                    fallbackTitle={areaCreative.title}
                    variant="evergreen"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 03: FEATURED WORK                                            */}
      {/* ==================================================================== */}
      <section className="bg-[#F3F0E7] text-[#222822] py-20 sm:py-28 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C9C4B4]">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {HOME_CONTENT.featuredWork.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {HOME_CONTENT.featuredWork.heading}
              </h2>
            </div>
            <p className="text-sm text-[#4A5349] max-w-md">
              {HOME_CONTENT.featuredWork.intro}
            </p>
          </Reveal>

          <div className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
            {HOME_CONTENT.featuredWork.entries.map((entry, idx) => (
              <Reveal key={entry.index} delay={idx * 0.05}>
                <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
                  <div className="lg:col-span-1 font-mono text-xs text-[#193C30] tabular-nums self-start pt-1">
                    {entry.index}
                  </div>

                  <div className="lg:col-span-4">
                    {entry.imageKind === 'squircle' ? (
                      <div className="aspect-[16/10] bg-[#DCD8CB] border border-[#C9C4B4] flex items-center justify-center p-6">
                        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[22%] overflow-hidden shadow-[0_12px_28px_rgba(16,43,35,0.18)] transition-transform duration-500 group-hover:scale-[1.04]">
                          <ResilientImage
                            src={entry.image}
                            alt={entry.imageAlt}
                            fallbackTitle={entry.title}
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      </div>
                    ) : entry.imageKind === 'vault' ? (
                      <div className="aspect-[16/10] bg-[#102B23] border border-[#244B3D] overflow-hidden">
                        <ResilientImage
                          src={entry.image}
                          alt={entry.imageAlt}
                          fallbackTitle="The Game Vault — /images/image-3.png"
                          fallbackSubtitle="Cover slot ready for /images/image-3.png upload"
                          variant="evergreen"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[#DCD8CB] border border-[#C9C4B4] overflow-hidden">
                        <ResilientImage
                          src={entry.image}
                          alt={entry.imageAlt}
                          fallbackTitle={entry.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-3 lg:pl-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4A5349]">
                      <span className="font-mono text-[#193C30] uppercase tracking-wider">
                        {entry.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.status}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                      {entry.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#4A5349] max-w-2xl">
                      {entry.summary}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(entry.route)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#102B23] hover:text-[#193C30] hover:underline"
                      >
                        <span>{entry.cta}</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 04: CURRENT DIRECTION                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#DCD8CB] text-[#222822] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#B9B3A1]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {HOME_CONTENT.currentDirection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {HOME_CONTENT.currentDirection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {HOME_CONTENT.currentDirection.summary}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#B9B3A1] border border-[#B9B3A1]">
            {HOME_CONTENT.currentDirection.tracks.map((track, idx) => (
              <Reveal
                key={track.code}
                delay={idx * 0.05}
                className="bg-[#F3F0E7] p-7 sm:p-9 space-y-3"
              >
                <p className="font-mono text-xs text-[#193C30]">{track.code}</p>
                <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5349]">{track.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 05: INTERACTIVE CLOSING — ALWAYS SOMETHING NEW TO BUILD      */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] py-24 sm:py-28 border-t border-[#244B3D]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="text-center space-y-6">
            <div className="mx-auto h-px w-20 bg-[#D5B477]" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tight text-[#F3F0E7]">
              {HOME_CONTENT.closing.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#DCD8CB] max-w-2xl mx-auto">
              {HOME_CONTENT.closing.copy}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="border border-[#244B3D] bg-[#0A1D17] p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#244B3D]">
              <span className="font-mono text-xs text-[#D5B477] uppercase tracking-wider">
                Select Next Destination
              </span>
              <span className="font-mono text-xs text-[#A6B59F] tabular-nums">
                {activeClosingDest.index} / {activeClosingDest.label}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {HOME_CONTENT.closing.destinations.map((dest, idx) => {
                const isSelected = idx === selectedClosingIdx;
                return (
                  <button
                    key={dest.path}
                    type="button"
                    onClick={() => setSelectedClosingIdx(idx)}
                    className={`p-3.5 text-left border transition-colors ${
                      isSelected
                        ? 'bg-[#193C30] border-[#D5B477] text-[#F3F0E7]'
                        : 'bg-[#102B23] border-[#244B3D] text-[#A6B59F] hover:border-[#A6B59F] hover:text-[#F3F0E7]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[#D5B477] tabular-nums">
                      {dest.index}
                    </span>
                    <span className="mt-1 block text-sm font-medium">{dest.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => onNavigate(activeClosingDest.path)}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium bg-[#F3F0E7] text-[#102B23] hover:bg-[#D5B477] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open {activeClosingDest.label}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
