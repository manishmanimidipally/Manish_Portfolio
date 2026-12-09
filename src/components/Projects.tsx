import { useState } from 'react';
import { Award, Check, ExternalLink, Layers, Maximize2, Play } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { FeaturedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

const CATEGORY_BADGE_MAP: Record<string, string> = {
  'train-fullstack': 'border-teal-border bg-teal-soft text-teal',
  'hotel-api': 'border-navy-border bg-navy-soft text-navy',
  'event-jdbc': 'border-terracotta-border bg-terracotta-soft text-terracotta',
  'breast-cancer-ml': 'border-lavender-border bg-lavender-soft text-lavender',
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
      className="border-b border-hairline bg-gradient-to-b from-surface via-paper to-stone/50 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          description="Full-stack platforms, layered backend architectures, and machine learning pipelines verified directly against source repositories."
          tone="terracotta"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const mediaMode = viewModeByProject[project.id] ?? 'poster';
            const badgeClass =
              CATEGORY_BADGE_MAP[project.architectureType] ??
              'border-navy-border bg-navy-soft text-navy';

            return (
              <Reveal key={project.id} delay={idx * 0.05} className="flex">
                <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-elevated">
                  {/* Top Media Frame: Poster / Interactive Architecture Switcher */}
                  <div className="relative border-b border-hairline bg-stone/40">
                    <div className="absolute right-3 top-3 z-10 inline-flex rounded-lg border border-hairline bg-surface/95 p-0.5 shadow-sm backdrop-blur-sm">
                      <button
                        type="button"
                        onClick={() => toggleMediaView(project.id, 'poster')}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === 'poster'
                            ? 'bg-navy text-white'
                            : 'text-ink-muted hover:text-charcoal'
                        }`}
                      >
                        Poster
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMediaView(project.id, 'architecture')}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === 'architecture'
                            ? 'bg-teal text-white'
                            : 'text-ink-muted hover:text-charcoal'
                        }`}
                      >
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        <span>Architecture</span>
                      </button>
                    </div>

                    {mediaMode === 'poster' ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy"
                        aria-label={`Inspect ${project.title} details`}
                      >
                        <div className="aspect-video w-full overflow-hidden bg-stone">
                          <img
                            src={project.posterImage}
                            alt={project.posterAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="aspect-video overflow-y-auto bg-paper p-3.5 pt-11">
                        <ArchitectureDiagram type={project.architectureType} compact />
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
                          <span className="font-bold text-charcoal">{project.index}</span>
                          <span>/</span>
                          <span>{project.year}</span>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeClass}`}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-charcoal">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                        {project.subtitle}
                      </p>

                      {project.achievement && (
                        <div className="mt-3 inline-flex items-start gap-2 rounded-lg border border-lavender-border bg-lavender-soft px-3 py-1.5 text-xs font-medium text-lavender-dark">
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{project.achievement}</span>
                        </div>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {project.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {project.keyFeatures.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Tech Stack & Actions */}
                    <div className="mt-5 border-t border-hairline pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] font-medium text-ink-muted"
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
                            className="inline-flex items-center gap-1.5 rounded-lg bg-terracotta px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            <span>Live Demo</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-navy-dark"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:border-teal/50 hover:bg-teal-soft hover:text-teal"
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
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
