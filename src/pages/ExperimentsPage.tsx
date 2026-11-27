import { ArrowRight, Compass } from 'lucide-react';
import { EXPERIMENTS } from '../data/experiments';
import {
  BotanicalLatticeStudy,
  ContourFlowCanvas,
  CyclotronSimulator,
  VelocityCurveStudy,
} from '../components/InteractiveExperiments';
import { Reveal } from '../components/MotionPrimitives';

interface ExperimentsPageProps {
  onNavigate: (path: string) => void;
}

export function ExperimentsPage({ onNavigate }: ExperimentsPageProps) {
  return (
    <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        <Reveal className="pb-10 border-b border-[#D9D6C9] max-w-3xl space-y-4">
          <p className="font-mono text-xs text-[#1D4435]">
            Interactive Laboratory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
            Experiments & Interactive Concepts
          </h1>
          <p className="text-base leading-relaxed text-[#3D453C]">
            Small working prototypes connecting physics, motion timing, organic geometry, and spatial software. Every module runs live in the browser.
          </p>
        </Reveal>

        <div className="space-y-16">
          {EXPERIMENTS.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.05}>
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 border-b border-[#D9D6C9]">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#4E574D]">
                    <span className="font-mono text-[#1D4435] tabular-nums">{exp.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.status}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#142D25]">
                    {exp.title}
                  </h2>

                  <p className="text-xs font-medium text-[#1D4435]">
                    {exp.discipline}
                  </p>

                  <p className="text-[15px] leading-relaxed text-[#3D453C]">
                    {exp.summary}
                  </p>

                  <div className="pt-3 border-t border-[#D9D6C9] space-y-1">
                    <p className="text-xs font-medium text-[#142D25]">Observation</p>
                    <p className="text-sm italic font-serif text-[#4E574D]">
                      “{exp.hypothesis}”
                    </p>
                  </div>

                  <p className="font-mono text-xs text-[#4E574D] pt-1">
                    {exp.tags.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  {exp.interactiveKind === 'cyclotron-sim' && <CyclotronSimulator />}
                  {exp.interactiveKind === 'velocity-curve' && <VelocityCurveStudy />}
                  {exp.interactiveKind === 'contour-field' && <ContourFlowCanvas />}
                  {exp.interactiveKind === 'harmonic-grid' && <BotanicalLatticeStudy />}
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Discreet Future Games Architecture Bridge */}
        <Reveal>
          <div className="bg-[#142D25] text-[#F3F0E6] border border-[#264D3F] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C7A559]">
                <Compass size={14} />
                <span>Future Expansion · Games Architecture</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                Interactive Worlds & Game Hosting Ready
              </h2>
              <p className="text-sm leading-relaxed text-[#D9D6C9]">
                The website includes a modular Games archive supporting cover art, screenshots, update logs, and playable embeds whenever original titles are ready to share.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/games')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F3F0E6] text-[#142D25] hover:bg-[#C7A559] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Inspect Games Architecture</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
