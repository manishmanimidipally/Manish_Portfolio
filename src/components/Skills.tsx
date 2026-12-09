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

interface CategoryStyle {
  icon: ReactNode;
  iconBox: string;
  topAccent: string;
  pillHover: string;
}

const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  languages: {
    icon: <Code2 className="h-4 w-4 text-navy" aria-hidden="true" />,
    iconBox: 'border-navy-border bg-navy-soft',
    topAccent: 'border-t-navy/60',
    pillHover: 'hover:border-navy/35 hover:text-navy',
  },
  'core-java': {
    icon: <Cpu className="h-4 w-4 text-navy" aria-hidden="true" />,
    iconBox: 'border-navy-border bg-navy-soft',
    topAccent: 'border-t-navy/60',
    pillHover: 'hover:border-navy/35 hover:text-navy',
  },
  backend: {
    icon: <Server className="h-4 w-4 text-teal" aria-hidden="true" />,
    iconBox: 'border-teal-border bg-teal-soft',
    topAccent: 'border-t-teal/70',
    pillHover: 'hover:border-teal/40 hover:text-teal',
  },
  database: {
    icon: <Database className="h-4 w-4 text-teal" aria-hidden="true" />,
    iconBox: 'border-teal-border bg-teal-soft',
    topAccent: 'border-t-teal/70',
    pillHover: 'hover:border-teal/40 hover:text-teal',
  },
  frontend: {
    icon: <Layout className="h-4 w-4 text-terracotta" aria-hidden="true" />,
    iconBox: 'border-terracotta-border bg-terracotta-soft',
    topAccent: 'border-t-terracotta/70',
    pillHover: 'hover:border-terracotta/40 hover:text-terracotta',
  },
  tools: {
    icon: <Wrench className="h-4 w-4 text-terracotta" aria-hidden="true" />,
    iconBox: 'border-terracotta-border bg-terracotta-soft',
    topAccent: 'border-t-terracotta/70',
    pillHover: 'hover:border-terracotta/40 hover:text-terracotta',
  },
  additional: {
    icon: <Layers className="h-4 w-4 text-lavender" aria-hidden="true" />,
    iconBox: 'border-lavender-border bg-lavender-soft',
    topAccent: 'border-t-lavender/70',
    pillHover: 'hover:border-lavender/40 hover:text-lavender',
  },
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-hairline bg-paper py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          description="Practical stack organized by backend core, persistence, web foundations, and machine learning."
          tone="navy"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const style = CATEGORY_STYLES[category.id] ?? CATEGORY_STYLES.languages;
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className={
                  category.id === 'additional' ? 'sm:col-span-2 lg:col-span-3' : undefined
                }
              >
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border border-hairline border-t-2 ${style.topAccent} bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated sm:p-6`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${style.iconBox}`}
                      >
                        {style.icon}
                      </span>
                      <h3 className="font-display text-base font-bold text-charcoal">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-subtle">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.title} skills`}>
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-xs font-medium text-ink-muted transition-colors ${style.pillHover}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
