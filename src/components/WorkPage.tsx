import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CASE_STUDIES, type ProjectCategory } from '../data/studioContent';
import { buildAppPath, filterProjectsByCategory } from '../utils/studioLogic';
import { ProjectCard } from './ProjectCard';
import { RollButton } from './RollButton';
import { SectionEyebrow } from './SectionEyebrow';
import { Card } from './ui/card';
import { Tabs, type TabOption } from './ui/tabs';

interface WorkPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCaseStudy: (slug: string) => void;
}

const FILTER_CATEGORIES: Array<'All' | ProjectCategory> = [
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

  const tabOptions: TabOption<'All' | ProjectCategory>[] = FILTER_CATEGORIES.map((category) => ({
    value: category,
    label: category,
    count: filterProjectsByCategory(CASE_STUDIES, category).length,
  }));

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
          className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)] rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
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
              Explore every live tool and flagship build engineered across the WebVibe Creative PH ecosystem—each deployed, interactive, and built for real operational workflows.
            </p>
          </div>

          <p className="text-[0.875rem] font-medium text-[var(--muted)] tabular-nums whitespace-nowrap">
            Showing <strong className="text-[var(--ink)]">{filteredProjects.length}</strong> of{' '}
            <strong className="text-[var(--ink)]">{CASE_STUDIES.length}</strong> projects
          </p>
        </div>

        {/* Keyboard-accessible Category Filter Tabs */}
        <div className="mt-10 border-b border-[var(--border)] pb-6">
          <Tabs
            value={activeCategory}
            onChange={setActiveCategory}
            options={tabOptions}
            ariaLabel="Filter projects by category"
          />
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

        {/* Bottom Conversion CTA */}
        <Card className="mt-20 flex flex-col justify-between gap-6 p-7 sm:p-10 md:flex-row md:items-center">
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
        </Card>
      </div>
    </div>
  );
}
