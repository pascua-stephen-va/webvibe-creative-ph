import { CASE_STUDIES } from '../data/studioContent';
import { buildAppPath, getFeaturedProjects } from '../utils/studioLogic';
import { ProjectCard } from './ProjectCard';
import { RollButton } from './RollButton';
import { SectionEyebrow } from './SectionEyebrow';

interface CaseStudiesSectionProps {
  onNavigateCaseStudy: (slug: string) => void;
  onNavigateWorkPage: () => void;
}

export function CaseStudiesSection({
  onNavigateCaseStudy,
  onNavigateWorkPage,
}: CaseStudiesSectionProps) {
  const featuredProjects = getFeaturedProjects(CASE_STUDIES);
  const workHref = buildAppPath('/work', import.meta.env.BASE_URL);

  const handleOpenWork = (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (
      'metaKey' in event &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    ) {
      return;
    }
    event.preventDefault();
    onNavigateWorkPage();
  };

  return (
    <section
      id="work"
      className="scroll-mt-24 sm:scroll-mt-28 border-y border-[var(--border)] bg-[var(--surface)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="2" label="Featured builds" />
            <h2 className="mt-5 text-[clamp(1.85rem,4vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[var(--ink)]">
              Selected projects
            </h2>
          </div>
          <p className="max-w-[46ch] text-[0.9625rem] leading-[1.65] text-[var(--muted)]">
            Live web applications, financial engines, interactive laboratories, and flagship sites built and shipped on the webvi.be ecosystem.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14 items-start">
          {featuredProjects.map((study) => (
            <ProjectCard
              key={study.id}
              study={study}
              onNavigateCaseStudy={onNavigateCaseStudy}
            />
          ))}
        </div>

        <div className="mt-14 sm:mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center">
          <p className="text-[0.9625rem] text-[var(--muted)]">
            Showing <strong className="font-semibold text-[var(--ink)]">{featuredProjects.length}</strong> of{' '}
            <strong className="font-semibold text-[var(--ink)]">{CASE_STUDIES.length}</strong> live web products across FinTech, AI workflows, EdTech, and brand portals.
          </p>
          <RollButton
            label={`Explore all ${CASE_STUDIES.length} projects`}
            href={workHref}
            variant="primary"
            size="md"
            onClick={handleOpenWork}
          />
        </div>
      </div>
    </section>
  );
}
