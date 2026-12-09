import { useEffect } from 'react';
import { Award, CheckCircle2, ExternalLink, FolderTree, X } from 'lucide-react';
import { FeaturedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './Icons';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-brown-border bg-card shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-card/95 px-6 py-5 backdrop-blur-sm">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-brown">
              <span>PROJECT {project.index}</span>
              <span>·</span>
              <span>{project.year}</span>
              <span>·</span>
              <span>{project.category}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-espresso"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-espresso-subtle">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border-[1.5px] border-[#6E5843] bg-[#EFE2D0] p-2 text-[#172033] transition-colors hover:border-[#4A3222] hover:bg-[#DFC6A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033]"
            aria-label="Close project details modal"
          >
            <X className="h-5 w-5 text-[#172033]" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6">
          <div className="overflow-hidden rounded-xl border border-brown-border bg-sand shadow-card">
            <div className="aspect-video w-full overflow-hidden bg-sand">
              <img
                src={project.posterImage}
                alt={project.posterAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {project.achievement && (
            <div className="flex items-start gap-3 rounded-xl border border-sage-border bg-sage-soft p-4">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-sage-darker" aria-hidden="true" />
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-sage-darker">
                  Conference Recognition
                </div>
                <p className="mt-0.5 text-sm font-medium text-espresso">{project.achievement}</p>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Technical Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.detailedOverview}
            </p>
          </div>

          <ArchitectureDiagram type={project.architectureType} />

          {project.metrics && (
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Verified Model Evaluation Metrics
              </h4>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-hairline bg-paper p-3 text-center"
                  >
                    <div className="font-display text-xl font-bold text-ink">{metric.value}</div>
                    <div className="mt-0.5 text-xs text-ink-subtle">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.endpoints && (
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Key REST Endpoints
              </h4>
              <div className="mt-3 overflow-hidden rounded-lg border border-hairline">
                <ul className="divide-y divide-hairline bg-paper">
                  {project.endpoints.map((ep) => (
                    <li
                      key={`${ep.method}-${ep.path}`}
                      className="flex flex-col gap-1 px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-2.5 font-mono">
                        <span className="rounded bg-brown-soft px-2 py-0.5 font-semibold text-brown-dark">
                          {ep.method}
                        </span>
                        <span className="text-espresso">{ep.path}</span>
                      </div>
                      <span className="text-ink-subtle">{ep.summary}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Implemented Features
              </h4>
              <ul className="mt-3 space-y-2">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-muted">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brown"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repository Modules</span>
              </h4>
              <ul className="mt-3 space-y-2 rounded-lg border border-hairline bg-paper p-3.5 font-mono text-xs text-ink-muted">
                {project.packageStructure.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-xs font-medium text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-sand px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-4 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-colors hover:border-[#6B4427] hover:bg-[#DDB282] sm:text-sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border-[1.5px] border-[#4D5D51] bg-[#D4E0D7] px-4 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-colors hover:border-[#39473D] hover:bg-[#C2D3C6] sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4 text-[#172033]" />
              <span>View Repository on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
            </a>

            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#172033] transition-colors hover:bg-[#EFE2D0]"
              >
                <span>Swagger API Docs</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
              </a>
            )}

            {project.secondaryGithubUrl && (
              <a
                href={project.secondaryGithubUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#172033] transition-colors hover:bg-[#EFE2D0]"
              >
                <span>{project.secondaryGithubUrl.label}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] items-center rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-4 py-2 text-xs font-semibold text-[#172033] transition-colors hover:bg-[#EFE2D0] sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
