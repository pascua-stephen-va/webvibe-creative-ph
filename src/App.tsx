import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactSection } from './components/ContactSection';
import { DetailModal } from './components/DetailModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NotFoundPage } from './components/NotFoundPage';
import { ProcessSection } from './components/ProcessSection';
import { SectionReveal } from './components/SectionReveal';
import { ServicesSection } from './components/ServicesSection';
import { WorkPage } from './components/WorkPage';
import { CASE_STUDIES, STUDIO_SITE_URL } from './data/studioContent';
import {
  buildAppPath,
  getNextTheme,
  getProjectBySlug,
  getRouteSeoMeta,
  parseAppRoute,
  resolveActiveNavKey,
  resolveInitialTheme,
  type ThemeMode,
} from './utils/studioLogic';

const THEME_STORAGE_KEY = 'webvibe-studio-theme';
const HOME_SECTION_IDS = ['top', 'studio', 'work', 'services', 'process', 'faq', 'contact'] as const;

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return resolveInitialTheme(saved, false);
  } catch {
    return 'light';
  }
}

function updateHeadTag(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attr, value);
  }
}

export default function App() {
  const baseUrl = import.meta.env.BASE_URL;
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeHomeSection, setActiveHomeSection] = useState<string>('top');
  const [studioModalOpen, setStudioModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Website Design & Build');

  const route = useMemo(() => parseAppRoute(pathname, baseUrl), [pathname, baseUrl]);
  const activeCaseStudy = useMemo(
    () => (route.view === 'case-study' ? getProjectBySlug(CASE_STUDIES, route.slug) : undefined),
    [route]
  );
  const activeNavKey = useMemo(
    () => resolveActiveNavKey(route.view, activeHomeSection),
    [route.view, activeHomeSection]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    updateHeadTag('meta[name="theme-color"]', 'content', theme === 'dark' ? '#080D20' : '#F7F8FC');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash.replace(/^#/, '');
      setActiveHomeSection(hash || 'top');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = getRouteSeoMeta(route, CASE_STUDIES, STUDIO_SITE_URL);
    document.title = seo.title;
    updateHeadTag('meta[name="description"]', 'content', seo.description);
    updateHeadTag('meta[property="og:title"]', 'content', seo.title);
    updateHeadTag('meta[property="og:description"]', 'content', seo.description);
    updateHeadTag('meta[property="og:type"]', 'content', seo.ogType);
    updateHeadTag('meta[property="og:url"]', 'content', seo.canonicalUrl);
    updateHeadTag('meta[name="twitter:title"]', 'content', seo.title);
    updateHeadTag('meta[name="twitter:description"]', 'content', seo.description);
    updateHeadTag('link[rel="canonical"]', 'href', seo.canonicalUrl);
  }, [route]);

  useEffect(() => {
    if (route.view !== 'home') {
      return;
    }

    let rafId = 0;

    const syncActiveSection = () => {
      rafId = 0;
      if (window.scrollY < 80) {
        setActiveHomeSection('top');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveHomeSection('contact');
        return;
      }

      const activationLine = Math.min(260, Math.round(window.innerHeight * 0.34));
      let currentSection = 'top';
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= activationLine) {
          currentSection = id;
        }
      }
      setActiveHomeSection(currentSection);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [route.view]);

  const scrollToSection = useCallback((sectionId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  }, []);

  const navigateTo = useCallback(
    (routePath: string, sectionId?: string) => {
      const targetUrl = buildAppPath(routePath, baseUrl, sectionId);
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setPathname(buildAppPath(routePath, baseUrl));
      setStudioModalOpen(false);

      if (routePath === '/') {
        setActiveHomeSection(sectionId || 'top');
      }

      if (sectionId) {
        scrollToSection(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [baseUrl, scrollToSection]
  );

  // Scroll to hash anchor on initial load if present (e.g. /#contact)
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (route.view === 'home' && hash) {
      setActiveHomeSection(hash);
      scrollToSection(hash);
    }
  }, [route.view, scrollToSection]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  const handleStartSimilarProject = (serviceValue: string) => {
    setSelectedService(serviceValue);
    setStudioModalOpen(false);
    navigateTo('/', 'contact');
  };

  const renderMainContent = () => {
    if (route.view === 'home') {
      return (
        <motion.div
          key="route-home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <Hero
            theme={theme}
            onNavigateWork={() => navigateTo('/work')}
            onNavigateContact={() => navigateTo('/', 'contact')}
          />
          <SectionReveal>
            <AboutSection onOpenStudioModal={() => setStudioModalOpen(true)} />
          </SectionReveal>
          <SectionReveal>
            <CaseStudiesSection
              onNavigateCaseStudy={(slug) => navigateTo(`/work/${slug}`)}
              onNavigateWorkPage={() => navigateTo('/work')}
            />
          </SectionReveal>
          <SectionReveal>
            <ServicesSection onSelectService={(service) => setSelectedService(service)} />
          </SectionReveal>
          <SectionReveal>
            <ProcessSection />
          </SectionReveal>
          <SectionReveal>
            <FaqSection />
          </SectionReveal>
          <SectionReveal>
            <ContactSection preselectedService={selectedService} />
          </SectionReveal>
        </motion.div>
      );
    }

    if (route.view === 'work') {
      return (
        <motion.div
          key="route-work"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <WorkPage
            onNavigateHome={(sectionId) => navigateTo('/', sectionId)}
            onNavigateCaseStudy={(slug) => navigateTo(`/work/${slug}`)}
          />
        </motion.div>
      );
    }

    if (route.view === 'case-study' && activeCaseStudy) {
      return (
        <motion.div
          key={`route-case-${activeCaseStudy.slug}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <CaseStudyPage
            study={activeCaseStudy}
            onNavigateWork={() => navigateTo('/work')}
            onNavigateCaseStudy={(slug) => navigateTo(`/work/${slug}`)}
            onStartSimilarProject={handleStartSimilarProject}
          />
        </motion.div>
      );
    }

    const missingPath =
      route.view === 'case-study' ? `/work/${route.slug}` : route.path;

    return (
      <motion.div
        key="route-not-found"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24 }}
      >
        <NotFoundPage
          missingPath={missingPath}
          onNavigateHome={() => navigateTo('/')}
          onNavigateWork={() => navigateTo('/work')}
        />
      </motion.div>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:items-center focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          Skip to main content
        </a>

        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeNavKey={activeNavKey}
          onNavigate={navigateTo}
        />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <AnimatePresence mode="wait">{renderMainContent()}</AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />

        <DetailModal
          studioOpen={studioModalOpen}
          onClose={() => setStudioModalOpen(false)}
          onStartSimilarProject={handleStartSimilarProject}
        />
      </div>
    </MotionConfig>
  );
}
