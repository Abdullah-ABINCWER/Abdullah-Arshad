import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { PROJECTS } from '../data/projects';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { IntroStage, ParticleEcosystemCanvas } from '../components/ParticleEcosystemCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [reservedExpanded, setReservedExpanded] = useState(false);

  const introActive = introStage !== 'done';
  const showHeroCopy = introStage === 'done' || introStage === 4;

  const [interestGame, interestPhysics, interestTech, interestCreative] =
    HOME_CONTENT.interests;

  const [entryRoblox, entryInnovation, entryGameHosting, entryReserved] = PROJECTS;

  return (
    <div>
      {/* ==================================================================== */}
      {/* SECTION 1: HERO — LIVING PARTICLE TREE & SYMMETRICAL WING ECOSYSTEM  */}
      {/* ==================================================================== */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#142D25] text-[#F3F0E6] overflow-hidden pt-24 pb-10">
        {/* Single continuous Particle Ecosystem Canvas shared across Intro & Hero */}
        <ParticleEcosystemCanvas
          mode={introActive ? 'intro' : 'hero'}
          introStage={introStage}
          className="absolute inset-0 w-full h-full"
        />

        {/* Controlled Readability Scrims (fade in smoothly as Hero copy appears) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#142D25]/88 via-[#142D25]/48 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#142D25] via-transparent to-[#142D25]/35" />
        </div>

        {/* Hero Editorial Typography & Composition */}
        <div
          className={`relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 my-auto py-12 sm:py-16 transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-mono text-xs tracking-[0.16em] uppercase text-[#C7A559]"
              >
                {HOME_CONTENT.eyebrow}
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-tight text-[#F3F0E6]"
              >
                <span className="block">{HOME_CONTENT.headlineLine1}</span>
                <span className="block text-[#A8B6A0]">{HOME_CONTENT.headlineLine2}</span>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base sm:text-lg leading-[1.7] text-[#E6E2D5] max-w-xl"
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
                  href="#/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.primaryCta}</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="#interests"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('interests')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F3F0E6] bg-[#142D25]/72 border border-[#A8B6A0]/45 hover:border-[#F3F0E6] hover:bg-[#F3F0E6]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HOME_CONTENT.secondaryCta}</span>
                </a>
              </motion.div>
            </div>

            {/* Subtle architectural index column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="lg:col-span-4 hidden lg:block border-t border-[#A8B6A0]/35 pt-4 space-y-2 text-xs text-[#D9D6C9] max-w-xs justify-self-end"
            >
              <p className="font-mono text-[#C7A559]">Domains of Inquiry</p>
              <p>Game Systems · Science & Physics</p>
              <p>Creative Technology · Visual Craft</p>
            </motion.div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div
          className={`relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 flex items-center justify-between text-xs text-[#A8B6A0] transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a
            href="#mindset"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('mindset')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 hover:text-[#F3F0E6] transition-colors"
          >
            <ArrowDown size={14} className="animate-scroll-line text-[#C7A559]" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline font-mono text-[11px] text-[#A8B6A0]/80">
            {BRAND.name}
          </span>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 2: THE MINDSET — EXPLORE · EXPERIMENT · CREATE               */}
      {/* ==================================================================== */}
      <section
        id="mindset"
        className="bg-[#F3F0E6] text-[#202520] py-20 sm:py-28 border-b border-[#D9D6C9]"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs text-[#1D4435]">01 · The Mindset</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.12] tracking-tight text-[#142D25]">
                An iterative cycle between curiosity and functional form.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#4E574D]">
              Every project begins with a question—tested through small prototypes and shaped through visual and technical discipline.
            </p>
          </Reveal>

          <div className="divide-y divide-[#D9D6C9] border-y border-[#D9D6C9]">
            {HOME_CONTENT.mindset.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.07}>
                <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                  <div className="lg:col-span-2 font-mono text-xs text-[#1D4435] tabular-nums">
                    {item.index}
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#142D25]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-6 space-y-2">
                    <p className="text-base sm:text-lg font-medium text-[#202520]">
                      {item.description}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4E574D]">
                      {item.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 3: AREAS OF INTEREST — 4 VISUALLY DISTINCT COMPOSITIONS      */}
      {/* ==================================================================== */}
      <section id="interests" className="bg-[#D9D6C9] text-[#202520]">
        {/* Header Band */}
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-20 pb-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#BDB9A8] pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs text-[#1D4435]">02 · Areas of Interest</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
                Four Lenses, One Creative Identity
              </h2>
            </div>
            <p className="text-sm text-[#4E574D] max-w-sm">
              Connecting interactive worlds, physical laws, emerging tools, and visual storytelling.
            </p>
          </Reveal>
        </div>

        {/* 01 — GAME DEVELOPMENT (Dark Evergreen Split Architecture) */}
        <div className="bg-[#142D25] text-[#F3F0E6] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#C7A559]">
                  <span>{interestGame.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{interestGame.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                  {interestGame.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#D9D6C9]">
                  {interestGame.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#264D3F]">
                  {interestGame.focusPoints.map((point) => (
                    <p key={point} className="text-xs sm:text-sm text-[#A8B6A0] py-1">
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-4/3 overflow-hidden border border-[#2C5849] bg-[#0E201A]">
                  <ResilientImage
                    src={interestGame.image}
                    alt={interestGame.imageAlt}
                    fallbackTitle={interestGame.title}
                    variant="evergreen"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 02 — SCIENCE & PHYSICS (Warm Ivory Editorial Spread w/ Uploaded Cyclotron Photo) */}
        <div className="bg-[#F3F0E6] text-[#202520] py-16 sm:py-20 border-b border-[#D9D6C9]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="aspect-[5/4] overflow-hidden border border-[#D9D6C9] bg-[#E6E2D5]">
                  <ResilientImage
                    src={interestPhysics.image}
                    alt={interestPhysics.imageAlt}
                    fallbackTitle={interestPhysics.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#1D4435]">
                  <span>{interestPhysics.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{interestPhysics.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#142D25]">
                  {interestPhysics.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#3D453C]">
                  {interestPhysics.summary}
                </p>
                <ul className="space-y-2 pt-2 border-t border-[#D9D6C9] text-sm text-[#202520]">
                  {interestPhysics.focusPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('/experiments')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4435] hover:text-[#142D25] hover:underline pt-1"
                >
                  <span>Try the Cyclotron Orbit Simulation</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 03 — TECHNOLOGY (Stone Architectural Ledger & Material Plate) */}
        <div className="bg-[#D9D6C9] text-[#202520] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#1D4435]">
                  <span>{interestTech.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{interestTech.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#142D25]">
                  {interestTech.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#3D453C]">
                  {interestTech.summary}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-[#BDB9A8] pt-5 lg:pt-0 lg:pl-8">
                <p className="font-mono text-xs text-[#1D4435]">Core Explorations</p>
                <div className="divide-y divide-[#BDB9A8]">
                  {interestTech.focusPoints.map((point) => (
                    <p key={point} className="py-2.5 text-sm text-[#202520]">
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="aspect-4/3 overflow-hidden border border-[#BDB9A8] bg-[#C9C5B6]">
                  <ResilientImage
                    src={interestTech.image}
                    alt={interestTech.imageAlt}
                    fallbackTitle={interestTech.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 04 — DIGITAL CREATIVITY (Forest Green Editorial Proof Spread) */}
        <div className="bg-[#1D4435] text-[#F3F0E6] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#C7A559]">
                  <span>{interestCreative.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{interestCreative.subtitle}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                  {interestCreative.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#D9D6C9]">
                  {interestCreative.summary}
                </p>
                <p className="font-mono text-xs text-[#A8B6A0] leading-relaxed pt-2 border-t border-[#2E5D4B]">
                  {interestCreative.focusPoints.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/experiments')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C7A559] hover:text-[#F3F0E6] transition-colors pt-1"
                >
                  <span>Inspect Velocity Curve Timing Lab</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-4/3 overflow-hidden border border-[#2E5D4B] bg-[#142D25]">
                  <ResilientImage
                    src={interestCreative.image}
                    alt={interestCreative.imageAlt}
                    fallbackTitle={interestCreative.title}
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
      {/* SECTION 4: IDEAS, EXPERIMENTS & THINGS I'M BUILDING                  */}
      {/* ==================================================================== */}
      <section className="bg-[#F3F0E6] text-[#202520] py-20 sm:py-28 border-b border-[#D9D6C9]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9D6C9]">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs text-[#1D4435]">
                {HOME_CONTENT.projectsSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#142D25]">
                {HOME_CONTENT.projectsSection.heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#4E574D] max-w-xl">
                {HOME_CONTENT.projectsSection.supportingText}
              </p>
            </div>

            <a
              href="#/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4435] hover:text-[#142D25] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View Full Index</span>
              <ArrowRight size={15} />
            </a>
          </Reveal>

          {/* 01 — ROBLOX DEVELOPMENT */}
          {entryRoblox && (
            <Reveal>
              <article className="group grid grid-cols-1 lg:grid-cols-12 bg-[#142D25] text-[#F3F0E6] border border-[#264D3F] overflow-hidden">
                <div className="lg:col-span-5 bg-[#E6E2D5] flex items-center justify-center p-10 sm:p-14 min-h-[260px]">
                  <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(20,45,37,0.18)] transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ResilientImage
                      src={entryRoblox.coverImage ?? ''}
                      alt={entryRoblox.coverAlt}
                      fallbackTitle={entryRoblox.name}
                      className="w-full h-full object-contain scale-[1.01]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A8B6A0]">
                      <span className="font-mono text-[#C7A559] tabular-nums">
                        {entryRoblox.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entryRoblox.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entryRoblox.status}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F3F0E6]">
                      {entryRoblox.number} — {entryRoblox.name}
                    </h3>

                    <p className="text-[15px] sm:text-base leading-relaxed text-[#D9D6C9] max-w-xl">
                      {entryRoblox.description}
                    </p>

                    <p className="font-mono text-xs text-[#A8B6A0] pt-1">
                      {entryRoblox.focusAreas.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#23473B] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${entryRoblox.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#C7A559] hover:text-[#F3F0E6] transition-colors"
                    >
                      <span>Open Focus Brief</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 02 — INNOVATION (Cyclotron Photograph Editorial Composition) */}
          {entryInnovation && (
            <Reveal delay={0.05}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 border-b border-[#D9D6C9]">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4E574D]">
                    <span className="font-mono text-[#1D4435] tabular-nums">
                      {entryInnovation.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1D4435]">{entryInnovation.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entryInnovation.status}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#142D25]">
                    {entryInnovation.number} — {entryInnovation.name}
                  </h3>

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#3D453C] max-w-xl">
                    {entryInnovation.description}
                  </p>

                  <p className="font-mono text-xs text-[#4E574D]">
                    {entryInnovation.focusAreas.join(' · ')}
                  </p>

                  <div className="pt-4 border-t border-[#D9D6C9] flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${entryInnovation.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4435] hover:text-[#142D25] hover:underline"
                    >
                      <span>Open Focus Brief</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="aspect-[5/4] overflow-hidden border border-[#D9D6C9] bg-[#E6E2D5]">
                    <ResilientImage
                      src={entryInnovation.coverImage ?? ''}
                      alt={entryInnovation.coverAlt}
                      fallbackTitle={entryInnovation.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 03 — GAME HOSTING (/images/image-3.png Ready Composition) */}
          {entryGameHosting && (
            <Reveal delay={0.08}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 bg-[#1D4435] text-[#F3F0E6] border border-[#2C5849] overflow-hidden">
                <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-[#0E201A]">
                  <ResilientImage
                    src={entryGameHosting.coverImage ?? '/images/image-3.png'}
                    alt={entryGameHosting.coverAlt}
                    fallbackTitle={`${entryGameHosting.number} — ${entryGameHosting.name}`}
                    fallbackSubtitle={entryGameHosting.placeholderNote}
                    variant="evergreen"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A8B6A0]">
                      <span className="font-mono text-[#C7A559] tabular-nums">
                        {entryGameHosting.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entryGameHosting.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entryGameHosting.status}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F3F0E6]">
                      {entryGameHosting.number} — {entryGameHosting.name}
                    </h3>

                    <p className="text-[15px] sm:text-base leading-relaxed text-[#D9D6C9] max-w-xl">
                      {entryGameHosting.description}
                    </p>

                    <p className="font-mono text-xs text-[#A8B6A0]">
                      {entryGameHosting.focusAreas.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#2E5D4B] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('/games')}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#C7A559] hover:text-[#F3F0E6] transition-colors"
                    >
                      <span>Preview Game Hosting Space</span>
                      <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${entryGameHosting.slug}`)}
                      className="inline-flex items-center gap-1 text-xs text-[#D9D6C9] hover:text-[#F3F0E6] transition-colors"
                    >
                      <span>Brief</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 04 — RESERVED FOR FUTURE CONTENT */}
          {entryReserved && (
            <Reveal delay={0.1}>
              <article className="bg-[#E6E2D5] border border-[#D9D6C9] p-7 sm:p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2.5 text-xs text-[#4E574D]">
                      <span className="font-mono text-[#1D4435] tabular-nums">
                        {entryReserved.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entryReserved.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entryReserved.status}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#142D25]">
                      {entryReserved.number} — {entryReserved.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#3D453C]">
                      {entryReserved.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-expanded={reservedExpanded}
                    onClick={() => setReservedExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#142D25] border border-[#BDB9A8] bg-[#F3F0E6] hover:border-[#142D25] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                  >
                    <span>{reservedExpanded ? 'Hide Slot Details' : 'Inspect Future Slot'}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        reservedExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {reservedExpanded && (
                  <div className="mt-6 pt-6 border-t border-[#D9D6C9] grid grid-cols-1 md:grid-cols-12 gap-6 text-sm text-[#3D453C]">
                    <div className="md:col-span-7 space-y-2">
                      <p className="font-medium text-[#142D25]">Prepared Entry Structure</p>
                      <p className="leading-relaxed">{entryReserved.overview}</p>
                    </div>
                    <div className="md:col-span-5 space-y-2">
                      <p className="font-medium text-[#142D25]">Expandable Notes</p>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#4E574D]">
                        {entryReserved.notes.map((note, i) => (
                          <li key={i}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          )}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 5: CURRENT EXPLORATIONS                                      */}
      {/* ==================================================================== */}
      <section className="bg-[#D9D6C9] text-[#202520] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#BDB9A8]">
            <div className="lg:col-span-7 space-y-2">
              <p className="font-mono text-xs text-[#1D4435]">04 · Study & Inquiry</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
                {HOME_CONTENT.currentExplorations.heading}
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#4E574D]">
              {HOME_CONTENT.currentExplorations.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#BDB9A8] border border-[#BDB9A8]">
            {HOME_CONTENT.currentExplorations.tracks.map((track, idx) => (
              <Reveal key={track.index} delay={idx * 0.05} className="bg-[#F3F0E6] p-7 sm:p-9 space-y-4">
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="font-mono text-[#1D4435]">
                    {track.index} · {track.category}
                  </span>
                  <span className="text-[#4E574D]">{track.stateLabel}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#142D25]">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3D453C]">
                  {track.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 6: FINAL CTA — THERE'S ALWAYS SOMETHING NEW TO BUILD.        */}
      {/* ==================================================================== */}
      <section className="bg-[#142D25] text-[#F3F0E6] py-24 sm:py-28 border-t border-[#23473B]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-7">
          <Reveal>
            <div className="mx-auto h-px w-20 bg-[#C7A559] mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-[#F3F0E6]">
              {HOME_CONTENT.closing.headline}
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#D9D6C9] max-w-2xl mx-auto">
              {HOME_CONTENT.closing.copy}
            </p>
            <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{HOME_CONTENT.closing.primaryCta}</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center px-7 py-3 text-sm font-medium text-[#F3F0E6] border border-[#A8B6A0]/45 hover:border-[#F3F0E6] transition-colors whitespace-nowrap shrink-0"
              >
                {HOME_CONTENT.closing.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
