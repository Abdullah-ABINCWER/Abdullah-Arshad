import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ROBLOX_CONTENT } from '../data/roblox';
import { ResilientImage } from '../components/ResilientImage';
import {
  AnimatedDivider,
  ImageClipReveal,
  MaskedTextReveal,
  MOTION_TOKENS,
  Reveal,
  SectionEyebrow,
} from '../components/MotionPrimitives';
import {
  DirectionalSwap,
  SegmentedTabs,
  TabOption,
} from '../components/InteractiveUI';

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

const FPS_TAB_OPTIONS: TabOption<'all' | 'combat' | 'movement' | 'match'>[] = [
  { id: 'all', label: 'All Systems', badge: '12' },
  { id: 'combat', label: 'Arsenal & Combat', badge: '05' },
  { id: 'movement', label: 'Movement & Mobility', badge: '03' },
  { id: 'match', label: 'Match Loop & Bounds', badge: '04' },
];

const PIPELINE_STAGES = [
  { id: 0, label: 'Input Capture', desc: 'ContextActionService binds mouse, movement keys, and quick-swap intents.' },
  { id: 1, label: 'Module Logic', desc: 'Deterministic Luau state validation guards cooldowns, stamina, and hit traces.' },
  { id: 2, label: 'Studio Test', desc: 'Play Solo & local server sync verify responsive feel inside Arena geometry.' },
];

export function RobloxPage({ selectedSlug, onNavigate }: RobloxPageProps) {
  const prefersReduced = useReducedMotion();
  const [activeSystemTab, setActiveSystemTab] = useState<'all' | 'combat' | 'movement' | 'match'>('all');
  const [selectedSystemName, setSelectedSystemName] = useState<string>('Assault rifle');
  const [activePipelineNode, setActivePipelineNode] = useState<number>(1);
  const [selectedAreaIdx, setSelectedAreaIdx] = useState(0);
  const [areaDirection, setAreaDirection] = useState(1);

  if (selectedSlug) {
    const entryIndex = ROBLOX_CONTENT.gallery.findIndex((item) => item.slug === selectedSlug);
    const entry = entryIndex >= 0 ? ROBLOX_CONTENT.gallery[entryIndex] : undefined;
    if (!entry) {
      return (
        <div className="bg-[#101923] text-[#F0F2F4] pt-28 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            <h1 className="font-display text-4xl font-bold">Roblox Entry Not Found</h1>
            <button
              type="button"
              onClick={() => onNavigate('/roblox')}
              className="interactive-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923]"
            >
              <ArrowLeft size={15} />
              <span>Return to Roblox Development</span>
            </button>
          </div>
        </div>
      );
    }

    const prevEntry =
      ROBLOX_CONTENT.gallery[
        (entryIndex - 1 + ROBLOX_CONTENT.gallery.length) % ROBLOX_CONTENT.gallery.length
      ];
    const nextEntry =
      ROBLOX_CONTENT.gallery[(entryIndex + 1) % ROBLOX_CONTENT.gallery.length];

    return (
      <div className="bg-[#151B22] text-[#F0F2F4]">
        <section className="bg-[#101923] pt-28 pb-14 border-b border-[#354452]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/roblox')}
              className="interactive-press group inline-flex items-center gap-2 text-xs font-medium text-[#72C9E8] hover:text-[#F0F2F4] transition-colors"
            >
              <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-1" />
              <span className="link-underline">Back to 02 · Roblox Development</span>
            </button>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#72C9E8]">
                <span className="tabular-nums">{entry.index}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.category}</span>
                {entry.status && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A8B1BB]">{entry.status}</span>
                  </>
                )}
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
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="group relative block border border-[#354452] bg-[#0B1118] surface-architect overflow-hidden">
                  <ImageClipReveal>
                    {entry.slug === 'rojo-studio-workflow' ? (
                      <div className="aspect-[16/10] w-full bg-mat-recessed flex items-center justify-center p-8 sm:p-10">
                        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.52)] ring-1 ring-[#354452]/70 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <ResilientImage
                            src={entry.image ?? ''}
                            alt={entry.imageAlt}
                            fallbackTitle={entry.title}
                            fallbackSubtitle={entry.placeholderSlot}
                            variant="dark"
                            fit="contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <ResilientImage
                        src={entry.image ?? ''}
                        alt={entry.imageAlt}
                        fallbackTitle={entry.title}
                        fallbackSubtitle={entry.placeholderSlot}
                        variant="dark"
                        framed
                        fit="contain"
                        className="group-hover:scale-[1.02]"
                      />
                    )}
                  </ImageClipReveal>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                  Development Notes
                </p>
                <ul className="space-y-4 divide-y divide-[#354452] border-y border-[#354452] py-4">
                  {entry.notes.map((note, idx) => (
                    <li key={idx} className="pt-3 first:pt-0 text-sm leading-relaxed text-[#A8B1BB]">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-[#354452] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onNavigate(`/roblox/${prevEntry.slug}`)}
                className="interactive-press group p-5 text-left border border-[#354452] bg-[#101923] hover:border-[#477DFF] hover:bg-[#151B22] transition-colors space-y-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#72C9E8]">
                  <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-1" />
                  <span>Previous Entry</span>
                </span>
                <p className="font-display text-base font-semibold text-[#F0F2F4] group-hover:text-[#72C9E8] transition-colors">
                  {prevEntry.title}
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(`/roblox/${nextEntry.slug}`)}
                className="interactive-press group p-5 text-left sm:text-right border border-[#354452] bg-[#101923] hover:border-[#477DFF] hover:bg-[#151B22] transition-colors space-y-1"
              >
                <span className="inline-flex sm:justify-end items-center gap-1.5 text-xs text-[#72C9E8] w-full">
                  <span>Next Entry</span>
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <p className="font-display text-base font-semibold text-[#F0F2F4] group-hover:text-[#72C9E8] transition-colors">
                  {nextEntry.title}
                </p>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const allSystems = ROBLOX_CONTENT.tacticalFps.systemGroups.flatMap((g) =>
    g.items.map((item) => ({ ...item, groupLabel: g.label, groupId: g.id }))
  );
  const selectedSystem =
    allSystems.find((s) => s.name === selectedSystemName) ?? allSystems[0];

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
      {/* HERO — ROBLOX DEVELOPMENT                                            */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-16 sm:pb-20 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <SectionEyebrow>{ROBLOX_CONTENT.eyebrow}</SectionEyebrow>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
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

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#354452] text-xs text-[#A8B1BB]">
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono tabular-nums">
                <span>12 FPS Systems</span>
                <span aria-hidden="true" className="text-[#354452]">·</span>
                <span>06 Districts</span>
                <span aria-hidden="true" className="text-[#354452]">·</span>
                <span className="text-[#72C9E8]">Roblox Studio · Luau · Rojo</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 font-medium text-[#A8B1BB]">
                {[
                  { id: 'roblox-focus', label: 'Focus Areas' },
                  { id: 'roblox-fps', label: 'Tactical FPS' },
                  { id: 'roblox-archive', label: 'Steal A Fortune' },
                  { id: 'roblox-workflow', label: 'Pipeline' },
                ].map((anchor) => (
                  <a
                    key={anchor.id}
                    href={`#${anchor.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(anchor.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="link-underline hover:text-[#72C9E8] transition-colors whitespace-nowrap"
                  >
                    {anchor.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Reveal className="group w-full max-w-[280px] sm:max-w-[300px] border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] surface-architect transition-colors duration-200 flex flex-col">
              <div className="p-7 sm:p-8 bg-mat-recessed flex items-center justify-center">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.55)] ring-1 ring-[#354452]/70 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ResilientImage
                    src={ROBLOX_CONTENT.logo}
                    alt={ROBLOX_CONTENT.logoAlt}
                    fallbackTitle="Roblox Studio"
                    variant="dark"
                    priority
                    fit="contain"
                  />
                </div>
              </div>
              <div className="border-t border-[#354452] bg-[#0D151F] px-4 py-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-[#72C9E8] transition-colors group-hover:text-[#F0F2F4]">
                  Official Studio Identity
                </span>
                <span className="font-mono text-[10px] text-[#A8B1BB]">01</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION A — CORE ROBLOX DISCIPLINES                                  */}
      {/* ==================================================================== */}
      <section id="roblox-focus" className="scroll-mt-20 py-18 sm:py-22 border-b border-[#354452] bg-[#151B22]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow>
                {ROBLOX_CONTENT.interestsSection.eyebrow}
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.interestsSection.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {ROBLOX_CONTENT.interestsSection.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" />

          <div className="border-y border-[#354452] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#354452]">
            {ROBLOX_CONTENT.interestsSection.groups.map((group, idx) => (
              <Reveal
                key={group.index}
                delay={idx * 0.05}
                className="group/col py-7 md:px-7 first:md:pl-0 last:md:pr-0 space-y-4"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#72C9E8]">
                  <span>{group.label}</span>
                  <span className="tabular-nums text-[#477DFF] group-hover/col:text-[#72C9E8] transition-colors">
                    {group.index}
                  </span>
                </div>
                <ul className="divide-y divide-[#354452]/75">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 text-sm sm:text-base text-[#F0F2F4] transition-all duration-150 hover:text-[#72C9E8] hover:pl-1.5"
                    >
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
      {/* SECTION B — TACTICAL FPS ARCHITECTURE (UNIFIED WORKBENCH, NO SIDEBAR)*/}
      {/* ==================================================================== */}
      <section id="roblox-fps" className="scroll-mt-20 bg-[#101923] py-20 sm:py-24 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="text-[#72C9E8] uppercase tracking-wider">
                  {ROBLOX_CONTENT.tacticalFps.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.tacticalFps.title}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 text-sm leading-relaxed text-[#A8B1BB]">
              <p>{ROBLOX_CONTENT.tacticalFps.summary}</p>
              <p className="text-xs font-medium text-[#72C9E8] border-t border-[#354452] pt-3">
                {ROBLOX_CONTENT.tacticalFps.ownershipNote}
              </p>
            </div>
          </Reveal>

          <AnimatedDivider accentWidth="w-28" />

          {/* Category Filter Bar */}
          <SegmentedTabs
            options={FPS_TAB_OPTIONS}
            value={activeSystemTab}
            onChange={(next) => setActiveSystemTab(next)}
            layoutId="fps-tab-active"
            ariaLabel="Filter Tactical FPS systems"
          />

          {/* Full-Width Selected System Panel with Smooth Swap */}
          <div className="bg-[#151B22] border border-[#354452] surface-architect p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium text-[#A8B1BB] tabular-nums">
                  Module {String(allSystems.findIndex((s) => s.name === selectedSystem.name) + 1).padStart(2, '0')} / {String(allSystems.length).padStart(2, '0')}
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous system module"
                    onClick={() => {
                      const idx = allSystems.findIndex((s) => s.name === selectedSystem.name);
                      const prev = allSystems[(idx - 1 + allSystems.length) % allSystems.length];
                      if (prev) setSelectedSystemName(prev.name);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                  >
                    <ArrowLeft size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next system module"
                    onClick={() => {
                      const idx = allSystems.findIndex((s) => s.name === selectedSystem.name);
                      const next = allSystems[(idx + 1) % allSystems.length];
                      if (next) setSelectedSystemName(next.name);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#354452] bg-[#0B1118] text-[#A8B1BB] hover:border-[#477DFF] hover:text-[#F0F2F4]"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              <DirectionalSwap itemKey={selectedSystem.name} direction={1} className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#72C9E8]">
                  <span>{selectedSystem.groupLabel}</span>
                  <span aria-hidden="true" className="text-[#354452]">·</span>
                  <span className="text-[#A8B1BB]">Luau System Module</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                  {selectedSystem.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">
                  {selectedSystem.detail}
                </p>
              </DirectionalSwap>
            </div>

            <div className="lg:col-span-6 bg-[#0B1118] border border-[#354452] p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8B1BB]">
                <span className="uppercase tracking-wider">Luau Subsystem Flow</span>
                <span className="font-mono text-[11px] text-[#72C9E8] font-medium">
                  {SYSTEM_PIPELINE_TAGS[selectedSystem.name] ?? 'SharedModule → Client / Server'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#354452] text-center text-xs font-medium">
                {PIPELINE_STAGES.map((stage) => {
                  const isActiveNode = activePipelineNode === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActivePipelineNode(stage.id)}
                      className={`interactive-press relative min-h-[38px] py-2 px-2 border transition-colors ${
                        isActiveNode
                          ? 'border-[#477DFF] text-[#72C9E8]'
                          : 'border-[#354452] bg-[#101923] text-[#A8B1BB] hover:border-[#72C9E8]/60 hover:text-[#F0F2F4]'
                      }`}
                    >
                      {isActiveNode && (
                        <motion.span
                          layoutId="fps-pipeline-node"
                          transition={prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.stiff}
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#202B36]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span className="font-mono text-[10px] opacity-75">0{stage.id + 1}</span>
                        <span>{stage.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="h-[2px] w-full bg-[#151B22] overflow-hidden">
                <div
                  className="h-full bg-[#477DFF] transition-transform duration-300 origin-left"
                  style={{ transform: `scaleX(${(activePipelineNode + 1) / 3})` }}
                />
              </div>
              <DirectionalSwap itemKey={`${selectedSystem.name}-${activePipelineNode}`} direction={1} variant="panel">
                <p className="text-xs text-[#A8B1BB] leading-relaxed min-h-[32px]">
                  <strong className="text-[#F0F2F4] font-semibold">{selectedSystem.name}:</strong>{' '}
                  {PIPELINE_STAGES[activePipelineNode]?.desc}
                </p>
              </DirectionalSwap>
            </div>
          </div>

          {/* Balanced Systems Ledger with Animated Filter Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSystemTab}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease }}
              className="space-y-8"
            >
              {filteredGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#72C9E8]">
                    {group.label}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#354452]">
                    {group.items.map((sys, idx) => {
                      const isSelected = selectedSystem.name === sys.name;
                      const isOddTrailing =
                        group.items.length % 2 === 1 && idx === group.items.length - 1;
                      return (
                        <button
                          key={sys.name}
                          type="button"
                          onClick={() => setSelectedSystemName(sys.name)}
                          className={`group interactive-press relative text-left p-5 border-r border-b border-[#354452] transition-colors space-y-1.5 ${
                            isOddTrailing ? 'md:col-span-2' : ''
                          } ${
                            isSelected
                              ? 'bg-[#202B36] text-[#F0F2F4]'
                              : 'bg-[#101923] hover:bg-[#151B22] text-[#A8B1BB]'
                          }`}
                        >
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-[2px] bg-[#477DFF]"
                            />
                          )}
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`font-display text-lg font-semibold transition-colors ${
                                isSelected ? 'text-[#72C9E8]' : 'text-[#F0F2F4] group-hover:text-[#72C9E8]'
                              }`}
                            >
                              {sys.name}
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-semibold tabular-nums">
                              {isSelected && (
                                <span className="text-[10px] uppercase tracking-wider text-[#72C9E8]">
                                  Selected
                                </span>
                              )}
                              <span className="text-[#477DFF]">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#A8B1BB] leading-relaxed">
                            {sys.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Studio Screenshot Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {ROBLOX_CONTENT.tacticalFps.screenshotSlots.map((slot) => (
              <div
                key={slot.id}
                className="group border border-[#354452] hover:border-[#477DFF] bg-[#0B1118] surface-architect overflow-hidden transition-colors duration-200 flex flex-col"
              >
                <ImageClipReveal className="w-full">
                  <div className="aspect-[16/10] w-full bg-[#0B1118] overflow-hidden">
                    <ResilientImage
                      src={slot.src}
                      alt={slot.caption}
                      fallbackTitle={slot.label}
                      fallbackSubtitle={slot.caption}
                      variant="dark"
                      fit="contain"
                      className="group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageClipReveal>
                <div className="border-t border-[#354452] bg-[#0D151F] p-4 sm:p-5 space-y-1">
                  <p className="text-xs font-semibold text-[#72C9E8] transition-colors group-hover:text-[#F0F2F4]">
                    {slot.label}
                  </p>
                  <p className="text-xs text-[#A8B1BB] leading-relaxed">{slot.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION C — EARLIER CONCEPT: STEAL A FORTUNE (#EEF1F5 ARCHIVE)       */}
      {/* ==================================================================== */}
      <section id="roblox-archive" className="scroll-mt-20 bg-[#EEF1F5] text-[#101923] py-20 sm:py-24 border-b border-[#CFD7E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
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

          <div className="border-y border-[#CFD7E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#CFD7E2]">
            {ROBLOX_CONTENT.stealAFortune.loopSteps.map((loop) => (
              <div
                key={loop.step}
                className="py-6 px-4 sm:px-6 first:sm:pl-4 last:sm:pr-4 space-y-2 transition-colors duration-200 hover:bg-white/70"
              >
                <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  Loop {loop.step}
                </p>
                <h3 className="font-display text-xl font-bold text-[#101923]">
                  {loop.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#455261]">{loop.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#CFD7E2] surface-archival p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFD7E2] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Zone Escalation Ladder
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101923]">
                  Six Progression Areas
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[#455261] tabular-nums">
                  Zone {activeArea.tier} / 06
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous zone tier"
                    onClick={() => {
                      const prev =
                        (selectedAreaIdx - 1 + ROBLOX_CONTENT.stealAFortune.areas.length) %
                        ROBLOX_CONTENT.stealAFortune.areas.length;
                      setAreaDirection(-1);
                      setSelectedAreaIdx(prev);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#CFD7E2] bg-[#EEF1F5] text-[#455261] hover:border-[#2563EB] hover:text-[#101923]"
                  >
                    <ArrowLeft size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next zone tier"
                    onClick={() => {
                      const next =
                        (selectedAreaIdx + 1) % ROBLOX_CONTENT.stealAFortune.areas.length;
                      setAreaDirection(1);
                      setSelectedAreaIdx(next);
                    }}
                    className="interactive-press inline-flex items-center justify-center w-8 h-8 border border-[#CFD7E2] bg-[#EEF1F5] text-[#455261] hover:border-[#2563EB] hover:text-[#101923]"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {ROBLOX_CONTENT.stealAFortune.areas.map((area, idx) => {
                const selected = idx === selectedAreaIdx;
                return (
                  <button
                    key={area.tier}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setAreaDirection(idx >= selectedAreaIdx ? 1 : -1);
                      setSelectedAreaIdx(idx);
                    }}
                    className={`interactive-press relative p-3.5 text-left border transition-colors ${
                      selected
                        ? 'border-[#2563EB] text-white'
                        : 'bg-[#EEF1F5] text-[#455261] border-[#CFD7E2] hover:border-[#2563EB] hover:bg-white hover:text-[#101923]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="saf-zone-active"
                        transition={
                          prefersReduced ? { duration: 0.01 } : MOTION_TOKENS.spring.stiff
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#101923]"
                      />
                    )}
                    <span
                      className={`relative z-10 block font-mono text-[11px] font-semibold tabular-nums ${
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

            {/* Linear Escalation Scale Meter */}
            <div className="h-1 w-full bg-[#EEF1F5] overflow-hidden">
              <div
                className="h-full bg-[#2563EB] transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${(selectedAreaIdx + 1) / ROBLOX_CONTENT.stealAFortune.areas.length})`,
                }}
              />
            </div>

            <DirectionalSwap itemKey={activeArea.tier} direction={areaDirection}>
              <div className="pt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display text-2xl font-bold text-[#101923]">
                    {activeArea.tier} — {activeArea.name}
                  </p>
                  <p className="text-sm text-[#455261]">{activeArea.note}</p>
                </div>
                <p className="text-xs font-medium text-[#2563EB] shrink-0">
                  Includes money crates, timers & base progression
                </p>
              </div>
            </DirectionalSwap>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION D — WORKFLOW PIPELINE                                        */}
      {/* ==================================================================== */}
      <section id="roblox-workflow" className="scroll-mt-20 bg-[#101923] py-18 sm:py-22 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <SectionEyebrow>
                {ROBLOX_CONTENT.workflow.eyebrow}
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {ROBLOX_CONTENT.workflow.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {ROBLOX_CONTENT.workflow.intro}
            </p>
          </Reveal>

          <AnimatedDivider accentWidth="w-24" />

          <div className="border-y border-[#354452] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#354452]">
            {ROBLOX_CONTENT.workflow.stages.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.05}
                className="group relative py-7 px-4 md:px-6 first:md:pl-4 last:md:pr-4 space-y-3 transition-colors duration-200 hover:bg-[#151B22]/85"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#477DFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <div className="flex items-center justify-between text-xs font-medium text-[#72C9E8]">
                  <span className="tabular-nums">{stage.step}</span>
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
          <Reveal className="border-b border-[#354452] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <SectionEyebrow>
                Section E · Project Index
              </SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Roblox Concepts, Builds & Captures
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/game-vault')}
              className="interactive-press group inline-flex items-center gap-1.5 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8] whitespace-nowrap shrink-0"
            >
              <span className="link-underline">Visit The Game Vault</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </Reveal>

          <div className="divide-y divide-[#354452] border-b border-[#354452]">
            {ROBLOX_CONTENT.gallery.map((item) => (
              <article
                key={item.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/roblox/${item.slug}`)}
                    className="interactive-press block w-full text-left aspect-[16/10] border border-[#354452] group-hover:border-[#477DFF] bg-[#0B1118] surface-architect overflow-hidden transition-colors"
                  >
                    <ImageClipReveal className="w-full h-full">
                      {item.slug === 'rojo-studio-workflow' ? (
                        <div className="aspect-[16/10] w-full bg-mat-recessed flex items-center justify-center p-6 sm:p-8">
                          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[22%] overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.52)] ring-1 ring-[#354452]/70 transition-transform duration-500 group-hover:scale-[1.03]">
                            <ResilientImage
                              src={item.image ?? ''}
                              alt={item.imageAlt}
                              fallbackTitle={item.title}
                              fallbackSubtitle={item.placeholderSlot}
                              variant="dark"
                              fit="contain"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] w-full bg-[#0B1118] overflow-hidden">
                          <ResilientImage
                            src={item.image ?? ''}
                            alt={item.imageAlt}
                            fallbackTitle={item.title}
                            fallbackSubtitle={item.placeholderSlot}
                            variant="dark"
                            fit="contain"
                            className="group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                    </ImageClipReveal>
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#A8B1BB]">
                    <span className="text-[#477DFF] tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    {item.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#72C9E8]">{item.status}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#F0F2F4] transition-colors duration-200 group-hover:text-[#72C9E8]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                    {item.summary}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/roblox/${item.slug}`)}
                      className="interactive-press group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#477DFF] hover:text-[#72C9E8]"
                    >
                      <span className="link-underline">Open Project Notes</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
