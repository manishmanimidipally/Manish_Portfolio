import { useState } from 'react';
import { Award, Check, ExternalLink, Maximize2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { FeaturedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="projects" className="border-b border-hairline bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          description="Backend architectures, relational database systems, and machine learning pipelines verified directly against source repositories."
        />

        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="overflow-hidden rounded-2xl border border-hairline bg-paper shadow-card transition-colors hover:border-ink/25">
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Project Narrative & Features */}
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-subtle">
                        <span className="font-semibold text-accent">{project.index}</span>
                        <span>/</span>
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-bold text-ink sm:text-[1.65rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-ink-subtle">{project.subtitle}</p>

                      {project.achievement && (
                        <div className="mt-4 inline-flex items-start gap-2 rounded-lg border border-accent-border bg-accent-soft px-3 py-2 text-xs font-medium text-ink">
                          <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{project.achievement}</span>
                        </div>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {project.shortDescription}
                      </p>

                      <div className="mt-5">
                        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                          Key Engineering Highlights
                        </h4>
                        <ul className="mt-2.5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                          {project.keyFeatures.slice(0, 6).map((feature) => (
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

                    <div className="mt-6 border-t border-hairline pt-5">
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

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent sm:text-sm"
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
                            className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent-soft px-4 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white sm:text-sm"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/35 hover:bg-stone sm:text-sm"
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>Project Details</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Architecture Blueprint Visual */}
                  <div className="flex flex-col justify-center lg:col-span-5">
                    <ArchitectureDiagram type={project.architectureType} compact />
                    <div className="mt-3 rounded-lg border border-hairline bg-surface p-3.5">
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                        Architecture Notes
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-ink-muted">
                        {project.architectureSummary.slice(0, 3).map((note) => (
                          <li key={note} className="leading-relaxed">
                            · {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
