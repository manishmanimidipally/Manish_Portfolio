import { ABOUT_INFO } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-hairline bg-cream py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering Reliable Software from First Principles"
          description="Grounded in Core Java, layered backend architecture, relational databases, and applied machine learning."
          tone="brown"
        />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-brown-border border-l-4 border-l-brown bg-card p-6 text-base leading-relaxed text-espresso-muted shadow-card sm:p-7 sm:text-[1.03rem]">
              {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="overflow-hidden rounded-2xl border border-brown-border bg-card shadow-card">
              <div className="flex items-center justify-between border-b border-brown-dark bg-brown-dark px-5 py-3.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-card">
                  Developer Profile
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-card">
                  B.Tech &apos;26
                </span>
              </div>
              <dl className="divide-y divide-hairline">
                {ABOUT_INFO.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3 text-sm transition-colors hover:bg-sand/50"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wide text-espresso-subtle">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-semibold text-espresso">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
