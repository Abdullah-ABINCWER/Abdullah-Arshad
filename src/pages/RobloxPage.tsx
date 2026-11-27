import { useState } from 'react';
import { ArrowLeft, ArrowRight, ZoomIn } from 'lucide-react';
import { ROBLOX_CONTENT } from '../data/roblox';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface RobloxPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function RobloxPage({ selectedSlug, onNavigate }: RobloxPageProps) {
  const [activeSystemTab, setActiveSystemTab] = useState<'all' | 'combat' | 'movement' | 'match'>('all');
  const [selectedAreaIdx, setSelectedAreaIdx] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  if (selectedSlug) {
    const entry = ROBLOX_CONTENT.gallery.find((item) => item.slug === selectedSlug);
    if (!entry) {
      return (
        <div className="bg-[#F3F0E7] text-[#222822] pt-28 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            <h1 className="font-serif text-4xl font-medium text-[#102B23]">
              Roblox Entry Not Found
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('/roblox')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#102B23] text-[#F3F0E7]"
            >
              <ArrowLeft size={15} />
              <span>Return to Roblox Development</span>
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
              onClick={() => onNavigate('/roblox')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#A6B59F] hover:text-[#D5B477] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to 02 · Roblox Development</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#D5B477]">
                <span>{entry.index}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.category}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.status}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight">
                {entry.title}
              </h1>
              <p className="text-base text-[#DCD8CB] max-w-2xl leading-relaxed">
                {entry.summary}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: entry.title,
                    caption: entry.placeholderSlot,
                    src: entry.image ?? '',
                    alt: entry.imageAlt,
                  })
                }
                className="w-full text-left group relative block border border-[#C9C4B4] bg-[#DCD8CB] overflow-hidden"
              >
                <div className="aspect-[16/10] w-full">
                  <ResilientImage
                    src={entry.image ?? ''}
                    alt={entry.imageAlt}
                    fallbackTitle={entry.title}
                    fallbackSubtitle={entry.placeholderSlot}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#102B23] text-[#F3F0E7]">
                  <ZoomIn size={13} />
                  <span>Inspect</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 space-y-6 border-t lg:border-t-0 lg:border-l border-[#C9C4B4] pt-6 lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                Development Notes
              </p>
              <ul className="space-y-4 divide-y divide-[#C9C4B4]">
                {entry.notes.map((note, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 text-sm leading-relaxed text-[#4A5349]">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
      </div>
    );
  }

  const filteredGroups =
    activeSystemTab === 'all'
      ? ROBLOX_CONTENT.tacticalFps.systemGroups
      : ROBLOX_CONTENT.tacticalFps.systemGroups.filter((g) => g.id === activeSystemTab);

  const activeArea =
    ROBLOX_CONTENT.stealAFortune.areas[selectedAreaIdx] ??
    ROBLOX_CONTENT.stealAFortune.areas[0];

  return (
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-18 sm:pb-22 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
              {ROBLOX_CONTENT.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight">
              {ROBLOX_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#DCD8CB] max-w-2xl">
              {ROBLOX_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="p-6 sm:p-8 bg-[#193C30]/55 border border-[#244B3D] inline-flex flex-col items-center gap-4">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <ResilientImage
                  src={ROBLOX_CONTENT.logo}
                  alt={ROBLOX_CONTENT.logoAlt}
                  fallbackTitle="Roblox Studio"
                  className="w-full h-full object-contain scale-[1.01]"
                />
              </div>
              <span className="font-mono text-[11px] text-[#A6B59F]">
                Roblox Studio · Luau · Rojo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — MY DEVELOPMENT INTERESTS                                 */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#C9C4B4]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {ROBLOX_CONTENT.interestsSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {ROBLOX_CONTENT.interestsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {ROBLOX_CONTENT.interestsSection.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ROBLOX_CONTENT.interestsSection.groups.map((group) => (
              <Reveal key={group.index} className="space-y-4 border-t border-[#193C30] pt-5">
                <div className="flex items-center justify-between font-mono text-xs text-[#193C30]">
                  <span>{group.label}</span>
                  <span className="tabular-nums">{group.index}</span>
                </div>
                <ul className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
                  {group.items.map((item) => (
                    <li key={item} className="py-3 text-sm sm:text-base text-[#222822]">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION B — TACTICAL FPS — GAME SYSTEMS                              */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] py-18 sm:py-24 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#244B3D]">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#D5B477] uppercase tracking-wider">
                  {ROBLOX_CONTENT.tacticalFps.eyebrow}
                </span>
                <span aria-hidden="true" className="text-[#A6B59F]">·</span>
                <span className="px-2.5 py-0.5 border border-[#D5B477]/50 text-[#D5B477]">
                  {ROBLOX_CONTENT.tacticalFps.status}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
                {ROBLOX_CONTENT.tacticalFps.title}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 text-sm leading-relaxed text-[#DCD8CB]">
              <p>{ROBLOX_CONTENT.tacticalFps.summary}</p>
              <p className="font-mono text-xs text-[#A6B59F] border-t border-[#244B3D] pt-3">
                {ROBLOX_CONTENT.tacticalFps.ownershipNote}
              </p>
            </div>
          </Reveal>

          {/* System Group Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#244B3D] pb-4">
            {[
              { id: 'all', label: 'All 12 Planned Systems' },
              { id: 'combat', label: 'Arsenal & Combat (5)' },
              { id: 'movement', label: 'Movement & Mobility (3)' },
              { id: 'match', label: 'Match Loop & HUD (4)' },
            ].map((tab) => {
              const active = activeSystemTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveSystemTab(tab.id as 'all' | 'combat' | 'movement' | 'match')
                  }
                  className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#F3F0E7] text-[#102B23] border-[#F3F0E7]'
                      : 'bg-[#0A1D17] text-[#A6B59F] border-[#244B3D] hover:text-[#F3F0E7] hover:border-[#A6B59F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-10">
            {filteredGroups.map((group) => (
              <div key={group.id} className="space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#D5B477]">
                  {group.label}
                </h3>
                <div className="divide-y divide-[#244B3D] border-y border-[#244B3D]">
                  {group.items.map((sys, idx) => (
                    <div
                      key={sys.name}
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                    >
                      <span className="md:col-span-1 font-mono text-xs text-[#A6B59F] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="md:col-span-4 font-serif text-xl sm:text-2xl font-medium text-[#F3F0E7]">
                        {sys.name}
                      </span>
                      <span className="md:col-span-7 text-sm text-[#DCD8CB]">
                        {sys.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Editable FPS Project Screenshot Slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {ROBLOX_CONTENT.tacticalFps.screenshotSlots.map((slot) => (
              <div key={slot.id} className="border border-[#244B3D] bg-[#0A1D17]">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: slot.label,
                      caption: slot.caption,
                      src: slot.src,
                      alt: slot.caption,
                    })
                  }
                  className="w-full text-left block aspect-[16/9] overflow-hidden"
                >
                  <ResilientImage
                    src={slot.src}
                    alt={slot.caption}
                    fallbackTitle={slot.label}
                    fallbackSubtitle={slot.caption}
                    variant="evergreen"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>
                <div className="p-4 border-t border-[#244B3D] space-y-1">
                  <p className="font-mono text-xs text-[#D5B477]">{slot.label}</p>
                  <p className="text-xs text-[#A6B59F]">{slot.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — ARCHIVE / EARLIER PROJECTS: STEAL A FORTUNE              */}
      {/* ==================================================================== */}
      <section className="bg-[#DCD8CB] text-[#222822] py-18 sm:py-24 border-b border-[#B9B3A1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#B9B3A1]">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#193C30] uppercase tracking-wider">
                  {ROBLOX_CONTENT.stealAFortune.eyebrow}
                </span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#193C30]/40 text-[#102B23]">
                  {ROBLOX_CONTENT.stealAFortune.status}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {ROBLOX_CONTENT.stealAFortune.title}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 text-sm leading-relaxed text-[#4A5349]">
              <p>{ROBLOX_CONTENT.stealAFortune.summary}</p>
            </div>
          </Reveal>

          {/* 4-Step Loop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#B9B3A1] border border-[#B9B3A1]">
            {ROBLOX_CONTENT.stealAFortune.loopSteps.map((loop) => (
              <div key={loop.step} className="bg-[#F3F0E7] p-6 space-y-2.5">
                <p className="font-mono text-xs text-[#193C30] tabular-nums">
                  Loop {loop.step}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                  {loop.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5349]">{loop.detail}</p>
              </div>
            ))}
          </div>

          {/* Interactive 6-Area Progression Scale */}
          <div className="bg-[#F3F0E7] border border-[#C9C4B4] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9C4B4] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                  Planned District Progression Ladder
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#102B23]">
                  Six Escalating Zones
                </h3>
              </div>
              <span className="font-mono text-xs text-[#4A5349] tabular-nums">
                Zone {activeArea.tier} / 06
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {ROBLOX_CONTENT.stealAFortune.areas.map((area, idx) => {
                const selected = idx === selectedAreaIdx;
                return (
                  <button
                    key={area.tier}
                    type="button"
                    onClick={() => setSelectedAreaIdx(idx)}
                    className={`p-3 text-left border transition-colors ${
                      selected
                        ? 'bg-[#102B23] text-[#F3F0E7] border-[#102B23]'
                        : 'bg-[#DCD8CB]/45 text-[#222822] border-[#C9C4B4] hover:border-[#193C30]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] tabular-nums ${
                        selected ? 'text-[#D5B477]' : 'text-[#193C30]'
                      }`}
                    >
                      Tier {area.tier}
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium">
                      {area.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div className="space-y-1">
                <p className="font-serif text-2xl font-medium text-[#102B23]">
                  {activeArea.tier} — {activeArea.name}
                </p>
                <p className="text-sm text-[#4A5349]">{activeArea.note}</p>
              </div>
              <p className="font-mono text-[11px] text-[#4A5349] shrink-0">
                Includes crate rarities, base upgrades & monetisation hooks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION D — GAME DEVELOPMENT WORKFLOW                                */}
      {/* ==================================================================== */}
      <section className="bg-[#193C30] text-[#F3F0E7] py-18 sm:py-22 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#2A5545]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
                {ROBLOX_CONTENT.workflow.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
                {ROBLOX_CONTENT.workflow.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#DCD8CB]">
              {ROBLOX_CONTENT.workflow.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROBLOX_CONTENT.workflow.stages.map((stage) => (
              <Reveal
                key={stage.step}
                className="bg-[#102B23] border border-[#244B3D] p-6 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#D5B477]">
                  <span>{stage.step}</span>
                  <span className="text-[#A6B59F]">{stage.role}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#F3F0E7]">
                  {stage.tool}
                </h3>
                <p className="text-sm leading-relaxed text-[#DCD8CB]">{stage.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION E — ROBLOX PROJECT GALLERY                                   */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="border-b border-[#C9C4B4] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                Section E · Project Index & Gallery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102B23]">
                Roblox Builds, Concepts & Captures
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#193C30] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Visit The Game Vault</span>
              <ArrowRight size={15} />
            </button>
          </Reveal>

          <div className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
            {ROBLOX_CONTENT.gallery.map((item) => (
              <article
                key={item.slug}
                className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="aspect-[16/10] border border-[#C9C4B4] bg-[#DCD8CB] overflow-hidden">
                    <ResilientImage
                      src={item.image ?? ''}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.placeholderSlot}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#4A5349]">
                    <span className="text-[#193C30]">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="font-serif text-3xl font-medium text-[#102B23]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#4A5349]">
                    {item.summary}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/roblox/${item.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#102B23] hover:text-[#193C30] hover:underline"
                    >
                      <span>Open Project Notes</span>
                      <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          title: item.title,
                          caption: item.placeholderSlot,
                          src: item.image ?? '',
                          alt: item.imageAlt,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4A5349] hover:text-[#102B23]"
                    >
                      <ZoomIn size={13} />
                      <span>Preview Frame</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
