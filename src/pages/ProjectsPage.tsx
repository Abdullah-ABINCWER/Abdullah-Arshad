import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectEntry } from '../data/projects';
import { HOME_CONTENT } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/MotionPrimitives';

interface ProjectsPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Game Development',
  'Science & Technology',
  'Interactive Experiences',
  'Reserved',
];

function ProjectVisual({
  project,
  className = '',
  variant = 'ivory',
}: {
  project: ProjectEntry;
  className?: string;
  variant?: 'ivory' | 'evergreen';
}) {
  if (project.imagePresentation === 'logo') {
    return (
      <div
        className={`w-full h-full bg-[#E6E2D5] flex items-center justify-center p-10 sm:p-14 ${className}`}
      >
        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-[22%] overflow-hidden shadow-[0_14px_34px_rgba(20,45,37,0.18)] transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <ResilientImage
            src={project.coverImage ?? ''}
            alt={project.coverAlt}
            fallbackTitle={project.name}
            className="w-full h-full object-contain scale-[1.01]"
          />
        </div>
      </div>
    );
  }

  if (project.imagePresentation === 'editorial-photo') {
    return (
      <div className={`w-full aspect-[5/4] overflow-hidden bg-[#E6E2D5] ${className}`}>
        <ResilientImage
          src={project.coverImage ?? ''}
          alt={project.coverAlt}
          fallbackTitle={project.name}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.imagePresentation === 'placeholder-ready') {
    return (
      <div className={`w-full aspect-[16/10] overflow-hidden bg-[#0E201A] ${className}`}>
        <ResilientImage
          src={project.coverImage ?? '/images/image-3.png'}
          alt={project.coverAlt}
          fallbackTitle={`${project.number} — ${project.name}`}
          fallbackSubtitle={project.placeholderNote}
          variant={variant}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full aspect-[16/10] bg-[#E6E2D5] border border-dashed border-[#BDB9A8] flex flex-col items-center justify-center p-8 text-center ${className}`}
    >
      <span className="font-mono text-xs text-[#1D4435] tabular-nums">{project.number}</span>
      <span className="mt-2 font-serif text-xl text-[#142D25]">Reserved Slot</span>
      <span className="mt-1 text-xs text-[#4E574D]">Prepared in src/data/projects.ts</span>
    </div>
  );
}

export function ProjectsPage({ selectedSlug, onNavigate }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const prefersReduced = useReducedMotion();

  const selectedProject = useMemo(
    () => (selectedSlug ? PROJECTS.find((p) => p.slug === selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleLinkClick = (link: string) => {
    if (link.startsWith('#/')) {
      onNavigate(link.slice(1));
      return true;
    }
    return false;
  };

  if (selectedProject) {
    const isInternal = selectedProject.link.startsWith('#/');

    return (
      <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-10">
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4435] hover:text-[#142D25] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Ideas & Experiments</span>
          </button>

          <header className="space-y-4 pb-8 border-b border-[#D9D6C9]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4E574D]">
              <span className="font-mono text-[#1D4435] tabular-nums">
                {selectedProject.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#1D4435]">{selectedProject.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.status}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
              {selectedProject.name}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#3D453C]">
              {selectedProject.description}
            </p>
          </header>

          {!selectedProject.isReserved && (
            <div className="overflow-hidden border border-[#D9D6C9]">
              <ProjectVisual project={selectedProject} variant="evergreen" />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#D9D6C9] text-sm">
            <div className="space-y-1">
              <p className="text-xs text-[#4E574D]">Focus</p>
              <p className="font-medium text-[#142D25]">{selectedProject.subtitle}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#4E574D]">Areas</p>
              <p className="font-mono text-xs text-[#202520] leading-relaxed">
                {selectedProject.focusAreas.join(' · ')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#4E574D]">Destination</p>
              {isInternal ? (
                <button
                  type="button"
                  onClick={() => onNavigate(selectedProject.link.slice(1))}
                  className="inline-flex items-center gap-1 font-medium text-[#1D4435] hover:underline"
                >
                  <span>{selectedProject.linkLabel}</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1D4435] hover:underline"
                >
                  <span>{selectedProject.linkLabel}</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-8 max-w-prose">
            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-medium text-[#142D25]">
                Overview
              </h2>
              <p className="text-base leading-[1.78] text-[#3D453C]">
                {selectedProject.overview}
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#D9D6C9]">
              <h2 className="font-serif text-2xl font-medium text-[#142D25]">
                Direction & Notes
              </h2>
              <ul className="space-y-2.5 list-disc pl-5 text-[15px] leading-relaxed text-[#3D453C]">
                {selectedProject.notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F3F0E6] text-[#202520]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <Reveal className="space-y-6 pb-10 border-b border-[#D9D6C9]">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs text-[#1D4435]">
              Selected Tracks & Concepts
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142D25]">
              {HOME_CONTENT.projectsSection.heading}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#4E574D]">
              {HOME_CONTENT.projectsSection.supportingText}
            </p>
          </div>

          {/* Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter entries by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#E6E2D5] border border-[#D9D6C9]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#142D25] text-[#F3F0E6]'
                      : 'text-[#4E574D] hover:text-[#142D25]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-10"
          >
            {filteredProjects.map((project, index) => {
              if (index === 0 && !project.isReserved) {
                return (
                  <article
                    key={project.id}
                    className="group grid grid-cols-1 lg:grid-cols-12 bg-[#142D25] text-[#F3F0E6] border border-[#264D3F] overflow-hidden"
                  >
                    <div className="lg:col-span-5 min-h-[260px]">
                      <ProjectVisual project={project} variant="evergreen" />
                    </div>
                    <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8B6A0]">
                          <span className="font-mono text-[#C7A559] tabular-nums">
                            {project.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#C7A559]">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                        </div>
                        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3F0E6]">
                          {project.number} — {project.name}
                        </h2>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#D9D6C9] max-w-xl">
                          {project.description}
                        </p>
                        <p className="font-mono text-xs text-[#A8B6A0]">
                          {project.focusAreas.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#23473B] flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/projects/${project.slug}`)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C7A559] hover:text-[#F3F0E6] transition-colors"
                        >
                          <span>Open Focus Brief</span>
                          <ArrowRight size={15} />
                        </button>
                        <a
                          href={project.link}
                          onClick={(e) => {
                            if (handleLinkClick(project.link)) e.preventDefault();
                          }}
                          className="inline-flex items-center gap-1 text-xs text-[#A8B6A0] hover:text-[#F3F0E6] transition-colors"
                        >
                          <span>{project.linkLabel}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={project.id}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-8 border-t border-[#D9D6C9]"
                >
                  <div
                    className={`md:col-span-5 overflow-hidden border border-[#D9D6C9] ${
                      index % 2 === 1 ? 'md:order-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${project.slug}`)}
                      className="w-full block text-left"
                    >
                      <ProjectVisual project={project} variant="evergreen" />
                    </button>
                  </div>

                  <div className={`md:col-span-7 space-y-4 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E574D]">
                      <span className="font-mono text-[#1D4435] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1D4435]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#142D25]">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/projects/${project.slug}`)}
                        className="text-left hover:text-[#1D4435] transition-colors"
                      >
                        {project.number} — {project.name}
                      </button>
                    </h2>

                    <p className="text-[15px] leading-relaxed text-[#3D453C] max-w-xl">
                      {project.description}
                    </p>

                    <p className="font-mono text-xs text-[#4E574D]">
                      {project.focusAreas.join(' · ')}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4435] hover:text-[#142D25] hover:underline"
                      >
                        <span>Open Focus Brief</span>
                        <ArrowRight size={15} />
                      </button>

                      <a
                        href={project.link}
                        onClick={(e) => {
                          if (handleLinkClick(project.link)) e.preventDefault();
                        }}
                        className="inline-flex items-center gap-1 text-sm text-[#4E574D] hover:text-[#142D25] transition-colors"
                      >
                        <span>{project.linkLabel}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
