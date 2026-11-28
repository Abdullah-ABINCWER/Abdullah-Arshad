import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  ZoomIn,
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
} from '../components/MotionPrimitives';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface GameVaultPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function GameVaultPage({ selectedSlug, onNavigate }: GameVaultPageProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<VaultCategory>('All');
  const [selectedGameSlug, setSelectedGameSlug] = useState<string>(VAULT_GAMES[0].slug);
  const [expandedStage, setExpandedStage] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const visibleGames = filterVaultGames(VAULT_GAMES, selectedCategory);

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
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4]"
            >
              <ArrowLeft size={15} />
              <span>Return to The Game Vault</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-[#151B22] text-[#F0F2F4]">
        <section className="bg-[#101923] pt-28 pb-14 border-b border-[#283542]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="group inline-flex items-center gap-2 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              <span>Back to 04 · The Game Vault</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{game.index}</span>
                <span aria-hidden="true">·</span>
                <span>{game.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A8B1BB]">{game.status}</span>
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
        <section className="bg-[#0B1118] py-12 sm:py-16 border-b border-[#283542]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-4">
            <div
              ref={stageRef}
              className={`border border-[#283542] bg-[#101923] text-[#F0F2F4] ${
                expandedStage ? 'fixed inset-4 z-50 flex flex-col' : ''
              }`}
            >
              <div className="px-4 py-3 border-b border-[#283542] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#A8B1BB]">
                  {game.platformNote}
                </span>
                <div className="flex items-center gap-3">
                  {game.externalUrl && (
                    <a
                      href={game.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                    >
                      <span>{game.externalLabel ?? 'Open External Build'}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#283542] text-[#72C9E8] hover:border-[#477DFF] transition-colors whitespace-nowrap"
                  >
                    {expandedStage ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                    <span>{expandedStage ? 'Exit Expanded View' : 'Fullscreen Stage'}</span>
                  </button>
                </div>
              </div>

              <div className={expandedStage ? 'flex-1 min-h-0' : 'aspect-video w-full'}>
                {game.embedUrl ? (
                  <iframe
                    src={game.embedUrl}
                    title={game.title}
                    sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                    allow="fullscreen"
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0B1118] flex flex-col items-center justify-center p-6 sm:p-10 text-center gap-5">
                    {game.coverImage.includes('f6c5c10e') ? (
                      <div className="w-32 h-32 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          variant="dark"
                          className="w-full h-full object-contain scale-[1.01]"
                        />
                      </div>
                    ) : (
                      <div className="w-full max-w-md min-h-[190px] aspect-[16/9] border border-[#283542] overflow-hidden">
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          fallbackSubtitle={game.placeholderNote}
                          variant="dark"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-1.5 max-w-lg">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                        {game.status}
                      </p>
                      <p className="text-sm text-[#A8B1BB] leading-relaxed">
                        {game.category === 'Roblox Experiences'
                          ? 'Roblox builds run natively inside the Roblox Client rather than embedded HTML5 iframes. Use the Studio link above or review system progress below.'
                          : 'HTML5 / WebGL embed container is ready. Attaching an embedUrl mounts the playable build directly inside this stage.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Controls, Screenshots & Update Log */}
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2 border-b border-[#283542] pb-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                  Controls & Input Reference
                </p>
                <h2 className="font-display text-3xl font-bold">
                  Interaction Scheme
                </h2>
              </div>

              <div className="divide-y divide-[#283542] border-b border-[#283542]">
                {game.controls.map((ctrl) => (
                  <div key={ctrl.key} className="py-3.5 flex items-baseline justify-between gap-6">
                    <span className="font-mono text-xs px-2.5 py-1 border border-[#283542] bg-[#101923] text-[#72C9E8] shrink-0">
                      {ctrl.key}
                    </span>
                    <span className="text-sm text-[#A8B1BB] text-right">{ctrl.action}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                  Update Log
                </p>
                <div className="divide-y divide-[#283542] border-y border-[#283542]">
                  {game.updateLog.map((log, idx) => (
                    <div key={idx} className="py-4 space-y-1">
                      <div className="flex items-center justify-between font-mono text-xs text-[#477DFF]">
                        <span>{log.version}</span>
                        <span className="text-[#A8B1BB]">{log.dateLabel}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#A8B1BB]">{log.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Screenshots & Media Plates
              </p>
              {game.screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  data-cursor="interactive"
                  data-cursor-label="Inspect"
                  onClick={() =>
                    setLightbox({
                      title: shot.label,
                      caption: shot.note,
                      src: shot.src,
                      alt: shot.label,
                    })
                  }
                  className="w-full text-left block border border-[#283542] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden group transition-colors"
                >
                  <ImageClipReveal>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ResilientImage
                        src={shot.src}
                        alt={shot.label}
                        fallbackTitle={shot.label}
                        fallbackSubtitle={shot.note}
                        variant="dark"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                  </ImageClipReveal>
                  <div className="p-4 bg-[#101923] border-t border-[#283542] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-sm text-[#F0F2F4]">{shot.label}</p>
                      <p className="text-xs text-[#A8B1BB] mt-0.5">{shot.note}</p>
                    </div>
                    <ZoomIn size={15} className="text-[#72C9E8] shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
      </div>
    );
  }

  const activeGame =
    visibleGames.find((g) => g.slug === selectedGameSlug) ?? visibleGames[0];

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-16 sm:pb-20 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {GAME_VAULT_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal lines={[{ text: GAME_VAULT_CONTENT.title }]} />
            </h1>
          </div>
          <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
            {GAME_VAULT_CONTENT.subtitle}
          </p>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* INTERACTIVE GAME LIBRARY + ACTIVE STAGE PREVIEW DECK                 */}
      {/* ==================================================================== */}
      <section className="bg-[#151B22] py-16 sm:py-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {VAULT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#F0F2F4] border-[#477DFF]'
                        : 'bg-[#101923] text-[#A8B1BB] border-[#283542] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="vault-cat-active"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#477DFF]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-[#A8B1BB] tabular-nums">
              Showing {visibleGames.length} {visibleGames.length === 1 ? 'Entry' : 'Entries'}
            </span>
          </div>

          <AnimatedDivider accentWidth="w-24" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Library Ledger Selector */}
            <div className="lg:col-span-5 divide-y divide-[#283542] border-y border-[#283542]">
              {visibleGames.map((game) => {
                const isSelected = activeGame?.slug === game.slug;
                return (
                  <button
                    key={game.slug}
                    type="button"
                    onClick={() => setSelectedGameSlug(game.slug)}
                    className={`w-full text-left py-6 px-3.5 transition-colors space-y-2 ${
                      isSelected
                        ? 'bg-[#101923]'
                        : 'hover:bg-[#101923]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#477DFF] tabular-nums">{game.index} · {game.category}</span>
                      <span className="text-[#72C9E8]">{game.status}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h2
                        className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                          isSelected ? 'text-[#72C9E8]' : 'text-[#F0F2F4]'
                        }`}
                      >
                        {game.title}
                      </h2>
                      <ArrowRight
                        size={15}
                        className={`shrink-0 transition-transform ${
                          isSelected ? 'text-[#72C9E8] translate-x-0.5' : 'text-[#A8B1BB]/50'
                        }`}
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#A8B1BB] leading-relaxed">
                      {game.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Exhibition Preview Stage */}
            {activeGame && (
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGame.slug}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: MOTION_TOKENS.ease }}
                    className="bg-[#0B1118] border border-[#283542] overflow-hidden"
                  >
                    <button
                      type="button"
                      data-cursor="interactive"
                      data-cursor-label="Launch"
                      onClick={() => onNavigate(`/game-vault/${activeGame.slug}`)}
                      className="block w-full text-left group"
                    >
                      {activeGame.coverImage.includes('f6c5c10e') ? (
                        <div className="aspect-[16/10] bg-[#101923] flex items-center justify-center p-8">
                          <div className="w-32 h-32 rounded-[22%] overflow-hidden shadow-lg transition-transform duration-500 group-hover:scale-[1.04]">
                            <ResilientImage
                              src={activeGame.coverImage}
                              alt={activeGame.coverAlt}
                              fallbackTitle={activeGame.title}
                              variant="dark"
                              className="w-full h-full object-contain scale-[1.01]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <ResilientImage
                            src={activeGame.coverImage}
                            alt={activeGame.coverAlt}
                            fallbackTitle={activeGame.title}
                            fallbackSubtitle={activeGame.placeholderNote}
                            variant="dark"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                    </button>

                    <div className="p-6 sm:p-8 border-t border-[#283542] space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[#72C9E8]">{activeGame.platformNote}</span>
                        <span className="text-[#477DFF]">{activeGame.status}</span>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed text-[#C4CCD4]">
                        {activeGame.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#283542]">
                        <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#A8B1BB]">
                          {activeGame.controls.slice(0, 3).map((ctrl) => (
                            <span
                              key={ctrl.key}
                              className="px-2 py-0.5 border border-[#283542] bg-[#151B22]"
                            >
                              {ctrl.key}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onNavigate(`/game-vault/${activeGame.slug}`)}
                          className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Open Game Stage & Details</span>
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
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
              <p className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                Future Hosting Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101923]">
                Prepared for Browser Builds & Releases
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
                className="py-7 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2.5"
              >
                <p className="font-mono text-xs text-[#2563EB] tabular-nums">{note.index}</p>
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
