import { ArrowRight, Compass } from 'lucide-react';
import { EXPERIMENTS } from '../data/experiments';
import { BotanicalLatticeStudy, ContourFlowCanvas } from '../components/InteractiveExperiments';
import { Reveal } from '../components/MotionPrimitives';

interface ExperimentsPageProps {
  onNavigate: (path: string) => void;
}

export function ExperimentsPage({ onNavigate }: ExperimentsPageProps) {
  return (
    <div className="pt-28 pb-24 bg-[#F4F1E8] text-[#242923]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        {/* Header */}
        <Reveal className="pb-10 border-b border-[#DEDCCF] max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#486B56]">
            Laboratory & Studies
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#102820]">
            Experiments & Interactive Concepts
          </h1>
          <p className="text-base leading-relaxed text-[#3F463D]">
            A dedicated sandbox for small digital creations, generative natural geometry, typography research, and technical prototypes built before they grow into full projects or games.
          </p>
        </Reveal>

        {/* Interactive Studies */}
        <div className="space-y-16">
          {EXPERIMENTS.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.05}>
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 border-b border-[#DEDCCF]">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#525A4E]">
                    <span className="font-mono text-[#486B56] tabular-nums">{exp.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.status}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{exp.year}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#102820]">
                    {exp.title}
                  </h2>

                  <p className="text-xs font-medium text-[#486B56]">
                    {exp.discipline}
                  </p>

                  <p className="text-[15px] leading-relaxed text-[#3F463D]">
                    {exp.summary}
                  </p>

                  <div className="pt-2 border-t border-[#DEDCCF] space-y-1">
                    <p className="text-xs font-medium text-[#102820]">Hypothesis</p>
                    <p className="text-sm italic font-serif text-[#525A4E]">
                      “{exp.hypothesis}”
                    </p>
                  </div>

                  <p className="font-mono text-xs text-[#525A4E] pt-1">
                    {exp.tags.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  {exp.interactiveKind === 'contour-field' && <ContourFlowCanvas />}
                  {exp.interactiveKind === 'harmonic-grid' && <BotanicalLatticeStudy />}
                  {exp.interactiveKind === 'spec-only' && (
                    <div className="bg-[#EAE6DA] border border-[#DEDCCF] rounded-lg p-7 sm:p-9 space-y-4">
                      <p className="font-mono text-xs text-[#486B56]">
                        Field Note · Architecture & Ergonomics
                      </p>
                      <p className="font-serif text-xl leading-relaxed text-[#102820]">
                        {exp.hypothesis}
                      </p>
                      <p className="text-sm leading-relaxed text-[#525A4E]">
                        This study informs the underlying layout engine and lazy-loaded route architecture of this site—allowing future interactive modules to load cleanly on demand.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Discreet Future Games Architecture Bridge */}
        <Reveal>
          <div className="bg-[#102820] text-[#F4F1E8] border border-[#2B594B] rounded-lg p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-[#C6A45D]">
                <Compass size={14} />
                <span>Upcoming Horizon</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                Interactive Worlds & Games Archive
              </h2>
              <p className="text-sm leading-relaxed text-[#DEDCCF]">
                Many of these spatial and motion studies serve as building blocks for future browser-playable games. Explore the dedicated archive architecture prepared for upcoming releases.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/games')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F4F1E8] text-[#102820] rounded-md hover:bg-[#C6A45D] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Games Archive</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
