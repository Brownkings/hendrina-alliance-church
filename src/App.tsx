import React, { useState, useEffect } from 'react';
import { CalendarCheck, Heart } from 'lucide-react';
import { ChurchProvider, useChurch } from './context/ChurchContext';
import { useInteractionFrequency } from './hooks/useInteractionFrequency';
import { Navbar } from './components/common/Navbar';
import { Preloader } from './components/common/Preloader';
import { AnnouncementBar } from './components/common/AnnouncementBar';
import { Footer } from './components/common/Footer';
import { PlanVisitModal } from './components/common/PlanVisitModal';
import { GiveModal } from './components/common/GiveModal';
import { PrayerRequestModal } from './components/common/PrayerRequestModal';
import { StaffModal } from './components/common/StaffModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CalendarPage } from './pages/CalendarPage';
import { SermonsPage } from './pages/SermonsPage';
import { StaffPage } from './pages/StaffPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const VALID_PAGES = ['home', 'about', 'services', 'events', 'sermons', 'leadership', 'contact', 'admin'];
const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

const resolvePageFromLocation = (): string => {
  const fullPath = window.location.pathname;
  const relPath =
    BASE_PREFIX && fullPath.startsWith(BASE_PREFIX)
      ? fullPath.slice(BASE_PREFIX.length)
      : fullPath;
  const cleaned = relPath.replace(/^\/+|\/+$/g, '');
  if (cleaned === 'admin' || fullPath.replace(/\/+$/, '').endsWith('/admin')) {
    return 'admin';
  }
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.includes(hash) ? hash : 'home';
};

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(resolvePageFromLocation);
  const [preloaderActive, setPreloaderActive] = useState<boolean>(
    () => resolvePageFromLocation() !== 'admin'
  );
  const [navSweepKey, setNavSweepKey] = useState(0);
  const [showThumbBar, setShowThumbBar] = useState(false);
  const routeFreq = useInteractionFrequency('route-nav');
  const {
    openPlanVisit,
    openGive,
    featureFlags,
    isPlanVisitOpen,
    isGiveOpen,
    isPrayerOpen,
    selectedStaff
  } = useChurch();

  useEffect(() => {
    const syncRoute = () => setCurrentPage(resolvePageFromLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowThumbBar(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (page: string) => {
    routeFreq.record();
    setNavSweepKey(k => k + 1);
    setCurrentPage(page);
    const homeUrl = BASE_PREFIX ? `${BASE_PREFIX}/` : '/';
    if (page === 'admin') {
      window.history.pushState(null, '', `${BASE_PREFIX}/admin`);
    } else {
      window.history.pushState(null, '', page === 'home' ? homeUrl : `${homeUrl}#${page}`);
    }
    // Doherty Threshold: instant scroll reset feels snappy (< 50ms)
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const anyModalOpen = Boolean(isPlanVisitOpen || isGiveOpen || isPrayerOpen || selectedStaff);
  const thumbBarVisible = currentPage !== 'admin' && showThumbBar && !anyModalOpen;

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-alliance-600 selection:text-white">
      {preloaderActive && <Preloader onComplete={() => setPreloaderActive(false)} />}
      {/* Doherty Threshold instant route feedback hairline */}
      {navSweepKey > 0 && (
        <div
          key={navSweepKey}
          aria-hidden="true"
          style={{ animationDuration: `${routeFreq.durationMs(220)}ms` }}
          className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-gradient-to-r from-alliance-600 via-[#b91c1c] to-alliance-600 doherty-bar"
        />
      )}
      {currentPage !== 'admin' && (
        <>
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            hideLogo={preloaderActive}
          />
          {/* Spacer matching the fixed Navbar height so content never shifts on scroll */}
          <div className="h-20 flex-shrink-0" />
          {featureFlags.showAnnouncementBar && (
            <AnnouncementBar onPlanVisit={openPlanVisit} />
          )}
        </>
      )}

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && (
          <AboutPage onPlanVisit={openPlanVisit} onNavigate={handleNavigate} />
        )}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'events' && <CalendarPage onPlanVisit={openPlanVisit} />}
        {currentPage === 'sermons' && <SermonsPage onPlanVisit={openPlanVisit} />}
        {currentPage === 'leadership' && <StaffPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin' && (
          <AdminPage onNavigateHome={() => handleNavigate('home')} />
        )}
      </main>

      {currentPage !== 'admin' && (
        <Footer onNavigate={handleNavigate} onPlanVisit={openPlanVisit} />
      )}

      <PlanVisitModal />
      <GiveModal />
      <PrayerRequestModal />
      <StaffModal />

      {/* Fitts's Law + Hick's Law Mobile Thumb-Zone Action Bar (only 2 big primary actions after scrolling past hero) */}
      {currentPage !== 'admin' && (
        <div
          aria-hidden={!thumbBarVisible}
          className={`md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/90 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-8px_24px_rgba(12,38,82,0.12)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-200 ease-out ${
            thumbBarVisible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-2.5 max-w-md mx-auto">
            <button
              type="button"
              tabIndex={thumbBarVisible ? 0 : -1}
              onClick={() => openPlanVisit('9am')}
              className="flex-1 h-12 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Plan a Visit</span>
            </button>
            {featureFlags.enableOnlineGiving && (
              <button
                type="button"
                tabIndex={thumbBarVisible ? 0 : -1}
                onClick={openGive}
                className="min-w-[116px] h-12 px-5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
              >
                <Heart className="w-4 h-4" />
                <span>Give</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ChurchProvider>
      <AppContent />
    </ChurchProvider>
  );
}
