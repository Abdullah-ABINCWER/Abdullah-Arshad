import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { DigitalFieldCanvas, IntroStage } from '../components/DigitalFieldCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedClosingIdx, setSelectedClosingIdx] = useState(0);

  const introActive = introStage !== 'done';
  const showHeroCopy = introStage === 'done' || introStage === 5;

  const [areaGames, areaScience, areaTech, areaCreative] =
    HOME_CONTENT.areasOfExploration.items;
  const activeClosingDest =
    HOME_CONTENT.closing.destinations[selectedClosingIdx] ??
    HOME_CONTENT.closing.destinations[0];

  return (
    <div>
      {/* ==================================================================== */}
      {/* HERO — DIGITAL PARTICLE & GEOMETRIC FIELD                            */}
      {/* ==================================================================== */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#101923] text-[#F0F2F4] overflow-hidden pt-24 pb-10 border-b border-[#283542]">
        <DigitalFieldCanvas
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1118]/92 via-[#101923]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101923] via-transparent to-[#0B1118]/35" />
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
                transition={{ duration: 0.45, delay: 0.12 }}
                className="font-mono text-xs tracking-[0.2em] uppercase text-[#72C9E8]"
              >
                {HOME_CONTENT.eyebrow}
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.02] tracking-tight text-[#F0F2F4]"
              >
                <span className="block">{HOME_CONTENT.headlineLine1}</span>
                <span className="block text-[#72C9E8]">{HOME_CONTENT.headlineLine2}</span>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="text-base sm:text-lg leading-[1.7] text-[#A8B1BB] max-w-xl"
              >
                {HOME_CONTENT.supportingDescription}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-3 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#/roblox"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/roblox');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-wide bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.primaryCta}</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="#disciplines"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('disciplines')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F0F2F4] bg-[#151B22]/90 border border-[#283542] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.secondaryCta}</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.48 }}
              className="lg:col-span-4 hidden lg:block border-t border-[#283542] pt-4 space-y-2 text-xs text-[#A8B1BB] max-w-xs justify-self-end"
            >
              <p className="font-mono text-[#72C9E8] uppercase tracking-wider">
                Platform Architecture
              </p>
              <p>01 Roblox Systems · 02 Science & Cyclotron</p>
              <p>03 The Game Vault · 04 Creative Lab</p>
            </motion.div>
          </div>
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between text-xs text-[#A8B1BB] transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('overview')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 hover:text-[#F0F2F4] transition-colors"
          >
            <ArrowDown size={14} className="animate-scroll-line text-[#477DFF]" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline font-mono text-[11px] text-[#A8B1BB]/85">
            {BRAND.name}
          </span>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 01: PLATFORM OVERVIEW                                        */}
      {/* ==================================================================== */}
      <section
        id="overview"
        className="scroll-mt-20 bg-[#151B22] text-[#F0F2F4] py-20 sm:py-24 border-b border-[#283542]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {HOME_CONTENT.introduction.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#F0F2F4]">
                {HOME_CONTENT.introduction.heading}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#A8B1BB] border-t lg:border-t-0 lg:border-l border-[#283542] pt-5 lg:pt-0 lg:pl-8">
              <p className="text-[#F0F2F4]">{HOME_CONTENT.introduction.lead}</p>
              <p>{HOME_CONTENT.introduction.secondary}</p>
            </div>
          </Reveal>

          <div className="divide-y divide-[#283542] border-y border-[#283542]">
            {HOME_CONTENT.introduction.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.05}>
                <div className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                  <div className="lg:col-span-2 font-mono text-xs text-[#477DFF] tabular-nums">
                    {pillar.index}
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F0F2F4]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 02: DISCIPLINES — 4 VARIED LAYOUT BANDS                      */}
      {/* ==================================================================== */}
      <section id="disciplines" className="scroll-mt-20">
        <div className="bg-[#101923] text-[#F0F2F4] border-b border-[#283542]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                  {HOME_CONTENT.areasOfExploration.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                  {HOME_CONTENT.areasOfExploration.heading}
                </h2>
              </div>
              <p className="text-sm text-[#A8B1BB] max-w-md">
                {HOME_CONTENT.areasOfExploration.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* 01 — ROBLOX & GAME DEVELOPMENT */}
        <div className="bg-[#101923] text-[#F0F2F4] py-16 sm:py-20 border-b border-[#283542]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                  <span>{areaGames.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaGames.subtitle}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {areaGames.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#A8B1BB]">
                  {areaGames.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#283542]">
                  {areaGames.focusPoints.map((point) => (
                    <p key={point} className="text-xs sm:text-sm text-[#C4CCD4] py-1">
                      {point}
                    </p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(areaGames.route)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-2"
                >
                  <span>{areaGames.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-video overflow-hidden border border-[#283542] bg-[#0B1118]">
                  <ResilientImage
                    src={areaGames.image}
                    alt={areaGames.imageAlt}
                    fallbackTitle={areaGames.title}
                    variant="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 02 — INNOVATION & SCIENCE (CRISP LIGHT CONTRAST EXHIBITION BAND) */}
        <div className="bg-[#F0F2F4] text-[#101923] py-16 sm:py-20 border-b border-[#D3D9E0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="aspect-[5/4] overflow-hidden border border-[#C4CCD4] bg-[#E3E7EC]">
                  <ResilientImage
                    src={areaScience.image}
                    alt={areaScience.imageAlt}
                    fallbackTitle={areaScience.title}
                    variant="light"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#477DFF]">
                  <span>{areaScience.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaScience.subtitle}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101923]">
                  {areaScience.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#3B4652]">
                  {areaScience.summary}
                </p>
                <ul className="space-y-2 pt-3 border-t border-[#C4CCD4] text-sm font-medium text-[#101923]">
                  {areaScience.focusPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate(areaScience.route)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#101923] pt-1"
                >
                  <span>{areaScience.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 03 — SYSTEMS & TECHNICAL TOOLING */}
        <div className="bg-[#151B22] text-[#F0F2F4] py-16 sm:py-20 border-b border-[#283542]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                  <span>{areaTech.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaTech.subtitle}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {areaTech.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#A8B1BB]">
                  {areaTech.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(areaTech.route)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] pt-2"
                >
                  <span>{areaTech.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-3 space-y-3 border-t lg:border-t-0 lg:border-l border-[#283542] pt-5 lg:pt-0 lg:pl-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                  Stack & Architecture
                </p>
                <div className="divide-y divide-[#283542]">
                  {areaTech.focusPoints.map((point) => (
                    <p key={point} className="py-2.5 text-sm text-[#C4CCD4]">
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="aspect-video overflow-hidden border border-[#283542] bg-[#0B1118]">
                  <ResilientImage
                    src={areaTech.image}
                    alt={areaTech.imageAlt}
                    fallbackTitle={areaTech.title}
                    variant="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 04 — CREATIVE LAB & VFX */}
        <div className="bg-[#101923] text-[#F0F2F4] py-16 sm:py-20 border-b border-[#283542]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                  <span>{areaCreative.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{areaCreative.subtitle}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {areaCreative.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#A8B1BB]">
                  {areaCreative.summary}
                </p>
                <p className="font-mono text-xs text-[#72C9E8] leading-relaxed pt-3 border-t border-[#283542]">
                  {areaCreative.focusPoints.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(areaCreative.route)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors pt-1"
                >
                  <span>{areaCreative.routeLabel}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-video overflow-hidden border border-[#283542] bg-[#0B1118]">
                  <ResilientImage
                    src={areaCreative.image}
                    alt={areaCreative.imageAlt}
                    fallbackTitle={areaCreative.title}
                    variant="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 03: ACTIVE WORK INDEX                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#151B22] text-[#F0F2F4] py-20 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#283542]">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {HOME_CONTENT.featuredWork.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.featuredWork.heading}
              </h2>
            </div>
            <p className="text-sm text-[#A8B1BB] max-w-md">
              {HOME_CONTENT.featuredWork.intro}
            </p>
          </Reveal>

          <div className="divide-y divide-[#283542] border-b border-[#283542]">
            {HOME_CONTENT.featuredWork.entries.map((entry, idx) => (
              <Reveal key={entry.index} delay={idx * 0.04}>
                <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
                  <div className="lg:col-span-1 font-mono text-xs text-[#477DFF] tabular-nums self-start pt-1">
                    {entry.index}
                  </div>

                  <div className="lg:col-span-4">
                    {entry.imageKind === 'squircle' ? (
                      <div className="aspect-[16/10] bg-[#101923] border border-[#283542] flex items-center justify-center p-6">
                        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[22%] overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-[1.04]">
                          <ResilientImage
                            src={entry.image}
                            alt={entry.imageAlt}
                            fallbackTitle={entry.title}
                            variant="dark"
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[#0B1118] border border-[#283542] overflow-hidden">
                        <ResilientImage
                          src={entry.image}
                          alt={entry.imageAlt}
                          fallbackTitle={entry.imageKind === 'vault' ? 'The Game Vault — /images/image-3.png' : entry.title}
                          fallbackSubtitle={entry.imageKind === 'vault' ? 'Cover slot ready for /images/image-3.png' : undefined}
                          variant="dark"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-3 lg:pl-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A8B1BB]">
                      <span className="font-mono text-[#72C9E8] uppercase tracking-wider">
                        {entry.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.status}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F0F2F4]">
                      {entry.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB] max-w-2xl">
                      {entry.summary}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(entry.route)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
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
      {/* SECTION 04: TRAJECTORY MATRIX                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] text-[#F0F2F4] py-20 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {HOME_CONTENT.currentDirection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.currentDirection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {HOME_CONTENT.currentDirection.summary}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#283542] border border-[#283542]">
            {HOME_CONTENT.currentDirection.tracks.map((track, idx) => (
              <Reveal
                key={track.code}
                delay={idx * 0.04}
                className="bg-[#151B22] p-7 sm:p-9 space-y-3"
              >
                <p className="font-mono text-xs text-[#477DFF]">{track.code}</p>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F4]">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{track.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 05: INTERACTIVE DESTINATION SWITCHER                         */}
      {/* ==================================================================== */}
      <section className="bg-[#0B1118] text-[#F0F2F4] py-22 sm:py-26">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="text-center space-y-5">
            <div className="mx-auto h-[2px] w-16 bg-[#477DFF]" />
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight">
              {HOME_CONTENT.closing.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB] max-w-2xl mx-auto">
              {HOME_CONTENT.closing.copy}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="border border-[#283542] bg-[#151B22] p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#283542]">
              <span className="font-mono text-xs text-[#72C9E8] uppercase tracking-wider">
                Select Destination
              </span>
              <span className="font-mono text-xs text-[#A8B1BB] tabular-nums">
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
                        ? 'bg-[#101923] border-[#477DFF] text-[#F0F2F4]'
                        : 'bg-[#0B1118] border-[#283542] text-[#A8B1BB] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[#72C9E8] tabular-nums">
                      {dest.index}
                    </span>
                    <span className="mt-1 block text-sm font-semibold">{dest.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => onNavigate(activeClosingDest.path)}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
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
