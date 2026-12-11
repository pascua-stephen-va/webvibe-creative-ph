import { buildAppPath } from '../utils/studioLogic';
import { RollButton } from './RollButton';
import { SectionEyebrow } from './SectionEyebrow';

interface NotFoundPageProps {
  missingPath: string;
  onNavigateHome: () => void;
  onNavigateWork: () => void;
}

export function NotFoundPage({
  missingPath,
  onNavigateHome,
  onNavigateWork,
}: NotFoundPageProps) {
  const homeHref = buildAppPath('/', import.meta.env.BASE_URL);
  const workHref = buildAppPath('/work', import.meta.env.BASE_URL);

  return (
    <section className="pt-36 pb-28 sm:pt-44 sm:pb-36">
      <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
        <SectionEyebrow number="404" label="Page not found" />
        <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 max-w-[52ch] text-[1rem] leading-[1.68] text-[var(--muted)]">
          The route <span className="font-semibold text-[var(--ink)]">{missingPath}</span> does not match a page or case study on WebVibe Creative PH.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <RollButton
            label="Back to home"
            href={homeHref}
            variant="primary"
            size="md"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigateHome();
            }}
          />
          <RollButton
            label="Browse all projects"
            href={workHref}
            variant="surface"
            size="md"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigateWork();
            }}
          />
        </div>
      </div>
    </section>
  );
}
