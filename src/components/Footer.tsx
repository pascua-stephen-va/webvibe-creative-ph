import type { MouseEvent } from 'react';
import { FOOTER_LINKS, STUDIO_EMAIL } from '../data/studioContent';
import { buildAppPath } from '../utils/studioLogic';
import { WebVibeLogo } from './WebVibeLogo';

interface FooterProps {
  onNavigate: (routePath: string, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const baseUrl = import.meta.env.BASE_URL;
  const homeHref = buildAppPath('/', baseUrl);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    routePath: string,
    sectionId?: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(routePath, sectionId);
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12 sm:py-14">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <a
              href={homeHref}
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="WebVibe Creative PH home"
              className="w-fit rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <WebVibeLogo />
            </a>
            <p className="text-[0.875rem] text-[var(--muted)]">
              Boutique web design &amp; development studio ·{' '}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {STUDIO_EMAIL}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.875rem] font-medium text-[var(--muted)]"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={buildAppPath(item.routePath, baseUrl, item.sectionId)}
                onClick={(e) => handleLinkClick(e, item.routePath, item.sectionId)}
                className="rounded-sm transition-colors hover:text-[var(--ink)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-[0.8125rem] text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© {year} WebVibe Creative PH. Crafted with precision for ambitious brands.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-fit font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
