import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  ParallaxLayer,
  Reveal,
} from '../components/MotionPrimitives';
import { DirectionalSwap, ExpandablePanel } from '../components/InteractiveUI';
import { DigitalFieldCanvas, IntroStage } from '../components/DigitalFieldCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [workDirection, setWorkDirection] = useState(1);
  const workTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectWorkTab = (idx: number) => {
    setWorkDirection(idx >= activeWorkIdx ? 1 : -1);
    setActiveWorkIdx(idx);
  };

  const introActive = introStage !== 'done';
  const showHeroCopy = introStage === 'done' || introStage === 5;

  const [areaGames, areaScience, areaTech, areaCreative] =
    HOME_CONTENT.areasOfExploration.items;
  const activeWorkEntry =
    HOME_CONTENT.featuredWork.entries[activeWorkIdx] ??
    HOME_CONTENT.featuredWork.entries[0];

  return (
    <div className="bg-[#101923] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO — BALANCED ARCHITECTURAL COMPOSITION                            */}
      {/* ==================================================================== */}
      <section
        id="hero-stage"
        className="relative min-h-[100svh] flex flex-col justify-between bg-[#101923] text-[#F0F2F4] overflow-hidden pt-24 pb-10 border-b border-[#354452]"
      >
        <DigitalFieldCanvas
          mode={introActive ? 'intro' : 'hero'}
          introStage={introStage}
          className="absolute inset-0 w-full h-full"
        />

        {/* Measured readability scrim preserving right-side architectural depth */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1118]/94 via-[#101923]/72 sm:via-[#101923]/52 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101923] via-transparent to-[#0B1118]/30" />
        </div>

        {/* Main Typographic Anchor */}
        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-10 sm:py-16 transition-opacity duration-500 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.4, delay: 0.04, ease: MOTION_TOKENS.ease }}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[#72C9E8]"
            >
              {BRAND.name}
            </motion.p>

            <h1 className="font-display text-[2.25rem] sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.03] tracking-tight text-[#F0F2F4]">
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
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.45, delay: 0.2, ease: MOTION_TOKENS.ease }}
              className="text-base sm:text-lg leading-[1.7] text-[#C4CCD4] max-w-xl"
            >
              Exploring technology, developing interactive experiences and turning ambitious ideas into reality.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.48, delay: 0.3, ease: MOTION_TOKENS.ease }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#disciplines"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('disciplines')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="interactive-press group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-wide bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] whitespace-nowrap shrink-0"
              >
                <span>{HOME_CONTENT.primaryCta}</span>
                <ArrowDown
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#/game-vault"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/game-vault');
                }}
                className="interactive-press group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F0F2F4] bg-[#151B22]/85 border border-[#354452] hover:border-[#72C9E8] hover:text-[#72C9E8] whitespace-nowrap shrink-0"
              >
                <span>{HOME_CONTENT.secondaryCta}</span>
                <ArrowRight
                  size={14}
                  className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          className={`relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between text-xs text-[#A8B1BB] transition-opacity duration-500 ${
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
          <span className="hidden sm:inline text-xs text-[#A8B1BB]">
            {BRAND.tagline}
          </span>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 01: PLATFORM OVERVIEW — LIGHT ARCHIVAL MONOGRAPH             */}
      {/* ==================================================================== */}
      <section
        id="overview"
        className="scroll-mt-20 bg-[#EEF1F5] text-[#101923] py-20 sm:py-28 border-b border-[#CFD7E2]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#2563EB]">
                {HOME_CONTENT.introduction.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-[#101923]">
                {HOME_CONTENT.introduction.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#25313E] pt-2">
                {HOME_CONTENT.introduction.lead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#455261]">
                {HOME_CONTENT.introduction.secondary}
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-6 divide-y divide-[#CFD7E2] border-y border-[#CFD7E2]"
            >
              {HOME_CONTENT.introduction.pillars.map((pillar, idx) => {
                const isOpen = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.index}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    aria-expanded={isOpen}
                    className={`interactive-press w-full text-left py-6 px-4 transition-colors duration-200 ${
                      isOpen ? 'bg-white' : 'hover:bg-[#E4E9EF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                          {pillar.index}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101923]">
                          {pillar.title}
                        </h3>
                      </div>
                      <span
                        className={`text-sm transition-transform duration-200 ${
                          isOpen ? 'text-[#2563EB] rotate-90' : 'text-[#455261]'
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>

                    <ExpandablePanel open={isOpen}>
                      <p className="pt-3 pl-8 text-sm sm:text-[15px] leading-relaxed text-[#455261]">
                        {pillar.description}
                      </p>
                    </ExpandablePanel>
                  </button>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 02: FOUR DOMAINS — EDITORIAL COMPOSITIONS                    */}
      {/* ==================================================================== */}
      <section
        id="disciplines"
        className="scroll-mt-20 bg-[#101923] text-[#F0F2F4] py-20 sm:py-28 border-b border-[#354452]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#72C9E8]">
                {HOME_CONTENT.areasOfExploration.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.areasOfExploration.heading}
              </h2>
            </div>
            <p className="text-sm text-[#A8B1BB] max-w-md leading-relaxed">
              {HOME_CONTENT.areasOfExploration.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-28" />

          {/* 01 · Flagship Wide Exhibition Composition — Roblox & Game Development */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium text-[#72C9E8]">
                <span className="tabular-nums">{areaGames.number}</span>
                <span aria-hidden="true">·</span>
                <span>{areaGames.subtitle}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {areaGames.title}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#A8B1BB]">
                {areaGames.summary}
              </p>
              <ul className="divide-y divide-[#354452] border-y border-[#354452] text-sm text-[#C4CCD4]">
                {areaGames.focusPoints.map((point) => (
                  <li key={point} className="py-2.5">
                    {point}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate(areaGames.route)}
                className="interactive-press group inline-flex items-center gap-2 text-sm font-semibold text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-1"
              >
                <span className="link-underline">{areaGames.routeLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </Reveal>

            <div className="lg:col-span-7">
              <ParallaxLayer offset={10}>
                <button
                  type="button"
                  onClick={() => onNavigate(areaGames.route)}
                  className="interactive-press group relative block w-full text-left border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors"
                >
                  <ImageClipReveal>
                    {areaGames.id === 'game-development' ? (
                      <div className="aspect-[16/10] w-full bg-[#0E151D] flex items-center justify-center p-10">
                        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.48)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <ResilientImage
                            src={areaGames.image}
                            alt={areaGames.imageAlt}
                            fallbackTitle={areaGames.title}
                            variant="dark"
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={areaGames.image}
                          alt={areaGames.imageAlt}
                          fallbackTitle={areaGames.title}
                          variant="dark"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    )}
                  </ImageClipReveal>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1118]/90 via-[#0B1118]/40 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F0F2F4]">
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

          {/* 02 & 03 · Hairline-Divided Split Spread */}
          <div className="border-y border-[#354452] grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-y lg:divide-y-0 divide-[#354452]">
            {[areaScience, areaTech].map((area, idx) => (
              <Reveal
                key={area.id}
                delay={idx * 0.06}
                className="lg:col-span-6 py-8 lg:py-10 lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-7 group"
              >
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(area.route)}
                    className="interactive-press block w-full text-left overflow-hidden border border-[#354452] group-hover:border-[#477DFF] bg-[#0B1118] transition-colors"
                  >
                    <ImageClipReveal delay={idx * 0.06}>
                      {area.id === 'technology-experimentation' ? (
                        <div className="aspect-[16/10] w-full bg-[#0E151D] flex items-center justify-center p-10">
                          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ResilientImage
                              src={area.image}
                              alt={area.imageAlt}
                              fallbackTitle={area.title}
                              variant="dark"
                              className="w-full h-full object-contain scale-[1.01]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] overflow-hidden">
                          <ResilientImage
                            src={area.image}
                            alt={area.imageAlt}
                            fallbackTitle={area.title}
                            variant="dark"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                    </ImageClipReveal>
                  </button>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs font-medium text-[#72C9E8]">
                      <span className="tabular-nums">{area.number}</span>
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

                <div className="space-y-4 pt-4 border-t border-[#354452]/80">
                  <p className="text-xs text-[#C4CCD4] leading-relaxed">
                    {area.focusPoints.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(area.route)}
                    className="interactive-press group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors"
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

          {/* 04 · Inverted Wide Composition — Creative Lab & VFX */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <button
                type="button"
                onClick={() => onNavigate(areaCreative.route)}
                className="interactive-press group relative block w-full text-left border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors"
              >
                <ImageClipReveal>
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ResilientImage
                      src={areaCreative.image}
                      alt={areaCreative.imageAlt}
                      fallbackTitle={areaCreative.title}
                      variant="dark"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageClipReveal>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/85 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F0F2F4]">
                  <span className="text-[#72C9E8]">Motion Curves · Vector Studies</span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            </div>

            <Reveal className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-3 text-xs font-medium text-[#72C9E8]">
                <span className="tabular-nums">{areaCreative.number}</span>
                <span aria-hidden="true">·</span>
                <span>{areaCreative.subtitle}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {areaCreative.title}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#A8B1BB]">
                {areaCreative.summary}
              </p>
              <p className="text-xs text-[#72C9E8] leading-relaxed pt-3 border-t border-[#354452]">
                {areaCreative.focusPoints.join(' · ')}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(areaCreative.route)}
                className="interactive-press group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors pt-1"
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
      {/* SECTION 03: ACTIVE WORK — UNIFIED HORIZONTAL SELECTOR & STAGE        */}
      {/* ==================================================================== */}
      <section
        id="active-work"
        className="scroll-mt-20 bg-[#151B22] text-[#F0F2F4] py-20 sm:py-28 border-b border-[#354452]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#72C9E8]">
                {HOME_CONTENT.featuredWork.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.featuredWork.heading}
              </h2>
            </div>
            <p className="text-sm text-[#A8B1BB] max-w-md leading-relaxed">
              {HOME_CONTENT.featuredWork.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" />

          {/* Clean Horizontal Selector Bar with Sliding Active Highlight */}
          <div
            role="tablist"
            aria-label="Featured work entries"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#354452] divide-y sm:divide-y-0 sm:divide-x divide-[#354452] bg-[#101923]"
          >
            {HOME_CONTENT.featuredWork.entries.map((entry, idx) => {
              const isSelected = idx === activeWorkIdx;
              return (
                <button
                  key={entry.index}
                  ref={(el) => {
                    workTabRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onClick={() => selectWorkTab(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      const next = (idx + 1) % HOME_CONTENT.featuredWork.entries.length;
                      selectWorkTab(next);
                      workTabRefs.current[next]?.focus();
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const prev =
                        (idx - 1 + HOME_CONTENT.featuredWork.entries.length) %
                        HOME_CONTENT.featuredWork.entries.length;
                      selectWorkTab(prev);
                      workTabRefs.current[prev]?.focus();
                    }
                  }}
                  className={`interactive-press relative p-5 text-left transition-colors duration-200 space-y-1.5 ${
                    isSelected ? 'text-[#F0F2F4]' : 'hover:bg-[#151B22] text-[#A8B1BB]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="home-work-active"
                      transition={
                        prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.stiff
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#202B36] border-b-2 border-[#477DFF]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between text-xs tabular-nums">
                    <span className={isSelected ? 'text-[#72C9E8] font-semibold' : 'text-[#477DFF]'}>
                      {entry.index}
                    </span>
                    <span className="text-[11px] text-[#A8B1BB]">{entry.category}</span>
                  </div>
                  <p className="relative z-10 font-display text-base sm:text-lg font-semibold text-[#F0F2F4]">
                    {entry.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Synchronized Full-Width Exhibition Frame */}
          <DirectionalSwap itemKey={activeWorkEntry.index} direction={workDirection}>
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#354452] bg-[#0B1118] items-stretch">
              <div className="lg:col-span-7 overflow-hidden border-b lg:border-b-0 lg:border-r border-[#354452]">
                <button
                  type="button"
                  onClick={() => onNavigate(activeWorkEntry.route)}
                  className="block w-full h-full text-left group"
                >
                  {activeWorkEntry.imageKind === 'squircle' ? (
                    <div className="aspect-[16/10] lg:h-full bg-[#101923] flex items-center justify-center p-10">
                      <div className="w-32 h-32 rounded-[22%] overflow-hidden shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.03]">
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
                    <div className="aspect-[16/10] lg:h-full w-full overflow-hidden">
                      <ResilientImage
                        src={activeWorkEntry.image}
                        alt={activeWorkEntry.imageAlt}
                        fallbackTitle={activeWorkEntry.title}
                        variant="dark"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                </button>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-[#101923]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-semibold text-[#72C9E8]">
                      {activeWorkEntry.category}
                    </span>
                    <span aria-hidden="true" className="text-[#354452]">·</span>
                    <span className="text-[#A8B1BB]">{activeWorkEntry.status}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                    {activeWorkEntry.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                    {activeWorkEntry.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#354452]">
                  <button
                    type="button"
                    onClick={() => onNavigate(activeWorkEntry.route)}
                    className="interactive-press group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] whitespace-nowrap"
                  >
                    <span>{activeWorkEntry.cta}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </div>
          </DirectionalSwap>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 04: TRAJECTORY MATRIX                                        */}
      {/* ==================================================================== */}
      <section
        id="trajectory"
        className="scroll-mt-20 bg-[#101923] text-[#F0F2F4] py-20 sm:py-24 border-b border-[#354452]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#72C9E8]">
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

          <div className="border-y border-[#354452] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#354452]">
            {HOME_CONTENT.currentDirection.tracks.map((track, idx) => (
              <Reveal
                key={track.code}
                delay={idx * 0.04}
                className="py-7 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <p className="text-xs font-semibold text-[#477DFF] tabular-nums">{track.code}</p>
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
      {/* SECTION 05: PLATFORM DIRECTORY                                       */}
      {/* ==================================================================== */}
      <section className="bg-[#0B1118] text-[#F0F2F4] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72C9E8]">
              Platform Index
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              {HOME_CONTENT.closing.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB] max-w-lg">
              {HOME_CONTENT.closing.copy}
            </p>
          </Reveal>

          <Reveal
            delay={0.05}
            className="lg:col-span-5 lg:col-start-8 divide-y divide-[#354452] border-y border-[#354452]"
          >
            {HOME_CONTENT.closing.destinations.map((dest) => (
              <button
                key={dest.path}
                type="button"
                onClick={() => onNavigate(dest.path)}
                className="interactive-press group w-full py-5 px-2 flex items-center justify-between text-left hover:bg-[#101923] transition-colors"
              >
                <span className="inline-flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#477DFF] tabular-nums">
                    {dest.index}
                  </span>
                  <span className="link-underline font-display text-xl sm:text-2xl font-bold text-[#F0F2F4] group-hover:text-[#72C9E8] transition-colors duration-200">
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
