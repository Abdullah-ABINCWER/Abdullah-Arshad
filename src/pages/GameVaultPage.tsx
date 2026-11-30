import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  filterVaultGames,
  GAME_VAULT_CONTENT,
  VAULT_CATEGORIES,
  VAULT_GAMES,
  VaultCategory,
} from '../data/gameVault';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';
import { DirectionalSwap, SegmentedTabs, TabOption } from '../components/InteractiveUI';

interface GameVaultPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

type DetailTab = 'all' | 'controls' | 'updates';

const DETAIL_TABS: TabOption<DetailTab>[] = [
  { id: 'all', label: 'All Modules' },
  { id: 'controls', label: 'Controls & Bindings' },
  { id: 'updates', label: 'Update Log' },
];

function isRobloxEmblemAsset(slug: string, coverImage: string): boolean {
  return (
    slug === 'tactical-fps' ||
    coverImage.includes('image_f6c5c10e') ||
    coverImage.includes('image_a86bbe8b') ||
    coverImage.includes('roblox-logo')
  );
}

export function GameVaultPage({ selectedSlug, onNavigate }: GameVaultPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<VaultCategory>('All');
  const [selectedGameSlug, setSelectedGameSlug] = useState<string>(VAULT_GAMES[0].slug);
  const [entryDirection, setEntryDirection] = useState(1);
  const [detailTab, setDetailTab] = useState<DetailTab>('all');
  const [detailDirection, setDetailDirection] = useState(1);
  const [expandedStage, setExpandedStage] = useState(false);
  const [hoveredEntrySlug, setHoveredEntrySlug] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const switcherRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleGames = useMemo(
    () => filterVaultGames(VAULT_GAMES, selectedCategory),
    [selectedCategory]
  );

  const categoryTabs = useMemo<TabOption<VaultCategory>[]>(
    () =>
      VAULT_CATEGORIES.map((category) => ({
        id: category,
        label: category,
        badge: String(filterVaultGames(VAULT_GAMES, category).length),
      })),
    []
  );

  useEffect(() => {
    setDetailTab('all');
    setExpandedStage(false);
  }, [selectedSlug]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setExpandedStage(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!expandedStage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setExpandedStage(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedStage]);

  useEffect(() => {
    if (!visibleGames.some((g) => g.slug === selectedGameSlug) && visibleGames.length > 0) {
      setSelectedGameSlug(visibleGames[0].slug);
    }
  }, [selectedCategory, selectedGameSlug, visibleGames]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setExpandedStage(false);
        return;
      }
      if (stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
        setExpandedStage(true);
        return;
      }
    } catch {
      // Fallback to container expansion when native Fullscreen API is restricted
    }
    setExpandedStage((prev) => !prev);
  };

  if (selectedSlug) {
    const game = VAULT_GAMES.find((g) => g.slug === selectedSlug);
    if (!game) {
      return (
        <div className="bg-[#101923] text-[#F0F2F4] pt-28 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            <h1 className="font-display text-4xl font-bold">Game Entry Not Found</h1>
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="interactive-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923]"
            >
              <ArrowLeft size={15} />
              <span>Return to The Game Vault</span>
            </button>
          </div>
        </div>
      );
    }

    const showControls = detailTab === 'all' || detailTab === 'controls';
    const showUpdates = detailTab === 'all' || detailTab === 'updates';

    const handleDetailTabChange = (next: DetailTab) => {
      const order: DetailTab[] = ['all', 'controls', 'updates'];
      setDetailDirection(order.indexOf(next) >= order.indexOf(detailTab) ? 1 : -1);
      setDetailTab(next);
    };

    const usesRobloxEmblem = isRobloxEmblemAsset(game.slug, game.coverImage);

    return (
      <div className="bg-[#151B22] text-[#F0F2F4]">
        <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-14 border-b border-[#354452]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="interactive-press group inline-flex items-center gap-2 text-xs font-medium text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              <span className="link-underline">Back to 04 · The Game Vault</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#72C9E8]">
                <span className="tabular-nums">{game.index}</span>
                <span aria-hidden="true">·</span>
                <span>{game.category}</span>
                {game.status && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A8B1BB]">{game.status}</span>
                  </>
                )}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                {game.title}
              </h1>
              <p className="text-sm sm:text-base text-[#A8B1BB] max-w-2xl leading-relaxed">
                {game.description}
              </p>
            </div>
          </div>
        </section>

        {/* Responsive HTML5 / Interactive Stage Container */}
        <section className="bg-[#0B1118] py-12 sm:py-16 border-b border-[#354452]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-4">
            {expandedStage && (
              <div
                aria-hidden="true"
                onClick={toggleFullscreen}
                className="fixed inset-0 z-40 bg-[#06090F]/85 backdrop-blur-sm"
              />
            )}
            <motion.div
              ref={stageRef}
              layout={!prefersReduced}
              transition={MOTION_TOKENS.spring.smooth}
              className={`surface-architect border border-[#354452] bg-[#101923] text-[#F0F2F4] ${
                expandedStage ? 'fixed inset-4 z-50 flex flex-col shadow-[0_24px_64px_rgba(0,0,0,0.75)]' : ''
              }`}
            >
              <div className="px-4 py-3 border-b border-[#354452] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#A8B1BB]">{game.platformNote}</span>
                <div className="flex flex-wrap items-center gap-3">
                  {expandedStage && (
                    <span className="hidden sm:inline font-mono text-[11px] text-[#A8B1BB]">
                      ESC to exit
                    </span>
                  )}
                  {game.externalUrl && (
                    <a
                      href={game.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-press group inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                    >
                      <span>{game.externalLabel ?? 'Open External Build'}</span>
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="interactive-press inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium border border-[#354452] bg-[#151B22] text-[#72C9E8] hover:border-[#477DFF] hover:bg-[#202B36] hover:text-[#F0F2F4] transition-colors whitespace-nowrap"
                  >
                    {expandedStage ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                    <span>{expandedStage ? 'Exit Expanded View' : 'Fullscreen Stage'}</span>
                  </button>
                </div>
              </div>

              <div className={expandedStage ? 'flex-1 min-h-0' : 'min-h-[280px] sm:min-h-[340px] lg:aspect-video w-full'}>
                {game.embedUrl ? (
                  <iframe
                    src={game.embedUrl}
                    title={game.title}
                    sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                    allow="fullscreen"
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="w-full h-full bg-mat-recessed flex flex-col items-center justify-center p-6 sm:p-10 text-center gap-5">
                    {usesRobloxEmblem ? (
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.52)] ring-1 ring-[#354452]/70">
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          variant="dark"
                          fit="contain"
                        />
                      </div>
                    ) : (
                      <div className="w-full max-w-md border border-[#354452] overflow-hidden">
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          fallbackSubtitle={game.placeholderNote}
                          variant="dark"
                          framed
                        />
                      </div>
                    )}
                    <div className="space-y-1.5 max-w-lg">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                        {game.status ?? 'Technical System Showcase'}
                      </p>
                      <p className="text-sm text-[#A8B1BB] leading-relaxed">
                        {game.category === 'Roblox Experiences'
                          ? 'Roblox builds run natively inside the Roblox Client rather than embedded HTML5 iframes. Use the Studio link above or review system architecture and documented mechanics below.'
                          : 'HTML5 / WebGL embed container is ready. Attaching an embedUrl mounts the playable build directly inside this stage.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Controls, Screenshots & Update Log */}
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#354452] pb-4">
                <div className="space-y-1.5">
                  <SectionEyebrow>Specification &amp; Logs</SectionEyebrow>
                  <h2 className="font-display text-3xl font-bold">
                    Stage Reference
                  </h2>
                </div>

                <SegmentedTabs
                  options={DETAIL_TABS}
                  value={detailTab}
                  onChange={handleDetailTabChange}
                  layoutId={`vault-detail-tab-${game.slug}`}
                  ariaLabel="Filter game reference sections"
                />
              </div>

              <DirectionalSwap itemKey={detailTab} direction={detailDirection} className="space-y-8">
                {showControls && (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                      Controls &amp; Input Reference
                    </p>
                    <div className="divide-y divide-[#354452] border-y border-[#354452]">
                      {game.controls.map((ctrl) => (
                        <div
                          key={ctrl.key}
                          className="py-3.5 px-2 flex items-baseline justify-between gap-6 transition-colors duration-150 hover:bg-[#101923]/60"
                        >
                          <span className="font-mono text-xs font-medium px-2.5 py-1 border border-[#354452] bg-[#101923] text-[#72C9E8] shrink-0">
                            {ctrl.key}
                          </span>
                          <span className="text-sm text-[#A8B1BB] text-right">{ctrl.action}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {showUpdates && (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                      Update Log
                    </p>
                    <div className="divide-y divide-[#354452] border-y border-[#354452]">
                      {game.updateLog.map((log, idx) => (
                        <div
                          key={idx}
                          className="py-4 px-2 space-y-1 transition-colors duration-150 hover:bg-[#101923]/60"
                        >
                          <div className="flex items-center justify-between text-xs font-medium text-[#477DFF]">
                            <span>{log.version}</span>
                            <span className="text-[#A8B1BB]">{log.dateLabel}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#A8B1BB]">{log.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </DirectionalSwap>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <SectionEyebrow>Screenshots &amp; Media Plates</SectionEyebrow>
              {game.screenshots.map((shot, idx) => (
                <div
                  key={idx}
                  className="group surface-architect w-full block border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors duration-200"
                >
                  <ImageClipReveal>
                    <div className="aspect-[16/10] w-full bg-[#0B1118] overflow-hidden">
                      <ResilientImage
                        src={shot.src}
                        alt={shot.label}
                        fallbackTitle={shot.label}
                        fallbackSubtitle={shot.note}
                        variant="dark"
                        fit="contain"
                        className="group-hover:scale-[1.02]"
                      />
                    </div>
                  </ImageClipReveal>
                  <div className="p-4 bg-[#101923] border-t border-[#354452]">
                    <p className="font-semibold text-sm text-[#F0F2F4] transition-colors duration-150 group-hover:text-[#72C9E8]">
                      {shot.label}
                    </p>
                    <p className="text-xs text-[#A8B1BB] mt-0.5">{shot.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {VAULT_GAMES.length > 1 && (() => {
            const currentIdx = VAULT_GAMES.findIndex((g) => g.slug === game.slug);
            const prevGame = VAULT_GAMES[(currentIdx - 1 + VAULT_GAMES.length) % VAULT_GAMES.length];
            const nextGame = VAULT_GAMES[(currentIdx + 1) % VAULT_GAMES.length];
            return (
              <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 mt-12 border-t border-[#354452] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/game-vault/${prevGame.slug}`)}
                  className="interactive-press group inline-flex items-center gap-2.5 min-h-[42px] px-4 py-2 border border-[#354452] bg-[#101923] hover:border-[#477DFF] text-left transition-colors"
                >
                  <ArrowLeft size={14} className="text-[#72C9E8] transition-transform duration-200 group-hover:-translate-x-0.5 shrink-0" />
                  <span className="text-xs text-[#A8B1BB]">
                    Prev: <strong className="text-[#F0F2F4] font-semibold">{prevGame.title}</strong>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/game-vault/${nextGame.slug}`)}
                  className="interactive-press group inline-flex items-center justify-between sm:justify-end gap-2.5 min-h-[42px] px-4 py-2 border border-[#354452] bg-[#101923] hover:border-[#477DFF] text-right transition-colors"
                >
                  <span className="text-xs text-[#A8B1BB]">
                    Next: <strong className="text-[#F0F2F4] font-semibold">{nextGame.title}</strong>
                  </span>
                  <ArrowRight size={14} className="text-[#72C9E8] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
                </button>
              </div>
            );
          })()}
        </section>
      </div>
    );
  }

  const activeGame =
    visibleGames.find((g) => g.slug === selectedGameSlug) ?? visibleGames[0];

  const selectGame = (slug: string) => {
    const prevIdx = visibleGames.findIndex((g) => g.slug === activeGame?.slug);
    const nextIdx = visibleGames.findIndex((g) => g.slug === slug);
    setEntryDirection(nextIdx >= prevIdx ? 1 : -1);
    setSelectedGameSlug(slug);
  };

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-16 sm:pb-20 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <SectionEyebrow>{GAME_VAULT_CONTENT.eyebrow}</SectionEyebrow>
              <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
                <MaskedTextReveal lines={[{ text: GAME_VAULT_CONTENT.title }]} />
              </h1>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {GAME_VAULT_CONTENT.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#354452] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#A8B1BB] tabular-nums">
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              <span>0{VAULT_GAMES.length} Vault Entries</span>
              <span aria-hidden="true" className="text-[#354452]">·</span>
              <span>HTML5 Stage Wrapper Ready</span>
              <span aria-hidden="true" className="text-[#354452]">·</span>
              <span className="text-[#72C9E8]">Controls &amp; Build Logs</span>
            </div>
            <a
              href="#vault-library"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('vault-library')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="link-underline text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              Jump to Stage Deck ↓
            </a>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* INTERACTIVE GAME LIBRARY + STAGE PREVIEW DECK                        */}
      {/* ==================================================================== */}
      <section id="vault-library" className="scroll-mt-20 bg-[#151B22] py-16 sm:py-22 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <SegmentedTabs
              options={categoryTabs}
              value={selectedCategory}
              onChange={(next) => setSelectedCategory(next)}
              layoutId="vault-cat-active"
              ariaLabel="Filter Game Vault entries"
            />

            <span className="text-xs font-medium text-[#A8B1BB] tabular-nums">
              Showing {visibleGames.length} {visibleGames.length === 1 ? 'Entry' : 'Entries'}
            </span>
          </div>

          <AnimatedDivider accentWidth="w-24" />

          <div>
            {/* Unified Vault Entry Switcher */}
            <div
              role="tablist"
              aria-label="Game Vault entries"
              onMouseLeave={() => setHoveredEntrySlug(null)}
              className={`surface-architect grid grid-cols-1 ${
                visibleGames.length === 1
                  ? ''
                  : visibleGames.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
              } border border-[#354452] divide-y md:divide-y-0 md:divide-x divide-[#354452] bg-[#101923]`}
            >
              {visibleGames.map((game, idx) => {
                const isSelected = activeGame?.slug === game.slug;
                const isHovered = hoveredEntrySlug === game.slug;
                return (
                  <button
                    key={game.slug}
                    ref={(el) => {
                      switcherRefs.current[idx] = el;
                    }}
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    type="button"
                    onClick={() => selectGame(game.slug)}
                    onMouseEnter={() => setHoveredEntrySlug(game.slug)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        const next = (idx + 1) % visibleGames.length;
                        selectGame(visibleGames[next].slug);
                        switcherRefs.current[next]?.focus();
                      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prev = (idx - 1 + visibleGames.length) % visibleGames.length;
                        selectGame(visibleGames[prev].slug);
                        switcherRefs.current[prev]?.focus();
                      } else if (e.key === 'Home') {
                        e.preventDefault();
                        selectGame(visibleGames[0].slug);
                        switcherRefs.current[0]?.focus();
                      } else if (e.key === 'End') {
                        e.preventDefault();
                        const last = visibleGames.length - 1;
                        selectGame(visibleGames[last].slug);
                        switcherRefs.current[last]?.focus();
                      }
                    }}
                    className={`interactive-press group relative text-left p-5 transition-colors space-y-2 ${
                      isSelected ? 'text-[#F0F2F4]' : 'text-[#A8B1BB] hover:text-[#F0F2F4]'
                    }`}
                  >
                    {isHovered && !isSelected && (
                      <motion.span
                        layoutId="vault-entry-hover"
                        transition={
                          prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.indicator
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#151B22]/90"
                      />
                    )}
                    {isSelected && (
                      <motion.span
                        layoutId="vault-entry-active"
                        transition={
                          prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.stiff
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#202B36] border-b-2 border-[#477DFF] shadow-[inset_0_1px_0_rgba(240,242,244,0.06)]"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="text-[#477DFF] tabular-nums">{game.index} · {game.category}</span>
                      {game.status && <span className="text-[#72C9E8]">{game.status}</span>}
                    </div>
                    <h2
                      className={`relative z-10 font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                        isSelected ? 'text-[#72C9E8]' : 'text-[#F0F2F4] group-hover:text-[#72C9E8]'
                      }`}
                    >
                      {game.title}
                    </h2>
                    <p className="relative z-10 text-xs sm:text-sm text-[#A8B1BB] leading-relaxed">
                      {game.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Full-Width Exhibition Deck */}
            {activeGame && (
              <DirectionalSwap itemKey={activeGame.slug} direction={entryDirection}>
                <div className="surface-architect grid grid-cols-1 lg:grid-cols-12 border-x border-b border-[#354452] bg-[#0B1118] items-stretch">
                  <div className="relative lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#354452] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/game-vault/${activeGame.slug}`)}
                      className="interactive-press block w-full h-full text-left group"
                    >
                      {isRobloxEmblemAsset(activeGame.slug, activeGame.coverImage) ? (
                        <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:h-full bg-mat-recessed flex items-center justify-center p-8 sm:p-10">
                          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.52)] ring-1 ring-[#354452]/70 transition-transform duration-300 group-hover:scale-[1.03]">
                            <ResilientImage
                              src={activeGame.coverImage}
                              alt={activeGame.coverAlt}
                              fallbackTitle={activeGame.title}
                              variant="dark"
                              fit="contain"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:h-full w-full overflow-hidden">
                          <ResilientImage
                            src={activeGame.coverImage}
                            alt={activeGame.coverAlt}
                            fallbackTitle={activeGame.title}
                            fallbackSubtitle={activeGame.placeholderNote}
                            variant="dark"
                            className="group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                    </button>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#101923]">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                        <span className="text-[#72C9E8]">{activeGame.platformNote}</span>
                        {activeGame.status && (
                          <span className="text-[#477DFF]">{activeGame.status}</span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                        {activeGame.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#C4CCD4]">
                        {activeGame.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#354452]">
                      <div className="flex flex-wrap gap-2 font-mono text-xs text-[#A8B1BB]">
                        {activeGame.controls.slice(0, 3).map((ctrl) => (
                          <span
                            key={ctrl.key}
                            className="px-2.5 py-1 border border-[#354452] bg-[#151B22]"
                          >
                            {ctrl.key}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate(`/game-vault/${activeGame.slug}`)}
                        className="interactive-press group inline-flex items-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Open Game Stage &amp; Details</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </DirectionalSwap>
            )}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* ARCHIVAL LIGHT CONTRAST — BROWSER HOSTING SPECIFICATIONS (#EEF1F5)   */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-18 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow tone="light">Future Hosting Architecture</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101923]">
                Prepared for Browser Builds &amp; Releases
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#455261]">
              Structured so upcoming HTML5, Canvas, and WebGL games can drop directly into dedicated detail views with clear status labels.
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" tone="light" />

          <div className="border-y border-[#CFD7E2] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CFD7E2]">
            {GAME_VAULT_CONTENT.architectureNotes.map((note, idx) => (
              <Reveal
                key={note.index}
                delay={idx * 0.05}
                className="py-7 md:px-7 first:md:pl-4 last:md:pr-4 space-y-2.5 transition-colors duration-200 hover:bg-white/65"
              >
                <p className="text-xs font-semibold text-[#2563EB] tabular-nums">{note.index}</p>
                <h3 className="font-display text-xl font-bold text-[#101923]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#455261]">{note.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
