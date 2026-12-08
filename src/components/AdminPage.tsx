import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  XCircle,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { SERVICES } from '../data/services';
import { Translations } from '../data/translations';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { BookingRecord, BookingStatus, District, Language, ServiceId } from '../types';

interface AdminPageProps {
  t: Translations;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
}

const STATUS_STYLES: Record<
  BookingStatus,
  { bg: string; text: string; border: string }
> = {
  pending: {
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200',
  },
  confirmed: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
  },
  completed: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
  },
  cancelled: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-300',
  },
};

function StatusIcon({ status }: { status: BookingStatus }) {
  switch (status) {
    case 'pending':
      return <Clock className="w-3.5 h-3.5 shrink-0" />;
    case 'confirmed':
      return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
    case 'completed':
      return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
    case 'cancelled':
      return <XCircle className="w-3.5 h-3.5 shrink-0" />;
  }
}

export function AdminPage({ t, lang, onChangeLang, onBackHome }: AdminPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState<'ALL' | District>('ALL');
  const [serviceFilter, setServiceFilter] = useState<'ALL' | ServiceId>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | BookingStatus>('ALL');

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);

      if (!currentUser) {
        setIsAuthorizedAdmin(false);
        setBookings([]);
        setAuthReady(true);
        return;
      }

      if (!currentUser.emailVerified) {
        setIsAuthorizedAdmin(false);
        setAuthReady(true);
        return;
      }

      if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAuthorizedAdmin(true);
        setAuthReady(true);
        return;
      }

      setCheckingAdmin(true);
      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAuthorizedAdmin(adminSnap.exists());
      } catch {
        setIsAuthorizedAdmin(false);
      } finally {
        setCheckingAdmin(false);
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !user || !isAuthorizedAdmin) return;

    setLoadingBookings(true);
    setLoadError(null);
    const bookingsQuery = query(
      collection(db, 'bookings'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const rows: BookingRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const createdTs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
          return {
            bookingId: String(data.bookingId ?? docSnap.id),
            serviceId: data.serviceId as ServiceId,
            serviceNameEn: String(data.serviceNameEn ?? ''),
            serviceNameHi: String(data.serviceNameHi ?? ''),
            customerName: String(data.customerName ?? ''),
            mobile: String(data.mobile ?? ''),
            district: (data.district === 'Chapra' ? 'Chapra' : 'Vaishali') as District,
            address: String(data.address ?? ''),
            preferredDate: String(data.preferredDate ?? ''),
            preferredTime: String(data.preferredTime ?? ''),
            status: (data.status ?? 'pending') as BookingStatus,
            createdAtMs: createdTs,
          };
        });
        setBookings(rows);
        setLoadingBookings(false);
      },
      (error) => {
        setLoadingBookings(false);
        setLoadError(t.adminErrorTitle);
        handleFirestoreError(error, OperationType.LIST, 'bookings');
      }
    );

    return unsubscribe;
  }, [authReady, user, isAuthorizedAdmin, t.adminErrorTitle]);

  const handleManualRefresh = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingBookings(true);
    setLoadError(null);
    try {
      const bookingsQuery = query(
        collection(db, 'bookings'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const snapshot = await getDocs(bookingsQuery);
      const rows: BookingRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdTs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
        return {
          bookingId: String(data.bookingId ?? docSnap.id),
          serviceId: data.serviceId as ServiceId,
          serviceNameEn: String(data.serviceNameEn ?? ''),
          serviceNameHi: String(data.serviceNameHi ?? ''),
          customerName: String(data.customerName ?? ''),
          mobile: String(data.mobile ?? ''),
          district: (data.district === 'Chapra' ? 'Chapra' : 'Vaishali') as District,
          address: String(data.address ?? ''),
          preferredDate: String(data.preferredDate ?? ''),
          preferredTime: String(data.preferredTime ?? ''),
          status: (data.status ?? 'pending') as BookingStatus,
          createdAtMs: createdTs,
        };
      });
      setBookings(rows);
    } catch (error) {
      setLoadError(t.adminErrorTitle);
      handleFirestoreError(error, OperationType.LIST, 'bookings');
    } finally {
      setLoadingBookings(false);
    }
  }, [isAuthorizedAdmin, t.adminErrorTitle]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Sign-in failed.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleStatusChange = async (bookingId: string, newStatus: BookingStatus) => {
    setUpdatingId(bookingId);
    const path = `bookings/${bookingId}`;
    try {
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    setUpdatingId(bookingId);
    const path = `bookings/${bookingId}`;
    try {
      await deleteDoc(doc(db, 'bookings', bookingId));
      setConfirmDeleteId(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setUpdatingId(null);
    }
  };

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      vaishali: bookings.filter((b) => b.district === 'Vaishali').length,
      chapra: bookings.filter((b) => b.district === 'Chapra').length,
      pending: bookings.filter((b) => b.status === 'pending').length,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((item) => {
      if (districtFilter !== 'ALL' && item.district !== districtFilter) return false;
      if (serviceFilter !== 'ALL' && item.serviceId !== serviceFilter) return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.bookingId.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.mobile.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q)
      );
    });
  }, [bookings, searchQuery, districtFilter, serviceFilter, statusFilter]);

  if (!authReady || checkingAdmin) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
          <div className="h-6 w-48 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-80 bg-slate-100 rounded animate-pulse" />
          <div className="h-48 w-full bg-slate-100 rounded animate-pulse" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 flex items-center justify-center mx-auto">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
            {t.adminSignInTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.adminSignInDesc}</p>

          {authError && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {authError}
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.adminSignInBtn}</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.adminBackHomeBtn}
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
            {t.adminUnauthorizedTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            <span className="font-semibold text-slate-900">{user.email}</span>{' '}
            {t.adminUnauthorizedDesc}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.adminSignOutBtn}</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.adminBackHomeBtn}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
      {/* Admin Top Toolbar */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.adminTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {t.adminSubtitle} · <span className="font-medium text-blue-900">{user.email}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en' ? 'bg-blue-800 text-white' : 'text-slate-700 hover:text-blue-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('hi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'hi' ? 'bg-blue-800 text-white' : 'text-slate-700 hover:text-blue-900'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-900 bg-white border border-slate-300 hover:border-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingBookings ? 'animate-spin' : ''}`} />
            <span>{t.adminRefreshBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.adminSignOutBtn}</span>
          </button>
        </div>
      </div>

      {/* 4-Column Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.adminStatTotal}</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {stats.total}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.adminStatVaishali}</p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-800 tabular-nums">
            {stats.vaishali}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.adminStatChapra}</p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-800 tabular-nums">
            {stats.chapra}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.adminStatPending}</p>
          <p className="mt-1 font-display text-2xl font-bold text-orange-600 tabular-nums">
            {stats.pending}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.adminSearchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* District Filter */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'Vaishali', 'Chapra'] as const).map((dist) => (
              <button
                key={dist}
                type="button"
                onClick={() => setDistrictFilter(dist)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  districtFilter === dist
                    ? 'bg-blue-800 text-white'
                    : 'text-slate-700 hover:text-blue-900'
                }`}
              >
                {dist === 'ALL' ? t.adminAllDistricts : dist}
              </button>
            ))}
          </div>

          {/* Service Filter */}
          <select
            aria-label={t.adminAllServices}
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value as 'ALL' | ServiceId)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="ALL">{t.adminAllServices}</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {lang === 'hi' ? s.nameHi : s.nameEn}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            aria-label={t.adminAllStatuses}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | BookingStatus)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="ALL">{t.adminAllStatuses}</option>
            {(['pending', 'confirmed', 'completed', 'cancelled'] as BookingStatus[]).map((st) => (
              <option key={st} value={st}>
                {t.statusLabels[st]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bookings Data Table / States */}
      {loadError ? (
        <div className="bg-white border border-red-200 rounded-xl p-8 text-center">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="mt-3 font-display text-lg font-bold text-slate-900">{loadError}</p>
          <button
            type="button"
            onClick={handleManualRefresh}
            className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            {t.adminRefreshBtn}
          </button>
        </div>
      ) : loadingBookings ? (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="divide-y divide-slate-100">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="p-4 flex items-center gap-4">
                <div className="h-4 w-28 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-36 bg-slate-100 rounded animate-pulse" />
                <div className="h-4 flex-1 bg-slate-100 rounded animate-pulse" />
                <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="font-display text-lg font-bold text-slate-900">{t.adminEmptyTitle}</p>
          <p className="mt-1.5 text-sm text-slate-500">{t.adminEmptyDesc}</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">{t.adminColBookingId}</th>
                  <th className="py-3 px-4">{t.adminColService}</th>
                  <th className="py-3 px-4">{t.adminColCustomer}</th>
                  <th className="py-3 px-4">{t.adminColDistrictAddress}</th>
                  <th className="py-3 px-4">{t.adminColSchedule}</th>
                  <th className="py-3 px-4">{t.adminColStatus}</th>
                  <th className="py-3 px-4 text-right">{t.adminColActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredBookings.map((booking) => {
                  const style = STATUS_STYLES[booking.status];
                  const isBusy = updatingId === booking.bookingId;
                  return (
                    <tr key={booking.bookingId} className="hover:bg-slate-50/80 transition-colors align-top">
                      <td className="py-3.5 px-4 font-mono text-xs font-semibold text-blue-900 tabular-nums whitespace-nowrap">
                        {booking.bookingId}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900">
                          {lang === 'hi' ? booking.serviceNameHi : booking.serviceNameEn}
                        </p>
                        <p className="text-xs text-slate-500">
                          {lang === 'hi' ? booking.serviceNameEn : booking.serviceNameHi}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-slate-900">{booking.customerName}</p>
                        <p className="font-mono text-xs text-slate-600 tabular-nums mt-0.5">
                          {booking.mobile}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="text-xs font-semibold text-blue-800">{booking.district}</p>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {booking.address}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        <p className="font-semibold text-slate-900">{booking.preferredDate}</p>
                        <p className="text-slate-500 mt-0.5">{booking.preferredTime}</p>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border ${style.bg} ${style.text} ${style.border}`}
                        >
                          <StatusIcon status={booking.status} />
                          <span>{t.statusLabels[booking.status]}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <select
                            aria-label={`Update status for ${booking.bookingId}`}
                            value={booking.status}
                            disabled={isBusy}
                            onChange={(e) =>
                              handleStatusChange(booking.bookingId, e.target.value as BookingStatus)
                            }
                            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:opacity-50"
                          >
                            {(['pending', 'confirmed', 'completed', 'cancelled'] as BookingStatus[]).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {t.statusLabels[st]}
                                </option>
                              )
                            )}
                          </select>

                          {confirmDeleteId === booking.bookingId ? (
                            <span className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDeleteBooking(booking.bookingId)}
                                className="px-2 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
                              >
                                {t.adminDeleteYes}
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                              >
                                {t.adminDeleteNo}
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(booking.bookingId)}
                              className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                              aria-label={`Delete booking ${booking.bookingId}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="md:hidden divide-y divide-slate-200">
            {filteredBookings.map((booking) => {
              const style = STATUS_STYLES[booking.status];
              const isBusy = updatingId === booking.bookingId;
              return (
                <div key={booking.bookingId} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-bold text-blue-900 tabular-nums">
                        {booking.bookingId}
                      </p>
                      <p className="font-semibold text-slate-900 mt-0.5">
                        {lang === 'hi' ? booking.serviceNameHi : booking.serviceNameEn}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border ${style.bg} ${style.text} ${style.border}`}
                    >
                      <StatusIcon status={booking.status} />
                      <span>{t.statusLabels[booking.status]}</span>
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p>
                      <span className="font-semibold text-slate-900">{booking.customerName}</span> ·{' '}
                      <span className="font-mono tabular-nums">{booking.mobile}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-blue-800">{booking.district}</span> —{' '}
                      {booking.address}
                    </p>
                    <p className="font-mono tabular-nums text-slate-700">
                      {booking.preferredDate} · {booking.preferredTime}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <select
                      aria-label={`Update status for ${booking.bookingId}`}
                      value={booking.status}
                      disabled={isBusy}
                      onChange={(e) =>
                        handleStatusChange(booking.bookingId, e.target.value as BookingStatus)
                      }
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md text-slate-800"
                    >
                      {(['pending', 'confirmed', 'completed', 'cancelled'] as BookingStatus[]).map(
                        (st) => (
                          <option key={st} value={st}>
                            {t.statusLabels[st]}
                          </option>
                        )
                      )}
                    </select>

                    {confirmDeleteId === booking.bookingId ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteBooking(booking.bookingId)}
                          className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 rounded"
                        >
                          {t.adminDeleteYes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 rounded"
                        >
                          {t.adminDeleteNo}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(booking.bookingId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-md"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.adminDeleteYes}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
