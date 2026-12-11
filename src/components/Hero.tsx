import { BadgeCheck } from 'lucide-react';
import { buildAppPath, type ThemeMode } from '../utils/studioLogic';
import { HeroShaderCanvas } from './HeroShaderCanvas';
import { RollButton } from './RollButton';

interface HeroProps {
  theme: ThemeMode;
  onNavigateWork: () => void;
  onNavigateContact: () => void;
}

export function Hero({ theme, onNavigateWork, onNavigateContact }: HeroProps) {
  const workHref = buildAppPath('/work', import.meta.env.BASE_URL);
  const contactHref = buildAppPath('/', import.meta.env.BASE_URL, 'contact');

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pb-16"
    >
      <HeroShaderCanvas theme={theme} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/92 via-[var(--bg)]/65 to-transparent sm:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[980px]">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.875rem] font-semibold tracking-[-0.01em] text-[var(--accent-text)]">
            <span className="whitespace-nowrap">WebVibe Creative PH</span>
            <span aria-hidden="true" className="text-[var(--muted)]">
              ·
            </span>
            <span className="text-[var(--muted)] font-medium">
              Boutique Web Design &amp; Engineering
            </span>
          </p>

          <h1 className="mt-4 text-[clamp(2rem,5.4vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
            We design &amp; engineer fast web apps and flagship sites that convert.
          </h1>

          <p className="mt-5 max-w-[58ch] text-[1.03rem] sm:text-[1.125rem] leading-[1.65] text-[var(--muted)]">
            Built directly with ambitious founders and service teams—combining clear positioning, editorial craft, and sub-second React engineering without agency handoffs.
          </p>

          {/* Dual CTA Hierarchy + Trust Signal */}
          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <RollButton
              label="Start a project"
              href={contactHref}
              variant="primary"
              size="lg"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigateContact();
              }}
            />

            <RollButton
              label="Explore our work"
              href={workHref}
              variant="surface"
              size="lg"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigateWork();
              }}
            />

            <div
              className="hidden xl:inline-flex items-center gap-2.5 pl-3 text-[0.8125rem] text-[var(--muted)]"
              aria-label="Senior studio standard"
            >
              <BadgeCheck className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span>Fixed scope · Direct senior build</span>
            </div>
          </div>
        </div>

        {/* Full-width adjacent proof & jump strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-4 border-t border-[var(--border)]/85 pt-5 text-[0.8125rem] sm:grid-cols-4 sm:gap-6">
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[1.1rem] font-bold text-[var(--ink)] tabular-nums">
              8+ live apps
            </p>
            <p className="mt-0.5 text-[var(--muted)]">Shipped on webvi.be</p>
          </div>
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[1.1rem] font-bold text-[var(--ink)] tabular-nums">
              2–6 weeks
            </p>
            <p className="mt-0.5 text-[var(--muted)]">Fixed-scope turnaround</p>
          </div>
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[1.1rem] font-bold text-[var(--ink)]">
              100% senior-led
            </p>
            <p className="mt-0.5 text-[var(--muted)]">Zero junior handoffs</p>
          </div>
          <div className="flex items-end sm:justify-end">
            <a
              href="#work"
              className="font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)] whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Selected projects ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
