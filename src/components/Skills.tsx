import {
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { ReactNode } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const CATEGORY_ICONS: Record<string, ReactNode> = {
  languages: <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />,
  'core-java': <Cpu className="h-4 w-4 text-accent" aria-hidden="true" />,
  backend: <Server className="h-4 w-4 text-accent" aria-hidden="true" />,
  database: <Database className="h-4 w-4 text-accent" aria-hidden="true" />,
  frontend: <Layout className="h-4 w-4 text-accent" aria-hidden="true" />,
  tools: <Wrench className="h-4 w-4 text-accent" aria-hidden="true" />,
  additional: <Layers className="h-4 w-4 text-accent" aria-hidden="true" />,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-hairline bg-paper py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          description="Practical stack organized by backend core, persistence, web foundations, and machine learning."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.04}
              className={
                category.id === 'additional' ? 'sm:col-span-2 lg:col-span-3' : undefined
              }
            >
              <div className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-surface p-6 shadow-card transition-colors hover:border-ink/25">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-accent-soft">
                      {CATEGORY_ICONS[category.id]}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-subtle">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-xs font-medium text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
