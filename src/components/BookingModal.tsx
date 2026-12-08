import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, X } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { SERVICES, TIME_SLOTS } from '../data/services';
import { Translations } from '../data/translations';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { BookingRecord, District, Language, ServiceId, ServiceItem } from '../types';
import { ServiceIllustration } from './ServiceIllustration';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  lang: Language;
  initialService: ServiceItem | null;
  initialDistrict?: District;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const ADMIN_WHATSAPP_NUMBER = '918825139023';

function generateBookingId(district: District): string {
  const prefix = district === 'Vaishali' ? 'VSL' : 'CHP';
  const timePart = String(Date.now()).slice(-4);
  const randPart = String(Math.floor(100 + Math.random() * 900));
  return `SS-${prefix}-${timePart}${randPart}`;
}

function buildWhatsAppUrls(booking: BookingRecord): { appUrl: string; webUrl: string } {
  const matchedService = SERVICES.find((s) => s.id === booking.serviceId);
  const priceText = matchedService ? ` (₹${matchedService.visitFee})` : '';
  const lines = [
    '*New Home Service Booking - SevaSathi*',
    `Booking ID: ${booking.bookingId}`,
    `Service: ${booking.serviceNameEn} / ${booking.serviceNameHi}${priceText}`,
    `Name: ${booking.customerName}`,
    `Mobile: ${booking.mobile}`,
    `District: ${booking.district}`,
    `Address: ${booking.address}`,
    `Date: ${booking.preferredDate}`,
    `Time: ${booking.preferredTime}`,
  ];
  const encoded = encodeURIComponent(lines.join('\n'));
  return {
    appUrl: `whatsapp://send?phone=${ADMIN_WHATSAPP_NUMBER}&text=${encoded}`,
    webUrl: `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encoded}`,
  };
}

function triggerLinkNavigation(url: string, newTab: boolean): void {
  const link = document.createElement('a');
  link.href = url;
  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function BookingModal({
  isOpen,
  onClose,
  t,
  lang,
  initialService,
  initialDistrict = 'Vaishali',
}: BookingModalProps) {
  const [serviceId, setServiceId] = useState<ServiceId>(initialService?.id ?? SERVICES[0].id);
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState<District>(initialDistrict);
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate());
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0].value);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [copied, setCopied] = useState(false);
  const launchTimersRef = useRef<number[]>([]);
  const listenerCleanupRef = useRef<(() => void) | null>(null);

  const clearLaunchTimers = () => {
    launchTimersRef.current.forEach((id) => window.clearTimeout(id));
    launchTimersRef.current = [];
    if (listenerCleanupRef.current) {
      listenerCleanupRef.current();
      listenerCleanupRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearLaunchTimers();
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      clearLaunchTimers();
      setServiceId(initialService?.id ?? SERVICES[0].id);
      setDistrict(initialDistrict);
      setFormError(null);
      setConfirmedBooking(null);
      setCopied(false);
      if (!preferredDate) {
        setPreferredDate(getTodayIsoDate());
      }
    } else {
      clearLaunchTimers();
    }
  }, [isOpen, initialService, initialDistrict]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim().slice(0, 80);
    const cleanedMobile = mobile.replace(/\D/g, '').slice(0, 10);
    const trimmedAddress = address.trim().slice(0, 300);

    if (trimmedName.length < 2) {
      setFormError(t.validationName);
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(cleanedMobile)) {
      setFormError(t.validationMobile);
      return;
    }

    if (trimmedAddress.length < 5) {
      setFormError(t.validationAddress);
      return;
    }

    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(preferredDate)) {
      setFormError(t.validationDate);
      return;
    }

    const bookingId = generateBookingId(district);
    const bookingPath = `bookings/${bookingId}`;

    const payload = {
      bookingId,
      serviceId: selectedService.id,
      serviceNameEn: selectedService.nameEn,
      serviceNameHi: selectedService.nameHi,
      customerName: trimmedName,
      mobile: cleanedMobile,
      district,
      address: trimmedAddress,
      preferredDate,
      preferredTime,
      status: 'pending' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    setSubmitting(true);
    try {
      try {
        await setDoc(doc(db, 'bookings', bookingId), payload);
      } catch (firestoreErr) {
        handleFirestoreError(firestoreErr, OperationType.CREATE, bookingPath);
      }

      const createdRecord: BookingRecord = {
        bookingId,
        serviceId: selectedService.id,
        serviceNameEn: selectedService.nameEn,
        serviceNameHi: selectedService.nameHi,
        customerName: trimmedName,
        mobile: cleanedMobile,
        district,
        address: trimmedAddress,
        preferredDate,
        preferredTime,
        status: 'pending',
      };

      setConfirmedBooking(createdRecord);
      setCustomerName('');
      setMobile('');
      setAddress('');

      const { appUrl, webUrl } = buildWhatsAppUrls(createdRecord);
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

      clearLaunchTimers();
      const openTimer = window.setTimeout(() => {
        if (isMobile) {
          let fallbackCancelled = false;
          const cancelFallback = () => {
            if (document.hidden) {
              fallbackCancelled = true;
            }
          };
          const handleBlurOrHide = () => {
            fallbackCancelled = true;
          };

          document.addEventListener('visibilitychange', cancelFallback);
          window.addEventListener('blur', handleBlurOrHide);
          window.addEventListener('pagehide', handleBlurOrHide);

          const removeListeners = () => {
            document.removeEventListener('visibilitychange', cancelFallback);
            window.removeEventListener('blur', handleBlurOrHide);
            window.removeEventListener('pagehide', handleBlurOrHide);
          };
          listenerCleanupRef.current = removeListeners;

          window.location.href = appUrl;

          const fallbackTimer = window.setTimeout(() => {
            removeListeners();
            listenerCleanupRef.current = null;
            if (!fallbackCancelled && !document.hidden) {
              triggerLinkNavigation(webUrl, true);
            }
          }, 1500);
          launchTimersRef.current.push(fallbackTimer);
        } else {
          triggerLinkNavigation(webUrl, true);
        }
      }, 450);
      launchTimersRef.current.push(openTimer);
    } catch {
      setFormError(t.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyId = async () => {
    if (!confirmedBooking) return;
    try {
      await navigator.clipboard.writeText(confirmedBooking.bookingId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setFormError(null);
    setCopied(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 id="booking-modal-title" className="font-display text-lg sm:text-xl font-bold truncate">
              {confirmedBooking ? t.confirmedTitle : t.modalTitle}
            </h2>
            <p className="text-xs text-blue-200 mt-0.5 truncate">
              {confirmedBooking ? t.heroLocation : t.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-blue-800 transition-colors shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-7 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {t.confirmedTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 max-w-md">{t.confirmedSubtitle}</p>
            </div>

            {/* Highlighted Booking ID Box */}
            <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-blue-800">{t.bookingIdLabel}</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-blue-950 tabular-nums tracking-tight">
                  {confirmedBooking.bookingId}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-900 bg-white border border-blue-200 hover:border-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.copiedIdBtn : t.copyIdBtn}</span>
              </button>
            </div>

            {/* Clean Booking Details Summary */}
            <dl className="mt-6 divide-y divide-slate-100 border-t border-b border-slate-200 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500">{t.summaryService}</dt>
                <dd className="font-semibold text-slate-900 text-right">
                  {lang === 'hi'
                    ? `${confirmedBooking.serviceNameHi} (${confirmedBooking.serviceNameEn})`
                    : `${confirmedBooking.serviceNameEn} (${confirmedBooking.serviceNameHi})`}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500">{t.summaryCustomer}</dt>
                <dd className="font-medium text-slate-900 text-right">{confirmedBooking.customerName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500">{t.summaryMobile}</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums text-right">
                  {confirmedBooking.mobile}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500">{t.summaryDistrict}</dt>
                <dd className="font-semibold text-blue-900 text-right">{confirmedBooking.district}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 shrink-0">{t.summaryAddress}</dt>
                <dd className="text-slate-800 text-right">{confirmedBooking.address}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500">{t.summarySchedule}</dt>
                <dd className="font-mono text-slate-900 tabular-nums text-right">
                  {confirmedBooking.preferredDate} · {confirmedBooking.preferredTime}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs font-medium text-orange-700 text-center">
              {t.statusPendingLabel}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleBookAnother}
                className="px-4 py-2.5 text-sm font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookAnotherBtn}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
            {/* Selected Service Dropdown with Icon */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3.5">
              <ServiceIllustration serviceId={selectedService.id} className="w-11 h-11 shrink-0" />
              <div className="flex-1 min-w-0">
                <label htmlFor="booking-service" className="block text-xs font-semibold text-slate-600">
                  {t.selectServiceLabel}
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value as ServiceId)}
                  className="mt-1 w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.nameEn} / {svc.nameHi} (₹{svc.visitFee})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label htmlFor="customer-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.nameLabel} <span className="text-orange-600">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  maxLength={80}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="customer-mobile" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.mobileLabel} <span className="text-orange-600">*</span>
                </label>
                <input
                  id="customer-mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder={t.mobilePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
              </div>
            </div>

            {/* District (Vaishali / Chapra) */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.districtLabel} <span className="text-orange-600">*</span>
              </span>
              <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label={t.districtLabel}>
                {(['Vaishali', 'Chapra'] as District[]).map((dist) => {
                  const selected = district === dist;
                  return (
                    <button
                      key={dist}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setDistrict(dist)}
                      className={`py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-blue-800 text-white border-blue-800'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-blue-600'
                      }`}
                    >
                      {dist === 'Vaishali' ? t.vaishaliOption : t.chapraOption}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Address */}
            <div>
              <label htmlFor="customer-address" className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.addressLabel} <span className="text-orange-600">*</span>
              </label>
              <textarea
                id="customer-address"
                required
                rows={2}
                maxLength={300}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t.addressPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <label htmlFor="preferred-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.dateLabel} <span className="text-orange-600">*</span>
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  required
                  min={getTodayIsoDate()}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
              </div>

              {/* Time */}
              <div>
                <label htmlFor="preferred-time" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.timeLabel} <span className="text-orange-600">*</span>
                </label>
                <select
                  id="preferred-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {lang === 'hi' ? slot.labelHi : slot.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {submitting ? t.submittingBtn : t.submitBookingBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
