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
        <div className="bg-[#F3F0E7] text-[#222822] pt-28 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            <h1 className="font-serif text-4xl font-medium text-[#102B23]">
              Game Entry Not Found
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#102B23] text-[#F3F0E7]"
            >
              <ArrowLeft size={15} />
              <span>Return to The Game Vault</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-[#F3F0E7] text-[#222822]">
        <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-14 border-b border-[#244B3D]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#A6B59F] hover:text-[#D5B477] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to 04 · The Game Vault</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#D5B477]">
                <span>{game.index}</span>
                <span aria-hidden="true">·</span>
                <span>{game.category}</span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#D5B477]/55">
                  {game.status}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight">
                {game.title}
              </h1>
              <p className="text-sm sm:text-base text-[#DCD8CB] max-w-2xl leading-relaxed">
                {game.description}
              </p>
            </div>
          </div>
        </section>

        {/* Responsive HTML5 / Interactive Stage Container */}
        <section className="bg-[#DCD8CB] py-12 sm:py-16 border-b border-[#B9B3A1]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-4">
            <div
              ref={stageRef}
              className={`border border-[#244B3D] bg-[#102B23] text-[#F3F0E7] ${
                expandedStage ? 'fixed inset-4 z-50 flex flex-col' : ''
              }`}
            >
              <div className="px-4 py-3 border-b border-[#244B3D] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#A6B59F]">
                  {game.platformNote}
                </span>
                <div className="flex items-center gap-3">
                  {game.externalUrl && (
                    <a
                      href={game.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#193C30] text-[#F3F0E7] hover:bg-[#D5B477] hover:text-[#102B23] transition-colors whitespace-nowrap"
                    >
                      <span>{game.externalLabel ?? 'Open External Build'}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#244B3D] text-[#D5B477] hover:border-[#D5B477] transition-colors whitespace-nowrap"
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
                  <div className="w-full h-full bg-[#0A1D17] flex flex-col items-center justify-center p-6 sm:p-10 text-center gap-5">
                    <div className="w-full max-w-md min-h-[190px] aspect-[16/9] border border-[#244B3D] overflow-hidden">
                      <ResilientImage
                        src={game.coverImage}
                        alt={game.coverAlt}
                        fallbackTitle={game.title}
                        fallbackSubtitle={game.placeholderNote}
                        variant="evergreen"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1.5 max-w-lg">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#D5B477]">
                        {game.status}
                      </p>
                      <p className="text-sm text-[#DCD8CB] leading-relaxed">
                        {game.category === 'Roblox Experiences'
                          ? 'Roblox builds run natively inside the Roblox Client rather than embedded HTML5 iframes. Use the Studio link above or follow development progress below.'
                          : 'HTML5 / WebGL embed container is ready. Adding an embedUrl to src/data/gameVault.ts will mount the playable canvas directly in this stage.'}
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
              <div className="space-y-2 border-b border-[#C9C4B4] pb-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                  Controls & Input Reference
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#102B23]">
                  Planned Interaction Scheme
                </h2>
              </div>

              <div className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
                {game.controls.map((ctrl) => (
                  <div key={ctrl.key} className="py-3.5 flex items-baseline justify-between gap-6">
                    <span className="font-mono text-xs px-2 py-1 border border-[#B9B3A1] bg-[#DCD8CB]/60 text-[#102B23] shrink-0">
                      {ctrl.key}
                    </span>
                    <span className="text-sm text-[#4A5349] text-right">{ctrl.action}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                  Update Log
                </p>
                <div className="divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
                  {game.updateLog.map((log, idx) => (
                    <div key={idx} className="py-4 space-y-1">
                      <div className="flex items-center justify-between font-mono text-xs text-[#193C30]">
                        <span>{log.version}</span>
                        <span className="text-[#4A5349]">{log.dateLabel}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#4A5349]">{log.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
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
                  className="w-full text-left block border border-[#C9C4B4] bg-[#DCD8CB] overflow-hidden group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={shot.src}
                      alt={shot.label}
                      fallbackTitle={shot.label}
                      fallbackSubtitle={shot.note}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 bg-[#F3F0E7] border-t border-[#C9C4B4] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-sm text-[#102B23]">{shot.label}</p>
                      <p className="text-xs text-[#4A5349] mt-0.5">{shot.note}</p>
                    </div>
                    <ZoomIn size={15} className="text-[#193C30] shrink-0" />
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
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-18 sm:pb-22 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
            {GAME_VAULT_CONTENT.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight max-w-4xl">
            {GAME_VAULT_CONTENT.title}
          </h1>
          <p className="text-base sm:text-xl leading-relaxed text-[#DCD8CB] max-w-2xl">
            {GAME_VAULT_CONTENT.subtitle}
          </p>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* FEATURED GAME SHOWCASE AREA (/images/image-3.png READY)              */}
      {/* ==================================================================== */}
      {featuredGame && (
        <section className="bg-[#193C30] text-[#F3F0E7] py-16 sm:py-20 border-b border-[#244B3D]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] border border-[#244B3D] bg-[#0A1D17] overflow-hidden">
                <ResilientImage
                  src={featuredGame.coverImage}
                  alt={featuredGame.coverAlt}
                  fallbackTitle="Featured Slot — /images/image-3.png"
                  fallbackSubtitle={featuredGame.placeholderNote}
                  variant="evergreen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#D5B477]">Featured Vault Slot</span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#D5B477]/50 text-[#D5B477]">
                  {featuredGame.status}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                {featuredGame.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCD8CB]">
                {featuredGame.summary}
              </p>
              <p className="font-mono text-xs text-[#A6B59F]">
                {featuredGame.platformNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`/game-vault/${featuredGame.slug}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#F3F0E7] text-[#102B23] hover:bg-[#D5B477] transition-colors whitespace-nowrap"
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
      <section className="py-18 sm:py-24 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#C9C4B4] pb-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                Game Catalog
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#102B23]">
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
                    className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#102B23] text-[#F3F0E7] border-[#102B23]'
                        : 'bg-[#F3F0E7] text-[#4A5349] border-[#C9C4B4] hover:border-[#102B23] hover:text-[#102B23]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
            {visibleGames.map((game) => (
              <Reveal key={game.slug}>
                <article className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-4">
                    <div
                      className={`aspect-[16/10] border overflow-hidden ${
                        game.coverImage.includes('roblox-logo')
                          ? 'bg-[#DCD8CB] border-[#C9C4B4] flex items-center justify-center p-5'
                          : 'bg-[#102B23] border-[#244B3D]'
                      }`}
                    >
                      {game.coverImage.includes('roblox-logo') ? (
                        <div className="w-24 h-24 rounded-[22%] overflow-hidden shadow-md">
                          <ResilientImage
                            src={game.coverImage}
                            alt={game.coverAlt}
                            fallbackTitle={game.title}
                            className="w-full h-full object-contain scale-[1.01]"
                          />
                        </div>
                      ) : (
                        <ResilientImage
                          src={game.coverImage}
                          alt={game.coverAlt}
                          fallbackTitle={game.title}
                          fallbackSubtitle={game.placeholderNote}
                          variant="evergreen"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#4A5349]">
                      <span className="text-[#193C30]">{game.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{game.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="px-2 py-0.5 border border-[#193C30]/35 text-[#102B23]">
                        {game.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-medium text-[#102B23]">
                      {game.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#4A5349] max-w-2xl">
                      {game.summary}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/game-vault/${game.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#102B23] hover:text-[#193C30] hover:underline"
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
      <section className="bg-[#DCD8CB] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
              Future Hosting Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#102B23]">
              Built for Browser Playables & Platform Releases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#B9B3A1] border border-[#B9B3A1]">
            {GAME_VAULT_CONTENT.architectureNotes.map((note) => (
              <div key={note.index} className="bg-[#F3F0E7] p-7 space-y-2.5">
                <p className="font-mono text-xs text-[#193C30]">{note.index}</p>
                <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5349]">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
