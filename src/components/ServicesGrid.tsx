import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { Translations } from '../data/translations';
import { Language, ServiceItem } from '../types';
import { ServiceIllustration } from './ServiceIllustration';

interface ServicesGridProps {
  t: Translations;
  lang: Language;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesGrid({ t, lang, onSelectService }: ServicesGridProps) {
  return (
    <section id="services" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            {t.servicesHeading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.servicesSubheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const primaryTitle = lang === 'hi' ? service.nameHi : service.nameEn;
            const secondaryTitle = lang === 'hi' ? service.nameEn : service.nameHi;
            const tagline = lang === 'hi' ? service.taglineHi : service.taglineEn;
            const eta = lang === 'hi' ? service.etaHi : service.etaEn;
            const includes = lang === 'hi' ? service.includesHi : service.includesEn;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group text-left bg-white border border-slate-200 hover:border-blue-700 rounded-xl p-6 transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      {service.index}
                    </span>
                    <ServiceIllustration
                      serviceId={service.id}
                      className="w-12 h-12 shrink-0 transition-transform duration-150 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {primaryTitle}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">{secondaryTitle}</p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{tagline}</p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-4">
                    {includes.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="text-orange-600 font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    <span>{t.inspectionFeeLabel} </span>
                    <span className="font-semibold text-slate-900">₹{service.visitFee}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{eta}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 group-hover:text-orange-700 whitespace-nowrap shrink-0">
                    <span>{t.bookServiceBtn}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
