import { useState } from 'react';
import { ArrowRight, Wrench } from 'lucide-react';
import { Translations } from '../data/translations';
import { Language } from '../types';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBookNow: () => void;
  onBrowseServices: () => void;
}

export function HeroSection({
  t,
  lang,
  onChangeLang,
  onBookNow,
  onBrowseServices,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Language selector bar above the hero split */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-100">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-800">
            <span>{t.heroLocation}</span>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-blue-800 text-white shadow-sm'
                  : 'text-slate-700 hover:text-blue-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('hi')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-blue-800 text-white shadow-sm'
                  : 'text-slate-700 hover:text-blue-900'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* 2-Column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-8 lg:pt-10">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1
              className="font-display font-extrabold tracking-tight text-slate-900 leading-[1.12]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.4rem)', textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBrowseServices}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-base font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                {t.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-blue-950">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_home_service_1796667060006.jpg"
                  alt="Certified home appliance technician servicing an AC unit in Vaishali, Bihar"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white text-center">
                  <Wrench className="w-12 h-12 text-orange-400 mb-3" />
                  <p className="font-display text-xl font-bold">{t.brand}</p>
                  <p className="text-sm text-blue-100 mt-1">{t.heroLocation}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-slate-500">{t.heroMetric1Label}</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-blue-900 tabular-nums">
              {t.heroMetric1Value}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.heroMetric2Label}</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-orange-600 tabular-nums">
              {t.heroMetric2Value}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.heroMetric3Label}</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              {t.heroMetric3Value}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{t.heroMetric4Label}</p>
            <p className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              {t.heroMetric4Value}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
