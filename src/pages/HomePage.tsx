import { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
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
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { DirectionalSwap, ExpandablePanel } from '../components/InteractiveUI';
import { DigitalFieldCanvas, IntroStage } from '../components/DigitalFieldCanvas';

interface HomePageProps {
  onNavigate: (path: string) => void;
  introStage?: IntroStage;
}

export function HomePage({ onNavigate, introStage = 'done' }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [activePillarIdx, setActivePillarIdx] = useState<number | null>(0);
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [hoveredWorkIdx, setHoveredWorkIdx] = useState<number | null>(null);
  const [hoveredDestPath, setHoveredDestPath] = useState<string | null>(null);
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

        {/* Measured readability scrim preserving architectural depth across left sanctuary and right light aperture */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            showHeroCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#070C12]/86 via-[#0C141E]/52 sm:via-[#0C141E]/24 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101923] via-[#101923]/10 to-[#070C12]/24" />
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
              transition={{ duration: 0.3, delay: 0.02, ease: MOTION_TOKENS.ease }}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[#72C9E8]"
            >
              {BRAND.name}
            </motion.p>

            <h1 className="font-display text-[2.25rem] sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.03] tracking-tight text-[#F0F2F4]">
              <MaskedTextReveal
                active={showHeroCopy}
                delay={0.04}
                lines={[
                  { text: HOME_CONTENT.headlineLine1 },
                  { text: HOME_CONTENT.headlineLine2, accent: true },
                ]}
              />
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.32, delay: 0.1, ease: MOTION_TOKENS.ease }}
              className="text-base sm:text-lg leading-[1.7] text-[#C4CCD4] max-w-xl"
            >
              Exploring technology, developing interactive experiences and turning ambitious ideas into reality.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={showHeroCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.34, delay: 0.16, ease: MOTION_TOKENS.ease }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#disciplines"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('disciplines')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={prefersReduced ? undefined : { y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                transition={{ duration: MOTION_TOKENS.duration.press }}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-wide bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{HOME_CONTENT.primaryCta}</span>
                <ArrowDown
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </motion.a>

              <motion.a
                href="#/game-vault"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/game-vault');
                }}
                whileHover={prefersReduced ? undefined : { y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                transition={{ duration: MOTION_TOKENS.duration.press }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F0F2F4] bg-[#151B22]/90 border border-[#354452] shadow-[inset_0_1px_0_rgba(240,242,244,0.06)] hover:border-[#72C9E8] hover:text-[#72C9E8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{HOME_CONTENT.secondaryCta}</span>
                <ArrowRight
                  size={14}
                  className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.a>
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
            className="group inline-flex items-center gap-2.5 py-1 hover:text-[#F0F2F4] transition-colors"
          >
            <ArrowDown size={14} className="animate-scroll-line text-[#477DFF] group-hover:text-[#72C9E8] transition-colors" />
            <span className="link-underline">Scroll to explore</span>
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
              <SectionEyebrow tone="light">
                {HOME_CONTENT.introduction.eyebrow}
              </SectionEyebrow>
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
                const panelId = `home-pillar-panel-${pillar.index}`;
                return (
                  <div key={pillar.index} className="relative">
                    {isOpen && !prefersReduced && (
                      <motion.div
                        layoutId="home-pillar-active"
                        transition={MOTION_TOKENS.spring.indicator}
                        aria-hidden="true"
                        className="absolute inset-0 bg-white surface-archival pointer-events-none"
                      >
                        <span className="absolute inset-x-0 top-0 h-[2px] bg-[#2563EB]" />
                      </motion.div>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setActivePillarIdx((prev) => (prev === idx ? null : idx))
                      }
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={`group interactive-press relative z-10 w-full text-left py-6 px-4 transition-colors duration-200 ${
                        isOpen
                          ? prefersReduced
                            ? 'bg-white border-t-2 border-[#2563EB]'
                            : 'bg-transparent'
                          : 'hover:bg-[#E4E9EF]/85'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                            {pillar.index}
                          </span>
                          <h3
                            className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-transform duration-200 ${
                              isOpen
                                ? 'text-[#101923]'
                                : 'text-[#101923] group-hover:translate-x-0.5'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={{
                            duration: MOTION_TOKENS.duration.ui,
                            ease: MOTION_TOKENS.ease,
                          }}
                          className={`text-sm inline-block transition-colors ${
                            isOpen ? 'text-[#2563EB]' : 'text-[#455261] group-hover:text-[#2563EB]'
                          }`}
                          aria-hidden="true"
                        >
                          →
                        </motion.span>
                      </div>
                    </button>

                    <div className="relative z-10">
                      <ExpandablePanel id={panelId} open={isOpen}>
                        <p className="pb-6 px-4 pl-12 text-sm sm:text-[15px] leading-relaxed text-[#455261]">
                          {pillar.description}
                        </p>
                      </ExpandablePanel>
                    </div>
                  </div>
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
              <SectionEyebrow>
                {HOME_CONTENT.areasOfExploration.eyebrow}
              </SectionEyebrow>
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
                  <li
                    key={point}
                    className="py-2.5 transition-all duration-150 hover:text-[#F0F2F4] hover:pl-1.5"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <motion.button
                type="button"
                onClick={() => onNavigate(areaGames.route)}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#72C9E8] hover:text-[#F0F2F4] transition-colors pt-1"
              >
                <span className="link-underline">{areaGames.routeLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>
            </Reveal>

            <div className="lg:col-span-7">
              <ParallaxLayer offset={10}>
                <motion.button
                  type="button"
                  onClick={() => onNavigate(areaGames.route)}
                  whileTap={prefersReduced ? undefined : { scale: 0.992 }}
                  transition={{ duration: MOTION_TOKENS.duration.press }}
                  className="group relative block w-full text-left border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] surface-architect overflow-hidden transition-colors duration-200"
                >
                  <FrameTicks />
                  <ImageClipReveal variant="aperture">
                    {areaGames.id === 'game-development' ? (
                      <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-mat-recessed flex items-center justify-center px-6 pt-6 pb-14 sm:px-10 sm:pt-8 sm:pb-16">
                        <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-[22%] overflow-hidden shadow-[0_18px_42px_rgba(0,0,0,0.55)] ring-1 ring-[#354452]/70 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <ResilientImage
                            src={areaGames.image}
                            alt={areaGames.imageAlt}
                            fallbackTitle={areaGames.title}
                            variant="dark"
                            fit="contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={areaGames.image}
                          alt={areaGames.imageAlt}
                          fallbackTitle={areaGames.title}
                          variant="dark"
                          className="group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  </ImageClipReveal>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1118]/92 via-[#0B1118]/45 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F0F2F4]">
                    <span className="text-[#72C9E8] transition-colors group-hover:text-[#F0F2F4]">
                      Studio Environment · Tactical FPS
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </motion.button>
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
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(area.route)}
                    whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                    transition={{ duration: MOTION_TOKENS.duration.press }}
                    className="relative block w-full text-left overflow-hidden border border-[#354452] group-hover:border-[#477DFF] bg-[#0B1118] surface-architect transition-colors duration-200"
                  >
                    <FrameTicks />
                    <ImageClipReveal
                      delay={idx * 0.06}
                      variant={idx === 0 ? 'horizontal' : 'aperture'}
                    >
                      {area.id === 'technology-experimentation' ? (
                        <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-mat-recessed flex items-center justify-center px-6 pt-6 pb-14 sm:px-10 sm:pt-8 sm:pb-16">
                          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#0F1722]/90 shadow-[0_16px_38px_rgba(0,0,0,0.5)] ring-1 ring-[#354452]/70 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ResilientImage
                              src={area.image}
                              alt={area.imageAlt}
                              fallbackTitle={area.title}
                              variant="dark"
                              fit="contain"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
                          <ResilientImage
                            src={area.image}
                            alt={area.imageAlt}
                            fallbackTitle={area.title}
                            variant="dark"
                            className="group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                    </ImageClipReveal>
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1118]/92 via-[#0B1118]/45 to-transparent pointer-events-none"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F0F2F4]">
                      <span className="text-[#72C9E8] transition-colors group-hover:text-[#F0F2F4]">
                        {idx === 0
                          ? 'Cyclotron Archive · Electromagnetic Study'
                          : 'Rojo + VS Code · Browser Stage'}
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </motion.button>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs font-medium text-[#72C9E8]">
                      <span className="tabular-nums">{area.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F0F2F4] transition-colors duration-200 group-hover:text-[#72C9E8]">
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
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(area.route)}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors"
                  >
                    <span className="link-underline">{area.routeLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover/btn:translate-x-1"
                    />
                  </motion.button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 04 · Inverted Wide Composition — Creative Lab & VFX */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <motion.button
                type="button"
                onClick={() => onNavigate(areaCreative.route)}
                whileTap={prefersReduced ? undefined : { scale: 0.992 }}
                transition={{ duration: MOTION_TOKENS.duration.press }}
                className="group relative block w-full text-left border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] surface-architect overflow-hidden transition-colors duration-200"
              >
                <FrameTicks />
                <ImageClipReveal variant="pan">
                  <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-black px-6 pt-6 pb-14 sm:px-10 sm:pt-8 sm:pb-16 flex items-center justify-center overflow-hidden">
                    <ResilientImage
                      src={areaCreative.image}
                      alt={areaCreative.imageAlt}
                      fallbackTitle={areaCreative.title}
                      variant="dark"
                      fit="contain"
                      paddingClassName="p-0"
                      className="group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageClipReveal>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1118]/90 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#F0F2F4]">
                  <span className="text-[#72C9E8] transition-colors group-hover:text-[#F0F2F4]">
                    Motion Curves · Vector Studies
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </motion.button>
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
              <motion.button
                type="button"
                onClick={() => onNavigate(areaCreative.route)}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] transition-colors pt-1"
              >
                <span className="link-underline">{areaCreative.routeLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>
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
              <SectionEyebrow>
                {HOME_CONTENT.featuredWork.eyebrow}
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.featuredWork.heading}
              </h2>
            </div>
            <p className="text-sm text-[#A8B1BB] max-w-md leading-relaxed">
              {HOME_CONTENT.featuredWork.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" />

          {/* Clean Horizontal Selector Bar with Hover Rail & Sliding Active Highlight */}
          <div
            role="tablist"
            aria-label="Featured work entries"
            onMouseLeave={() => setHoveredWorkIdx(null)}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#354452] divide-y sm:divide-y-0 sm:divide-x divide-[#354452] bg-[#101923] surface-architect"
          >
            {HOME_CONTENT.featuredWork.entries.map((entry, idx) => {
              const isSelected = idx === activeWorkIdx;
              const isHovered = hoveredWorkIdx === idx && !isSelected;

              return (
                <motion.button
                  key={entry.index}
                  ref={(el) => {
                    workTabRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onMouseEnter={() => setHoveredWorkIdx(idx)}
                  onClick={() => selectWorkTab(idx)}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      e.preventDefault();
                      const next = (idx + 1) % HOME_CONTENT.featuredWork.entries.length;
                      selectWorkTab(next);
                      workTabRefs.current[next]?.focus();
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      e.preventDefault();
                      const prev =
                        (idx - 1 + HOME_CONTENT.featuredWork.entries.length) %
                        HOME_CONTENT.featuredWork.entries.length;
                      selectWorkTab(prev);
                      workTabRefs.current[prev]?.focus();
                    } else if (e.key === 'Home') {
                      e.preventDefault();
                      selectWorkTab(0);
                      workTabRefs.current[0]?.focus();
                    } else if (e.key === 'End') {
                      e.preventDefault();
                      const last = HOME_CONTENT.featuredWork.entries.length - 1;
                      selectWorkTab(last);
                      workTabRefs.current[last]?.focus();
                    }
                  }}
                  className={`relative p-5 text-left transition-colors duration-200 space-y-1.5 ${
                    isSelected ? 'text-[#F0F2F4]' : 'text-[#A8B1BB] hover:text-[#F0F2F4]'
                  }`}
                >
                  {isHovered && !prefersReduced && (
                    <motion.span
                      layoutId="home-work-hover"
                      transition={MOTION_TOKENS.spring.indicator}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#151B22]"
                    />
                  )}
                  {isSelected && (
                    <motion.span
                      layoutId="home-work-active"
                      transition={
                        prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.indicator
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#202B36] border-b-2 border-[#477DFF]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between font-mono text-xs tabular-nums">
                    <span className={isSelected ? 'text-[#72C9E8] font-semibold' : 'text-[#477DFF]'}>
                      {entry.index}
                    </span>
                    <span className="text-[11px] font-sans text-[#A8B1BB]">{entry.category}</span>
                  </div>
                  <p
                    className={`relative z-10 font-display text-base sm:text-lg font-semibold transition-colors ${
                      isSelected ? 'text-[#F0F2F4]' : 'text-[#E1E6EC]'
                    }`}
                  >
                    {entry.title}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Synchronized Full-Width Exhibition Frame */}
          <DirectionalSwap
            itemKey={activeWorkEntry.index}
            direction={workDirection}
            variant="showcase"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#354452] bg-[#0B1118] surface-architect items-stretch">
              <div className="relative lg:col-span-7 overflow-hidden border-b lg:border-b-0 lg:border-r border-[#354452]">
                <FrameTicks />
                <motion.button
                  type="button"
                  onClick={() => onNavigate(activeWorkEntry.route)}
                  whileTap={prefersReduced ? undefined : { scale: 0.994 }}
                  className="block w-full h-full text-left group"
                >
                  {activeWorkEntry.imageKind === 'squircle' ? (
                    <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[360px] lg:h-full bg-mat-recessed flex items-center justify-center p-8 sm:p-10">
                      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.52)] ring-1 ring-[#354452]/70 transition-transform duration-300 group-hover:scale-[1.03]">
                        <ResilientImage
                          src={activeWorkEntry.image}
                          alt={activeWorkEntry.imageAlt}
                          fallbackTitle={activeWorkEntry.title}
                          variant="dark"
                          fit="contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[5/4] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[360px] lg:h-full w-full overflow-hidden">
                      <ResilientImage
                        src={activeWorkEntry.image}
                        alt={activeWorkEntry.imageAlt}
                        fallbackTitle={activeWorkEntry.title}
                        variant="dark"
                        className="group-hover:scale-[1.025]"
                      />
                    </div>
                  )}
                </motion.button>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-[#101923]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#354452]/75">
                    <span className="font-mono text-[11px] text-[#A8B1BB] tabular-nums">
                      Showcase {activeWorkEntry.index} / 0{HOME_CONTENT.featuredWork.entries.length}
                    </span>
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous work showcase"
                        onClick={() =>
                          selectWorkTab(
                            (activeWorkIdx - 1 + HOME_CONTENT.featuredWork.entries.length) %
                              HOME_CONTENT.featuredWork.entries.length
                          )
                        }
                        className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                      >
                        <ArrowLeft size={13} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next work showcase"
                        onClick={() =>
                          selectWorkTab(
                            (activeWorkIdx + 1) % HOME_CONTENT.featuredWork.entries.length
                          )
                        }
                        className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                      >
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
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
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(activeWorkEntry.route)}
                    whileHover={prefersReduced ? undefined : { y: -1 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                    transition={{ duration: MOTION_TOKENS.duration.press }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                  >
                    <span>{activeWorkEntry.cta}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </motion.button>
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
              <SectionEyebrow>
                {HOME_CONTENT.currentDirection.eyebrow}
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_CONTENT.currentDirection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {HOME_CONTENT.currentDirection.summary}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-20" />

          <StaggerGroup className="border-y border-[#354452] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#354452]">
            {HOME_CONTENT.currentDirection.tracks.map((track) => (
              <StaggerItem
                key={track.code}
                className="group relative py-7 px-4 md:px-6 first:md:pl-4 last:md:pr-4 space-y-3 transition-colors duration-200 hover:bg-[#151B22]/80"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#477DFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <p className="text-xs font-semibold text-[#477DFF] group-hover:text-[#72C9E8] transition-colors tabular-nums">
                  {track.code}
                </p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{track.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 05: PLATFORM DIRECTORY                                       */}
      {/* ==================================================================== */}
      <section className="bg-[#0B1118] text-[#F0F2F4] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionEyebrow>
              Platform Index
            </SectionEyebrow>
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
            <div onMouseLeave={() => setHoveredDestPath(null)} className="divide-y divide-[#354452]">
              {HOME_CONTENT.closing.destinations.map((dest) => {
                const isHovered = hoveredDestPath === dest.path;
                return (
                  <motion.button
                    key={dest.path}
                    type="button"
                    onMouseEnter={() => setHoveredDestPath(dest.path)}
                    onClick={() => onNavigate(dest.path)}
                    whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                    className="relative group w-full py-5 px-3 flex items-center justify-between text-left transition-colors"
                  >
                    {isHovered && !prefersReduced && (
                      <motion.span
                        layoutId="home-directory-hover"
                        transition={MOTION_TOKENS.spring.indicator}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#101923]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-baseline gap-4">
                      <span className="text-xs font-semibold text-[#477DFF] tabular-nums transition-colors group-hover:text-[#72C9E8]">
                        {dest.index}
                      </span>
                      <span className="link-underline font-display text-xl sm:text-2xl font-bold text-[#F0F2F4] group-hover:text-[#72C9E8] transition-colors duration-200">
                        {dest.label}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="relative z-10 text-[#477DFF] group-hover:text-[#72C9E8] group-hover:translate-x-1 transition-all duration-200"
                    />
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
