/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  sendEmailVerification,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ArrowRight,
  Bell,
  PackageOpen,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import type {
  ActiveView,
  ComputedMedicine,
  Language,
  Medicine,
  MedicineCategory,
  MedicineFormValues,
  ReminderThresholdDays,
  SortKey,
  StatusFilter,
  UserProfile,
} from './types';
import { buildSixMonthForecast, computeMedicine, exportMedicinesCsv } from './lib/expiry';
import { TRANSLATIONS } from './lib/i18n';
import {
  ALLOWED_CATEGORIES,
  generateMedicineId,
  VALIDATION_CONSTRAINTS,
} from './lib/validation';
import {
  getNotificationPermission,
  requestNotificationPermission,
  showBrowserNotification,
  type BrowserNotificationPermission,
} from './lib/notifications';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthScreen } from './components/AuthScreen';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { KpiStrip } from './components/KpiStrip';
import { ExpiryForecastChart } from './components/ExpiryForecastChart';
import { MedicineTable } from './components/MedicineTable';
import { MedicineModal } from './components/MedicineModal';
import { ReminderCenter } from './components/ReminderCenter';
import { DisposalLogView } from './components/DisposalLogView';
import { VerificationBanner } from './components/VerificationBanner';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Toast } from './components/Toast';

const LANG_STORAGE_KEY = 'medguard_language';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'kn' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function makeOffsetDateString(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [emailVerified, setEmailVerified] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileReady, setProfileReady] = useState(false);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loadingMedicines, setLoadingMedicines] = useState(false);

  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | MedicineCategory>('all');
  const [sortKey, setSortKey] = useState<SortKey>('expiry_asc');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [savingMedicine, setSavingMedicine] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    kind: 'delete' | 'dispose';
    medicine: ComputedMedicine;
  } | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'info' | 'warning' } | null>(
    null,
  );

  const [notifPermission, setNotifPermission] = useState<BrowserNotificationPermission>(() =>
    getNotificationPermission(),
  );
  const lastNotifiedSignatureRef = useRef<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[language];
  const reminderDays: ReminderThresholdDays = profile?.reminderDays ?? 30;
  const notificationsEnabled = profile?.notificationsEnabled ?? false;

  const showToast = (message: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, tone });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setEmailVerified(Boolean(nextUser?.emailVerified));
      setAuthReady(true);
      if (!nextUser) {
        setProfile(null);
        setProfileReady(false);
        setMedicines([]);
        lastNotifiedSignatureRef.current = '';
      }
    });
    return unsubscribe;
  }, []);

  // Ensure and load owner profile document once auth is ready
  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid || !user) return;
    let cancelled = false;

    const loadOrCreateProfile = async () => {
      const profileRef = doc(db, 'users', uid);
      let snap;
      try {
        snap = await getDoc(profileRef);
      } catch (err) {
        if (!cancelled) {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        }
        return;
      }

      if (cancelled) return;
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setProfile(data);
        if (data.language === 'en' || data.language === 'kn') {
          setLanguage(data.language);
          try {
            localStorage.setItem(LANG_STORAGE_KEY, data.language);
          } catch {
            // Ignore
          }
        }
        setProfileReady(true);
        return;
      }

      // Only write profile doc if email is verified (matches hardened Firestore rules)
      if (!emailVerified || !user.email) {
        setProfileReady(true);
        return;
      }

      const safeName = (
        user.displayName?.trim() ||
        user.email.split('@')[0] ||
        'MedGuard User'
      ).slice(0, VALIDATION_CONSTRAINTS.DISPLAY_NAME_MAX);

      const initialLang = getInitialLanguage();
      try {
        await setDoc(profileRef, {
          uid,
          displayName: safeName,
          email: user.email,
          language: initialLang,
          reminderDays: 30,
          notificationsEnabled: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        if (!cancelled) {
          handleFirestoreError(err, OperationType.CREATE, `users/${uid}`);
        }
        return;
      }

      try {
        const freshSnap = await getDoc(profileRef);
        if (!cancelled && freshSnap.exists()) {
          setProfile(freshSnap.data() as UserProfile);
        }
      } catch (err) {
        if (!cancelled) {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        }
        return;
      }

      if (!cancelled) setProfileReady(true);
    };

    void loadOrCreateProfile();
    return () => {
      cancelled = true;
    };
  }, [authReady, uid, emailVerified, user]);

  // Real-time medicine sync (bounded with limit(150) & ownerId query constraint)
  useEffect(() => {
    if (!authReady || !uid) return;
    setLoadingMedicines(true);
    const path = `users/${uid}/medicines`;
    const liveQuery = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(150),
    );

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const items: Medicine[] = [];
        snapshot.forEach((docSnap) => {
          items.push(docSnap.data() as Medicine);
        });
        setMedicines(items);
        setLoadingMedicines(false);
      },
      (error) => {
        setLoadingMedicines(false);
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );

    return unsubscribe;
  }, [authReady, uid]);

  // Computed medicines & stats
  const computedAll = useMemo(
    () => medicines.map((m) => computeMedicine(m, reminderDays)),
    [medicines, reminderDays],
  );

  const activeMedicines = useMemo(
    () => computedAll.filter((m) => m.status === 'active'),
    [computedAll],
  );

  const disposedMedicines = useMemo(
    () =>
      computedAll
        .filter((m) => m.status === 'disposed')
        .sort((a, b) => (b.expiryDate > a.expiryDate ? 1 : -1)),
    [computedAll],
  );

  const stats = useMemo(() => {
    let healthy = 0;
    let expiringSoon = 0;
    let expired = 0;
    let lowStock = 0;
    let totalUnits = 0;

    for (const m of activeMedicines) {
      totalUnits += m.quantity;
      if (m.expiryState === 'expired') expired++;
      else if (m.expiryState === 'expiring_soon') expiringSoon++;
      else healthy++;
      if (m.isLowStock) lowStock++;
    }

    return {
      total: activeMedicines.length,
      totalUnits,
      healthy,
      expiringSoon,
      expired,
      lowStock,
      alertCount: expired + expiringSoon,
    };
  }, [activeMedicines]);

  const urgentMedicines = useMemo(
    () =>
      activeMedicines
        .filter((m) => m.expiryState === 'expired' || m.expiryState === 'expiring_soon')
        .sort((a, b) => a.daysRemaining - b.daysRemaining),
    [activeMedicines],
  );

  const forecastBuckets = useMemo(
    () => buildSixMonthForecast(activeMedicines, language),
    [activeMedicines, language],
  );

  // Automatic browser notifications while app stays open
  useEffect(() => {
    if (!authReady || !uid || !notificationsEnabled || notifPermission !== 'granted') {
      return;
    }
    if (urgentMedicines.length === 0) return;

    const expiredList = urgentMedicines.filter((m) => m.expiryState === 'expired');
    const soonList = urgentMedicines.filter((m) => m.expiryState === 'expiring_soon');
    const signature = `${language}|${expiredList.map((m) => m.id).join(',')}|${soonList
      .map((m) => m.id)
      .join(',')}`;

    if (lastNotifiedSignatureRef.current === signature) return;
    lastNotifiedSignatureRef.current = signature;

    const title =
      expiredList.length > 0
        ? t.reminders.notifTitleExpired(expiredList.length)
        : t.reminders.notifTitleSoon(soonList.length);
    const pool = expiredList.length > 0 ? expiredList : soonList;
    const names = pool
      .slice(0, 2)
      .map((m) => m.name)
      .join(', ');
    const extra = Math.max(0, pool.length - 2);
    showBrowserNotification(title, t.reminders.notifBody(names, extra), 'medguard-expiry-summary');
  }, [authReady, uid, notificationsEnabled, notifPermission, urgentMedicines, language, t]);

  // Filtered & sorted inventory
  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeMedicines.filter((m) => {
      if (statusFilter === 'expired' && m.expiryState !== 'expired') return false;
      if (statusFilter === 'expiring_soon' && m.expiryState !== 'expiring_soon') return false;
      if (statusFilter === 'healthy' && m.expiryState !== 'healthy') return false;
      if (statusFilter === 'low_stock' && !m.isLowStock) return false;
      if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
      if (q) {
        const hay = `${m.name} ${m.genericName ?? ''} ${m.batchNumber} ${m.manufacturer ?? ''} ${
          m.storageNote ?? ''
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortKey) {
      case 'expiry_asc':
        sorted.sort((a, b) => a.daysRemaining - b.daysRemaining);
        break;
      case 'expiry_desc':
        sorted.sort((a, b) => b.daysRemaining - a.daysRemaining);
        break;
      case 'name_asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'qty_asc':
        sorted.sort((a, b) => a.quantity - b.quantity);
        break;
    }
    return sorted;
  }, [activeMedicines, searchQuery, statusFilter, categoryFilter, sortKey]);

  const requireVerified = (): boolean => {
    if (!emailVerified) {
      showToast(t.toast.verifyRequired, 'warning');
      return false;
    }
    return true;
  };

  const ensureProfileExists = async (): Promise<void> => {
    if (!user) return;
    const profileRef = doc(db, 'users', user.uid);
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      const safeName = (
        user.displayName?.trim() ||
        user.email?.split('@')[0] ||
        'MedGuard User'
      ).slice(0, VALIDATION_CONSTRAINTS.DISPLAY_NAME_MAX);
      await setDoc(profileRef, {
        uid: user.uid,
        displayName: safeName,
        email: user.email ?? '',
        language,
        reminderDays: 30,
        notificationsEnabled: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const created = await getDoc(profileRef);
      if (created.exists()) setProfile(created.data() as UserProfile);
    }
  };

  // Language switcher persisted locally & in Firestore
  const handleLanguageChange = async (nextLang: Language) => {
    setLanguage(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore
    }
    if (!user || !emailVerified || !profile) return;
    const profilePath = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, profilePath), {
        language: nextLang,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) => (prev ? { ...prev, language: nextLang } : prev));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, profilePath);
    }
  };

  const handleChangeThreshold = async (days: ReminderThresholdDays) => {
    if (!user || !requireVerified()) return;
    const profilePath = `users/${user.uid}`;
    try {
      await ensureProfileExists();
      await updateDoc(doc(db, profilePath), {
        reminderDays: days,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) => (prev ? { ...prev, reminderDays: days } : prev));
      showToast(t.toast.prefsSaved);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, profilePath);
    }
  };

  const handleEnableNotifications = async () => {
    const permission = await requestNotificationPermission();
    setNotifPermission(permission);
    if (permission !== 'granted' || !user) return;
    if (!requireVerified()) return;
    const profilePath = `users/${user.uid}`;
    try {
      await ensureProfileExists();
      await updateDoc(doc(db, profilePath), {
        notificationsEnabled: true,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) => (prev ? { ...prev, notificationsEnabled: true } : prev));
      showBrowserNotification(t.reminders.notifTestTitle, t.reminders.notifTestBody, 'medguard-on');
      showToast(t.toast.prefsSaved);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, profilePath);
    }
  };

  const handleSendTestNotification = () => {
    const ok = showBrowserNotification(
      t.reminders.notifTestTitle,
      t.reminders.notifTestBody,
      `medguard-test-${Date.now()}`,
    );
    if (ok) {
      showToast(t.reminders.testSent, 'info');
    }
  };

  const handleSaveMedicine = async (values: MedicineFormValues) => {
    if (!user || !requireVerified()) return;
    setSavingMedicine(true);
    try {
      await ensureProfileExists();
      const baseFields = {
        name: values.name.trim(),
        genericName: values.genericName.trim(),
        category: values.category,
        quantity: Number(values.quantity),
        unit: values.unit,
        batchNumber: values.batchNumber.trim(),
        expiryDate: values.expiryDate.trim(),
        storageNote: values.storageNote.trim(),
        manufacturer: values.manufacturer.trim(),
        ...(values.lowStockThreshold.trim() !== ''
          ? { lowStockThreshold: Number(values.lowStockThreshold) }
          : {}),
      };

      if (editingMedicine) {
        const path = `users/${user.uid}/medicines/${editingMedicine.id}`;
        await updateDoc(doc(db, path), {
          ...baseFields,
          updatedAt: serverTimestamp(),
        });
        showToast(t.toast.updated);
      } else {
        const newId = generateMedicineId();
        const path = `users/${user.uid}/medicines/${newId}`;
        await setDoc(doc(db, path), {
          id: newId,
          ownerId: user.uid,
          ...baseFields,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast(t.toast.added);
      }

      setModalOpen(false);
      setEditingMedicine(null);
    } catch (err) {
      handleFirestoreError(
        err,
        editingMedicine ? OperationType.UPDATE : OperationType.CREATE,
        `users/${user.uid}/medicines`,
      );
    } finally {
      setSavingMedicine(false);
    }
  };

  const handleAdjustQuantity = async (med: ComputedMedicine, delta: number) => {
    if (!user || !requireVerified()) return;
    const nextQty = Math.max(0, Math.min(VALIDATION_CONSTRAINTS.QUANTITY_MAX, med.quantity + delta));
    if (nextQty === med.quantity) return;
    const path = `users/${user.uid}/medicines/${med.id}`;
    try {
      await updateDoc(doc(db, path), {
        quantity: nextQty,
        updatedAt: serverTimestamp(),
      });
      showToast(t.toast.qtyUpdated, 'info');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleConfirmAction = async () => {
    if (!user || !confirmState || !requireVerified()) return;
    setConfirmBusy(true);
    const { kind, medicine } = confirmState;
    const path = `users/${user.uid}/medicines/${medicine.id}`;
    try {
      if (kind === 'delete') {
        await deleteDoc(doc(db, path));
        showToast(t.toast.deleted);
      } else {
        await updateDoc(doc(db, path), {
          status: 'disposed',
          updatedAt: serverTimestamp(),
        });
        showToast(t.toast.disposed);
      }
      setConfirmState(null);
    } catch (err) {
      handleFirestoreError(
        err,
        kind === 'delete' ? OperationType.DELETE : OperationType.UPDATE,
        path,
      );
    } finally {
      setConfirmBusy(false);
    }
  };

  // Explicit user-clicked sample loader (never runs automatically on mount)
  const handleLoadSamples = async () => {
    if (!user || !requireVerified()) return;
    setSavingMedicine(true);
    const path = `users/${user.uid}/medicines`;
    try {
      await ensureProfileExists();
      const batch = writeBatch(db);
      const samples = [
        {
          name: 'Dolo 650 (Paracetamol)',
          genericName: 'Acetaminophen 650mg',
          category: 'tablet' as const,
          quantity: 15,
          unit: 'tablets' as const,
          batchNumber: 'DL-2026-A41',
          expiryDate: makeOffsetDateString(145),
          manufacturer: 'Micro Labs',
          storageNote: 'Store below 30°C away from moisture',
          lowStockThreshold: 5,
        },
        {
          name: 'Amoxyclav 625 Duo',
          genericName: 'Amoxicillin + Clavulanic Acid',
          category: 'tablet' as const,
          quantity: 4,
          unit: 'tablets' as const,
          batchNumber: 'AMX-442-K',
          expiryDate: makeOffsetDateString(12),
          manufacturer: 'Cipla',
          storageNote: 'Keep in original blister strip',
          lowStockThreshold: 6,
        },
        {
          name: 'Benadryl Cough Syrup',
          genericName: 'Diphenhydramine HCl',
          category: 'syrup' as const,
          quantity: 1,
          unit: 'bottles' as const,
          batchNumber: 'BND-8812',
          expiryDate: makeOffsetDateString(-8),
          manufacturer: 'Johnson & Johnson',
          storageNote: 'Discard 30 days after opening',
          lowStockThreshold: 1,
        },
        {
          name: 'Vitamin D3 Cholecalciferol',
          genericName: 'Cholecalciferol 60K IU',
          category: 'capsule' as const,
          quantity: 8,
          unit: 'capsules' as const,
          batchNumber: 'VD3-2027-09',
          expiryDate: makeOffsetDateString(24),
          manufacturer: 'Sun Pharma',
          storageNote: 'Store in cool dry cabinet',
          lowStockThreshold: 4,
        },
        {
          name: 'Refresh Tears Eye Drops',
          genericName: 'Carboxymethylcellulose 0.5%',
          category: 'drops' as const,
          quantity: 2,
          unit: 'bottles' as const,
          batchNumber: 'RT-5190-B',
          expiryDate: makeOffsetDateString(95),
          manufacturer: 'Allergan',
          storageNote: 'Keep cap tightly closed',
          lowStockThreshold: 1,
        },
      ];

      for (const item of samples) {
        const id = generateMedicineId();
        batch.set(doc(db, `${path}/${id}`), {
          id,
          ownerId: user.uid,
          ...item,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();
      showToast(t.toast.samplesAdded);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setSavingMedicine(false);
    }
  };

  const handleResendVerification = async () => {
    if (!user) return;
    await sendEmailVerification(user);
  };

  const handleRefreshVerification = async (): Promise<boolean> => {
    if (!user) return false;
    await user.reload();
    await user.getIdToken(true);
    const refreshed = auth.currentUser;
    if (refreshed?.emailVerified) {
      setEmailVerified(true);
      setUser(refreshed);
      return true;
    }
    return false;
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleKpiFilterClick = (filter: StatusFilter) => {
    setStatusFilter(filter);
    setActiveView('inventory');
  };

  const clearInventoryFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setCategoryFilter('all');
    setSortKey('expiry_asc');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#f4f7fa] flex items-center justify-center p-6">
        <div className="h-8 w-8 rounded-full border-2 border-[#0b5cab]/25 border-t-[#0b5cab] animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <ErrorBoundary language={language}>
        <AuthScreen language={language} onLanguageChange={handleLanguageChange} />
      </ErrorBoundary>
    );
  }

  const displayName =
    profile?.displayName || user.displayName || user.email?.split('@')[0] || 'MedGuard User';

  return (
    <ErrorBoundary language={language}>
      <div className="min-h-screen bg-[#f4f7fa] flex">
        <Sidebar
          t={t}
          activeView={activeView}
          alertCount={stats.alertCount}
          userName={displayName}
          userEmail={user.email ?? ''}
          mobileOpen={mobileMenuOpen}
          onSelectView={setActiveView}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSignOut={handleSignOut}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar
            t={t}
            activeView={activeView}
            language={language}
            showExport={activeView === 'inventory' && activeMedicines.length > 0}
            onOpenMenu={() => setMobileMenuOpen(true)}
            onLanguageChange={handleLanguageChange}
            onExportCsv={() => exportMedicinesCsv(filteredMedicines)}
            onAddMedicine={() => {
              setEditingMedicine(null);
              setModalOpen(true);
            }}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1280px] w-full mx-auto">
            {profileReady && !emailVerified && (
              <VerificationBanner
                t={t.verify}
                onResend={handleResendVerification}
                onRefresh={handleRefreshVerification}
              />
            )}

            {/* Loading Skeleton */}
            {loadingMedicines && medicines.length === 0 ? (
              <div className="space-y-6 animate-pulse">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-[116px] rounded-xl border border-[#e0e8f0] bg-white" />
                  ))}
                </div>
                <div className="h-[300px] rounded-xl border border-[#e0e8f0] bg-white" />
              </div>
            ) : activeView === 'dashboard' ? (
              <div className="space-y-6">
                <KpiStrip
                  t={t}
                  total={stats.total}
                  totalUnits={stats.totalUnits}
                  healthy={stats.healthy}
                  expiringSoon={stats.expiringSoon}
                  expired={stats.expired}
                  reminderDays={reminderDays}
                  onSelectFilter={handleKpiFilterClick}
                />

                {/* Low stock quiet notice bar */}
                {stats.lowStock > 0 && (
                  <button
                    type="button"
                    onClick={() => handleKpiFilterClick('low_stock')}
                    className="w-full flex items-center justify-between gap-4 rounded-xl border border-[#d6e2ed] bg-[#eef5fc] px-5 py-3 text-left text-sm text-[#084480] hover:bg-[#e3effa] transition-colors cursor-pointer"
                  >
                    <span>{t.dashboard.lowStockNotice(stats.lowStock)}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                )}

                {activeMedicines.length === 0 ? (
                  <div className="rounded-xl border border-[#e0e8f0] bg-white px-6 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#0b5cab]">
                      <PackageOpen className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-[#0f2238]">
                      {t.dashboard.emptyTitle}
                    </h2>
                    <p className="mt-2 text-sm text-[#4a6078] max-w-md mx-auto leading-relaxed">
                      {t.dashboard.emptySubtitle}
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMedicine(null);
                          setModalOpen(true);
                        }}
                        className="w-full sm:w-auto rounded-lg bg-[#0b5cab] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#084480] transition-colors cursor-pointer"
                      >
                        {t.dashboard.addFirstBtn}
                      </button>
                      <button
                        type="button"
                        disabled={savingMedicine}
                        onClick={handleLoadSamples}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-[#d6e2ed] bg-white px-5 py-2.5 text-sm font-medium text-[#0f766e] hover:bg-teal-50 transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <Sparkles className="h-4 w-4" />
                        {t.dashboard.addSampleBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <ExpiryForecastChart
                      t={t}
                      buckets={forecastBuckets}
                      healthyCount={stats.healthy}
                      soonCount={stats.expiringSoon}
                      expiredCount={stats.expired}
                    />

                    {/* Urgent Medicines Table */}
                    <section className="rounded-xl border border-[#e0e8f0] bg-white overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 py-4 border-b border-[#e0e8f0]">
                        <div>
                          <h2 className="font-display text-base font-semibold text-[#0f2238]">
                            {t.dashboard.urgentTitle}
                          </h2>
                          <p className="text-xs text-[#647b93]">{t.dashboard.urgentSubtitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            clearInventoryFilters();
                            setActiveView('inventory');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b5cab] hover:text-[#084480] cursor-pointer whitespace-nowrap self-start sm:self-auto"
                        >
                          {t.dashboard.viewAll}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {urgentMedicines.length === 0 ? (
                        <div className="px-6 py-10 text-center">
                          <p className="text-sm font-semibold text-[#0f766e]">
                            {t.dashboard.noUrgent}
                          </p>
                          <p className="mt-1 text-xs text-[#647b93]">{t.dashboard.noUrgentSub}</p>
                        </div>
                      ) : (
                        <MedicineTable
                          t={t}
                          language={language}
                          medicines={urgentMedicines.slice(0, 6)}
                          compact
                          onEdit={(med) => {
                            setEditingMedicine(med);
                            setModalOpen(true);
                          }}
                          onAdjustQty={handleAdjustQuantity}
                          onDispose={(med) => setConfirmState({ kind: 'dispose', medicine: med })}
                          onDelete={(med) => setConfirmState({ kind: 'delete', medicine: med })}
                        />
                      )}
                    </section>

                    {/* Prompt bar to enable browser alerts if not yet enabled */}
                    {notifPermission !== 'granted' && notifPermission !== 'unsupported' && (
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-[#e0e8f0] bg-white p-5">
                        <div className="flex items-start gap-3">
                          <Bell className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488]" />
                          <div>
                            <p className="text-sm font-semibold text-[#0f2238]">
                              {t.reminders.browserTitle}
                            </p>
                            <p className="mt-0.5 text-xs text-[#647b93]">
                              {t.reminders.openTabNote}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleEnableNotifications}
                          className="rounded-lg bg-[#0d9488] px-4 py-2 text-xs font-medium text-white hover:bg-[#0f766e] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
                        >
                          {t.reminders.enableBtn}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : activeView === 'inventory' ? (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0f2238]">
                    {t.inventory.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#4a6078]">{t.inventory.subtitle}</p>
                </div>

                {/* Search + Filter Controls */}
                <div className="rounded-xl border border-[#e0e8f0] bg-white p-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="relative md:col-span-6">
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8ea3b8]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.inventory.searchPlaceholder}
                        className="w-full rounded-lg border border-[#d6e2ed] bg-[#f8fbfd] py-2 pl-9 pr-8 text-sm text-[#0f2238] placeholder:text-[#8ea3b8] focus:bg-white focus:border-[#0b5cab] focus:outline-none focus:ring-2 focus:ring-[#0b5cab]/15"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[#8ea3b8] hover:text-[#0f2238] cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <select
                      aria-label={t.inventory.colCategory}
                      value={categoryFilter}
                      onChange={(e) =>
                        setCategoryFilter(e.target.value as 'all' | MedicineCategory)
                      }
                      className="md:col-span-3 rounded-lg border border-[#d6e2ed] bg-white px-3 py-2 text-sm text-[#0f2238] focus:border-[#0b5cab] focus:outline-none"
                    >
                      <option value="all">{t.inventory.allCategories}</option>
                      {ALLOWED_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {t.categories[cat]}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Sort medicines"
                      value={sortKey}
                      onChange={(e) => setSortKey(e.target.value as SortKey)}
                      className="md:col-span-3 rounded-lg border border-[#d6e2ed] bg-white px-3 py-2 text-sm text-[#0f2238] focus:border-[#0b5cab] focus:outline-none"
                    >
                      <option value="expiry_asc">{t.inventory.sortExpiryAsc}</option>
                      <option value="expiry_desc">{t.inventory.sortExpiryDesc}</option>
                      <option value="name_asc">{t.inventory.sortNameAsc}</option>
                      <option value="qty_asc">{t.inventory.sortQtyAsc}</option>
                    </select>
                  </div>

                  {/* Interactive Status Filter Tabs */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#f4f7fa] p-1">
                      {(
                        [
                          { id: 'all', label: t.inventory.filterAll, count: stats.total },
                          { id: 'expired', label: t.inventory.filterExpired, count: stats.expired },
                          {
                            id: 'expiring_soon',
                            label: t.inventory.filterSoon,
                            count: stats.expiringSoon,
                          },
                          { id: 'healthy', label: t.inventory.filterHealthy, count: stats.healthy },
                          {
                            id: 'low_stock',
                            label: t.inventory.filterLowStock,
                            count: stats.lowStock,
                          },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setStatusFilter(tab.id)}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            statusFilter === tab.id
                              ? 'bg-white text-[#0b5cab] shadow-xs'
                              : 'text-[#4a6078] hover:text-[#0f2238]'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span className="font-mono text-[11px] opacity-75 tabular-nums">
                            {tab.count}
                          </span>
                        </button>
                      ))}
                    </div>

                    <span className="text-xs text-[#647b93] tabular-nums">
                      {t.inventory.showingCount(filteredMedicines.length, activeMedicines.length)}
                    </span>
                  </div>
                </div>

                {/* Inventory Table */}
                <div className="rounded-xl border border-[#e0e8f0] bg-white overflow-hidden">
                  {filteredMedicines.length === 0 ? (
                    <div className="px-6 py-14 text-center">
                      <p className="text-sm font-medium text-[#0f2238]">
                        {activeMedicines.length === 0
                          ? t.dashboard.emptyTitle
                          : t.inventory.noMatches}
                      </p>
                      {(searchQuery || statusFilter !== 'all' || categoryFilter !== 'all') && (
                        <button
                          type="button"
                          onClick={clearInventoryFilters}
                          className="mt-4 rounded-lg border border-[#d6e2ed] px-4 py-2 text-xs font-medium text-[#0b5cab] hover:bg-[#f4f7fa] cursor-pointer"
                        >
                          {t.inventory.clearFilters}
                        </button>
                      )}
                    </div>
                  ) : (
                    <MedicineTable
                      t={t}
                      language={language}
                      medicines={filteredMedicines}
                      onEdit={(med) => {
                        setEditingMedicine(med);
                        setModalOpen(true);
                      }}
                      onAdjustQty={handleAdjustQuantity}
                      onDispose={(med) => setConfirmState({ kind: 'dispose', medicine: med })}
                      onDelete={(med) => setConfirmState({ kind: 'delete', medicine: med })}
                    />
                  )}
                </div>
              </div>
            ) : activeView === 'reminders' ? (
              <ReminderCenter
                t={t}
                language={language}
                permission={notifPermission}
                notificationsEnabled={notificationsEnabled}
                reminderDays={reminderDays}
                alertMedicines={urgentMedicines}
                onEnableNotifications={handleEnableNotifications}
                onSendTestNotification={handleSendTestNotification}
                onChangeThreshold={handleChangeThreshold}
                onEdit={(med) => {
                  setEditingMedicine(med);
                  setModalOpen(true);
                }}
                onDispose={(med) => setConfirmState({ kind: 'dispose', medicine: med })}
              />
            ) : (
              <DisposalLogView
                t={t}
                language={language}
                disposedMedicines={disposedMedicines}
                onDelete={(med) => setConfirmState({ kind: 'delete', medicine: med })}
              />
            )}
          </main>
        </div>

        <MedicineModal
          open={modalOpen}
          t={t}
          editingMedicine={editingMedicine}
          busy={savingMedicine}
          onClose={() => {
            setModalOpen(false);
            setEditingMedicine(null);
          }}
          onSubmit={handleSaveMedicine}
        />

        <ConfirmDialog
          open={Boolean(confirmState)}
          title={
            confirmState?.kind === 'delete' ? t.confirm.deleteTitle : t.confirm.disposeTitle
          }
          body={
            confirmState
              ? confirmState.kind === 'delete'
                ? t.confirm.deleteBody(confirmState.medicine.name)
                : t.confirm.disposeBody(confirmState.medicine.name)
              : ''
          }
          confirmLabel={
            confirmState?.kind === 'delete' ? t.confirm.deleteBtn : t.confirm.disposeBtn
          }
          cancelLabel={t.confirm.cancel}
          tone={confirmState?.kind === 'delete' ? 'danger' : 'teal'}
          busy={confirmBusy}
          onConfirm={handleConfirmAction}
          onCancel={() => setConfirmState(null)}
        />

        {toast && (
          <Toast message={toast.message} tone={toast.tone} onClose={() => setToast(null)} />
        )}
      </div>
    </ErrorBoundary>
  );
}
