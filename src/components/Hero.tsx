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
      className="relative overflow-hidden border-b border-hairline bg-gradient-to-b from-paper via-paper to-stone/50 pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      {/* Subtle architectural background wash */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-navy/[0.04] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-teal-border bg-teal-soft px-3.5 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              <span className="font-mono text-xs font-semibold text-teal">
                {PERSONAL_INFO.availabilityLabel}
              </span>
              <span className="hidden text-xs text-ink-muted sm:inline">
                · Java / Backend Roles
              </span>
            </div>

            <p className="font-mono text-sm font-semibold text-terracotta">Hello, I&apos;m</p>

            <h1 className="mt-1.5 font-display text-4xl font-extrabold uppercase tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-3 font-display text-lg font-semibold text-navy sm:text-xl">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              &ldquo;{PERSONAL_INFO.heroSummary}&rdquo;
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-subtle">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-terracotta" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-ink-subtle/40 sm:inline-block" />
              <span className="font-medium text-ink-muted">
                B.Tech CSE (AI &amp; ML) &apos;26 · CGPA 8.02/10
              </span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-charcoal shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/50 hover:text-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-lg border border-terracotta-border bg-terracotta-soft px-4 py-2.5 text-sm font-medium text-terracotta transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Coding & Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-5">
              <span className="mr-1 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Profiles
              </span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-charcoal/40 hover:text-charcoal"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-navy/50 hover:text-navy"
              >
                <LinkedInIcon className="h-4 w-4 text-navy" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-terracotta/50 hover:text-terracotta"
              >
                <LeetCodeIcon className="h-4 w-4 text-terracotta" />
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
                {/* Warm architectural offset frame */}
                <div
                  className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-teal/25 bg-beige"
                  aria-hidden="true"
                />

                <figure className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-2.5 shadow-elevated">
                  <div className="overflow-hidden rounded-xl bg-charcoal">
                    <img
                      src={manishPortrait}
                      alt="Mamidipally Manish — Java and Backend Developer portrait"
                      className="aspect-[4/4.3] w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between px-1.5 pb-1 text-xs text-ink-subtle">
                    <span className="font-semibold text-charcoal">Mamidipally Manish</span>
                    <span className="rounded bg-navy-soft px-2 py-0.5 font-mono text-[11px] font-medium text-navy">
                      Java · Spring Boot · ML
                    </span>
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
