import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Play, Square, X } from 'lucide-react';
import { GAMES, GAMES_CONFIG } from '../data/games';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { ContourFlowCanvas } from '../components/InteractiveExperiments';

interface GamesPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function GamesPage({ selectedSlug, onNavigate }: GamesPageProps) {
  const [runtimeActive, setRuntimeActive] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const selectedGame = useMemo(
    () => (selectedSlug ? GAMES.find((g) => g.slug === selectedSlug) : undefined),
    [selectedSlug]
  );

  // Individual Game Detail View
  if (selectedGame) {
    return (
      <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
          <button
            type="button"
            onClick={() => {
              setRuntimeActive(false);
              onNavigate('/games');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4435] hover:text-[#142D25] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Games Archive</span>
          </button>

          <header className="space-y-4 pb-8 border-b border-[#D9D6C9]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4E574D]">
              <span className="font-medium text-[#1D4435]">{selectedGame.status}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedGame.genre}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
              {selectedGame.title}
            </h1>
            <p className="text-lg font-serif italic text-[#1D4435]">
              {selectedGame.tagline}
            </p>
          </header>

          {/* Embedded Playable Host */}
          <section className="space-y-4">
            <div className="relative overflow-hidden border border-[#264D3F] bg-[#142D25] text-[#F3F0E6]">
              {runtimeActive ? (
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-[#23473B] pb-3">
                    <div className="text-xs text-[#C7A559]">
                      Playable Experience Host · {selectedGame.title}
                    </div>
                    <button
                      type="button"
                      onClick={() => setRuntimeActive(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1D4435] text-[#F3F0E6] hover:bg-[#275A47] transition-colors"
                    >
                      <Square size={12} />
                      <span>Exit Host</span>
                    </button>
                  </div>

                  {selectedGame.embedUrl ? (
                    <iframe
                      src={selectedGame.embedUrl}
                      title={selectedGame.title}
                      className="w-full h-[420px] border border-[#264D3F] bg-[#0E201A]"
                      allowFullScreen
                    />
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-[#A8B6A0]">
                        Interactive runtime host active (template terrain canvas preview until full build URL or WebGL bundle is attached):
                      </p>
                      <ContourFlowCanvas />
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative aspect-16/9">
                  <ResilientImage
                    src={selectedGame.coverArt}
                    alt={selectedGame.coverAlt}
                    fallbackTitle={selectedGame.title}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142D25]/92 via-[#142D25]/35 to-transparent flex flex-col justify-end p-6 sm:p-10">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="space-y-1 max-w-xl">
                        <p className="text-xs text-[#C7A559]">
                          Status: {selectedGame.status}
                        </p>
                        <p className="text-sm text-[#D9D6C9]">
                          {selectedGame.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setRuntimeActive(true)}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play size={15} />
                        <span>
                          {selectedGame.status === 'Playable'
                            ? 'Play Experience'
                            : 'Preview Host Container'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Screenshots Gallery */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#142D25]">
              Concept Frames & Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {selectedGame.screenshots.map((shot, idx) => (
                <figure key={idx} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLightboxImage(shot)}
                    className="w-full aspect-16/10 overflow-hidden border border-[#D9D6C9] bg-[#E6E2D5] block group"
                  >
                    <ResilientImage
                      src={shot.src}
                      alt={shot.alt}
                      fallbackTitle={shot.caption}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="text-xs font-serif italic text-[#4E574D]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Controls & Update Log */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-6 border-t border-[#D9D6C9]">
            <section className="md:col-span-5 space-y-3">
              <h2 className="font-serif text-2xl font-medium text-[#142D25]">
                Controls Specification
              </h2>
              <ul className="space-y-2 text-sm text-[#3D453C]">
                {selectedGame.controls.map((ctrl, idx) => (
                  <li key={idx} className="py-1.5 border-b border-[#D9D6C9] font-mono text-xs">
                    {ctrl}
                  </li>
                ))}
              </ul>
            </section>

            <section className="md:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#142D25]">
                Updates & Announcements
              </h2>
              <div className="divide-y divide-[#D9D6C9]">
                {selectedGame.updates.map((upd, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#1D4435]">
                      <span className="font-semibold text-[#142D25]">{upd.title}</span>
                      <span className="font-mono tabular-nums">{upd.date}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#3D453C]">{upd.note}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Screenshot Lightbox */}
        {lightboxImage && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-[#142D25]/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxImage(null)}
          >
            <div
              className="relative max-w-4xl w-full space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close screenshot"
                  className="w-10 h-10 inline-flex items-center justify-center bg-[#1D4435] text-[#F3F0E6] hover:bg-[#275A47]"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="overflow-hidden border border-[#264D3F] bg-[#142D25]">
                <ResilientImage
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <p className="text-xs font-serif italic text-[#D9D6C9] text-center">
                {lightboxImage.caption}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-12">
        <Reveal className="pb-10 border-b border-[#D9D6C9] max-w-3xl space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1D4435]">
            <Compass size={14} />
            <span>Expandable Module · Coming Soon</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
            {GAMES_CONFIG.sectionTitle}
          </h1>
          <p className="text-base leading-relaxed text-[#3D453C]">
            {GAMES_CONFIG.sectionSubtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10">
          {GAMES.map((game) => (
            <Reveal key={game.id}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 bg-[#142D25] text-[#F3F0E6] border border-[#264D3F] overflow-hidden">
                <div className="lg:col-span-7 aspect-16/10 lg:aspect-auto overflow-hidden bg-[#0E201A]">
                  <ResilientImage
                    src={game.coverArt}
                    alt={game.coverAlt}
                    fallbackTitle={game.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#A8B6A0]">
                      <span className="text-[#C7A559]">{game.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{game.genre}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-medium text-[#F3F0E6]">
                      {game.title}
                    </h2>
                    <p className="text-sm font-serif italic text-[#A8B6A0]">
                      {game.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-[#D9D6C9] pt-1">
                      {game.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#23473B] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/games/${game.slug}`)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors"
                    >
                      <span>Open Game Template</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
