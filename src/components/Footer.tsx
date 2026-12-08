import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-ink">{PERSONAL_INFO.name}</p>
          <p className="mt-0.5 text-xs text-ink-subtle">
            Java Developer · Backend Developer · {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-ink-subtle">
          <a href="#projects" className="hover:text-ink">
            Projects
          </a>
          <a href="#experience" className="hover:text-ink">
            Experience
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFileName}
            className="hover:text-ink"
          >
            Resume
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 font-mono font-medium text-ink hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
