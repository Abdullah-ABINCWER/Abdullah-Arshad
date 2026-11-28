import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MagneticBox,
  MaskedTextReveal,
  MOTION_TOKENS,
  ParallaxLayer,
  Reveal,
} from '../components/MotionPrimitives';
import { DigitalFieldCanvas, IntroStage } from '../components/DigitalFieldCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

const HERO_INDEX_LINKS = [
  { index: '01', label: 'Roblox Systems', path: '/roblox' },
  { index: '02', label: 'Science & Cyclotron', path: '/innovation' },
  { index: '03', label: 'The Game Vault', path: '/game-vault' },
  { index: '04', label: 'Creative Lab', path: '/creative-lab' },
] as const;

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);

  const introActive = introStage !== 'done';
  const showHeroCopy = introStage === 'done' || introStage === 5;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds = ['hero-stage', 'overview', 'disciplines', 'active-work', 'trajectory'];
    const elements = sectionIds
      .map((id, idx) => ({ el: document.getElementById(id), idx }))
      .filter((item): item is { el: HTMLElement; idx: number } => Boolean(item.el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = elements.find((item) => item.el === entry.target);
            if (found) setActiveSection(found.idx);
          }
        }
      },
      { threshold: 0.32 }
    );

    for (const item of elements) observer.observe(item.el);
    return () => observer.disconnect();
  }, []);

  const [areaGames, areaScience, areaTech, areaCreative] =
    HOME_CONTENT.areasOfExploration.items;
  const activeWorkEntry =
    HOME_CONTENT.featuredWork.entries[activeWorkIdx] ??
    HOME_CONTENT.featuredWork.entries[0];

  return (
    <div className="bg-[#101923] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO — ASYMMETRIC SPATIAL STAGE & INTERACTIVE LIGHT ENGINE           */}
      {/* ==================================================================== */}
      <section
        id="hero-stage"
        className="relative min-h-[100svh] flex flex-col justify-between bg-[#101923] text-[#F0F2F4] overflow-hidden pt-24 pb-10 border-b border-[#283542]"
      >
        <DigitalFieldCanvas
          mode={introActive ? 'intro' : 'hero'}
          introStage={introStage}
          activeSection={activeSection}
          className="absolute inset-0 w-full h-full"
        />

        {/* Directional atmospheric scrim preserving luminosity across the right spatial field */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1118]/90 via-[#101923]/48 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101923] via-transparent to-[#0B1118]/35" />
        </div>

        {/* Main Asymmetric Spatial Split */}
        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-8 sm:py-14 transition-opacity duration-500 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                animate={showHeroCopy ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.42, delay: 0.05, ease: MOTION_TOKENS.ease }}
                className="font-mono text-xs tracking-[0.22em] uppercase text-[#72C9E8]"
              >
                {BRAND.name}
              </motion.p>

              <h1 className="font-display text-[2.15rem] sm:text-6xl lg:text-[4.65rem] font-bold leading-[1.03] tracking-tight text-[#F0F2F4]">
                <MaskedTextReveal
                  active={showHeroCopy}
                  delay={0.08}
                  lines={[
                    { text: HOME_CONTENT.headlineLine1 },
                    { text: HOME_CONTENT.headlineLine2, accent: true },
                  ]}
                />
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={
                  showHeroCopy
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.48, delay: 0.22, ease: MOTION_TOKENS.ease }}
                className="text-base sm:text-lg leading-[1.7] text-[#C4CCD4] max-w-xl"
              >
                Exploring technology, developing interactive experiences and turning ambitious ideas into reality.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.52, delay: 0.44, ease: MOTION_TOKENS.ease }}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                <MagneticBox>
                  <a
                    href="#disciplines"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('disciplines')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-wide bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>{HOME_CONTENT.primaryCta}</span>
                    <ArrowDown
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                  </a>
                </MagneticBox>

                <MagneticBox>
                  <a
                    href="#/game-vault"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/game-vault');
                    }}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F0F2F4] bg-[#101923]/65 backdrop-blur-sm border border-[#283542] hover:border-[#72C9E8] hover:text-[#72C9E8] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>{HOME_CONTENT.secondaryCta}</span>
                    <ArrowRight
                      size={14}
                      className="text-[#477DFF] transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </MagneticBox>
              </motion.div>
            </div>

            {/* Open Architectural Coordinate Directory floating over negative space */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.5, ease: MOTION_TOKENS.ease }}
              className="lg:col-span-4 lg:col-start-9 hidden lg:block space-y-2"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#72C9E8] pb-2 border-b border-[#283542]/80">
                <span>Headquarters Index</span>
                <span className="text-[#A8B1BB] tabular-nums">04 Tracks</span>
              </div>
              <div className="divide-y divide-[#283542]/70">
                {HERO_INDEX_LINKS.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="w-full py-3 flex items-center justify-between text-left text-xs text-[#C4CCD4] hover:text-[#F0F2F4] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="font-mono text-[10px] text-[#477DFF] tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-medium tracking-wide group-hover:translate-x-1 transition-transform duration-200">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-[#72C9E8] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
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
          <span className="hidden sm:inline font-mono text-[11px] text-[#A8B1BB]/80 tracking-wider uppercase">
            Scroll & Cursor Reactive
          </span>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 01: CRISP ARCHIVAL CONTRAST MONOGRAPH (#EEF1F5)              */}
      {/* ==================================================================== */}
      <section
        id="overview"
        className="scroll-mt-20 bg-[#EEF1F5] text-[#101923] py-20 sm:py-28 border-b border-[#CFD7E2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs tracking-wider uppercase text-[#2563EB]">
                {HOME_CONTENT.introduction.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-[#101923]">
                {HOME_CONTENT.introduction.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#25313E] pt-2">
                {HOME_CONTENT.introduction.lead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#455261]">
                {HOME_CONTENT.introduction.secondary}
              </p>
            </Reveal>

            {/* Unboxed Interactive 3-Stage Process Ledger (No cloned dark card boxes) */}
            <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 divide-y divide-[#CFD7E2] border-y border-[#CFD7E2]">
              {HOME_CONTENT.introduction.pillars.map((pillar, idx) => {
                const isOpen = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.index}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    aria-expanded={isOpen}
                    className={`w-full text-left py-6 px-4 transition-colors duration-200 ${
                      isOpen ? 'bg-white' : 'hover:bg-[#E4E9EF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#2563EB] tabular-nums">
                          {pillar.index}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101923]">
                          {pillar.title}
                        </h3>
                      </div>
                      <span
                        className={`font-mono text-xs transition-transform duration-200 ${
                          isOpen ? 'text-[#2563EB] rotate-90' : 'text-[#455261]'
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: MOTION_TOKENS.ease }}
                          className="overflow-hidden pt-3 pl-8 text-sm sm:text-[15px] leading-relaxed text-[#455261]"
                        >
                          {pillar.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 02: FOUR DOMAINS — DISTINCT EDITORIAL COMPOSITIONS           */}
      {/* ==================================================================== */}
      <section
        id="disciplines"
        className="scroll-mt-20 bg-[#101923] text-[#F0F2F4] py-20 sm:py-28 border-b border-[#283542]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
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

          <AnimatedDivider accentWidth="w-32" />

          {/* 01 · Flagship Wide Exhibition Composition — Roblox & Game Development */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{areaGames.number}</span>
                <span aria-hidden="true">·</span>
                <span>{areaGames.subtitle}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {areaGames.title}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#A8B1BB]">
                {areaGames.summary}
              </p>
              <ul className="divide-y divide-[#283542] border-y border-[#283542] text-sm text-[#C4CCD4]">
                {areaGames.focusPoints.map((point) => (
                  <li key={point} className="py-2.5">
                    {point}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate(areaGames.route)}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-1"
              >
                <span className="link-underline">{areaGames.routeLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </Reveal>

            <div className="lg:col-span-7">
              <ParallaxLayer offset={14}>
                <button
                  type="button"
                  data-cursor="interactive"
                  data-cursor-label="Open"
                  onClick={() => onNavigate(areaGames.route)}
                  className="group relative block w-full text-left bg-[#0B1118] overflow-hidden"
                >
                  <ImageClipReveal>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ResilientImage
                        src={areaGames.image}
                        alt={areaGames.imageAlt}
                        fallbackTitle={areaGames.title}
                        variant="dark"
                        className="w-full h-full object-contain object-center px-6 pt-6 pb-12 sm:px-10 sm:pt-8 sm:pb-14 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </ImageClipReveal>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-[#0B1118] to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-xs text-[#F0F2F4]">
                    <span className="text-[#72C9E8]">Studio Environment · Tactical FPS</span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </button>
              </ParallaxLayer>
            </div>
          </div>

          {/* 02 & 03 · Hairline-Divided Split Spread (No boxed cards) */}
          <div className="border-y border-[#283542] grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-y lg:divide-y-0 divide-[#283542]">
            {[areaScience, areaTech].map((area, idx) => (
              <Reveal
                key={area.id}
                delay={idx * 0.08}
                className="lg:col-span-6 py-8 lg:py-10 lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-7 group"
              >
                <div className="space-y-6">
                  <button
                    type="button"
                    data-cursor="interactive"
                    data-cursor-label="Inspect"
                    onClick={() => onNavigate(area.route)}
                    className="block w-full text-left overflow-hidden bg-[#0B1118]"
                  >
                    <ImageClipReveal delay={idx * 0.06}>
                      <div className="aspect-[16/10] overflow-hidden">
                        <ResilientImage
                          src={area.image}
                          alt={area.imageAlt}
                          fallbackTitle={area.title}
                          variant="dark"
                          className={
                            area.id === 'technology-experimentation'
                              ? 'w-full h-full object-contain object-center p-8 sm:p-10 lg:p-12 transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                              : 'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                          }
                        />
                      </div>
                    </ImageClipReveal>
                  </button>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                      <span>{area.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F0F2F4]">
                      {area.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#A8B1BB]">
                      {area.summary}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#283542]/80">
                  <p className="font-mono text-[11px] text-[#C4CCD4] leading-relaxed">
                    {area.focusPoints.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(area.route)}
                    className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors"
                  >
                    <span className="link-underline">{area.routeLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 04 · Inverted Cinema Composition — Creative Lab & VFX */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <button
                type="button"
                data-cursor="interactive"
                data-cursor-label="Enter"
                onClick={() => onNavigate(areaCreative.route)}
                className="group relative block w-full text-left bg-[#0B1118] overflow-hidden"
              >
                <ImageClipReveal>
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ResilientImage
                      src={areaCreative.image}
                      alt={areaCreative.imageAlt}
                      fallbackTitle={areaCreative.title}
                      variant="dark"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </ImageClipReveal>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/75 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-xs text-[#F0F2F4]">
                  <span className="text-[#72C9E8]">Motion Curves · Vector Studies</span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            </div>

            <Reveal className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{areaCreative.number}</span>
                <span aria-hidden="true">·</span>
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
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors pt-1"
              >
                <span className="link-underline">{areaCreative.routeLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 03: INTERACTIVE EXHIBITION DECK (INDEX + STICKY PREVIEW)     */}
      {/* ==================================================================== */}
      <section
        id="active-work"
        className="scroll-mt-20 bg-[#151B22] text-[#F0F2F4] py-20 sm:py-28 border-b border-[#283542]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

          <AnimatedDivider accentWidth="w-28" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Interactive Index Rows (Click/Hover selects, button opens destination) */}
            <div className="lg:col-span-6 divide-y divide-[#283542] border-y border-[#283542]">
              {HOME_CONTENT.featuredWork.entries.map((entry, idx) => {
                const isSelected = idx === activeWorkIdx;
                return (
                  <div
                    key={entry.index}
                    onMouseEnter={() => setActiveWorkIdx(idx)}
                    className={`py-6 px-3 transition-colors duration-200 ${
                      isSelected ? 'bg-[#101923]' : 'hover:bg-[#101923]/55'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveWorkIdx(idx)}
                        className="text-left flex-1 space-y-2"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                          <span className="text-[#477DFF] tabular-nums">{entry.index}</span>
                          <span aria-hidden="true" className="text-[#283542]">·</span>
                          <span className="text-[#72C9E8] uppercase tracking-wider">
                            {entry.category}
                          </span>
                          <span aria-hidden="true" className="text-[#283542]">·</span>
                          <span className="text-[#A8B1BB]">{entry.status}</span>
                        </div>
                        <h3
                          className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                            isSelected ? 'text-[#72C9E8]' : 'text-[#F0F2F4]'
                          }`}
                        >
                          {entry.title}
                        </h3>
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate(entry.route)}
                        aria-label={`Open ${entry.title}`}
                        className="mt-1 inline-flex items-center justify-center w-10 h-10 border border-[#283542] text-[#72C9E8] hover:border-[#477DFF] hover:bg-[#477DFF] hover:text-[#F0F2F4] transition-colors shrink-0"
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </div>

                    {/* Mobile / Tablet inline expansion (never relies on hover) */}
                    {isSelected && (
                      <div className="mt-4 space-y-4 lg:hidden">
                        <p className="text-sm leading-relaxed text-[#A8B1BB]">
                          {entry.summary}
                        </p>
                        <button
                          type="button"
                          onClick={() => onNavigate(entry.route)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#72C9E8]"
                        >
                          <span className="link-underline">{entry.cta}</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right: Desktop Sticky Animated Exhibition Preview Frame */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkEntry.index}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: MOTION_TOKENS.ease }}
                  className="bg-[#0B1118] border border-[#283542] overflow-hidden"
                >
                  <button
                    type="button"
                    data-cursor="interactive"
                    data-cursor-label="Open"
                    onClick={() => onNavigate(activeWorkEntry.route)}
                    className="block w-full text-left group"
                  >
                    {activeWorkEntry.imageKind === 'squircle' ? (
                      <div className="aspect-[16/10] bg-[#101923] flex items-center justify-center p-8">
                        <div className="w-32 h-32 rounded-[22%] overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.04]">
                          <ResilientImage
                            src={activeWorkEntry.image}
                            alt={activeWorkEntry.imageAlt}
                            fallbackTitle={activeWorkEntry.title}
                            variant="dark"
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={activeWorkEntry.image}
                          alt={activeWorkEntry.imageAlt}
                          fallbackTitle={activeWorkEntry.title}
                          variant="dark"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  </button>

                  <div className="p-7 border-t border-[#283542] space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs text-[#72C9E8]">
                      <span>{activeWorkEntry.category}</span>
                      <span className="text-[#A8B1BB]">{activeWorkEntry.status}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#A8B1BB]">
                      {activeWorkEntry.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(activeWorkEntry.route)}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors"
                    >
                      <span className="link-underline">{activeWorkEntry.cta}</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 04: TRAJECTORY RAIL (NO REPEATED BOX CLONES)                 */}
      {/* ==================================================================== */}
      <section
        id="trajectory"
        className="scroll-mt-20 bg-[#101923] text-[#F0F2F4] py-20 sm:py-24 border-b border-[#283542]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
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

          <AnimatedDivider accentWidth="w-20" />

          <div className="border-y border-[#283542] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#283542]">
            {HOME_CONTENT.currentDirection.tracks.map((track, idx) => (
              <Reveal
                key={track.code}
                delay={idx * 0.05}
                className="py-7 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <p className="font-mono text-xs text-[#477DFF]">{track.code}</p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{track.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 05: ASYMMETRIC PLATFORM DIRECTORY                            */}
      {/* ==================================================================== */}
      <section className="bg-[#0B1118] text-[#F0F2F4] py-20 sm:py-26">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#72C9E8]">
              Platform Index
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              {HOME_CONTENT.closing.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB] max-w-lg">
              {HOME_CONTENT.closing.copy}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5 lg:col-start-8 divide-y divide-[#283542] border-y border-[#283542]">
            {HOME_CONTENT.closing.destinations.map((dest) => (
              <button
                key={dest.path}
                type="button"
                onClick={() => onNavigate(dest.path)}
                className="group w-full py-5 px-2 flex items-center justify-between text-left hover:bg-[#101923] transition-colors"
              >
                <span className="inline-flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#477DFF] tabular-nums">
                    {dest.index}
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#F0F2F4] group-hover:text-[#72C9E8] group-hover:translate-x-1 transition-all duration-200">
                    {dest.label}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  className="text-[#477DFF] group-hover:text-[#72C9E8] group-hover:translate-x-1 transition-all duration-200"
                />
              </button>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
