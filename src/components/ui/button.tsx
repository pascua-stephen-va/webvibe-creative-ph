import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] shadow-[0_10px_28px_rgba(83,43,253,0.28)] dark:shadow-[0_10px_30px_rgba(83,43,253,0.34)]',
  secondary:
    'bg-[var(--surface-subtle)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--ink)]',
  outline:
    'bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
  ghost:
    'bg-transparent text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[0.8125rem] gap-1.5',
  md: 'h-11 px-5 text-[0.875rem] gap-2',
  lg: 'h-[52px] px-6 text-[0.9375rem] gap-2.5',
  icon: 'h-10 w-10 p-0',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
}) {
  const interactiveState = disabled
    ? 'opacity-60 pointer-events-none cursor-not-allowed'
    : 'cursor-pointer active:scale-[0.98]';

  return `inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${interactiveState} ${className}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonClasses({ variant, size, className, disabled })}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </a>
  );
}
