import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECT_ITEMS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

function ProjectVisualPlate({ motif, title }: { motif: ProjectItem['motif']; title: string }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E6D6E8]/70 dark:border-[#4F2168]"
      aria-label={`${title} preview artwork`}
    >
      {motif === 'orbit' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5D5E0] via-[#6667AB] to-[#210635]">
          <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
            <circle cx="200" cy="125" r="90" fill="none" stroke="#F5D5E0" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="200" cy="125" r="56" fill="#420D4B" fillOpacity="0.65" stroke="#F5D5E0" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="200" cy="125" r="24" fill="#F5D5E0" />
            <circle cx="288" cy="108" r="10" fill="#F5D5E0" fillOpacity="0.9" />
            <circle cx="116" cy="164" r="6" fill="#F5D5E0" fillOpacity="0.7" />
          </svg>
        </div>
      )}

      {motif === 'waves' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#FCF9FC] via-[#F5D5E0] to-[#7B337E]">
          <svg viewBox="0 0 400 250" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,120 C90,70 180,165 280,110 C340,76 375,102 400,90 L400,250 L0,250 Z" fill="#6667AB" fillOpacity="0.7" />
            <path d="M0,152 C110,110 210,192 315,140 C355,120 380,136 400,130 L400,250 L0,250 Z" fill="#420D4B" fillOpacity="0.88" />
            <path d="M0,190 C100,160 220,218 400,174 L400,250 L0,250 Z" fill="#210635" />
          </svg>
        </div>
      )}

      {motif === 'grid' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6667AB] via-[#420D4B] to-[#210635] p-6">
          <div className="grid h-full w-full grid-cols-3 gap-3">
            <div className="rounded-lg bg-[#F5D5E0]/90" />
            <div className="col-span-2 rounded-lg bg-[#F5D5E0]/20 border border-[#F5D5E0]/35" />
            <div className="col-span-2 rounded-lg bg-[#7B337E]/80 border border-[#F5D5E0]/25" />
            <div className="rounded-lg bg-[#F5D5E0]/40" />
          </div>
        </div>
      )}

      {motif === 'arch' && (
        <div className="flex h-full w-full items-end justify-center bg-gradient-to-br from-[#F5D5E0] via-[#D9A7C7] to-[#6667AB] px-8 pt-6">
          <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
            <path d="M70,220 L70,110 A130,130 0 0,1 330,110 L330,220 Z" fill="#420D4B" fillOpacity="0.85" />
            <path d="M125,220 L125,135 A75,75 0 0,1 275,135 L275,220 Z" fill="#7B337E" />
            <circle cx="200" cy="145" r="28" fill="#F5D5E0" />
          </svg>
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#E8DCE9] dark:border-[#3F1A58] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif italic text-lg text-[#7B337E] dark:text-[#C4AECF]">
              03. Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Selected work & experiments.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F3EAF4] dark:bg-[#2A0942] p-1 border border-[#E6D6E8] dark:border-[#4F2168] w-fit"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0] ${
                    isActive
                      ? 'bg-[#420D4B] text-white dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : 'text-[#4B385C] hover:text-[#210635] dark:text-[#D8C1DF] dark:hover:text-[#F5D5E0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col text-left rounded-2xl border border-[#E6D6E8] dark:border-[#4F2168] bg-white/80 dark:bg-[#2A0942]/85 p-5 sm:p-6 transition-all duration-200 hover:border-[#7B337E] dark:hover:border-[#F5D5E0]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0]"
            >
              <div className="w-full overflow-hidden rounded-xl transition-transform duration-200 group-hover:scale-[1.01]">
                <ProjectVisualPlate motif={project.motif} title={project.title} />
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#645075] dark:text-[#C4AECF] tabular-nums">
                <span>{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0] group-hover:text-[#7B337E] dark:group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[#6667AB] dark:text-[#C4AECF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                {project.summary}
              </p>

              <p className="mt-5 pt-4 border-t border-[#EDE2EE] dark:border-[#421C5C] w-full text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
                {project.tools.join(' · ')}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal / Lightbox */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#210635]/70 dark:bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6D6E8] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#210635] p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                  {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DECFE0] dark:border-[#5D2E78] text-[#210635] dark:text-[#F5D5E0] hover:bg-[#F5D5E0]/40 dark:hover:bg-[#420D4B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectVisualPlate motif={selectedProject.motif} title={selectedProject.title} />
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
              {selectedProject.details}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#E8DCE9] dark:border-[#4F2168] pt-6">
              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">Role</p>
                <p className="mt-1 text-sm font-medium text-[#210635] dark:text-[#F5D5E0]">
                  {selectedProject.role}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">Tools</p>
                <p className="mt-1 text-sm font-medium text-[#210635] dark:text-[#F5D5E0]">
                  {selectedProject.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E8DCE9] dark:border-[#4F2168] pt-5">
              <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                Highlights
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#4B385C] dark:text-[#E5D2E8]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B337E] dark:bg-[#F5D5E0]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CFC0D3] dark:border-[#5D2E78] px-5 py-2.5 text-sm font-semibold text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-full bg-[#420D4B] dark:bg-[#F5D5E0] px-6 py-2.5 text-sm font-semibold text-white dark:text-[#210635] hover:bg-[#7B337E] dark:hover:bg-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
