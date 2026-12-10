import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant = 'accent' | 'soft' | 'surface';

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  accent: 'bg-[var(--accent)] text-[var(--accent-ink)]',
  soft: 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25',
  surface: 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

export function Badge({
  variant = 'surface',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.8125rem] font-semibold whitespace-nowrap shrink-0 ${BADGE_VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
