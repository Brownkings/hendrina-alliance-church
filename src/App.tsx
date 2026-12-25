import React, { useState, useEffect } from 'react';
import { ChurchProvider, useChurch } from './context/ChurchContext';
import { Navbar } from './components/common/Navbar';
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
  const { openPlanVisit, featureFlags } = useChurch();

  useEffect(() => {
    const syncRoute = () => setCurrentPage(resolvePageFromLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    const homeUrl = BASE_PREFIX ? `${BASE_PREFIX}/` : '/';
    if (page === 'admin') {
      window.history.pushState(null, '', `${BASE_PREFIX}/admin`);
    } else {
      window.history.pushState(null, '', page === 'home' ? homeUrl : `${homeUrl}#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-alliance-600 selection:text-white">
      {currentPage !== 'admin' && (
        <>
          <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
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
