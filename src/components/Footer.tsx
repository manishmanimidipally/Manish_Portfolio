import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-charcoal bg-charcoal py-9 text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-white">{PERSONAL_INFO.name}</p>
          <p className="mt-0.5 text-xs text-paper/70">
            Java Developer · Backend Developer · {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-paper/75">
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFileName}
            className="transition-colors hover:text-white"
          >
            Resume
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-mono font-medium text-white transition-colors hover:bg-teal"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
