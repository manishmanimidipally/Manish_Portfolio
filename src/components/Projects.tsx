import { useState } from 'react';
import { Award, Check, ExternalLink, Layers, Maximize2, Play } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { FeaturedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

const CATEGORY_BADGE_MAP: Record<string, string> = {
  'train-fullstack': 'border-sage-border bg-sage-soft text-sage-darker',
  'hotel-api': 'border-brown-border bg-brown-soft text-brown-dark',
  'event-jdbc': 'border-brown-border bg-brown-soft text-brown-dark',
  'breast-cancer-ml': 'border-sage-border bg-sage-soft text-sage-darker',
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [viewModeByProject, setViewModeByProject] = useState<
    Record<string, 'poster' | 'architecture'>
  >({});

  const toggleMediaView = (projectId: string, mode: 'poster' | 'architecture') => {
    setViewModeByProject((prev) => ({ ...prev, [projectId]: mode }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-hairline bg-almond py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          description="Full-stack platforms, layered backend architectures, and machine learning pipelines verified directly against source repositories."
          tone="espresso"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const mediaMode = viewModeByProject[project.id] ?? 'poster';
            const badgeClass =
              CATEGORY_BADGE_MAP[project.architectureType] ??
              'border-brown-border bg-brown-soft text-brown-dark';

            return (
              <Reveal key={project.id} delay={idx * 0.05} className="flex">
                <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-brown-border bg-card shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brown hover:shadow-elevated">
                  {/* Card Top Bar: Metadata & High-Contrast Media Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-sand/90 px-4 py-2.5 sm:px-5">
                    <div className="flex items-center gap-2 font-mono text-xs text-espresso-subtle">
                      <span className="font-bold text-espresso">{project.index}</span>
                      <span>/</span>
                      <span>{project.year}</span>
                      <span
                        className={`ml-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5"
                      role="group"
                      aria-label={`View mode for ${project.title}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleMediaView(project.id, 'poster')}
                        className={`inline-flex h-8 items-center rounded-md border-[1.5px] px-3 font-mono text-[11px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] active:scale-[0.98] ${
                          mediaMode === 'poster'
                            ? 'border-[#7A4E2D] bg-[#DFC3A0] text-[#172033] shadow-sm'
                            : 'border-[#9C846B] bg-[#FFF9F0] text-[#172033] hover:border-[#7A4E2D] hover:bg-[#EFE2D0]'
                        }`}
                      >
                        Poster
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMediaView(project.id, 'architecture')}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-md border-[1.5px] px-3 font-mono text-[11px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] active:scale-[0.98] ${
                          mediaMode === 'architecture'
                            ? 'border-[#4D5D51] bg-[#D0DDD3] text-[#172033] shadow-sm'
                            : 'border-[#9C846B] bg-[#FFF9F0] text-[#172033] hover:border-[#4D5D51] hover:bg-[#E3EAE4]'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                        <span>Architecture</span>
                      </button>
                    </div>
                  </div>

                  {/* Media Frame */}
                  <div className="border-b border-hairline bg-sand/50">
                    {mediaMode === 'poster' ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brown-dark"
                        aria-label={`Inspect ${project.title} details`}
                      >
                        <div className="aspect-video w-full overflow-hidden bg-sand">
                          <img
                            src={project.posterImage}
                            alt={project.posterAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="flex min-h-[230px] items-center justify-center bg-cream p-4">
                        <div className="w-full">
                          <ArchitectureDiagram type={project.architectureType} compact />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug text-espresso">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] font-medium text-brown">
                        {project.subtitle}
                      </p>

                      {project.achievement && (
                        <div className="mt-3 inline-flex items-start gap-2 rounded-lg border border-sage-border bg-sage-soft px-3 py-1.5 text-xs font-semibold text-sage-darker">
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{project.achievement}</span>
                        </div>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-espresso-muted">
                        {project.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {project.keyFeatures.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-espresso-muted"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brown"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Tech Stack & High-Contrast Actions */}
                    <div className="mt-5 border-t border-hairline pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-brown-border bg-sand px-2.5 py-0.5 font-mono text-[11px] font-medium text-espresso"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-3.5 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#6B4427] hover:bg-[#DDB282] hover:text-[#172033] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] active:translate-y-0 active:scale-[0.98] active:bg-[#D1A16D]"
                          >
                            <Play className="h-3.5 w-3.5 fill-[#172033] text-[#172033]" aria-hidden="true" />
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-[1.5px] border-[#4D5D51] bg-[#D4E0D7] px-3.5 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#39473D] hover:bg-[#C2D3C6] hover:text-[#172033] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] active:translate-y-0 active:scale-[0.98] active:bg-[#B3C7B8]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5 text-[#172033]" />
                          <span>GitHub</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-[1.5px] border-[#6E5843] bg-[#EFE2D0] px-3.5 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#4A3222] hover:bg-[#E2CEB4] hover:text-[#172033] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] active:translate-y-0 active:scale-[0.98] active:bg-[#D7BE9E]"
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
