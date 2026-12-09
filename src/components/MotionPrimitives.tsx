import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type SectionTone = 'navy' | 'teal' | 'terracotta' | 'lavender';

const TONE_CLASSES: Record<SectionTone, { text: string; bar: string }> = {
  navy: { text: 'text-navy', bar: 'bg-navy/40' },
  teal: { text: 'text-teal', bar: 'bg-teal/40' },
  terracotta: { text: 'text-terracotta', bar: 'bg-terracotta/40' },
  lavender: { text: 'text-lavender', bar: 'bg-lavender/40' },
};

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: SectionTone;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  tone = 'navy',
}: SectionHeaderProps) {
  const palette = TONE_CLASSES[tone];

  return (
    <div className="mb-8 border-b border-hairline pb-5 sm:mb-9">
      <div
        className={`mb-2.5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-widest ${palette.text}`}
      >
        <span>{index}</span>
        <span className={`h-px w-7 ${palette.bar}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-[2.15rem]">
          {title}
        </h2>
        {description && (
          <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
