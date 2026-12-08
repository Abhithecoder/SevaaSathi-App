import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Translations } from '../data/translations';

export type ActivePage = 'home' | 'admin';

interface NavbarProps {
  t: Translations;
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export function Navbar({ t, activePage, onNavigate, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl font-extrabold tracking-tight text-blue-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-md"
        >
          {t.brand}
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'services')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activePage === 'home'
                ? 'border-transparent text-slate-700 hover:text-blue-800 hover:border-blue-700'
                : 'border-transparent text-slate-600 hover:text-blue-800'
            }`}
          >
            {t.navServices}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'coverage')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-600 hover:text-blue-800 hover:border-blue-700 transition-colors cursor-pointer"
          >
            {t.navCoverage}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'how-it-works')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-600 hover:text-blue-800 hover:border-blue-700 transition-colors cursor-pointer"
          >
            {t.navHowItWorks}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('admin')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activePage === 'admin'
                ? 'border-orange-600 text-blue-900 font-semibold'
                : 'border-transparent text-slate-600 hover:text-blue-800 hover:border-blue-700'
            }`}
          >
            {t.navAdmin}
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
          >
            {t.navBookNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'services')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {t.navServices}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'coverage')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {t.navCoverage}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'how-it-works')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {t.navHowItWorks}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('admin')}
            className="block w-full text-left px-3 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50 rounded-lg"
          >
            {t.navAdmin}
          </button>
        </div>
      )}
    </header>
  );
}
