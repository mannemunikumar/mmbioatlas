import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Overview } from './components/Overview';
import { Footer } from './components/Footer';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { AtlasView } from './types';
import { VALID_VIEWS as VALID_VIEWS_LIST } from './data/seo';
import {
  applySeoMeta,
  getViewPath,
  parseViewFromHash as parseLegacyHashView,
  resolveInitialView,
} from './utils/navigation';

const AboutMission = lazy(() =>
  import('./components/AboutMission').then((m) => ({ default: m.AboutMission }))
);
const ServicesHub = lazy(() =>
  import('./components/ServicesHub').then((m) => ({ default: m.ServicesHub }))
);
const PublicationsPage = lazy(() =>
  import('./components/PublicationsPage').then((m) => ({ default: m.PublicationsPage }))
);
const ResearchPage = lazy(() =>
  import('./components/ResearchPage').then((m) => ({ default: m.ResearchPage }))
);
const RdPage = lazy(() =>
  import('./components/RdPage').then((m) => ({ default: m.RdPage }))
);
const ProjectsPage = lazy(() =>
  import('./components/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const AchievementsPage = lazy(() =>
  import('./components/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const CareersPage = lazy(() =>
  import('./components/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CroServices = lazy(() =>
  import('./components/CroServices').then((m) => ({ default: m.CroServices }))
);
const AcademicWriting = lazy(() =>
  import('./components/AcademicWriting').then((m) => ({ default: m.AcademicWriting }))
);
const StatisticalAnalysis = lazy(() =>
  import('./components/StatisticalAnalysis').then((m) => ({ default: m.StatisticalAnalysis }))
);
const TrainingPrograms = lazy(() =>
  import('./components/TrainingPrograms').then((m) => ({ default: m.TrainingPrograms }))
);
const BrandKitModal = lazy(() =>
  import('./components/BrandKitModal').then((m) => ({ default: m.BrandKitModal }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const ConsultationModal = lazy(() =>
  import('./components/ConsultationModal').then((m) => ({ default: m.ConsultationModal }))
);

export const VALID_VIEWS: ReadonlySet<AtlasView> = new Set<AtlasView>(VALID_VIEWS_LIST);

export function parseViewFromHash(hash: string): AtlasView {
  return parseLegacyHashView(hash) ?? 'overview';
}

export default function App() {
  const [currentView, setCurrentView] = useState<AtlasView>(() =>
    typeof window !== 'undefined'
      ? resolveInitialView(window.location.pathname, window.location.hash).view
      : 'overview'
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationService, setConsultationService] = useState('cro');

  // On initial mount, migrate old hash URLs like /#training to /training (setting title before replacing address)
  // and sync History API Back/Forward navigation.
  useEffect(() => {
    const initial = resolveInitialView(window.location.pathname, window.location.hash);
    applySeoMeta(initial.view);
    if (initial.fromLegacyHash) {
      const targetPath = getViewPath(initial.view);
      window.history.replaceState(null, '', targetPath);
    }

    const handlePopState = () => {
      const resolved = resolveInitialView(window.location.pathname, window.location.hash);
      applySeoMeta(resolved.view);
      if (resolved.fromLegacyHash) {
        window.history.replaceState(null, '', getViewPath(resolved.view));
      }
      setCurrentView(resolved.view);
    };

    const handleHashChange = () => {
      const hashView = parseLegacyHashView(window.location.hash);
      if (!hashView) return;
      applySeoMeta(hashView);
      window.history.replaceState(null, '', getViewPath(hashView));
      setCurrentView(hashView);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateToView = useCallback((view: AtlasView) => {
    if (typeof window !== 'undefined') {
      // Set document title and SEO tags BEFORE updating the URL so GA4 History API tracking records the right title.
      applySeoMeta(view);
      const targetPath = getViewPath(view);
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (currentUrl !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentView(view);
  }, []);

  // Global keyboard shortcut for search (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigateWithDetail = (view: AtlasView) => {
    navigateToView(view);
  };

  const handleOpenConsultation = (serviceCategory?: string) => {
    if (serviceCategory) {
      setConsultationService(serviceCategory);
    }
    setIsConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col selection:bg-blue-600/15 selection:text-blue-900">
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onSelectView={navigateToView}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        onOpenConsultation={() => handleOpenConsultation('cro')}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PageErrorBoundary resetKey={currentView}>
          <Suspense
            fallback={
              <div className="py-20 text-center text-sm font-medium text-slate-500">
                Loading section...
              </div>
            }
          >
          {currentView === 'overview' && (
            <Overview
              onSelectView={handleNavigateWithDetail}
              onOpenSearch={() => setIsSearchOpen(true)}
              onOpenBrandKit={() => setIsBrandKitOpen(true)}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'services' && (
            <ServicesHub
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'publications' && (
            <PublicationsPage
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'research' && (
            <ResearchPage
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'rd' && (
            <RdPage
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'projects' && (
            <ProjectsPage
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'achievements' && (
            <AchievementsPage
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'careers' && (
            <CareersPage
              onSelectView={handleNavigateWithDetail}
            />
          )}

          {currentView === 'contact' && (
            <ContactPage
              onSelectView={handleNavigateWithDetail}
            />
          )}

          {currentView === 'about' && (
            <AboutMission
              onSelectView={handleNavigateWithDetail}
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'cro-services' && (
            <CroServices
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'academic-writing' && (
            <AcademicWriting
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'statistics' && (
            <StatisticalAnalysis
              onOpenConsultation={handleOpenConsultation}
            />
          )}

          {currentView === 'training' && (
            <TrainingPrograms
              onOpenEnrollment={(progId) => handleOpenConsultation(progId)}
            />
          )}
          </Suspense>
        </PageErrorBoundary>
      </main>

      {/* Global Modals */}
      <Suspense fallback={null}>
        {isSearchOpen && (
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onNavigate={handleNavigateWithDetail}
          />
        )}

        {isBrandKitOpen && (
          <BrandKitModal
            isOpen={isBrandKitOpen}
            onClose={() => setIsBrandKitOpen(false)}
          />
        )}

        {isConsultationOpen && (
          <ConsultationModal
            isOpen={isConsultationOpen}
            initialServiceCategory={consultationService}
            onClose={() => setIsConsultationOpen(false)}
          />
        )}
      </Suspense>

      {/* Global Footer */}
      <Footer
        onSelectView={navigateToView}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        onOpenConsultation={() => handleOpenConsultation('cro')}
      />
    </div>
  );
}
