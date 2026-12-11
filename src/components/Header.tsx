import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { Check, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../data/studioContent';
import { buildAppPath, type NavKey, type ThemeMode } from '../utils/studioLogic';
import { RollButton } from './RollButton';
import { useDialogAccessibility } from './ui/dialog';
import { WebVibeLogo } from './WebVibeLogo';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeNavKey: NavKey | null;
  onNavigate: (routePath: string, sectionId?: string) => void;
}

export function Header({
  theme,
  onToggleTheme,
  activeNavKey,
  onNavigate,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);

  const baseUrl = import.meta.env.BASE_URL;
  const homeHref = buildAppPath('/', baseUrl);
  const contactHref = buildAppPath('/', baseUrl, 'contact');

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  useDialogAccessibility({
    open: drawerOpen,
    containerRef: drawerPanelRef,
    onClose: closeDrawer,
    restoreFocusTo: menuTriggerRef,
    backgroundSelectors: ['#top-header-bar', '#main-content', 'footer'],
  });

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    routePath: string,
    sectionId?: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setDrawerOpen(false);
    onNavigate(routePath, sectionId);
  };

  return (
    <>
      <header
        id="top-header-bar"
        className="fixed inset-x-0 top-3 sm:top-4 z-40 px-3 sm:px-6 pointer-events-none"
      >
        <div
          className="pointer-events-auto mx-auto flex h-[54px] sm:h-[60px] w-full max-w-[1440px] items-center justify-between gap-4 sm:gap-8 rounded-full border border-[var(--border)] bg-[var(--nav-glass)] pl-3 pr-2 sm:pl-4 sm:pr-2.5 backdrop-blur-xl transition-colors duration-200"
          style={{ boxShadow: 'var(--shadow-nav)' }}
        >
          {/* Zone 1: Brand mark */}
          <a
            href={homeHref}
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="WebVibe Creative PH home"
            className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] shrink-0"
          >
            <WebVibeLogo />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1.5 text-[0.875rem] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeNavKey === item.id;
              const currentAttr = item.sectionId
                ? isActive
                  ? 'location'
                  : undefined
                : isActive
                ? 'page'
                : undefined;

              return (
                <a
                  key={item.id}
                  href={buildAppPath(item.routePath, baseUrl, item.sectionId)}
                  onClick={(e) => handleNavClick(e, item.routePath, item.sectionId)}
                  aria-current={currentAttr}
                  data-nav-active={isActive ? 'true' : 'false'}
                  className={`relative inline-flex h-9 items-center rounded-full px-3.5 whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--accent-text)]/40 font-semibold shadow-xs'
                      : 'border border-transparent text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-text)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + Primary action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-[17px] w-[17px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[17px] w-[17px]" aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:block">
              <RollButton
                label="Start a project"
                href={contactHref}
                size="sm"
                className={
                  activeNavKey === 'contact'
                    ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg)]'
                    : ''
                }
                onClick={(e) => handleNavClick(e, '/', 'contact')}
              />
            </div>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-bottom-drawer"
              aria-haspopup="dialog"
              className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--accent)] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {drawerOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Bottom Slide-Up Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-bottom-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeDrawer();
            }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#080D20]/65 p-3 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              ref={drawerPanelRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[540px] rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 focus:outline-none"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--border)]" />

              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
                <WebVibeLogo />
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => {
                  const isActive = activeNavKey === item.id;
                  const currentAttr = item.sectionId
                    ? isActive
                      ? 'location'
                      : undefined
                    : isActive
                    ? 'page'
                    : undefined;

                  return (
                    <a
                      key={item.id}
                      href={buildAppPath(item.routePath, baseUrl, item.sectionId)}
                      onClick={(e) => handleNavClick(e, item.routePath, item.sectionId)}
                      aria-current={currentAttr}
                      data-nav-active={isActive ? 'true' : 'false'}
                      className={`flex items-center justify-between rounded-[16px] border px-4 py-3 font-['Plus_Jakarta_Sans'] text-[1.125rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        isActive
                          ? 'border-[var(--accent-text)]/40 bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'border-transparent text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-[var(--accent-text)]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Current</span>
                        </span>
                      ) : (
                        <span className="text-sm text-[var(--muted)]" aria-hidden="true">
                          ↗
                        </span>
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-5 border-t border-[var(--border)] pt-5">
                <RollButton
                  label="Start a project"
                  href={contactHref}
                  size="lg"
                  className="w-full"
                  onClick={(e) => handleNavClick(e, '/', 'contact')}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
