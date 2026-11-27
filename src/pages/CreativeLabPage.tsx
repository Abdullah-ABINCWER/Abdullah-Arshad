import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { CREATIVE_LAB_CONTENT } from '../data/creativeLab';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import {
  HarmonicPhaseMatrix,
  VectorWaveCanvas,
  VelocityCurveStudy,
} from '../components/InteractiveExperiments';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

export function CreativeLabPage() {
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] pt-28 pb-18 sm:pb-22 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
              {CREATIVE_LAB_CONTENT.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight">
              {CREATIVE_LAB_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#283542] flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#72C9E8]">
            {CREATIVE_LAB_CONTENT.disciplines.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 01 — VISUAL DESIGN & BRANDING                                        */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {CREATIVE_LAB_CONTENT.visualDesign.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.visualDesign.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.visualDesign.intro}
            </p>
          </Reveal>

          <div className="divide-y divide-[#283542] border-b border-[#283542]">
            {CREATIVE_LAB_CONTENT.visualDesign.items.map((item) => (
              <Reveal key={item.id}>
                <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          title: item.title,
                          caption: item.editableNote,
                          src: item.image,
                          alt: item.imageAlt,
                        })
                      }
                      className="w-full text-left block group relative border border-[#283542] bg-[#0B1118] overflow-hidden"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          fallbackSubtitle={item.editableNote}
                          variant="dark"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#101923]/95 border border-[#283542] text-[#F0F2F4]">
                        <ZoomIn size={13} />
                        <span>Inspect Plate</span>
                      </span>
                    </button>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A8B1BB]">
                      <span className="text-[#477DFF]">{item.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#72C9E8]">{item.status}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-[#F0F2F4]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
                      {item.summary}
                    </p>
                    <p className="font-mono text-[11px] text-[#72C9E8]/85 pt-1">
                      {item.editableNote}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 02 — VIDEO & VELOCITY EDITING                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#101923] py-18 sm:py-24 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {CREATIVE_LAB_CONTENT.videoMotion.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.videoMotion.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.videoMotion.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#283542] border border-[#283542]">
            {CREATIVE_LAB_CONTENT.videoMotion.notes.map((note) => (
              <div key={note.index} className="bg-[#151B22] p-7 space-y-2">
                <p className="font-mono text-xs text-[#477DFF]">{note.index}</p>
                <h3 className="font-display text-xl font-bold text-[#F0F2F4]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8B1BB]">{note.detail}</p>
              </div>
            ))}
          </div>

          <VelocityCurveStudy />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 03 — INTERACTIVE EXPERIMENTS                                         */}
      {/* ==================================================================== */}
      <section className="bg-[#151B22] py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#283542]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
                {CREATIVE_LAB_CONTENT.digitalExperiments.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {CREATIVE_LAB_CONTENT.digitalExperiments.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#A8B1BB]">
              {CREATIVE_LAB_CONTENT.digitalExperiments.intro}
            </p>
          </Reveal>

          <div className="space-y-14">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  A. Vector Wave Interference Canvas
                </h3>
                <span className="font-mono text-xs text-[#72C9E8]">
                  Pointer-reactive multi-channel signal field
                </span>
              </div>
              <VectorWaveCanvas />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  B. Harmonic Phase Interference Matrix
                </h3>
                <span className="font-mono text-xs text-[#72C9E8]">
                  Lissajous frequency-ratio visualizer
                </span>
              </div>
              <HarmonicPhaseMatrix />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
