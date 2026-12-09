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
    icon: <Code2 className="h-4 w-4 text-brown-dark" aria-hidden="true" />,
    iconBox: 'border-brown-border bg-brown-soft',
    topAccent: 'border-t-brown',
    pillHover: 'hover:border-brown-dark hover:bg-brown-soft',
  },
  'core-java': {
    icon: <Cpu className="h-4 w-4 text-brown-dark" aria-hidden="true" />,
    iconBox: 'border-brown-border bg-brown-soft',
    topAccent: 'border-t-brown-dark',
    pillHover: 'hover:border-brown-dark hover:bg-brown-soft',
  },
  backend: {
    icon: <Server className="h-4 w-4 text-sage-darker" aria-hidden="true" />,
    iconBox: 'border-sage-border bg-sage-soft',
    topAccent: 'border-t-sage-dark',
    pillHover: 'hover:border-sage-dark hover:bg-sage-soft',
  },
  database: {
    icon: <Database className="h-4 w-4 text-sage-darker" aria-hidden="true" />,
    iconBox: 'border-sage-border bg-sage-soft',
    topAccent: 'border-t-sage-dark',
    pillHover: 'hover:border-sage-dark hover:bg-sage-soft',
  },
  frontend: {
    icon: <Layout className="h-4 w-4 text-brown-dark" aria-hidden="true" />,
    iconBox: 'border-brown-border bg-brown-soft',
    topAccent: 'border-t-brown',
    pillHover: 'hover:border-brown-dark hover:bg-brown-soft',
  },
  tools: {
    icon: <Wrench className="h-4 w-4 text-sage-darker" aria-hidden="true" />,
    iconBox: 'border-sage-border bg-sage-soft',
    topAccent: 'border-t-sage-dark',
    pillHover: 'hover:border-sage-dark hover:bg-sage-soft',
  },
  additional: {
    icon: <Layers className="h-4 w-4 text-brown-dark" aria-hidden="true" />,
    iconBox: 'border-brown-border bg-brown-soft',
    topAccent: 'border-t-brown-dark',
    pillHover: 'hover:border-brown-dark hover:bg-brown-soft',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-hairline bg-sagewash py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          description="Practical stack organized by backend core, persistence, web foundations, and machine learning."
          tone="sage"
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
                  className={`flex h-full flex-col justify-start gap-4 rounded-2xl border border-brown-border border-t-[3px] ${style.topAccent} bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated sm:p-6`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${style.iconBox}`}
                      >
                        {style.icon}
                      </span>
                      <h3 className="font-display text-base font-bold text-espresso">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-espresso-subtle">
                      {category.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5" aria-label={`${category.title} skills`}>
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-md border border-brown-border bg-sand px-2.5 py-1 font-mono text-xs font-medium text-espresso transition-colors ${style.pillHover}`}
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
