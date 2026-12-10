import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactSection } from './components/ContactSection';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NotFoundPage } from './components/NotFoundPage';
import { ProcessSection } from './components/ProcessSection';
import { SectionReveal } from './components/SectionReveal';
import { ServicesSection } from './components/ServicesSection';
import { WorkPage } from './components/WorkPage';
import { CASE_STUDIES } from './data/studioContent';
import {
  buildAppPath,
  getNextTheme,
  getProjectBySlug,
  parseAppRoute,
  resolveInitialTheme,
  type ThemeMode,
} from './utils/studioLogic';

const THEME_STORAGE_KEY = 'webvibe-studio-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return resolveInitialTheme(saved, false);
  } catch {
    return 'light';
  }
}

export default function App() {
  const baseUrl = import.meta.env.BASE_URL;
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [studioModalOpen, setStudioModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Website Design & Build');

  const route = useMemo(() => parseAppRoute(pathname, baseUrl), [pathname, baseUrl]);
  const activeCaseStudy = useMemo(
    () => (route.view === 'case-study' ? getProjectBySlug(CASE_STUDIES, route.slug) : undefined),
    [route]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#080D20' : '#F7F8FC');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.view === 'work') {
      document.title = 'Work — WebVibe Studio';
    } else if (route.view === 'case-study' && activeCaseStudy) {
      document.title = `${activeCaseStudy.title} — WebVibe Studio`;
    } else if (route.view === 'not-found' || (route.view === 'case-study' && !activeCaseStudy)) {
      document.title = 'Page Not Found — WebVibe Studio';
    } else {
      document.title = 'WebVibe Studio — Boutique Web Design & Development Agency';
    }
  }, [route, activeCaseStudy]);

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
          <Hero theme={theme} />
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
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeView={route.view}
          onNavigate={navigateTo}
        />

        <main>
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
