import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/studioContent';
import { buildAppPath, getAdjacentProjects } from '../utils/studioLogic';
import { ProjectArtwork } from './ProjectArtwork';
import { RollButton } from './RollButton';
import { Card } from './ui/card';

interface CaseStudyPageProps {
  study: CaseStudy;
  onNavigateWork: () => void;
  onNavigateCaseStudy: (slug: string) => void;
  onStartSimilarProject: (serviceValue: string) => void;
}

export function CaseStudyPage({
  study,
  onNavigateWork,
  onNavigateCaseStudy,
  onStartSimilarProject,
}: CaseStudyPageProps) {
  const workHref = buildAppPath('/work', import.meta.env.BASE_URL);
  const { previous, next } = getAdjacentProjects(CASE_STUDIES, study.slug);

  const handleLinkNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    action: () => void
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    action();
  };

  return (
    <article className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <a
          href={workHref}
          onClick={(e) => handleLinkNav(e, onNavigateWork)}
          className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)] rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All projects</span>
        </a>

        {/* Editorial Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.85rem] font-medium text-[var(--muted)]">
            <span className="font-semibold text-[var(--accent-text)]">{study.filterCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{study.year}</span>
            <span aria-hidden="true">·</span>
            <span>{study.liveUrlLabel}</span>
          </div>

          <h1 className="mt-4 text-[clamp(2.1rem,4.5vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
            {study.title}
          </h1>

          <p className="mt-5 max-w-[66ch] text-[1.0625rem] leading-[1.7] text-[var(--muted)]">
            {study.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <RollButton
              label="Start a similar project"
              variant="primary"
              size="md"
              onClick={() => onStartSimilarProject(study.serviceKey)}
            />

            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 text-[0.9375rem] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Visit live site</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Showcase Frame */}
        <div className="mt-10 overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface-subtle)] aspect-[16/10] sm:aspect-[16/9]">
          <ProjectArtwork study={study} priority />
        </div>

        {/* Highlights Row */}
        <Card className="mt-8 grid grid-cols-1 gap-4 p-6 sm:grid-cols-3 sm:p-7">
          {study.highlights.map((item) => (
            <div key={item.label}>
              <p className="font-['Plus_Jakarta_Sans'] text-[1.5rem] sm:text-[1.7rem] font-bold tracking-[-0.03em] text-[var(--accent-text)] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-[0.875rem] leading-[1.5] text-[var(--muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </Card>

        {/* Problem -> Approach -> Outcome */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-10 md:grid-cols-3 md:gap-10">
          <div>
            <h2 className="text-[1.0625rem] font-bold text-[var(--ink)]">The Problem</h2>
            <p className="mt-3 text-[0.95rem] leading-[1.7] text-[var(--muted)]">
              {study.challenge}
            </p>
          </div>
          <div>
            <h2 className="text-[1.0625rem] font-bold text-[var(--ink)]">Architecture &amp; Build</h2>
            <p className="mt-3 text-[0.95rem] leading-[1.7] text-[var(--muted)]">
              {study.solution}
            </p>
          </div>
          <div>
            <h2 className="text-[1.0625rem] font-bold text-[var(--ink)]">Outcome &amp; Impact</h2>
            <p className="mt-3 text-[0.95rem] leading-[1.7] text-[var(--muted)]">
              {study.outcome}
            </p>
          </div>
        </div>

        {/* Deliverables */}
        <Card className="mt-10 p-6 sm:p-8">
          <h2 className="text-[1rem] font-bold text-[var(--ink)]">Key Capabilities Delivered</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {study.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.55] text-[var(--muted)]"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Bottom Conversion Strip */}
        <Card className="mt-10 flex flex-col justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-[1.25rem] sm:text-[1.4rem] font-bold tracking-[-0.025em] text-[var(--ink)]">
              Want to build something like {study.title}?
            </h2>
            <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] text-[var(--muted)]">
              Share your workflow or brand goals and get a fixed-scope plan within one business day.
            </p>
          </div>
          <RollButton
            label="Start a similar project"
            variant="primary"
            size="md"
            onClick={() => onStartSimilarProject(study.serviceKey)}
          />
        </Card>

        {/* Previous / Next Navigation */}
        {(previous || next) && (
          <nav
            aria-label="More projects"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
          >
            {previous && (
              <a
                href={buildAppPath(`/work/${previous.slug}`, import.meta.env.BASE_URL)}
                onClick={(e) => handleLinkNav(e, () => onNavigateCaseStudy(previous.slug))}
                className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[var(--muted)]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous project</span>
                </span>
                <span className="mt-2 font-['Plus_Jakarta_Sans'] text-[1.15rem] font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {previous.title}
                </span>
              </a>
            )}
            {next && (
              <a
                href={buildAppPath(`/work/${next.slug}`, import.meta.env.BASE_URL)}
                onClick={(e) => handleLinkNav(e, () => onNavigateCaseStudy(next.slug))}
                className="group flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 text-left sm:text-right transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-1.5 sm:justify-end text-[0.8125rem] font-medium text-[var(--muted)]">
                  <span>Next project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-2 font-['Plus_Jakarta_Sans'] text-[1.15rem] font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {next.title}
                </span>
              </a>
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
