import { Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST, INTERNSHIP_EXPERIENCE } from '../data/portfolioData';
import { GitHubIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function ExperienceAndEducation() {
  return (
    <>
      {/* Experience Section */}
      <section id="experience" className="border-b border-hairline bg-[#F4F7F6] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            eyebrow="Internship Experience"
            title="Industry & Applied ML Experience"
            description="Hands-on data science and Python machine learning internship work across exploratory analysis, regression, and classification."
            tone="teal"
          />

          <div className="relative pl-6 sm:pl-8">
            {/* Vertical Timeline Rule */}
            <div
              className="absolute bottom-2 left-2.5 top-2 w-px bg-teal-border sm:left-3"
              aria-hidden="true"
            />

            {INTERNSHIP_EXPERIENCE.map((item) => (
              <Reveal key={`${item.company}-${item.duration}`}>
                <div className="relative rounded-2xl border border-hairline bg-surface p-6 shadow-card transition-shadow duration-200 hover:shadow-elevated sm:p-7">
                  <span
                    className="absolute -left-[22px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-teal bg-surface sm:-left-[27px]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-teal" />
                  </span>

                  <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Internship</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-charcoal sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-ink-muted">
                        {item.company} · {item.location}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-md border border-teal-border bg-teal-soft px-3 py-1 font-mono text-xs font-medium text-teal">
                      {item.duration}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                      Completed Mini-Projects
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {item.miniProjects.map((mp) => (
                        <div
                          key={mp.title}
                          className="rounded-xl border border-hairline bg-paper p-4 transition-colors hover:border-teal/35"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-charcoal">
                              {mp.title}
                            </h4>
                            <span className="rounded bg-teal-soft px-2 py-0.5 font-mono text-[11px] font-medium text-teal">
                              {mp.category}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-subtle">
                            {mp.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {item.repoUrl && (
                    <div className="mt-5 border-t border-hairline pt-4">
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-navy hover:text-teal hover:underline sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Internship Notebooks &amp; Code (Data_Science_Projects)</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-b border-hairline bg-stone/70 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            eyebrow="Education"
            title="Academic Background"
            description="Formal computer science foundation across school, diploma engineering, and B.Tech specialization in AI & ML."
            tone="lavender"
          />

          <div className="relative pl-6 sm:pl-8">
            <div
              className="absolute bottom-3 left-2.5 top-3 w-px bg-hairline sm:left-3"
              aria-hidden="true"
            />

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <Reveal key={edu.institution} delay={idx * 0.05}>
                  <div className="relative rounded-2xl border border-hairline bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-lavender/35 hover:shadow-elevated sm:p-6">
                    <span
                      className={`absolute -left-[22px] top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[27px] ${
                        idx === 0
                          ? 'border-lavender bg-lavender-soft'
                          : 'border-hairline bg-surface'
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          idx === 0 ? 'bg-lavender' : 'bg-ink-subtle'
                        }`}
                      />
                    </span>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
                          <GraduationCap className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
                          <span>{edu.degree}</span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-bold text-charcoal sm:text-xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-ink-muted">{edu.field}</p>
                        <p className="mt-1 text-xs text-ink-subtle">{edu.location}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <span className="rounded-md border border-hairline bg-paper px-3 py-1 font-mono text-xs font-medium text-ink-muted">
                          {edu.period}
                        </span>
                        {edu.grade && (
                          <span className="rounded-md border border-lavender-border bg-lavender-soft px-3 py-1 font-mono text-xs font-semibold text-lavender-dark">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                    </div>

                    {edu.note && (
                      <p className="mt-3 border-t border-hairline pt-3 text-xs leading-relaxed text-ink-subtle sm:text-sm">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
