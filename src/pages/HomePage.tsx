import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND, HOME_CONTENT } from '../data/siteContent';
import { PROJECTS } from '../data/projects';
import { EXPERIMENTS } from '../data/experiments';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const handleScroll = () => {
      setScrollY(Math.min(window.scrollY, 600));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReduced]);

  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondaryProjects = PROJECTS.filter((p) => p.id !== featuredProject.id).slice(0, 2);

  return (
    <div>
      {/* 1. IMMERSIVE HERO SECTION */}
      <section className="relative min-h-[92vh] flex flex-col justify-between bg-[#102820] text-[#F4F1E8] overflow-hidden pt-24 pb-10">
        {/* Atmospheric Visual with subtle controlled parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={
            prefersReduced
              ? undefined
              : { transform: `translate3d(0, ${scrollY * 0.14}px, 0) scale(1.04)` }
          }
        >
          <ResilientImage
            src={BRAND.heroVisual}
            alt={BRAND.heroVisualAlt}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#102820]/80 via-[#102820]/55 to-[#102820]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102820]/90 via-[#102820]/45 to-transparent" />
        </div>

        {/* Subtle animated topographic contours (organic geometry, not cliché leaves) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20 animate-subtle-drift"
        >
          <path
            d="M-80 420 C 220 330, 440 490, 740 370 C 980 275, 1120 340, 1280 260"
            stroke="#C6A45D"
            strokeWidth="1"
          />
          <path
            d="M-80 465 C 240 385, 480 530, 780 415 C 1010 325, 1130 390, 1280 315"
            stroke="#A6B49B"
            strokeWidth="0.9"
          />
          <path
            d="M-80 510 C 260 440, 520 570, 820 460 C 1040 375, 1150 440, 1280 370"
            stroke="#A6B49B"
            strokeWidth="0.7"
          />
        </svg>

        {/* Hero Primary Content */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 my-auto py-10 sm:py-16">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-xs sm:text-sm font-medium tracking-wide text-[#C6A45D]"
            >
              {HOME_CONTENT.eyebrow}
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-serif text-4xl sm:text-6xl lg:text-[4.1rem] font-medium leading-[1.08] tracking-tight text-[#F4F1E8]"
            >
              {HOME_CONTENT.headline}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base sm:text-lg leading-[1.7] text-[#DEDCCF] max-w-2xl"
            >
              {HOME_CONTENT.intro}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="pt-3 flex flex-wrap items-center gap-4"
            >
              <a
                href="#/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F4F1E8] text-[#102820] rounded-md hover:bg-[#C6A45D] hover:text-[#102820] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight size={15} />
              </a>

              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F4F1E8] border border-[#A6B49B]/45 rounded-md hover:border-[#F4F1E8] hover:bg-[#F4F1E8]/8 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 sm:px-8 flex items-center justify-between text-xs text-[#A6B49B]">
          <a
            href="#featured-intro"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('featured-intro')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 hover:text-[#F4F1E8] transition-colors"
          >
            <ArrowDown size={14} className="animate-scroll-line text-[#C6A45D]" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline font-mono text-[11px] text-[#A6B49B]/80">
            {BRAND.name}
          </span>
        </div>
      </section>

      {/* 2. FEATURED INTRODUCTION */}
      <section
        id="featured-intro"
        className="bg-[#F4F1E8] text-[#242923] py-20 sm:py-24 border-b border-[#DEDCCF]"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-[#486B56]">
                01. Ethos & Direction
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.2] tracking-tight text-[#102820]">
                {HOME_CONTENT.featuredStatement}
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-8">
              <p className="text-base leading-[1.75] text-[#3F463D]">
                {HOME_CONTENT.featuredElaboration}
              </p>

              <div className="divide-y divide-[#DEDCCF] border-t border-[#DEDCCF]">
                {HOME_CONTENT.pillars.map((pillar) => (
                  <div key={pillar.index} className="py-4 grid grid-cols-12 gap-4 items-baseline">
                    <span className="col-span-2 font-mono text-xs text-[#486B56] tabular-nums">
                      {pillar.index}
                    </span>
                    <div className="col-span-10 space-y-1">
                      <h3 className="text-sm font-semibold text-[#102820]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#525A4E]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SELECTED PROJECTS (Strategic Deep Forest Green Band) */}
      <section className="bg-[#173D32] text-[#F4F1E8] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#2B594B]">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#C6A45D]">
                02. Selected Projects
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F4F1E8]">
                Engineered Systems & Interactive Works
              </h2>
            </div>

            <a
              href="#/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F1E8] hover:text-[#C6A45D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight size={15} />
            </a>
          </Reveal>

          {/* Featured Flagship Split Row */}
          <Reveal delay={0.08} className="mt-10">
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#102820] border border-[#2B594B] rounded-lg overflow-hidden">
              <div className="lg:col-span-7 aspect-16/10 lg:aspect-auto overflow-hidden bg-[#0B1C16]">
                <ResilientImage
                  src={featuredProject.coverImage}
                  alt={featuredProject.coverAlt}
                  fallbackTitle={featuredProject.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6B49B]">
                    <span className="text-[#C6A45D]">Featured</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{featuredProject.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F4F1E8]">
                    {featuredProject.name}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#DEDCCF]">
                    {featuredProject.description}
                  </p>

                  <p className="text-xs font-mono text-[#A6B49B] pt-1">
                    {featuredProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E3F33] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#A6B49B]">
                    Status: {featuredProject.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${featuredProject.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C6A45D] hover:text-[#F4F1E8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Project</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Two Asymmetric Secondary Entries */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.1 + idx * 0.08}>
                <article className="group h-full flex flex-col bg-[#102820]/70 border border-[#2B594B] rounded-lg overflow-hidden hover:border-[#A6B49B]/50 transition-colors">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${project.slug}`)}
                    className="text-left flex-1 flex flex-col"
                  >
                    <div className="aspect-4/3 w-full overflow-hidden border-b border-[#2B594B] bg-[#0B1C16]">
                      <ResilientImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fallbackTitle={project.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6B49B]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>
                        <h3 className="font-serif text-2xl font-medium text-[#F4F1E8] group-hover:text-[#C6A45D] transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#DEDCCF]">
                          {project.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 text-xs text-[#A6B49B]">
                        <span className="font-mono truncate max-w-[70%]">
                          {project.technologies.slice(0, 3).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-[#C6A45D]">
                          <span>Details</span>
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CREATIVE EXPERIMENTS PREVIEW */}
      <section className="bg-[#F4F1E8] text-[#242923] py-20 sm:py-24 border-b border-[#DEDCCF]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#DEDCCF]">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#486B56]">
                03. Creative Experiments
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#102820]">
                Sketches in Geometry, Light & Code
              </h2>
            </div>

            <a
              href="#/experiments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/experiments');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#173D32] hover:text-[#102820] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open Laboratory</span>
              <ArrowRight size={15} />
            </a>
          </Reveal>

          <div className="mt-8 divide-y divide-[#DEDCCF]">
            {EXPERIMENTS.slice(0, 3).map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => onNavigate('/experiments')}
                  className="w-full text-left py-6 group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-[#EAE6DA]/55 px-3 -mx-3 rounded-md transition-colors"
                >
                  <span className="md:col-span-2 font-mono text-xs text-[#486B56] tabular-nums">
                    {exp.number}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-xl font-medium text-[#102820] group-hover:text-[#173D32] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-[#525A4E] mt-0.5">{exp.discipline}</p>
                  </div>
                  <p className="md:col-span-4 text-sm leading-relaxed text-[#3F463D]">
                    {exp.summary}
                  </p>
                  <div className="md:col-span-2 md:text-right text-xs font-medium text-[#173D32] flex md:justify-end items-center gap-1">
                    <span>{exp.status}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHORT ABOUT PREVIEW */}
      <section className="bg-[#EAE6DA] text-[#242923] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-3/4 overflow-hidden rounded-lg border border-[#D4D1C2] bg-[#DEDCCF]">
                <ResilientImage
                  src={BRAND.aboutVisual}
                  alt={BRAND.aboutVisualAlt}
                  fallbackTitle={BRAND.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium text-[#486B56]">
                04. About {BRAND.name}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.18] tracking-tight text-[#102820]">
                Building with curiosity, patience, and an eye toward interactive worlds.
              </h2>
              <p className="text-base leading-[1.75] text-[#3F463D] max-w-xl">
                I enjoy working across the full spectrum of digital creation—from structured web architecture to atmospheric interactive studies. Every project here is designed to stay honest, legible, and open to future expansion.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#173D32] text-[#F4F1E8] rounded-md hover:bg-[#102820] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Full Story</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="#/games"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/games');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] hover:text-[#102820] hover:underline whitespace-nowrap shrink-0"
                >
                  <Compass size={15} />
                  <span>Future Games Roadmap</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. DISTINCTIVE CLOSING CTA */}
      <section className="bg-[#102820] text-[#F4F1E8] py-20 sm:py-24 border-t border-[#1E3F33]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6">
          <Reveal>
            <div className="mx-auto h-px w-16 bg-[#C6A45D] mb-8" />
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.15] tracking-tight text-[#F4F1E8]">
              {HOME_CONTENT.closingHeadline}
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#DEDCCF] max-w-2xl mx-auto">
              {HOME_CONTENT.closingCopy}
            </p>
            <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-medium bg-[#F4F1E8] text-[#102820] rounded-md hover:bg-[#C6A45D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Conversation</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="#/journal"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/journal');
                }}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#F4F1E8] border border-[#2F5345] rounded-md hover:border-[#A6B49B] transition-colors whitespace-nowrap shrink-0"
              >
                Read the Journal
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
