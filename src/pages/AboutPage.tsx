import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  FrameTicks,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';
import { DirectionalSwap, SegmentedTabs, TabOption } from '../components/InteractiveUI';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [chapterDirection, setChapterDirection] = useState(1);
  const [latticeRotated, setLatticeRotated] = useState(false);

  const chapterTabs = useMemo<TabOption<string>[]>(
    () => [
      { id: 'ALL', label: 'All Chapters', badge: `0${ABOUT_CONTENT.chapters.length}` },
      ...ABOUT_CONTENT.chapters.map((c) => ({
        id: c.index,
        label: c.label,
        badge: c.index,
      })),
    ],
    []
  );

  const visibleChapters = useMemo(() => {
    if (selectedChapter === 'ALL') return ABOUT_CONTENT.chapters;
    return ABOUT_CONTENT.chapters.filter((c) => c.index === selectedChapter);
  }, [selectedChapter]);

  const handleChapterChange = (next: string) => {
    const order = chapterTabs.map((t) => t.id);
    setChapterDirection(order.indexOf(next) >= order.indexOf(selectedChapter) ? 1 : -1);
    setSelectedChapter(next);
  };

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-18 sm:pb-24 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionEyebrow>{ABOUT_CONTENT.eyebrow}</SectionEyebrow>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal lines={[{ text: ABOUT_CONTENT.headline }]} />
            </h1>
            <blockquote className="pt-4 border-t border-[#354452] text-lg sm:text-2xl leading-relaxed text-[#A8B1BB]">
              “{ABOUT_CONTENT.quote}”
            </blockquote>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="relative group surface-architect aspect-[16/10] border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors duration-200">
              <FrameTicks />
              <ImageClipReveal variant="aperture">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={ABOUT_CONTENT.studioVisual}
                    alt={ABOUT_CONTENT.studioVisualAlt}
                    fallbackTitle={BRAND.name}
                    variant="dark"
                    loading="eager"
                    className="w-full h-full object-cover object-[50%_44%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                </div>
              </ImageClipReveal>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#A8B1BB]">
              <span>Sunrise Coastal Horizon</span>
              <span className="text-[#72C9E8]">Abdullah Arshad</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* PERSONAL IDENTITY CHAPTERS — ARCHIVAL LIGHT RHYTHM (#EEF1F5)         */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-18 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <SegmentedTabs
              options={chapterTabs}
              value={selectedChapter}
              onChange={handleChapterChange}
              layoutId="about-chapter-filter"
              ariaLabel="Filter identity chapters"
              tone="light"
            />
            <span
              aria-live="polite"
              className="font-mono text-xs text-[#455261] tabular-nums"
            >
              {visibleChapters.length} {visibleChapters.length === 1 ? 'Chapter' : 'Chapters'}
            </span>
          </div>

          <DirectionalSwap itemKey={selectedChapter} direction={chapterDirection} variant="ledger">
            <div className="divide-y divide-[#CFD7E2] border-y border-[#CFD7E2]">
              {visibleChapters.map((chapter) => (
                <article
                  key={chapter.index}
                  className="py-10 px-4 sm:-mx-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline transition-colors duration-200 hover:bg-white/65"
                >
                  <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs text-[#2563EB]">
                    <span className="tabular-nums">{chapter.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{chapter.label}</span>
                  </div>

                  <div className="lg:col-span-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101923]">
                      {chapter.title}
                    </h2>
                  </div>

                  <p className="lg:col-span-6 text-base leading-[1.75] text-[#455261] max-w-2xl">
                    {chapter.body}
                  </p>
                </article>
              ))}
            </div>
          </DirectionalSwap>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* AA GEOMETRIC MONOGRAM & WORKING PRINCIPLES                           */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                onClick={() => setLatticeRotated((prev) => !prev)}
                aria-pressed={latticeRotated}
                className={`interactive-press group surface-architect w-full text-left aspect-square max-w-md border bg-[#0B1118] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
                  latticeRotated
                    ? 'border-[#477DFF]'
                    : 'border-[#354452] hover:border-[#477DFF]/90'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#72C9E8]">
                  <span>{BRAND.name}</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={latticeRotated ? 'rotated' : 'resting'}
                      initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: 4 }}
                      transition={{ duration: MOTION_TOKENS.duration.micro }}
                      className="tabular-nums"
                    >
                      {latticeRotated ? 'AXIS · 30°' : 'AA · 01'}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="relative flex items-center justify-center py-6">
                  <svg
                    viewBox="0 0 240 240"
                    className="w-52 h-52 sm:w-60 sm:h-60"
                    role="img"
                    aria-label="Abdullah Arshad geometric monogram and kinetic vector lattice mark"
                  >
                    <circle
                      cx="120"
                      cy="120"
                      r="102"
                      fill="none"
                      stroke="rgba(53,68,82,0.9)"
                      strokeWidth="1"
                    />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const x1 = 120 + Math.cos(rad) * 98;
                      const y1 = 120 + Math.sin(rad) * 98;
                      const x2 = 120 + Math.cos(rad) * 105;
                      const y2 = 120 + Math.sin(rad) * 105;
                      return (
                        <line
                          key={deg}
                          x1={x1.toFixed(1)}
                          y1={y1.toFixed(1)}
                          x2={x2.toFixed(1)}
                          y2={y2.toFixed(1)}
                          stroke={latticeRotated ? '#72C9E8' : 'rgba(114,201,232,0.38)'}
                          strokeWidth="1"
                        />
                      );
                    })}
                    <motion.circle
                      cx="120"
                      cy="120"
                      r="80"
                      fill="none"
                      stroke="rgba(71,125,255,0.65)"
                      strokeWidth="1"
                      strokeDasharray="6 8"
                      animate={
                        prefersReduced
                          ? undefined
                          : { rotate: latticeRotated ? 30 : 0 }
                      }
                      transition={MOTION_TOKENS.spring.smooth}
                      style={{ transformOrigin: '120px 120px' }}
                    />
                    <motion.polygon
                      points="120,26 201,73 201,167 120,214 39,167 39,73"
                      fill="rgba(21,27,34,0.65)"
                      stroke={latticeRotated ? '#477DFF' : '#354452'}
                      strokeWidth="1.2"
                      animate={
                        prefersReduced
                          ? undefined
                          : { rotate: latticeRotated ? -15 : 0 }
                      }
                      transition={MOTION_TOKENS.spring.smooth}
                      style={{ transformOrigin: '120px 120px' }}
                    />
                    <line
                      x1="20"
                      y1="120"
                      x2="220"
                      y2="120"
                      stroke={latticeRotated ? 'rgba(114,201,232,0.45)' : 'rgba(114,201,232,0.22)'}
                      strokeWidth="1"
                    />
                    <line
                      x1="120"
                      y1="20"
                      x2="120"
                      y2="220"
                      stroke={latticeRotated ? 'rgba(114,201,232,0.45)' : 'rgba(114,201,232,0.22)'}
                      strokeWidth="1"
                    />
                    <text
                      x="120"
                      y="134"
                      textAnchor="middle"
                      fill="#F0F2F4"
                      fontSize="44"
                      fontWeight="700"
                      fontFamily="Sora, sans-serif"
                      letterSpacing="4"
                    >
                      {BRAND.monogram}
                    </text>
                  </svg>
                </div>

                <div className="border-t border-[#354452] pt-4 flex items-center justify-between text-xs text-[#A8B1BB]">
                  <span className="font-display font-semibold text-[#F0F2F4]">
                    Systems · Physics · Design
                  </span>
                  <span className="font-mono text-[11px] text-[#72C9E8] group-hover:text-[#F0F2F4] transition-colors">
                    Toggle Axis
                  </span>
                </div>
              </motion.button>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <SectionEyebrow>Working Principles</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                How Ideas Move Forward
              </h2>
              <AnimatedDivider accentWidth="w-20" />
            </div>

            <ul className="divide-y divide-[#354452] border-b border-[#354452]">
              {ABOUT_CONTENT.principles.map((principle, idx) => (
                <li
                  key={idx}
                  className="py-4 px-3 sm:-mx-3 flex items-baseline gap-5 text-sm sm:text-base text-[#F0F2F4] transition-colors duration-150 hover:bg-[#151B22]"
                >
                  <span className="font-mono text-xs text-[#477DFF] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                transition={{ duration: MOTION_TOKENS.duration.press }}
                onClick={() => onNavigate('/roblox')}
                className="interactive-press group inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
              >
                <span>Explore Roblox Work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                transition={{ duration: MOTION_TOKENS.duration.press }}
                onClick={() => onNavigate('/game-vault')}
                className="interactive-press surface-architect inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold border border-[#354452] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] hover:bg-[#202B36] hover:text-[#72C9E8] transition-colors whitespace-nowrap"
              >
                <span>Visit The Game Vault</span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
