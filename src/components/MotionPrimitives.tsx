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

type SectionTone = 'brown' | 'sage' | 'espresso';

const TONE_CLASSES: Record<SectionTone, { text: string; bar: string }> = {
  brown: { text: 'text-brown', bar: 'bg-brown/50' },
  sage: { text: 'text-sage-dark', bar: 'bg-sage/50' },
  espresso: { text: 'text-brown-dark', bar: 'bg-brown-dark/40' },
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
  tone = 'brown',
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
        <h2 className="font-display text-2xl font-bold tracking-tight text-espresso sm:text-3xl lg:text-[2.15rem]">
          {title}
        </h2>
        {description && (
          <p className="max-w-xl text-sm leading-relaxed text-espresso-subtle sm:text-[0.95rem]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
