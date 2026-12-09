import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-brown-dark bg-espresso py-9 text-sand">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-card">{PERSONAL_INFO.name}</p>
          <p className="mt-0.5 text-xs text-sand/75">
            Java Developer · Backend Developer · {PERSONAL_INFO.phone} · {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-sand/85">
          <a href="#projects" className="font-medium transition-colors hover:text-white">
            Projects
          </a>
          <a href="#experience" className="font-medium transition-colors hover:text-white">
            Experience
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFileName}
            className="font-medium transition-colors hover:text-white"
          >
            Resume
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-lg border border-[#CBB8A0] bg-[#EFE2D0] px-3 py-1.5 font-mono font-semibold text-[#172033] shadow-sm transition-colors hover:bg-[#DFC6A6]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
