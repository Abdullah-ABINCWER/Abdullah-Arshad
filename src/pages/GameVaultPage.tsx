import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Minimize2, ZoomIn } from 'lucide-react';
import {
  filterVaultGames,
  GAME_VAULT_CONTENT,
  VAULT_CATEGORIES,
  VAULT_GAMES,
  VaultCategory,
} from '../data/gameVault';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface GameVaultPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function GameVaultPage({ selectedSlug, onNavigate }: GameVaultPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<VaultCategory>('All');
  const [expandedStage, setExpandedStage] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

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
      // Fallback to container expansion when sandbox blocks native Fullscreen API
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
              className="inline-flex items-center gap-2 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to 04 · The Game Vault</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{game.index}</span>
                <span aria-hidden="true">·</span>
                <span>{game.category}</span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#477DFF] bg-[#477DFF]/15 text-[#72C9E8]">
                  {game.status}
                </span>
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
                    <div className="space-y-1.5 max-w-lg">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                        {game.status}
                      </p>
                      <p className="text-sm text-[#A8B1BB] leading-relaxed">
                        {game.category === 'Roblox Experiences'
                          ? 'Roblox builds run natively inside the Roblox Client rather than embedded HTML5 iframes. Use the Studio link above or review system progress below.'
                          : 'HTML5 / WebGL embed container is ready. Adding an embedUrl to src/data/gameVault.ts will mount the playable build directly inside this stage.'}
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
                  onClick={() =>
                    setLightbox({
                      title: shot.label,
                      caption: shot.note,
                      src: shot.src,
                      alt: shot.label,
                    })
                  }
                  className="w-full text-left block border border-[#283542] bg-[#0B1118] overflow-hidden group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={shot.src}
                      alt={shot.label}
                      fallbackTitle={shot.label}
                      fallbackSubtitle={shot.note}
                      variant="dark"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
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

  const featuredGame = VAULT_GAMES.find((g) => g.featured) ?? VAULT_GAMES[0];
  const visibleGames = filterVaultGames(VAULT_GAMES, selectedCategory);

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
            {GAME_VAULT_CONTENT.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight max-w-4xl">
            {GAME_VAULT_CONTENT.title}
          </h1>
          <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-2xl">
            {GAME_VAULT_CONTENT.subtitle}
          </p>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* FEATURED GAME SHOWCASE AREA (/images/image-3.png READY)              */}
      {/* ==================================================================== */}
      {featuredGame && (
        <section className="bg-[#0B1118] py-16 sm:py-20 border-b border-[#283542]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] border border-[#283542] bg-[#101923] overflow-hidden">
                <ResilientImage
                  src={featuredGame.coverImage}
                  alt={featuredGame.coverAlt}
                  fallbackTitle="Featured Slot — /images/image-3.png"
                  fallbackSubtitle={featuredGame.placeholderNote}
                  variant="dark"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#72C9E8]">Featured Vault Slot</span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#477DFF] bg-[#477DFF]/15 text-[#72C9E8]">
                  {featuredGame.status}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {featuredGame.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                {featuredGame.summary}
              </p>
              <p className="font-mono text-xs text-[#72C9E8]">
                {featuredGame.platformNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`/game-vault/${featuredGame.slug}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                >
                  <span>Inspect Game Page & Stage Shell</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================================================================== */}
      {/* COVER GALLERY & CATEGORY FILTERING                                   */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#283542] pb-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Vault Catalog
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Experiences, Concepts & Coming Soon
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {VAULT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#477DFF] text-[#F0F2F4] border-[#477DFF]'
                        : 'bg-[#101923] text-[#A8B1BB] border-[#283542] hover:border-[#72C9E8] hover:text-[#F0F2F4]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#283542] border-b border-[#283542]">
            {visibleGames.map((game) => (
              <Reveal key={game.slug}>
                <article className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-4">
                    <div
                      className={`aspect-[16/10] border overflow-hidden ${
                        game.coverImage.includes('roblox-logo')
                          ? 'bg-[#101923] border-[#283542] flex items-center justify-center p-5'
                          : 'bg-[#0B1118] border-[#283542]'
                      }`}
                    >
                      {game.coverImage.includes('roblox-logo') ? (
                        <div className="w-24 h-24 rounded-[22%] overflow-hidden shadow-md">
                          <ResilientImage
                            src={game.coverImage}
                            alt={game.coverAlt}
                            fallbackTitle={game.title}
                            variant="dark"
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      ) : (
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          fallbackSubtitle={game.placeholderNote}
                          variant="dark"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A8B1BB]">
                      <span className="text-[#477DFF]">{game.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{game.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="px-2 py-0.5 border border-[#283542] bg-[#101923] text-[#72C9E8]">
                        {game.status}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-bold text-[#F0F2F4]">
                      {game.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB] max-w-2xl">
                      {game.summary}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/game-vault/${game.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
                      >
                        <span>Open Game Detail & Launch Shell</span>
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
      {/* HOSTING & COMING SOON ARCHITECTURE                                   */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
              Future Hosting Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Prepared for Browser Builds & Releases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#283542] border border-[#283542]">
            {GAME_VAULT_CONTENT.architectureNotes.map((note) => (
              <div key={note.index} className="bg-[#151B22] p-7 space-y-2.5">
                <p className="font-mono text-xs text-[#477DFF]">{note.index}</p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
