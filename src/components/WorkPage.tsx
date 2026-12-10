import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CASE_STUDIES, type ProjectCategory } from '../data/studioContent';
import { buildAppPath, filterProjectsByCategory } from '../utils/studioLogic';
import { ProjectCard } from './ProjectCard';
import { RollButton } from './RollButton';
import { SectionEyebrow } from './SectionEyebrow';

interface WorkPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCaseStudy: (slug: string) => void;
}

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Operations & FinTech',
  'AI & Creative',
  'Interactive Labs',
  'Brand & Portfolios',
];

export function WorkPage({ onNavigateHome, onNavigateCaseStudy }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const filteredProjects = filterProjectsByCategory(CASE_STUDIES, activeCategory);
  const homeHref = buildAppPath('/', import.meta.env.BASE_URL);
  const contactHref = buildAppPath('/', import.meta.env.BASE_URL, 'contact');

  const handleBackHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigateHome();
  };

  return (
    <div className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <a
          href={homeHref}
          onClick={handleBackHome}
          className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </a>

        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[780px]">
            <SectionEyebrow number="Work" label={`${CASE_STUDIES.length} live launches`} />
            <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
              Production web apps, portals, and digital flagships.
            </h1>
            <p className="mt-4 max-w-[56ch] text-[1.025rem] leading-[1.68] text-[var(--muted)]">
              Explore every live tool and flagship build engineered across the WebVibe Studio ecosystem—each deployed, interactive, and built for real operational workflows.
            </p>
          </div>

          <p className="text-[0.875rem] font-medium text-[var(--muted)] tabular-nums whitespace-nowrap">
            Showing <strong className="text-[var(--ink)]">{filteredProjects.length}</strong> of{' '}
            <strong className="text-[var(--ink)]">{CASE_STUDIES.length}</strong> projects
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-6"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = activeCategory === category;
            const count = filterProjectsByCategory(CASE_STUDIES, category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[0.85rem] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[0.75rem] tabular-nums ${
                    active ? 'text-[var(--accent-ink)]/85' : 'text-[var(--muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14 items-start">
          {filteredProjects.map((study) => (
            <ProjectCard
              key={study.id}
              study={study}
              onNavigateCaseStudy={onNavigateCaseStudy}
            />
          ))}
        </div>

        {/* Bottom CTA band */}
        <div className="mt-20 flex flex-col justify-between gap-6 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-[1.45rem] sm:text-[1.75rem] font-bold tracking-[-0.03em] text-[var(--ink)]">
              Have a tool, portal, or flagship site in mind?
            </h2>
            <p className="mt-2 max-w-[54ch] text-[0.95rem] leading-[1.65] text-[var(--muted)]">
              Tell us what you are building and we will map out scope, architecture, and timeline within one business day.
            </p>
          </div>
          <RollButton
            label="Start a project"
            href={contactHref}
            size="lg"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigateHome('contact');
            }}
          />
        </div>
      </div>
    </div>
  );
}
