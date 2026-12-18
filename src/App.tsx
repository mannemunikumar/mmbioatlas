import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Overview } from './components/Overview';
import { Footer } from './components/Footer';
import { AtlasView } from './types';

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
const UMAPViewer = lazy(() =>
  import('./components/UMAPViewer').then((m) => ({ default: m.UMAPViewer }))
);
const SpatialViewer = lazy(() =>
  import('./components/SpatialViewer').then((m) => ({ default: m.SpatialViewer }))
);
const OrganAtlas = lazy(() =>
  import('./components/OrganAtlas').then((m) => ({ default: m.OrganAtlas }))
);
const MicrobiomeExplorer = lazy(() =>
  import('./components/MicrobiomeExplorer').then((m) => ({ default: m.MicrobiomeExplorer }))
);
const DatasetRepository = lazy(() =>
  import('./components/DatasetRepository').then((m) => ({ default: m.DatasetRepository }))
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

const VALID_VIEWS: ReadonlySet<AtlasView> = new Set<AtlasView>([
  'overview',
  'about',
  'services',
  'publications',
  'research',
  'rd',
  'projects',
  'achievements',
  'cro-services',
  'academic-writing',
  'statistics',
  'training',
  'careers',
  'contact',
  'umap',
  'spatial',
  'organs',
  'microbiome',
  'datasets',
]);

export function parseViewFromHash(hash: string): AtlasView {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase() as AtlasView;
  return VALID_VIEWS.has(cleaned) ? cleaned : 'overview';
}

export default function App() {
  const [currentView, setCurrentView] = useState<AtlasView>(() =>
    typeof window !== 'undefined' ? parseViewFromHash(window.location.hash) : 'overview'
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationService, setConsultationService] = useState('cro');
  const [selectedGeneForUmap, setSelectedGeneForUmap] = useState<string>('CD3D');
  const [selectedOrganId, setSelectedOrganId] = useState<string>('brain');

  // Sync browser hash navigation (supports deep links like #publications and Back/Forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(parseViewFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToView = useCallback((view: AtlasView) => {
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      const targetHash = `#${view}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

  // Send page_view to Google Analytics (gtag.js) on SPA view navigation
  useEffect(() => {
    if (typeof window !== 'undefined' && 'gtag' in window && typeof (window as unknown as { gtag: Function }).gtag === 'function') {
      (window as unknown as { gtag: Function }).gtag('event', 'page_view', {
        page_title: `M & M BioATLAS – ${currentView.charAt(0).toUpperCase() + currentView.slice(1)}`,
        page_location: window.location.href,
        page_path: `/${currentView}`,
      });
    }
  }, [currentView]);

  const handleNavigateWithDetail = (view: AtlasView, detailId?: string) => {
    if (view === 'organs' && detailId) {
      setSelectedOrganId(detailId);
    }
    navigateToView(view);
  };

  const handleNavigateToUmapWithGene = (gene: string) => {
    setSelectedGeneForUmap(gene);
    navigateToView('umap');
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
              onNavigateToUmap={() => navigateToView('umap')}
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

          {currentView === 'umap' && (
            <UMAPViewer initialGene={selectedGeneForUmap} />
          )}

          {currentView === 'spatial' && (
            <SpatialViewer />
          )}

          {currentView === 'organs' && (
            <OrganAtlas
              initialOrganId={selectedOrganId}
              onNavigateToUmap={handleNavigateToUmapWithGene}
              onNavigateToDataset={() => navigateToView('datasets')}
            />
          )}

          {currentView === 'microbiome' && (
            <MicrobiomeExplorer />
          )}

          {currentView === 'datasets' && (
            <DatasetRepository />
          )}
        </Suspense>
      </main>

      {/* Global Modals */}
      <Suspense fallback={null}>
        {isSearchOpen && (
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onNavigate={handleNavigateWithDetail}
            onSelectGene={(gene) => setSelectedGeneForUmap(gene)}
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
