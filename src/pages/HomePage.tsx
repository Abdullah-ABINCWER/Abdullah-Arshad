import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { PROJECTS } from '../data/projects';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const handleScroll = () => {
      setScrollY(Math.min(window.scrollY, 640));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReduced]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured).slice(0, 2);

  const [interestGame, interestPhysics, interestTech, interestCreative] =
    HOME_CONTENT.interests;

  return (
    <div>
      {/* ==================================================================== */}
      {/* SECTION 1: HERO — CURIOUS BY NATURE. BUILT TO CREATE.                */}
      {/* ==================================================================== */}
      <section className="relative min-h-[94vh] flex flex-col justify-between bg-[#142D25] text-[#F3F0E6] overflow-hidden pt-24 pb-10">
        {/* Atmospheric Visual Composition with gentle controlled parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={
            prefersReduced
              ? undefined
              : { transform: `translate3d(0, ${scrollY * 0.14}px, 0) scale(1.04)` }
          }
        >
          <ResilientImage
            src={BRAND.heroVisual}
            alt={BRAND.heroVisualAlt}
            className="w-full h-full object-cover opacity-48"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#142D25]/82 via-[#142D25]/58 to-[#142D25]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142D25]/92 via-[#142D25]/48 to-transparent" />
        </div>

        {/* Subtle organic contour lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20 animate-subtle-drift"
        >
          <path
            d="M-60 440 C 240 340, 480 510, 780 380 C 1000 285, 1140 350, 1280 270"
            stroke="#C7A559"
            strokeWidth="1"
          />
          <path
            d="M-60 490 C 260 395, 510 550, 810 430 C 1030 340, 1150 400, 1280 325"
            stroke="#A8B6A0"
            strokeWidth="0.85"
          />
        </svg>

        {/* Hero Editorial Typography & Composition */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 my-auto py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-9 space-y-6">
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
                className="text-base sm:text-lg leading-[1.7] text-[#D9D6C9] max-w-2xl"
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F3F0E6] border border-[#A8B6A0]/45 hover:border-[#F3F0E6] hover:bg-[#F3F0E6]/8 transition-colors whitespace-nowrap shrink-0"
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
              className="lg:col-span-3 hidden lg:block border-t border-[#A8B6A0]/30 pt-4 space-y-2 text-xs text-[#A8B6A0]"
            >
              <p className="font-mono text-[#C7A559]">Domains of Inquiry</p>
              <p>Game Systems · Physics</p>
              <p>AI Workflows · Visual Craft</p>
            </motion.div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 flex items-center justify-between text-xs text-[#A8B6A0]">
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

          {/* Distinct asymmetric 3-stage editorial composition */}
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
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 02 — SCIENCE & PHYSICS (Warm Ivory Macro Instrumentation Spread) */}
        <div className="bg-[#F3F0E6] text-[#202520] py-16 sm:py-20 border-b border-[#D9D6C9]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="aspect-16/10 overflow-hidden border border-[#D9D6C9] bg-[#E6E2D5]">
                  <ResilientImage
                    src={interestPhysics.image}
                    alt={interestPhysics.imageAlt}
                    fallbackTitle={interestPhysics.title}
                    className="w-full h-full object-cover"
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
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 4: FEATURED PROJECTS                                         */}
      {/* ==================================================================== */}
      <section className="bg-[#F3F0E6] text-[#202520] py-20 sm:py-24 border-b border-[#D9D6C9]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#D9D6C9]">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-xs text-[#1D4435]">03 · Featured Projects</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
                Selected Creations & Blueprints
              </h2>
            </div>

            <a
              href="#/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4435] hover:text-[#142D25] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse All Projects</span>
              <ArrowRight size={15} />
            </a>
          </Reveal>

          {/* Featured Large Showcase Entries */}
          <div className="mt-10 space-y-10">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="group grid grid-cols-1 lg:grid-cols-12 bg-[#142D25] text-[#F3F0E6] border border-[#264D3F] overflow-hidden">
                  <div
                    className={`lg:col-span-7 aspect-16/10 lg:aspect-auto overflow-hidden bg-[#0E201A] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <ResilientImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fallbackTitle={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    className={`lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8B6A0]">
                        <span className="text-[#C7A559]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3F0E6]">
                        {project.name}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#D9D6C9]">
                        {project.description}
                      </p>

                      <p className="font-mono text-xs text-[#A8B6A0]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#23473B] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7A559] hover:text-[#F3F0E6] transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowRight size={15} />
                      </button>
                      <span className="font-mono text-xs text-[#A8B6A0]">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Compact Secondary Project Rows */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="group h-full flex flex-col justify-between bg-[#E6E2D5] border border-[#D9D6C9] p-7 hover:border-[#1D4435] transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4E574D]">
                      <span className="font-medium text-[#1D4435]">{project.category}</span>
                      <span>{project.status}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#142D25]">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3D453C]">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#D9D6C9] flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#4E574D] truncate">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${project.slug}`)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#142D25] hover:text-[#1D4435] whitespace-nowrap shrink-0"
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
