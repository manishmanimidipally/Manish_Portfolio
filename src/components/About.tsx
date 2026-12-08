import { ABOUT_INFO } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function About() {
  return (
    <section id="about" className="border-b border-hairline bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering Reliable Software from First Principles"
          description="Grounded in Core Java, layered backend architecture, relational databases, and applied machine learning."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="overflow-hidden rounded-xl border border-hairline bg-paper">
              <div className="border-b border-hairline bg-stone/70 px-5 py-3">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
                  Developer Profile
                </span>
              </div>
              <dl className="divide-y divide-hairline">
                {ABOUT_INFO.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5 text-sm"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wide text-ink-subtle">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-ink">{fact.value}</dd>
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
