import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import manishPortrait from '../assets/manish-portrait.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative border-b border-hairline bg-paper pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 shadow-card">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span className="font-mono text-xs font-medium text-ink-muted">
                {PERSONAL_INFO.availabilityLabel}
              </span>
              <span className="hidden text-xs text-ink-subtle sm:inline">
                · Java / Backend Roles
              </span>
            </div>

            <p className="font-mono text-sm font-medium text-accent">Hello, I&apos;m</p>

            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold text-ink-muted sm:text-xl">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              &ldquo;{PERSONAL_INFO.heroSummary}&rdquo;
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-subtle">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-ink-subtle/40 sm:inline-block" />
              <span>B.Tech CSE (AI &amp; ML) &apos;26 · CGPA 8.02/10</span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-white shadow-card transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink shadow-card transition-colors hover:border-ink/40 hover:bg-stone/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent-soft px-4 py-3 text-sm font-medium text-accent transition-colors hover:border-accent/50 hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Coding & Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
              <span className="mr-1 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Profiles
              </span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-amber-600/50 hover:text-amber-700"
              >
                <LeetCodeIcon className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Column */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative">
                {/* Architectural offset border */}
                <div
                  className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border border-accent/25 bg-stone/60"
                  aria-hidden="true"
                />

                <figure className="relative overflow-hidden rounded-xl border border-hairline bg-surface p-2.5 shadow-elevated">
                  <div className="overflow-hidden rounded-lg bg-ink">
                    <img
                      src={manishPortrait}
                      alt="Mamidipally Manish — Java and Backend Developer portrait"
                      className="aspect-[4/4.4] w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between px-1.5 pb-1 text-xs text-ink-subtle">
                    <span className="font-medium text-ink">Mamidipally Manish</span>
                    <span className="font-mono text-[11px]">Java · Spring Boot · ML</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
