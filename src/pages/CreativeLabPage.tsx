import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { CREATIVE_LAB_CONTENT } from '../data/creativeLab';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';
import {
  BotanicalLatticeStudy,
  ContourFlowCanvas,
  VelocityCurveStudy,
} from '../components/InteractiveExperiments';
import { LightboxItem, LightboxModal } from '../components/LightboxModal';

export function CreativeLabPage() {
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-18 sm:pb-22 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
              {CREATIVE_LAB_CONTENT.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight">
              {CREATIVE_LAB_CONTENT.title}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-[#DCD8CB]">
              {CREATIVE_LAB_CONTENT.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#244B3D] flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#A6B59F]">
            {CREATIVE_LAB_CONTENT.disciplines.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 01 — VISUAL DESIGN                                                   */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24 border-b border-[#C9C4B4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#C9C4B4]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {CREATIVE_LAB_CONTENT.visualDesign.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {CREATIVE_LAB_CONTENT.visualDesign.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {CREATIVE_LAB_CONTENT.visualDesign.intro}
            </p>
          </Reveal>

          <div className="divide-y divide-[#C9C4B4] border-b border-[#C9C4B4]">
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
                      className="w-full text-left block group relative border border-[#C9C4B4] bg-[#DCD8CB] overflow-hidden"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          fallbackSubtitle={item.editableNote}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#102B23]/95 text-[#F3F0E7]">
                        <ZoomIn size={13} />
                        <span>Inspect Plate</span>
                      </span>
                    </button>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#4A5349]">
                      <span className="text-[#193C30]">{item.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.status}</span>
                    </div>
                    <h3 className="font-serif text-3xl font-medium text-[#102B23]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4A5349]">
                      {item.summary}
                    </p>
                    <p className="font-mono text-[11px] text-[#4A5349] pt-1">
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
      {/* 02 — VIDEO & MOTION                                                  */}
      {/* ==================================================================== */}
      <section className="bg-[#DCD8CB] py-18 sm:py-24 border-b border-[#B9B3A1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#B9B3A1]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {CREATIVE_LAB_CONTENT.videoMotion.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {CREATIVE_LAB_CONTENT.videoMotion.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {CREATIVE_LAB_CONTENT.videoMotion.intro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#B9B3A1] border border-[#B9B3A1]">
            {CREATIVE_LAB_CONTENT.videoMotion.notes.map((note) => (
              <div key={note.index} className="bg-[#F3F0E7] p-7 space-y-2">
                <p className="font-mono text-xs text-[#193C30]">{note.index}</p>
                <h3 className="font-serif text-2xl font-medium text-[#102B23]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5349]">{note.detail}</p>
              </div>
            ))}
          </div>

          <VelocityCurveStudy />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 03 — DIGITAL EXPERIMENTS                                             */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#C9C4B4]">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-mono text-xs tracking-wider uppercase text-[#193C30]">
                {CREATIVE_LAB_CONTENT.digitalExperiments.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#102B23]">
                {CREATIVE_LAB_CONTENT.digitalExperiments.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#4A5349]">
              {CREATIVE_LAB_CONTENT.digitalExperiments.intro}
            </p>
          </Reveal>

          <div className="space-y-14">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#102B23]">
                  A. Topographic Contour Flow Field
                </h3>
                <span className="font-mono text-xs text-[#4A5349]">
                  Pointer-reactive wave elevation canvas
                </span>
              </div>
              <ContourFlowCanvas />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#102B23]">
                  B. Golden-Angle Phyllotaxis Lattice
                </h3>
                <span className="font-mono text-xs text-[#4A5349]">
                  Divergence angle packing study (137.5°)
                </span>
              </div>
              <BotanicalLatticeStudy />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
