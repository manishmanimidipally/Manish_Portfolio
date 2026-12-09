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
      className="relative overflow-hidden border-b border-hairline bg-sand pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-sage-border bg-sage-soft px-3.5 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-dark" />
              </span>
              <span className="font-mono text-xs font-semibold text-sage-darker">
                {PERSONAL_INFO.availabilityLabel}
              </span>
              <span className="hidden text-xs text-espresso-muted sm:inline">
                · Java / Backend Roles
              </span>
            </div>

            <p className="font-mono text-sm font-semibold text-brown">Hello, I&apos;m</p>

            <h1 className="mt-1.5 font-display text-4xl font-extrabold uppercase tracking-tight text-espresso sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-3 font-display text-lg font-semibold text-brown-dark sm:text-xl">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-espresso-muted sm:text-[1.0625rem]">
              &ldquo;{PERSONAL_INFO.heroSummary}&rdquo;
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-espresso-subtle">
              <span className="inline-flex items-center gap-1.5 font-medium text-espresso">
                <MapPin className="h-4 w-4 text-brown" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-brown/40 sm:inline-block" />
              <span className="font-medium text-espresso-muted">
                B.Tech CSE (AI &amp; ML) &apos;26 · CGPA 8.02/10
              </span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-5 py-2.5 text-sm font-semibold text-[#172033] shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6B4427] hover:bg-[#DDB282] hover:text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 text-[#172033]" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-5 py-2.5 text-sm font-semibold text-[#172033] shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A3222] hover:bg-[#EFE2D0] hover:text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <Mail className="h-4 w-4 text-[#172033]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border-[1.5px] border-[#4D5D51] bg-[#D4E0D7] px-4 py-2.5 text-sm font-semibold text-[#172033] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#39473D] hover:bg-[#C2D3C6] hover:text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-[#172033]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Coding & Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-5">
              <span className="mr-1 font-mono text-xs font-semibold uppercase tracking-wider text-espresso-subtle">
                Profiles
              </span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-3.5 py-1.5 text-xs font-semibold text-[#172033] shadow-sm transition-all hover:border-[#4A3222] hover:bg-[#EFE2D0] hover:text-[#172033] active:scale-[0.98]"
              >
                <GitHubIcon className="h-4 w-4 text-[#172033]" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-3.5 py-1.5 text-xs font-semibold text-[#172033] shadow-sm transition-all hover:border-[#4A3222] hover:bg-[#EFE2D0] hover:text-[#172033] active:scale-[0.98]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#172033]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#4D5D51] bg-[#E3EAE4] px-3.5 py-1.5 text-xs font-semibold text-[#172033] shadow-sm transition-all hover:border-[#39473D] hover:bg-[#D0DDD3] hover:text-[#172033] active:scale-[0.98]"
              >
                <LeetCodeIcon className="h-4 w-4 text-[#172033]" />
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
                {/* Warm layered mat frame */}
                <div
                  className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-brown-border bg-[#E4D5C0]"
                  aria-hidden="true"
                />

                <figure className="relative overflow-hidden rounded-2xl border border-brown-border bg-card p-2.5 shadow-elevated">
                  <div className="overflow-hidden rounded-xl bg-espresso">
                    <img
                      src={manishPortrait}
                      alt="Mamidipally Manish — Java and Backend Developer portrait"
                      className="aspect-[4/4.3] w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between px-1.5 pb-1 text-xs text-espresso-subtle">
                    <span className="font-semibold text-espresso">Mamidipally Manish</span>
                    <span className="rounded border border-brown-border bg-brown-soft px-2 py-0.5 font-mono text-[11px] font-medium text-brown-dark">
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
