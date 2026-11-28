import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ZoomIn } from 'lucide-react';
import { ROBLOX_CONTENT } from '../data/roblox';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

interface RobloxPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

const SYSTEM_PIPELINE_TAGS: Record<string, string> = {
  'Assault rifle': 'WeaponController → Recoil & Raycast Module',
  Handgun: 'WeaponController → Sidearm Quick-Swap State',
  'First-person combat': 'CameraViewmodel → Hit Validation Loop',
  'Fist melee': 'MeleeState → Unarmed Strike Trace',
  'Grenade utility': 'ProjectileUtility → Physics Arc & Fuse',
  Sprint: 'LocomotionRig → Sprint Speed Modifier',
  Dash: 'MobilityImpulse → Cooldown Vector Burst',
  'Conditional double jump': 'UnarmedCheck → Double-Jump Impulse',
  Deployment: 'MatchDirector → Studio Spawn Pad Routing',
  'Match timer': 'RoundClock → Replicated Timer State',
  'Score system': 'LedgerService → Elimination Tally Loop',
  'Map boundaries': 'ArenaBounds → Spatial Containment Volumes',
};

export function RobloxPage({ selectedSlug, onNavigate }: RobloxPageProps) {
  const [activeSystemTab, setActiveSystemTab] = useState<'all' | 'combat' | 'movement' | 'match'>('all');
  const [inspectedSystemName, setInspectedSystemName] = useState<string>('Assault rifle');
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
              className="group inline-flex items-center gap-2 text-xs font-mono text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              <span>Back to 02 · Roblox Development</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#72C9E8]">
                <span>{entry.index}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A8B1BB]">{entry.status}</span>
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
                data-cursor="interactive"
                data-cursor-label="Inspect"
                onClick={() =>
                  setLightbox({
                    title: entry.title,
                    caption: entry.placeholderSlot,
                    src: entry.image ?? '',
                    alt: entry.imageAlt,
                  })
                }
                className="w-full text-left group relative block border border-[#283542] hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors"
              >
                <ImageClipReveal>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={entry.image ?? ''}
                      alt={entry.imageAlt}
                      fallbackTitle={entry.title}
                      fallbackSubtitle={entry.placeholderSlot}
                      variant="dark"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageClipReveal>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923]/95 border border-[#283542] text-[#F0F2F4]">
                  <ZoomIn size={13} />
                  <span>Inspect</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 space-y-6 pt-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Development Notes
              </p>
              <ul className="space-y-4 divide-y divide-[#283542] border-y border-[#283542] py-4">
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

  const allSystems = ROBLOX_CONTENT.tacticalFps.systemGroups.flatMap((g) =>
    g.items.map((item) => ({ ...item, groupLabel: g.label, groupId: g.id }))
  );
  const inspectedSystem =
    allSystems.find((s) => s.name === inspectedSystemName) ?? allSystems[0];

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
      {/* HERO — DEVELOPMENT HEADQUARTERS                                      */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {ROBLOX_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
              <MaskedTextReveal
                lines={[
                  { text: 'WORLDS ARE BUILT.' },
                  { text: 'EXPERIENCES ARE ENGINEERED.', accent: true },
                ]}
              />
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB] max-w-2xl">
              {ROBLOX_CONTENT.subtitle}
            </p>

            <div className="pt-4 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#283542] font-mono text-xs text-[#A8B1BB] tabular-nums">
              <span>12 Planned FPS Systems</span>
              <span aria-hidden="true">·</span>
              <span>6 Archived Progression Districts</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#72C9E8]">Roblox Studio · Luau · Rojo</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Reveal className="p-6 sm:p-8 bg-[#0B1118] border border-[#283542] inline-flex flex-col items-center gap-4">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
                <ResilientImage
                  src={ROBLOX_CONTENT.logo}
                  alt={ROBLOX_CONTENT.logoAlt}
                  fallbackTitle="Roblox Studio"
                  variant="dark"
                  className="w-full h-full object-contain scale-[1.01]"
                />
              </div>
              <span className="font-mono text-[11px] text-[#72C9E8]">
                Official Studio Identity
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — CORE ROBLOX DISCIPLINES (HAIRLINE SPLIT COLUMNS)         */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-22 border-b border-[#283542] bg-[#151B22]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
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

          <AnimatedDivider accentWidth="w-24" />

          <div className="border-y border-[#283542] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#283542]">
            {ROBLOX_CONTENT.interestsSection.groups.map((group, idx) => (
              <Reveal
                key={group.index}
                delay={idx * 0.06}
                className="py-7 md:px-7 first:md:pl-0 last:md:pr-0 space-y-4"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#72C9E8]">
                  <span>{group.label}</span>
                  <span className="tabular-nums text-[#477DFF]">{group.index}</span>
                </div>
                <ul className="divide-y divide-[#283542]/75">
                  {group.items.map((item) => (
                    <li key={item} className="py-2.5 text-sm sm:text-base text-[#F0F2F4]">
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
      {/* SECTION B — FEATURED: TACTICAL FPS BLUEPRINT WORKBENCH               */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-20 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#72C9E8] uppercase tracking-wider">
                  {ROBLOX_CONTENT.tacticalFps.eyebrow}
                </span>
                <span aria-hidden="true" className="text-[#A8B1BB]">·</span>
                <span className="text-[#477DFF]">{ROBLOX_CONTENT.tacticalFps.status}</span>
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

          <AnimatedDivider accentWidth="w-28" />

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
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
                  className={`relative px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F0F2F4] border-[#477DFF]'
                      : 'bg-[#151B22] text-[#A8B1BB] border-[#283542] hover:text-[#F0F2F4] hover:border-[#72C9E8]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fps-tab-active"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#477DFF]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-8">
              {filteredGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                    {group.label}
                  </h3>
                  <div className="divide-y divide-[#283542] border-y border-[#283542]">
                    {group.items.map((sys, idx) => {
                      const isInspected = inspectedSystem.name === sys.name;
                      return (
                        <button
                          key={sys.name}
                          type="button"
                          onClick={() => setInspectedSystemName(sys.name)}
                          className={`w-full text-left py-4 px-3 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline transition-colors ${
                            isInspected
                              ? 'bg-[#151B22] text-[#F0F2F4]'
                              : 'hover:bg-[#151B22]/60 text-[#A8B1BB]'
                          }`}
                        >
                          <span className="sm:col-span-1 font-mono text-xs text-[#477DFF] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`sm:col-span-5 font-display text-lg font-semibold ${
                              isInspected ? 'text-[#72C9E8]' : 'text-[#F0F2F4]'
                            }`}
                          >
                            {sys.name}
                          </span>
                          <span className="sm:col-span-6 text-xs sm:text-sm text-[#A8B1BB] truncate">
                            {sys.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#151B22] border border-[#283542] p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#72C9E8] pb-3 border-b border-[#283542]">
                <span>System Architecture Inspector</span>
                <span>In Development</span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs text-[#477DFF]">{inspectedSystem.groupLabel}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                  {inspectedSystem.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">
                  {inspectedSystem.detail}
                </p>
              </div>

              <div className="bg-[#0B1118] border border-[#283542] p-4 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A8B1BB]">
                  Luau Subsystem Flow
                </p>
                <p className="font-mono text-xs text-[#72C9E8]">
                  {SYSTEM_PIPELINE_TAGS[inspectedSystem.name] ?? 'SharedModule → Client / Server Loop'}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#283542] text-center font-mono text-[10px]">
                  <div className="py-2 px-1.5 border border-[#283542] bg-[#101923] text-[#F0F2F4]">
                    Input Capture
                  </div>
                  <div className="py-2 px-1.5 border border-[#477DFF]/60 bg-[#101923] text-[#72C9E8]">
                    Module Logic
                  </div>
                  <div className="py-2 px-1.5 border border-[#283542] bg-[#101923] text-[#A8B1BB]">
                    Studio Test
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#A8B1BB] leading-relaxed">
                Select any system from the list to inspect its planned role inside the Roblox Studio build.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {ROBLOX_CONTENT.tacticalFps.screenshotSlots.map((slot) => (
              <div key={slot.id} className="group space-y-3">
                <button
                  type="button"
                  data-cursor="interactive"
                  data-cursor-label="Inspect"
                  onClick={() =>
                    setLightbox({
                      title: slot.label,
                      caption: slot.caption,
                      src: slot.src,
                      alt: slot.caption,
                    })
                  }
                  className="w-full text-left block aspect-[16/9] border border-[#283542] group-hover:border-[#477DFF] bg-[#0B1118] overflow-hidden transition-colors"
                >
                  <ImageClipReveal>
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <ResilientImage
                        src={slot.src}
                        alt={slot.caption}
                        fallbackTitle={slot.label}
                        fallbackSubtitle={slot.caption}
                        variant="dark"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </ImageClipReveal>
                </button>
                <div className="flex items-center justify-between gap-4 border-b border-[#283542] pb-3">
                  <div className="space-y-0.5">
                    <p className="font-mono text-xs text-[#72C9E8]">{slot.label}</p>
                    <p className="text-xs text-[#A8B1BB]">{slot.caption}</p>
                  </div>
                  <ZoomIn size={14} className="text-[#477DFF] shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — EARLIER CONCEPT: STEAL A FORTUNE (#EEF1F5 ARCHIVE)       */}
      {/* ==================================================================== */}
      <section className="bg-[#EEF1F5] text-[#101923] py-20 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#2563EB] uppercase tracking-wider">
                  {ROBLOX_CONTENT.stealAFortune.eyebrow}
                </span>
                <span aria-hidden="true" className="text-[#455261]">·</span>
                <span className="text-[#455261]">
                  {ROBLOX_CONTENT.stealAFortune.status} · Not Released
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101923]">
                {ROBLOX_CONTENT.stealAFortune.title}
              </h2>
            </div>

            <div className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#3B4652]">
              <p>{ROBLOX_CONTENT.stealAFortune.summary}</p>
            </div>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" tone="light" />

          {/* 4-Step Loop Strip */}
          <div className="border-y border-[#CFD7E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#CFD7E2]">
            {ROBLOX_CONTENT.stealAFortune.loopSteps.map((loop) => (
              <div key={loop.step} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2">
                <p className="font-mono text-xs text-[#2563EB] tabular-nums">
                  Loop {loop.step}
                </p>
                <h3 className="font-display text-xl font-bold text-[#101923]">
                  {loop.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#455261]">{loop.detail}</p>
              </div>
            ))}
          </div>

          {/* Interactive Six-District Progression Explorer */}
          <div className="bg-white border border-[#CFD7E2] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFD7E2] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  Zone Escalation Ladder
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101923]">
                  Six Progression Areas
                </h3>
              </div>
              <span className="font-mono text-xs text-[#455261] tabular-nums">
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
                    className={`relative p-3.5 text-left border transition-colors ${
                      selected
                        ? 'border-[#2563EB] text-white'
                        : 'bg-[#EEF1F5] text-[#455261] border-[#CFD7E2] hover:border-[#2563EB] hover:text-[#101923]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="saf-zone-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#101923]"
                      />
                    )}
                    <span
                      className={`relative z-10 block font-mono text-[10px] tabular-nums ${
                        selected ? 'text-[#72C9E8]' : 'text-[#2563EB]'
                      }`}
                    >
                      Tier {area.tier}
                    </span>
                    <span className="relative z-10 mt-1 block text-xs sm:text-sm font-semibold">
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
                <p className="text-sm text-[#455261]">{activeArea.note}</p>
              </div>
              <p className="font-mono text-[11px] text-[#2563EB] shrink-0">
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
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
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

          <AnimatedDivider accentWidth="w-24" />

          <div className="border-y border-[#283542] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#283542]">
            {ROBLOX_CONTENT.workflow.stages.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.05}
                className="py-7 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3"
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
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] whitespace-nowrap shrink-0"
            >
              <span className="link-underline">Visit The Game Vault</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </Reveal>

          <div className="divide-y divide-[#283542] border-b border-[#283542]">
            {ROBLOX_CONTENT.gallery.map((item) => (
              <article
                key={item.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                <div className="lg:col-span-5">
                  <div
                    onClick={() => onNavigate(`/roblox/${item.slug}`)}
                    data-cursor="interactive"
                    data-cursor-label="Inspect"
                    className="aspect-[16/10] border border-[#283542] group-hover:border-[#477DFF] bg-[#0B1118] overflow-hidden cursor-pointer transition-colors"
                  >
                    <ImageClipReveal>
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={item.image ?? ''}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          fallbackSubtitle={item.placeholderSlot}
                          variant="dark"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </ImageClipReveal>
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
                      className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
                    >
                      <span className="link-underline">Open Project Notes</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      />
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
