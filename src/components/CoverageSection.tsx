import { useState } from 'react';
import { MapPin, Users } from 'lucide-react';
import { CHAPRA_AREAS, VAISHALI_AREAS } from '../data/services';
import { Translations } from '../data/translations';
import { Language } from '../types';

interface CoverageSectionProps {
  t: Translations;
  lang: Language;
  onBookDistrict: (district: 'Vaishali' | 'Chapra') => void;
}

export function CoverageSection({ t, lang, onBookDistrict }: CoverageSectionProps) {
  const [teamImgError, setTeamImgError] = useState(false);

  return (
    <>
      <section id="coverage" className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  {t.coverageHeading}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.coverageSubheading}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Vaishali District */}
                <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-lg">
                      <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
                      <h3>{t.vaishaliTitle}</h3>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{t.vaishaliDesc}</p>
                    <p className="mt-3 text-xs text-slate-700 leading-relaxed">
                      {VAISHALI_AREAS.map((a) => (lang === 'hi' ? a.hi : a.en)).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookDistrict('Vaishali')}
                    className="mt-4 w-full py-2.5 px-4 text-xs font-semibold text-blue-900 bg-white border border-blue-200 hover:border-blue-700 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.vaishaliOption} — {t.bookServiceBtn}
                  </button>
                </div>

                {/* Chapra District */}
                <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-lg">
                      <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
                      <h3>{t.chapraTitle}</h3>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{t.chapraDesc}</p>
                    <p className="mt-3 text-xs text-slate-700 leading-relaxed">
                      {CHAPRA_AREAS.map((a) => (lang === 'hi' ? a.hi : a.en)).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookDistrict('Chapra')}
                    className="mt-4 w-full py-2.5 px-4 text-xs font-semibold text-blue-900 bg-white border border-blue-200 hover:border-blue-700 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.chapraOption} — {t.bookServiceBtn}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-blue-950">
                {!teamImgError ? (
                  <img
                    src="/src/assets/images/technician_team_bihar_1796667060354.jpg"
                    alt="SevaSathi local technician team serving Vaishali and Chapra districts in Bihar"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-900 to-slate-900 text-white text-center">
                    <Users className="w-12 h-12 text-orange-400 mb-3" />
                    <p className="font-display text-lg font-bold">{t.coverageHeading}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight" style={{ textWrap: 'balance' }}>
              {t.howHeading}
            </h2>
            <p className="mt-2 text-base text-blue-200">{t.howSubheading}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-blue-800/80 pt-8">
            {t.howSteps.map((step) => (
              <div key={step.num}>
                <p className="font-mono text-sm font-semibold text-orange-400 tabular-nums">{step.num}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-blue-100 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
