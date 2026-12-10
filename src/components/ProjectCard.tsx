import { ArrowRight, ExternalLink } from 'lucide-react';
import type { CaseStudy } from '../data/studioContent';
import { buildAppPath } from '../utils/studioLogic';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  study: CaseStudy;
  onNavigateCaseStudy: (slug: string) => void;
}

export function ProjectCard({ study, onNavigateCaseStudy }: ProjectCardProps) {
  const caseStudyHref = buildAppPath(`/work/${study.slug}`, import.meta.env.BASE_URL);
  const isLightPill = study.ctaVariant === 'light';
  const pillClasses = isLightPill
    ? 'bg-white text-[#111A33] shadow-[0_12px_30px_rgba(17,26,51,0.22)] hover:bg-[#F7F8FC]'
    : 'bg-[#080D20] text-[#F4F5FA] border border-white/15 shadow-[0_12px_30px_rgba(8,13,32,0.45)] hover:bg-[#111A33]';

  const handleOpenCaseStudy = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigateCaseStudy(study.slug);
  };

  return (
    <article className="group flex flex-col">
      <div
        className={`relative w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface-subtle)] ${study.aspectClass}`}
      >
        <a
          href={caseStudyHref}
          onClick={handleOpenCaseStudy}
          aria-label={`Open ${study.title} case study`}
          className="block h-full w-full rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ProjectArtwork study={study} zoomOnGroupHover />
        </a>

        {/* Measured subtle scrim at bottom for contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        {/* Expandable hover case-study pill */}
        <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-10">
          <a
            href={caseStudyHref}
            onClick={handleOpenCaseStudy}
            aria-label={`View case study — ${study.title}`}
            className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full px-4 sm:px-2.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:group-hover:px-5 focus-visible:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${pillClasses}`}
          >
            <span className="grid grid-cols-[1fr] sm:grid-cols-[0fr] sm:group-hover:grid-cols-[1fr] sm:group-focus-within:grid-cols-[1fr] transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <span className="overflow-hidden whitespace-nowrap text-[0.875rem] font-semibold pr-2.5 sm:pr-0 sm:group-hover:pr-2.5 sm:group-focus-within:pr-2.5 transition-[padding] duration-300">
                View case study
              </span>
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center shrink-0"
            >
              <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-0" />
            </span>
          </a>
        </div>
      </div>

      {/* Editorial project metadata & description */}
      <div className="mt-5 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] font-medium text-[var(--muted)]">
          <span>{study.filterCategory}</span>
          <span aria-hidden="true">·</span>
          <span>{study.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--accent-text)] font-semibold">{study.liveUrlLabel}</span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[1.45rem] sm:text-[1.65rem] font-bold tracking-[-0.03em] text-[var(--ink)]">
            <a
              href={caseStudyHref}
              onClick={handleOpenCaseStudy}
              className="rounded transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {study.title}
            </a>
          </h3>
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded text-[0.8125rem] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span>Visit site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="max-w-[56ch] text-[0.95rem] leading-[1.65] text-[var(--muted)]">
          {study.shortDescription}
        </p>
      </div>
    </article>
  );
}
