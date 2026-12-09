import { useState } from 'react';
import { Award, Check, ExternalLink, Layers, Maximize2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { FeaturedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [mediaModeById, setMediaModeById] = useState<Record<string, 'poster' | 'architecture'>>({});

  const setMediaMode = (id: string, mode: 'poster' | 'architecture') => {
    setMediaModeById((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="projects" className="border-b border-hairline bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          description="Backend architectures, relational database systems, and machine learning pipelines verified directly against source repositories."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const mediaMode = mediaModeById[project.id] ?? 'poster';

            return (
              <Reveal key={project.id} delay={idx * 0.05} className="flex">
                <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-hairline bg-paper shadow-card transition-colors hover:border-ink/25">
                  {/* Top Bar: Project Index / Category / Year + Poster/Architecture Switcher */}
                  <div className="flex flex-nowrap items-center justify-between gap-2 border-b border-hairline bg-surface px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-1.5 font-mono text-xs text-ink-subtle">
                      <span className="shrink-0 font-semibold text-accent">{project.index}</span>
                      <span className="shrink-0">/</span>
                      <span className="truncate">{project.category}</span>
                      <span className="hidden shrink-0 sm:inline">·</span>
                      <span className="hidden shrink-0 sm:inline">{project.year}</span>
                    </div>

                    <div
                      className="inline-flex shrink-0 items-center gap-1"
                      role="group"
                      aria-label={`Visual view for ${project.title}`}
                    >
                      <button
                        type="button"
                        onClick={() => setMediaMode(project.id, 'poster')}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === 'poster'
                            ? 'border-ink bg-ink text-white'
                            : 'border-hairline bg-paper text-ink hover:border-ink/35 hover:bg-stone'
                        }`}
                      >
                        Poster
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaMode(project.id, 'architecture')}
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === 'architecture'
                            ? 'border-ink bg-ink text-white'
                            : 'border-hairline bg-paper text-ink hover:border-ink/35 hover:bg-stone'
                        }`}
                      >
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        <span>Architecture</span>
                      </button>
                    </div>
                  </div>

                  {/* Poster or Architecture Blueprint */}
                  <div className="border-b border-hairline bg-surface">
                    {mediaMode === 'poster' ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                        aria-label={`Open details for ${project.title}`}
                      >
                        <div className="aspect-video w-full overflow-hidden bg-stone">
                          <img
                            src={project.posterImage}
                            alt={project.posterAlt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="space-y-3 bg-paper p-4">
                        <ArchitectureDiagram type={project.architectureType} compact />
                        <div className="rounded-lg border border-hairline bg-surface p-3">
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                            Architecture Notes
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-ink-muted">
                            {project.architectureSummary.slice(0, 3).map((note) => (
                              <li key={note} className="leading-relaxed">
                                · {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink sm:text-[1.35rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-ink-subtle">{project.subtitle}</p>

                      {project.achievement && (
                        <div className="mt-3 inline-flex items-start gap-2 rounded-lg border border-accent-border bg-accent-soft px-3 py-2 text-xs font-medium text-ink">
                          <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{project.achievement}</span>
                        </div>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4">
                        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                          Key Engineering Highlights
                        </h4>
                        <ul className="mt-2 space-y-1.5">
                          {project.keyFeatures.slice(0, 4).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted sm:text-sm"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-hairline pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-hairline bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-ink/85 sm:text-[13px]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub Repository</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-ink/30 bg-stone px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white sm:text-[13px]"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/35 hover:bg-stone sm:text-[13px]"
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                          <span>Project Details</span>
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
