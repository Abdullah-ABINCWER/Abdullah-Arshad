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
        <div className="bg-[#101923] text-[#F0F2F4] pt-28 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            <h1 className="font-display text-4xl font-bold">Roblox Entry Not Found</h1>
            <button
              type="button"
              onClick={() => onNavigate('/roblox')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4]"
            >
              <ArrowLeft size={15} />
              <span>Return to Roblox Development</span>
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
              onClick={() => onNavigate('/roblox')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to 02 · Roblox Development</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{entry.index}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.category}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.status}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                {entry.title}
              </h1>
              <p className="text-base text-[#A8B1BB] max-w-2xl leading-relaxed">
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
                className="w-full text-left group relative block border border-[#283542] bg-[#0B1118] overflow-hidden"
              >
                <div className="aspect-[16/10] w-full">
                  <ResilientImage
                    src={entry.image ?? ''}
                    alt={entry.imageAlt}
                    fallbackTitle={entry.title}
                    fallbackSubtitle={entry.placeholderSlot}
                    variant="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923] border border-[#283542] text-[#F0F2F4]">
                  <ZoomIn size={13} />
                  <span>Inspect</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 space-y-6 border-t lg:border-t-0 lg:border-l border-[#283542] pt-6 lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Development Notes
              </p>
              <ul className="space-y-4 divide-y divide-[#283542]">
                {entry.notes.map((note, idx) => (
                  <li key={idx} className="pt-3 first:pt-0 text-sm leading-relaxed text-[#A8B1BB]">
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
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {ROBLOX_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
              {ROBLOX_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-2xl">
              {ROBLOX_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="p-6 sm:p-8 bg-[#151B22] border border-[#283542] inline-flex flex-col items-center gap-4">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.42)]">
                <ResilientImage
                  src={ROBLOX_CONTENT.logo}
                  alt={ROBLOX_CONTENT.logoAlt}
                  fallbackTitle="Roblox Studio"
                  variant="dark"
                  className="w-full h-full object-contain scale-[1.01]"
                />
              </div>
              <span className="font-mono text-[11px] text-[#72C9E8]">
                Roblox Studio · Lua / Luau · Rojo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — CORE ROBLOX DISCIPLINES                                  */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-22 border-b border-[#283542] bg-[#151B22]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {ROBLOX_CONTENT.interestsSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.interestsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {ROBLOX_CONTENT.interestsSection.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ROBLOX_CONTENT.interestsSection.groups.map((group) => (
              <Reveal key={group.index} className="space-y-4 border-t-2 border-[#477DFF] pt-5">
                <div className="flex items-center justify-between font-mono text-xs text-[#72C9E8]">
                  <span>{group.label}</span>
                  <span className="tabular-nums">{group.index}</span>
                </div>
                <ul className="divide-y divide-[#283542] border-b border-[#283542]">
                  {group.items.map((item) => (
                    <li key={item} className="py-3 text-sm sm:text-base text-[#F0F2F4]">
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
      {/* SECTION B — FEATURED PROJECT: TACTICAL FPS — GAME SYSTEMS            */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#283542]">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#72C9E8] uppercase tracking-wider">
                  {ROBLOX_CONTENT.tacticalFps.eyebrow}
                </span>
                <span aria-hidden="true" className="text-[#A8B1BB]">·</span>
                <span className="px-2.5 py-0.5 border border-[#477DFF] bg-[#477DFF]/15 text-[#72C9E8]">
                  {ROBLOX_CONTENT.tacticalFps.status}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.tacticalFps.title}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 text-sm leading-relaxed text-[#A8B1BB]">
              <p>{ROBLOX_CONTENT.tacticalFps.summary}</p>
              <p className="font-mono text-xs text-[#72C9E8] border-t border-[#283542] pt-3">
                {ROBLOX_CONTENT.tacticalFps.ownershipNote}
              </p>
            </div>
          </Reveal>

          <div className="flex flex-wrap items-center gap-2 border-b border-[#283542] pb-4">
            {[
              { id: 'all', label: 'All 12 Systems' },
              { id: 'combat', label: 'Arsenal & Combat (5)' },
              { id: 'movement', label: 'Movement & Mobility (3)' },
              { id: 'match', label: 'Match Loop & Bounds (4)' },
            ].map((tab) => {
              const active = activeSystemTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveSystemTab(tab.id as 'all' | 'combat' | 'movement' | 'match')
                  }
                  className={`px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#477DFF] text-[#F0F2F4] border-[#477DFF]'
                      : 'bg-[#151B22] text-[#A8B1BB] border-[#283542] hover:text-[#F0F2F4] hover:border-[#72C9E8]'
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
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                  {group.label}
                </h3>
                <div className="divide-y divide-[#283542] border-y border-[#283542]">
                  {group.items.map((sys, idx) => (
                    <div
                      key={sys.name}
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                    >
                      <span className="md:col-span-1 font-mono text-xs text-[#477DFF] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="md:col-span-4 font-display text-lg sm:text-xl font-semibold text-[#F0F2F4]">
                        {sys.name}
                      </span>
                      <span className="md:col-span-7 text-sm text-[#A8B1BB]">
                        {sys.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {ROBLOX_CONTENT.tacticalFps.screenshotSlots.map((slot) => (
              <div key={slot.id} className="border border-[#283542] bg-[#0B1118]">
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
                    variant="dark"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>
                <div className="p-4 border-t border-[#283542] space-y-1">
                  <p className="font-mono text-xs text-[#72C9E8]">{slot.label}</p>
                  <p className="text-xs text-[#A8B1BB]">{slot.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — ARCHIVED PROJECT: STEAL A FORTUNE                        */}
      {/* ==================================================================== */}
      <section className="bg-[#F0F2F4] text-[#101923] py-18 sm:py-24 border-b border-[#D3D9E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-[#C4CCD4]">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#477DFF] uppercase tracking-wider">
                  {ROBLOX_CONTENT.stealAFortune.eyebrow}
                </span>
                <span aria-hidden="true">·</span>
                <span className="px-2.5 py-0.5 border border-[#E5A94C] bg-[#E5A94C]/15 text-[#7A5212]">
                  {ROBLOX_CONTENT.stealAFortune.status}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101923]">
                {ROBLOX_CONTENT.stealAFortune.title}
              </h2>
            </div>

            <div className="lg:col-span-5 text-sm leading-relaxed text-[#3B4652]">
              <p>{ROBLOX_CONTENT.stealAFortune.summary}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C4CCD4] border border-[#C4CCD4]">
            {ROBLOX_CONTENT.stealAFortune.loopSteps.map((loop) => (
              <div key={loop.step} className="bg-[#FFFFFF] p-6 space-y-2.5">
                <p className="font-mono text-xs text-[#477DFF] tabular-nums">
                  Loop {loop.step}
                </p>
                <h3 className="font-display text-xl font-bold text-[#101923]">
                  {loop.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3B4652]">{loop.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#FFFFFF] border border-[#C4CCD4] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E7EC] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#477DFF]">
                  Zone Escalation Ladder
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101923]">
                  Six Progression Areas
                </h3>
              </div>
              <span className="font-mono text-xs text-[#3B4652] tabular-nums">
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
                        ? 'bg-[#101923] text-[#F0F2F4] border-[#477DFF]'
                        : 'bg-[#F0F2F4] text-[#101923] border-[#C4CCD4] hover:border-[#477DFF]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] tabular-nums ${
                        selected ? 'text-[#72C9E8]' : 'text-[#477DFF]'
                      }`}
                    >
                      Tier {area.tier}
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-semibold">
                      {area.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-2xl font-bold text-[#101923]">
                  {activeArea.tier} — {activeArea.name}
                </p>
                <p className="text-sm text-[#3B4652]">{activeArea.note}</p>
              </div>
              <p className="font-mono text-[11px] text-[#4A5562] shrink-0">
                Includes money crates, timers & base progression
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION D — WORKFLOW PIPELINE                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {ROBLOX_CONTENT.workflow.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.workflow.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {ROBLOX_CONTENT.workflow.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROBLOX_CONTENT.workflow.stages.map((stage) => (
              <Reveal
                key={stage.step}
                className="bg-[#151B22] border border-[#283542] p-6 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#72C9E8]">
                  <span>{stage.step}</span>
                  <span className="text-[#A8B1BB]">{stage.role}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F4]">
                  {stage.tool}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{stage.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION E — ROBLOX SHOWCASE INDEX                                    */}
      {/* ==================================================================== */}
      <section className="bg-[#151B22] py-18 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="border-b border-[#283542] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                Section E · Project Index
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Roblox Concepts, Builds & Captures
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] whitespace-nowrap shrink-0"
            >
              <span>Visit The Game Vault</span>
              <ArrowRight size={15} />
            </button>
          </Reveal>

          <div className="divide-y divide-[#283542] border-b border-[#283542]">
            {ROBLOX_CONTENT.gallery.map((item) => (
              <article
                key={item.slug}
                className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="aspect-[16/10] border border-[#283542] bg-[#0B1118] overflow-hidden">
                    <ResilientImage
                      src={item.image ?? ''}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.placeholderSlot}
                      variant="dark"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A8B1BB]">
                    <span className="text-[#477DFF]">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#72C9E8]">{item.status}</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#F0F2F4]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                    {item.summary}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/roblox/${item.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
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
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A8B1BB] hover:text-[#F0F2F4]"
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
