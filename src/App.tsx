import { useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { BookingModal } from './components/BookingModal';
import { CoverageSection } from './components/CoverageSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { ActivePage, Navbar } from './components/Navbar';
import { ServicesGrid } from './components/ServicesGrid';
import { SERVICES } from './data/services';
import { TRANSLATIONS } from './data/translations';
import { District, Language, ServiceItem } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(SERVICES[0]);
  const [selectedDistrict, setSelectedDistrict] = useState<District>('Vaishali');

  const t = TRANSLATIONS[lang];

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (page === 'home') {
      window.setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (service: ServiceItem | null = SERVICES[0], district: District = 'Vaishali') => {
    setSelectedService(service);
    setSelectedDistrict(district);
    setBookingModalOpen(true);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar
          t={t}
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking(SERVICES[0], 'Vaishali')}
        />

        {activePage === 'home' ? (
          <main className="flex-1">
            <HeroSection
              t={t}
              lang={lang}
              onChangeLang={setLang}
              onBookNow={() => handleOpenBooking(SERVICES[0], 'Vaishali')}
              onBrowseServices={() => handleNavigate('home', 'services')}
            />
            <ServicesGrid
              t={t}
              lang={lang}
              onSelectService={(service) => handleOpenBooking(service, 'Vaishali')}
            />
            <CoverageSection
              t={t}
              lang={lang}
              onBookDistrict={(district) => handleOpenBooking(SERVICES[0], district)}
            />
          </main>
        ) : (
          <div className="flex-1">
            <AdminPage
              t={t}
              lang={lang}
              onChangeLang={setLang}
              onBackHome={() => handleNavigate('home')}
            />
          </div>
        )}

        <footer className="bg-white border-t border-slate-200 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-extrabold text-blue-900">{t.brand}</p>
              <p className="text-xs text-slate-600 mt-1">{t.footerTagline}</p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
              <button
                type="button"
                onClick={() => handleNavigate('home', 'services')}
                className="hover:text-blue-800 cursor-pointer"
              >
                {t.navServices}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('home', 'coverage')}
                className="hover:text-blue-800 cursor-pointer"
              >
                {t.navCoverage}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className="hover:text-blue-800 cursor-pointer"
              >
                {t.navAdmin}
              </button>
              <span className="text-slate-400">{t.footerCopyright}</span>
            </div>
          </div>
        </footer>

        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          t={t}
          lang={lang}
          initialService={selectedService}
          initialDistrict={selectedDistrict}
        />
      </div>
    </ErrorBoundary>
  );
}
