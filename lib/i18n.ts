import type { Language, MedicineCategory, MedicineUnit } from '../types';

export interface Translations {
  brandName: string;
  brandTagline: string;
  nav: {
    dashboard: string;
    inventory: string;
    reminders: string;
    disposed: string;
    signOut: string;
  };
  auth: {
    heroTitle: string;
    heroSubtitle: string;
    heroPoints: [string, string, string];
    signInTitle: string;
    registerTitle: string;
    signInSubtitle: string;
    registerSubtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    signInBtn: string;
    registerBtn: string;
    orDivider: string;
    googleBtn: string;
    switchToRegister: string;
    switchToRegisterAction: string;
    switchToSignIn: string;
    switchToSignInAction: string;
    signingIn: string;
    creatingAccount: string;
    providerDisabledNote: string;
    weakPassword: string;
    invalidCredential: string;
    emailInUse: string;
    invalidEmail: string;
    popupClosed: string;
    genericError: string;
  };
  verify: {
    title: string;
    body: string;
    resend: string;
    resent: string;
    refresh: string;
    stillUnverified: string;
    resendFailed: string;
    tooManyRequests: string;
    refreshFailed: string;
  };
  topBar: {
    addMedicine: string;
    alertsTooltip: string;
    exportCsv: string;
    openMenu: string;
  };
  kpi: {
    total: string;
    totalSub: string;
    healthy: string;
    healthySub: string;
    expiringSoon: string;
    expiringSoonSub: (days: number) => string;
    expired: string;
    expiredSub: string;
    unitsLabel: string;
  };
  dashboard: {
    forecastTitle: string;
    forecastSubtitle: string;
    healthMixTitle: string;
    healthMixSubtitle: string;
    urgentTitle: string;
    urgentSubtitle: string;
    viewAll: string;
    noUrgent: string;
    noUrgentSub: string;
    emptyTitle: string;
    emptySubtitle: string;
    addFirstBtn: string;
    addSampleBtn: string;
    lowStockNotice: (count: number) => string;
  };
  inventory: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterExpired: string;
    filterSoon: string;
    filterHealthy: string;
    filterLowStock: string;
    allCategories: string;
    sortExpiryAsc: string;
    sortExpiryDesc: string;
    sortNameAsc: string;
    sortQtyAsc: string;
    colMedicine: string;
    colCategory: string;
    colBatch: string;
    colQuantity: string;
    colExpiry: string;
    colStatus: string;
    colActions: string;
    noMatches: string;
    clearFilters: string;
    edit: string;
    dispose: string;
    delete: string;
    lowStock: string;
    expiresToday: string;
    daysLeft: (days: number) => string;
    expiredDaysAgo: (days: number) => string;
    statusExpired: string;
    statusSoon: string;
    statusHealthy: string;
    statusDisposed: string;
    decrementQty: string;
    incrementQty: string;
    showingCount: (shown: number, total: number) => string;
  };
  modal: {
    addTitle: string;
    editTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    genericLabel: string;
    genericPlaceholder: string;
    categoryLabel: string;
    quantityLabel: string;
    unitLabel: string;
    batchLabel: string;
    batchPlaceholder: string;
    expiryLabel: string;
    lowStockLabel: string;
    lowStockPlaceholder: string;
    manufacturerLabel: string;
    manufacturerPlaceholder: string;
    storageLabel: string;
    storagePlaceholder: string;
    save: string;
    add: string;
    saving: string;
    cancel: string;
    optional: string;
    validation: {
      name_invalid: string;
      generic_invalid: string;
      category_invalid: string;
      unit_invalid: string;
      quantity_invalid: string;
      batch_invalid: string;
      expiry_invalid: string;
      storage_invalid: string;
      manufacturer_invalid: string;
      threshold_invalid: string;
    };
  };
  reminders: {
    title: string;
    subtitle: string;
    browserTitle: string;
    browserDesc: string;
    enableBtn: string;
    enabledBtn: string;
    deniedNote: string;
    unsupportedNote: string;
    testBtn: string;
    testSent: string;
    thresholdTitle: string;
    thresholdDesc: string;
    daysOption: (days: number) => string;
    activeAlertsTitle: string;
    activeAlertsEmpty: string;
    notifTitleExpired: (count: number) => string;
    notifTitleSoon: (count: number) => string;
    notifBody: (names: string, extra: number) => string;
    notifTestTitle: string;
    notifTestBody: string;
    openTabNote: string;
  };
  disposed: {
    title: string;
    subtitle: string;
    guideTitle: string;
    guideBody: string;
    guideSteps: [string, string, string];
    emptyTitle: string;
    emptySubtitle: string;
    removeRecord: string;
    disposedOn: string;
  };
  confirm: {
    deleteTitle: string;
    deleteBody: (name: string) => string;
    deleteBtn: string;
    disposeTitle: string;
    disposeBody: (name: string) => string;
    disposeBtn: string;
    cancel: string;
  };
  toast: {
    added: string;
    updated: string;
    deleted: string;
    disposed: string;
    qtyUpdated: string;
    prefsSaved: string;
    samplesAdded: string;
    verifyRequired: string;
  };
  categories: Record<MedicineCategory, string>;
  units: Record<MedicineUnit, string>;
  monthsEmpty: string;
  medicinesCount: (n: number) => string;
  errorBoundary: {
    title: string;
    subtitle: string;
    reload: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'MedGuard',
    brandTagline: 'Medicine Expiry Care',
    nav: {
      dashboard: 'Dashboard',
      inventory: 'Medicines',
      reminders: 'Reminders',
      disposed: 'Disposed Log',
      signOut: 'Sign Out',
    },
    auth: {
      heroTitle: 'Stay ahead of every medicine expiry date.',
      heroSubtitle:
        'Organize household or clinic medicines by batch, track quantities accurately, and receive timely browser reminders in English or Kannada.',
      heroPoints: [
        'Instant expiry status for every batch',
        'Browser alerts while MedGuard is open',
        'Private cloud sync via Firebase',
      ],
      signInTitle: 'Sign in to MedGuard',
      registerTitle: 'Create your account',
      signInSubtitle: 'Access your synced medicine cabinet from any device.',
      registerSubtitle: 'Start tracking expiry dates safely in under a minute.',
      fullName: 'Full name',
      fullNamePlaceholder: 'e.g. Dr. Ananya Rao',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      password: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      signInBtn: 'Sign In',
      registerBtn: 'Create Account',
      orDivider: 'or continue with',
      googleBtn: 'Continue with Google',
      switchToRegister: 'New to MedGuard?',
      switchToRegisterAction: 'Create account',
      switchToSignIn: 'Already have an account?',
      switchToSignInAction: 'Sign in',
      signingIn: 'Signing in…',
      creatingAccount: 'Creating account…',
      providerDisabledNote:
        'Email/password sign-in is not yet enabled in this Firebase project. Please use Continue with Google, or enable Email/Password inside Firebase Console → Authentication → Sign-in method.',
      weakPassword: 'Please choose a password with at least 6 characters.',
      invalidCredential: 'Incorrect email or password. Please try again.',
      emailInUse: 'An account with this email already exists. Try signing in.',
      invalidEmail: 'Please enter a valid email address.',
      popupClosed: 'Sign-in window was closed before completing.',
      genericError: 'Unable to authenticate right now. Please try again.',
    },
    verify: {
      title: 'Verify your email to save medicines',
      body: 'Firebase sends a clickable verification link (not a numeric code) from noreply@gen-lang-client-0965513852.firebaseapp.com. Check Spam/Junk, open the link, then refresh below.',
      resend: 'Resend link',
      resent: 'Verification link sent. Check your inbox, Spam, or Promotions folder.',
      refresh: 'I have verified',
      stillUnverified: 'Email is still pending verification. Please check your inbox, Spam, or Promotions folder for the verification link.',
      resendFailed: 'Could not send the verification email. Please try again in a moment or sign in with Google.',
      tooManyRequests: 'Too many requests. Please wait a few minutes before requesting another verification link.',
      refreshFailed: 'Could not check verification status right now. Please try again.',
    },
    topBar: {
      addMedicine: 'Add Medicine',
      alertsTooltip: 'View expiry reminders',
      exportCsv: 'Export CSV',
      openMenu: 'Open navigation menu',
    },
    kpi: {
      total: 'Total medicines',
      totalSub: 'active entries tracked',
      healthy: 'Safe to use',
      healthySub: 'beyond reminder window',
      expiringSoon: 'Expiring soon',
      expiringSoonSub: (days) => `within next ${days} days`,
      expired: 'Expired',
      expiredSub: 'do not consume',
      unitsLabel: 'units',
    },
    dashboard: {
      forecastTitle: '6-month expiry forecast',
      forecastSubtitle: 'Upcoming medicine expirations grouped by month',
      healthMixTitle: 'Inventory safety mix',
      healthMixSubtitle: 'Share of active medicines by expiry state',
      urgentTitle: 'Attention required',
      urgentSubtitle: 'Expired and soon-to-expire medicines sorted by urgency',
      viewAll: 'View all medicines',
      noUrgent: 'All medicines are within safe dates',
      noUrgentSub: 'No active medicines are expired or nearing your reminder threshold.',
      emptyTitle: 'Your medicine cabinet is empty',
      emptySubtitle:
        'Add your first medicine with its batch number and expiry date, or load sample entries to explore the dashboard.',
      addFirstBtn: 'Add First Medicine',
      addSampleBtn: 'Load Sample Medicines',
      lowStockNotice: (count) =>
        count === 1
          ? '1 medicine is at or below its low-stock threshold.'
          : `${count} medicines are at or below their low-stock threshold.`,
    },
    inventory: {
      title: 'Medicine inventory',
      subtitle: 'Search by name, generic ingredient, manufacturer, or batch number.',
      searchPlaceholder: 'Search medicine, batch, or manufacturer…',
      filterAll: 'All',
      filterExpired: 'Expired',
      filterSoon: 'Expiring Soon',
      filterHealthy: 'Safe',
      filterLowStock: 'Low Stock',
      allCategories: 'All categories',
      sortExpiryAsc: 'Expiry: Soonest first',
      sortExpiryDesc: 'Expiry: Latest first',
      sortNameAsc: 'Name: A to Z',
      sortQtyAsc: 'Quantity: Lowest first',
      colMedicine: 'Medicine',
      colCategory: 'Category',
      colBatch: 'Batch No.',
      colQuantity: 'Quantity',
      colExpiry: 'Expiry Date',
      colStatus: 'Status',
      colActions: 'Actions',
      noMatches: 'No medicines match your current search or filter.',
      clearFilters: 'Clear filters',
      edit: 'Edit',
      dispose: 'Mark disposed',
      delete: 'Delete',
      lowStock: 'Low stock',
      expiresToday: 'Expires today',
      daysLeft: (days) => (days === 1 ? '1 day left' : `${days} days left`),
      expiredDaysAgo: (days) => (days === 1 ? 'Expired 1 day ago' : `Expired ${days} days ago`),
      statusExpired: 'Expired',
      statusSoon: 'Expiring soon',
      statusHealthy: 'Safe',
      statusDisposed: 'Disposed',
      decrementQty: 'Decrease quantity',
      incrementQty: 'Increase quantity',
      showingCount: (shown, total) => `Showing ${shown} of ${total}`,
    },
    modal: {
      addTitle: 'Add medicine',
      editTitle: 'Edit medicine',
      nameLabel: 'Medicine name',
      namePlaceholder: 'e.g. Paracetamol 650mg',
      genericLabel: 'Generic / active ingredient',
      genericPlaceholder: 'e.g. Acetaminophen',
      categoryLabel: 'Category',
      quantityLabel: 'Quantity',
      unitLabel: 'Unit',
      batchLabel: 'Batch number',
      batchPlaceholder: 'e.g. PCM-2026-B4',
      expiryLabel: 'Expiry date',
      lowStockLabel: 'Low stock alert at',
      lowStockPlaceholder: 'e.g. 5',
      manufacturerLabel: 'Manufacturer / pharmacy',
      manufacturerPlaceholder: 'e.g. Cipla',
      storageLabel: 'Storage note',
      storagePlaceholder: 'e.g. Store in a cool, dry place below 25°C',
      save: 'Save Changes',
      add: 'Add Medicine',
      saving: 'Saving…',
      cancel: 'Cancel',
      optional: 'Optional',
      validation: {
        name_invalid: 'Enter a medicine name (1–120 characters).',
        generic_invalid: 'Generic name must be 120 characters or fewer.',
        category_invalid: 'Choose a valid category.',
        unit_invalid: 'Choose a valid unit.',
        quantity_invalid: 'Enter a quantity between 0 and 100,000.',
        batch_invalid: 'Enter a valid batch number (letters, numbers, -, _, /, .).',
        expiry_invalid: 'Select a valid calendar expiry date.',
        storage_invalid: 'Storage note must be 160 characters or fewer.',
        manufacturer_invalid: 'Manufacturer must be 100 characters or fewer.',
        threshold_invalid: 'Threshold must be between 0 and 10,000.',
      },
    },
    reminders: {
      title: 'Expiry reminders',
      subtitle: 'Configure your alert window and enable browser notifications while MedGuard is open.',
      browserTitle: 'Browser notifications',
      browserDesc:
        'Receive instant desktop or mobile browser alerts when medicines expire or enter your reminder window while this tab is open.',
      enableBtn: 'Enable Notifications',
      enabledBtn: 'Notifications Active',
      deniedNote:
        'Notifications are blocked in your browser settings. Click the lock icon in your address bar to allow them for this site.',
      unsupportedNote: 'Your current browser does not support desktop notifications.',
      testBtn: 'Send Test Alert',
      testSent: 'Test notification sent.',
      thresholdTitle: 'Expiring soon threshold',
      thresholdDesc: 'Medicines expiring within this number of days are flagged for attention.',
      daysOption: (days) => `${days} days`,
      activeAlertsTitle: 'Current expiry alerts',
      activeAlertsEmpty: 'No medicines currently trigger an expiry alert.',
      notifTitleExpired: (count) =>
        count === 1 ? 'MedGuard: 1 expired medicine' : `MedGuard: ${count} expired medicines`,
      notifTitleSoon: (count) =>
        count === 1
          ? 'MedGuard: 1 medicine expiring soon'
          : `MedGuard: ${count} medicines expiring soon`,
      notifBody: (names, extra) =>
        extra > 0 ? `${names} and ${extra} more require attention.` : `${names} require attention.`,
      notifTestTitle: 'MedGuard notifications active',
      notifTestBody: 'You will be alerted here when any medicine is expiring soon or expired.',
      openTabNote: 'Browser alerts run automatically while this website stays open.',
    },
    disposed: {
      title: 'Disposed medicine log',
      subtitle: 'Keep a clear record of expired medicines safely removed from your cabinet.',
      guideTitle: 'Safe medicine disposal checklist',
      guideBody: 'Follow these three steps before discarding expired medicines.',
      guideSteps: [
        'Never flush medicines down the toilet or pour syrups into drains unless instructed.',
        'Use a pharmacy take-back program whenever available in your area.',
        'Remove personal labels from bottles and seal discarded tablets inside an unmarked bag.',
      ],
      emptyTitle: 'No disposed medicines recorded yet',
      emptySubtitle:
        'When a medicine expires, use “Mark disposed” from your inventory to move it here.',
      removeRecord: 'Delete record',
      disposedOn: 'Archived',
    },
    confirm: {
      deleteTitle: 'Delete medicine?',
      deleteBody: (name) => `This permanently removes "${name}" from your Firebase records.`,
      deleteBtn: 'Delete',
      disposeTitle: 'Mark as safely disposed?',
      disposeBody: (name) =>
        `"${name}" will move to your Disposed Log and no longer trigger expiry reminders.`,
      disposeBtn: 'Mark Disposed',
      cancel: 'Cancel',
    },
    toast: {
      added: 'Medicine added.',
      updated: 'Medicine updated.',
      deleted: 'Medicine deleted.',
      disposed: 'Moved to Disposed Log.',
      qtyUpdated: 'Quantity updated.',
      prefsSaved: 'Reminder settings saved.',
      samplesAdded: 'Sample medicines added.',
      verifyRequired: 'Please verify your email address before saving changes.',
    },
    categories: {
      tablet: 'Tablet',
      capsule: 'Capsule',
      syrup: 'Syrup',
      injection: 'Injection',
      ointment: 'Ointment',
      drops: 'Drops',
      inhaler: 'Inhaler',
      supplement: 'Supplement',
      other: 'Other',
    },
    units: {
      tablets: 'tablets',
      capsules: 'capsules',
      bottles: 'bottles',
      tubes: 'tubes',
      strips: 'strips',
      vials: 'vials',
      sachets: 'sachets',
      units: 'units',
    },
    monthsEmpty: 'No expirations in next 6 months',
    medicinesCount: (n) => (n === 1 ? '1 medicine' : `${n} medicines`),
    errorBoundary: {
      title: 'Something interrupted the view',
      subtitle: 'Your saved medicines remain safe. Reload to continue.',
      reload: 'Reload app',
    },
  },
  kn: {
    brandName: 'ಮೆಡ್‌ಗಾರ್ಡ್',
    brandTagline: 'ಔಷಧಿ ಅವಧಿ ರಕ್ಷಣೆ',
    nav: {
      dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      inventory: 'ಔಷಧಿಗಳು',
      reminders: 'ಜ್ಞಾಪನೆಗಳು',
      disposed: 'ವಿಲೇವಾರಿ ಪಟ್ಟಿ',
      signOut: 'ಲಾಗ್ ಔಟ್',
    },
    auth: {
      heroTitle: 'ಪ್ರತಿ ಔಷಧಿಯ ಅವಧಿ ಮುಗಿಯುವ ಮುನ್ನವೇ ಎಚ್ಚರಿಕೆ ಪಡೆಯಿರಿ.',
      heroSubtitle:
        'ಮನೆ ಅಥವಾ ಕ್ಲಿನಿಕ್ ಔಷಧಿಗಳನ್ನು ಬ್ಯಾಚ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ವ್ಯವಸ್ಥಿತವಾಗಿ ಇಡಿ, ಪ್ರಮಾಣವನ್ನು ಪರಿಶೀಲಿಸಿ, ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬ್ರೌಸರ್ ಜ್ಞಾಪನೆ ಪಡೆಯಿರಿ.',
      heroPoints: [
        'ಪ್ರತಿ ಬ್ಯಾಚ್‌ನ ತಕ್ಷಣದ ಅವಧಿ ಸ್ಥಿತಿ',
        'ವೆಬ್‌ಸೈಟ್ ತೆರೆದಿರುವಾಗ ಬ್ರೌಸರ್ ಎಚ್ಚರಿಕೆಗಳು',
        'ಫೈರ್‌ಬೇಸ್ ಮೂಲಕ ಸುರಕ್ಷಿತ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆ',
      ],
      signInTitle: 'ಮೆಡ್‌ಗಾರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ',
      registerTitle: 'ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ',
      signInSubtitle: 'ಯಾವುದೇ ಸಾಧನದಿಂದ ನಿಮ್ಮ ಔಷಧಿ ಪಟ್ಟಿಯನ್ನು ಪ್ರವೇಶಿಸಿ.',
      registerSubtitle: 'ಒಂದು ನಿಮಿಷದೊಳಗೆ ಔಷಧಿ ಅವಧಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿ.',
      fullName: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePlaceholder: 'ಉದಾ: ಡಾ. ಅನನ್ಯ ರಾವ್',
      email: 'ಇಮೇಲ್ ವಿಳಾಸ',
      emailPlaceholder: 'you@example.com',
      password: 'ಪಾಸ್‌ವರ್ಡ್',
      passwordPlaceholder: 'ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು',
      signInBtn: 'ಲಾಗಿನ್',
      registerBtn: 'ಖಾತೆ ರಚಿಸಿ',
      orDivider: 'ಅಥವಾ ಇದರಿಂದ ಮುಂದುವರಿಯಿರಿ',
      googleBtn: 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ',
      switchToRegister: 'ಮೆಡ್‌ಗಾರ್ಡ್‌ಗೆ ಹೊಸಬರೇ?',
      switchToRegisterAction: 'ಖಾತೆ ತೆರೆಯಿರಿ',
      switchToSignIn: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
      switchToSignInAction: 'ಲಾಗಿನ್ ಆಗಿ',
      signingIn: 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ…',
      creatingAccount: 'ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ…',
      providerDisabledNote:
        'ಈ ಫೈರ್‌ಬೇಸ್ ಪ್ರಾಜೆಕ್ಟ್‌ನಲ್ಲಿ ಇಮೇಲ್/ಪಾಸ್‌ವರ್ಡ್ ಲಾಗಿನ್ ಇನ್ನೂ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ ಅಥವಾ Firebase Console ನಲ್ಲಿ Email/Password ಸಕ್ರಿಯಗೊಳಿಸಿ.',
      weakPassword: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ.',
      invalidCredential: 'ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      emailInUse: 'ಈ ಇಮೇಲ್‌ನೊಂದಿಗೆ ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ. ಲಾಗಿನ್ ಆಗಲು ಪ್ರಯತ್ನಿಸಿ.',
      invalidEmail: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.',
      popupClosed: 'ಲಾಗಿನ್ ಪೂರ್ಣಗೊಳ್ಳುವ ಮುನ್ನ ವಿಂಡೋ ಮುಚ್ಚಲಾಗಿದೆ.',
      genericError: 'ಈಗ ಲಾಗಿನ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    verify: {
      title: 'ಔಷಧಿಗಳನ್ನು ಉಳಿಸಲು ಇಮೇಲ್ ದೃಢೀಕರಿಸಿ',
      body: 'Firebase ಸಂಖ್ಯೆ ಕೋಡ್ ಬದಲು ಕ್ಲಿಕ್ ಮಾಡಬಹುದಾದ ದೃಢೀಕರಣ ಲಿಂಕ್ ಅನ್ನು (noreply@gen-lang-client-0965513852.firebaseapp.com) ಕಳುಹಿಸುತ್ತದೆ. ಸ್ಪ್ಯಾಮ್/ಜಂಕ್ ಪರಿಶೀಲಿಸಿ, ಲಿಂಕ್ ತೆರೆದು ಕೆಳಗೆ ರಿಫ್ರೆಶ್ ಮಾಡಿ.',
      resend: 'ಲಿಂಕ್ ಮತ್ತೆ ಕಳುಹಿಸಿ',
      resent: 'ದೃಢೀಕರಣ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ. ಇನ್‌ಬಾಕ್ಸ್, ಸ್ಪ್ಯಾಮ್ ಅಥವಾ ಪ್ರಮೋಷನ್ಸ್ ಫೋಲ್ಡರ್ ಪರಿಶೀಲಿಸಿ.',
      refresh: 'ದೃಢೀಕರಿಸಿದ್ದೇನೆ',
      stillUnverified: 'ಇಮೇಲ್ ಇನ್ನೂ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟಿಲ್ಲ. ಇನ್‌ಬಾಕ್ಸ್, ಸ್ಪ್ಯಾಮ್ ಅಥವಾ ಪ್ರಮೋಷನ್ಸ್ ಫೋಲ್ಡರ್ ಪರಿಶೀಲಿಸಿ.',
      resendFailed: 'ದೃಢೀಕರಣ ಇಮೇಲ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ Google ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ.',
      tooManyRequests: 'ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು. ದಯವಿಟ್ಟು ಕೆಲವು ನಿಮಿಷ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      refreshFailed: 'ದೃಢೀಕರಣ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    topBar: {
      addMedicine: 'ಔಷಧಿ ಸೇರಿಸಿ',
      alertsTooltip: 'ಅವಧಿ ಜ್ಞಾಪನೆಗಳನ್ನು ನೋಡಿ',
      exportCsv: 'CSV ಡೌನ್‌ಲೋಡ್',
      openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
    },
    kpi: {
      total: 'ಒಟ್ಟು ಔಷಧಿಗಳು',
      totalSub: 'ಸಕ್ರಿಯ ದಾಖಲೆಗಳು',
      healthy: 'ಬಳಸಲು ಸುರಕ್ಷಿತ',
      healthySub: 'ಜ್ಞಾಪನೆ ಅವಧಿಗಿಂತ ಹೆಚ್ಚು',
      expiringSoon: 'ಶೀಘ್ರದಲ್ಲಿ ಮುಕ್ತಾಯ',
      expiringSoonSub: (days) => `ಮುಂದಿನ ${days} ದಿನಗಳಲ್ಲಿ`,
      expired: 'ಅವಧಿ ಮುಗಿದಿದೆ',
      expiredSub: 'ಬಳಸಬೇಡಿ',
      unitsLabel: 'ಘಟಕಗಳು',
    },
    dashboard: {
      forecastTitle: '6 ತಿಂಗಳ ಅವಧಿ ಮುನ್ನೋಟ',
      forecastSubtitle: 'ತಿಂಗಳ ಪ್ರಕಾರ ಅವಧಿ ಮುಗಿಯುವ ಔಷಧಿಗಳು',
      healthMixTitle: 'ಔಷಧಿ ಸುರಕ್ಷತಾ ವಿವರ',
      healthMixSubtitle: 'ಸ್ಥಿತಿಯ ಪ್ರಕಾರ ಸಕ್ರಿಯ ಔಷಧಿಗಳ ಹಂಚಿಕೆ',
      urgentTitle: 'ತಕ್ಷಣದ ಗಮನ ಅಗತ್ಯ',
      urgentSubtitle: 'ಅವಧಿ ಮುಗಿದ ಮತ್ತು ಶೀಘ್ರದಲ್ಲಿ ಮುಕ್ತಾಯವಾಗುವ ಔಷಧಿಗಳು',
      viewAll: 'ಎಲ್ಲಾ ಔಷಧಿಗಳನ್ನು ನೋಡಿ',
      noUrgent: 'ಎಲ್ಲಾ ಔಷಧಿಗಳು ಸುರಕ್ಷಿತ ಅವಧಿಯಲ್ಲಿವೆ',
      noUrgentSub: 'ಯಾವುದೇ ಔಷಧಿ ಅವಧಿ ಮೀರಿಲ್ಲ ಅಥವಾ ಜ್ಞಾಪನೆ ಗಡುವಿನೊಳಗಿಲ್ಲ.',
      emptyTitle: 'ನಿಮ್ಮ ಔಷಧಿ ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ',
      emptySubtitle:
        'ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ ಮತ್ತು ಅವಧಿ ದಿನಾಂಕದೊಂದಿಗೆ ನಿಮ್ಮ ಮೊದಲ ಔಷಧಿ ಸೇರಿಸಿ ಅಥವಾ ಮಾದರಿ ದಾಖಲೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ.',
      addFirstBtn: 'ಮೊದಲ ಔಷಧಿ ಸೇರಿಸಿ',
      addSampleBtn: 'ಮಾದರಿ ಔಷಧಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ',
      lowStockNotice: (count) =>
        `${count} ಔಷಧಿಗಳ ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಟ್ಟದಲ್ಲಿದೆ.`,
    },
    inventory: {
      title: 'ಔಷಧಿ ದಾಸ್ತಾನು',
      subtitle: 'ಹೆಸರು, ಮೂಲ ಔಷಧಿ, ತಯಾರಕರು ಅಥವಾ ಬ್ಯಾಚ್ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ.',
      searchPlaceholder: 'ಔಷಧಿ, ಬ್ಯಾಚ್ ಅಥವಾ ತಯಾರಕರನ್ನು ಹುಡುಕಿ…',
      filterAll: 'ಎಲ್ಲಾ',
      filterExpired: 'ಮುಕ್ತಾಯ',
      filterSoon: 'ಶೀಘ್ರ ಮುಕ್ತಾಯ',
      filterHealthy: 'ಸುರಕ್ಷಿತ',
      filterLowStock: 'ಕಡಿಮೆ ಸ್ಟಾಕ್',
      allCategories: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು',
      sortExpiryAsc: 'ಅವಧಿ: ಮೊದಲು ಮುಗಿಯುವುದು',
      sortExpiryDesc: 'ಅವಧಿ: ಕೊನೆಗೆ ಮುಗಿಯುವುದು',
      sortNameAsc: 'ಹೆಸರು: A ಇಂದ Z',
      sortQtyAsc: 'ಪ್ರಮಾಣ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು',
      colMedicine: 'ಔಷಧಿ',
      colCategory: 'ವಿಭಾಗ',
      colBatch: 'ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ',
      colQuantity: 'ಪ್ರಮಾಣ',
      colExpiry: 'ಅವಧಿ ದಿನಾಂಕ',
      colStatus: 'ಸ್ಥಿತಿ',
      colActions: 'ಕ್ರಿಯೆಗಳು',
      noMatches: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಔಷಧಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
      edit: 'ತಿದ್ದುಪಡಿ',
      dispose: 'ವಿಲೇವಾರಿ ಗುರುತು',
      delete: 'ಅಳಿಸಿ',
      lowStock: 'ಕಡಿಮೆ ಸ್ಟಾಕ್',
      expiresToday: 'ಇಂದು ಮುಕ್ತಾಯ',
      daysLeft: (days) => `${days} ದಿನ ಬಾಕಿ`,
      expiredDaysAgo: (days) => `${days} ದಿನಗಳ ಹಿಂದೆ ಮುಕ್ತಾಯ`,
      statusExpired: 'ಅವಧಿ ಮುಗಿದಿದೆ',
      statusSoon: 'ಶೀಘ್ರ ಮುಕ್ತಾಯ',
      statusHealthy: 'ಸುರಕ್ಷಿತ',
      statusDisposed: 'ವಿಲೇವಾರಿ',
      decrementQty: 'ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ',
      incrementQty: 'ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ',
      showingCount: (shown, total) => `${total} ರಲ್ಲಿ ${shown} ತೋರಿಸಲಾಗುತ್ತಿದೆ`,
    },
    modal: {
      addTitle: 'ಔಷಧಿ ಸೇರಿಸಿ',
      editTitle: 'ಔಷಧಿ ತಿದ್ದುಪಡಿ',
      nameLabel: 'ಔಷಧಿಯ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಪ್ಯಾರಸಿಟಮಾಲ್ 650mg',
      genericLabel: 'ಮೂಲ ಔಷಧಿ / ಘಟಕ',
      genericPlaceholder: 'ಉದಾ: ಅಸಿಟಾಮಿನೋಫೆನ್',
      categoryLabel: 'ವಿಭಾಗ',
      quantityLabel: 'ಪ್ರಮಾಣ',
      unitLabel: 'ಘಟಕ',
      batchLabel: 'ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ',
      batchPlaceholder: 'ಉದಾ: PCM-2026-B4',
      expiryLabel: 'ಅವಧಿ ದಿನಾಂಕ',
      lowStockLabel: 'ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆ',
      lowStockPlaceholder: 'ಉದಾ: 5',
      manufacturerLabel: 'ತಯಾರಕರು / ಫಾರ್ಮಸಿ',
      manufacturerPlaceholder: 'ಉದಾ: ಸಿಪ್ಲಾ',
      storageLabel: 'ಸಂಗ್ರಹಣೆ ಸೂಚನೆ',
      storagePlaceholder: 'ಉದಾ: ತಂಪಾದ, ಒಣ ಸ್ಥಳದಲ್ಲಿಡಿ',
      save: 'ಬದಲಾವಣೆ ಉಳಿಸಿ',
      add: 'ಔಷಧಿ ಸೇರಿಸಿ',
      saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ…',
      cancel: 'ರದ್ದುಮಾಡಿ',
      optional: 'ಐಚ್ಛಿಕ',
      validation: {
        name_invalid: 'ಮಾನ್ಯವಾದ ಔಷಧಿ ಹೆಸರು ನಮೂದಿಸಿ (1–120 ಅಕ್ಷರಗಳು).',
        generic_invalid: 'ಮೂಲ ಹೆಸರು 120 ಅಕ್ಷರಗಳ ಒಳಗಿರಬೇಕು.',
        category_invalid: 'ಮಾನ್ಯವಾದ ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ.',
        unit_invalid: 'ಮಾನ್ಯವಾದ ಘಟಕ ಆಯ್ಕೆಮಾಡಿ.',
        quantity_invalid: '0 ರಿಂದ 100,000 ನಡುವಿನ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.',
        batch_invalid: 'ಮಾನ್ಯವಾದ ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
        expiry_invalid: 'ಮಾನ್ಯವಾದ ಅವಧಿ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        storage_invalid: 'ಸಂಗ್ರಹಣೆ ಸೂಚನೆ 160 ಅಕ್ಷರಗಳ ಒಳಗಿರಬೇಕು.',
        manufacturer_invalid: 'ತಯಾರಕರ ಹೆಸರು 100 ಅಕ್ಷರಗಳ ಒಳಗಿರಬೇಕು.',
        threshold_invalid: 'ಮಟ್ಟ 0 ರಿಂದ 10,000 ನಡುವೆ ಇರಬೇಕು.',
      },
    },
    reminders: {
      title: 'ಅವಧಿ ಜ್ಞಾಪನೆಗಳು',
      subtitle: 'ನಿಮ್ಮ ಎಚ್ಚರಿಕೆ ದಿನಗಳನ್ನು ಹೊಂದಿಸಿ ಮತ್ತು ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.',
      browserTitle: 'ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳು',
      browserDesc:
        'ಈ ವೆಬ್‌ಸೈಟ್ ತೆರೆದಿರುವಾಗ ಔಷಧಿ ಅವಧಿ ಮುಗಿಯುವ ಅಥವಾ ಶೀಘ್ರದಲ್ಲಿ ಮುಕ್ತಾಯವಾಗುವ ತಕ್ಷಣದ ಎಚ್ಚರಿಕೆ ಪಡೆಯಿರಿ.',
      enableBtn: 'ಅಧಿಸೂಚನೆ ಸಕ್ರಿಯಗೊಳಿಸಿ',
      enabledBtn: 'ಅಧಿಸೂಚನೆಗಳು ಸಕ್ರಿಯವಾಗಿವೆ',
      deniedNote:
        'ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅಧಿಸೂಚನೆಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಲು ಅಡ್ರೆಸ್ ಬಾರ್‌ನ ಲಾಕ್ ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
      unsupportedNote: 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.',
      testBtn: 'ಪರೀಕ್ಷಾ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ',
      testSent: 'ಪರೀಕ್ಷಾ ಅಧಿಸೂಚನೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
      thresholdTitle: 'ಜ್ಞಾಪನೆ ಗಡುವು',
      thresholdDesc: 'ಈ ದಿನಗಳೊಳಗೆ ಅವಧಿ ಮುಗಿಯುವ ಔಷಧಿಗಳನ್ನು ಶೀಘ್ರ ಮುಕ್ತಾಯ ಎಂದು ಗುರುತಿಸಲಾಗುತ್ತದೆ.',
      daysOption: (days) => `${days} ದಿನಗಳು`,
      activeAlertsTitle: 'ಪ್ರಸ್ತುತ ಅವಧಿ ಎಚ್ಚರಿಕೆಗಳು',
      activeAlertsEmpty: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಅವಧಿ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ.',
      notifTitleExpired: (count) => `ಮೆಡ್‌ಗಾರ್ಡ್: ${count} ಅವಧಿ ಮುಗಿದ ಔಷಧಿ`,
      notifTitleSoon: (count) => `ಮೆಡ್‌ಗಾರ್ಡ್: ${count} ಔಷಧಿ ಶೀಘ್ರ ಮುಕ್ತಾಯ`,
      notifBody: (names, extra) =>
        extra > 0 ? `${names} ಮತ್ತು ಇನ್ನೂ ${extra} ಔಷಧಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.` : `${names} ಪರಿಶೀಲಿಸಿ.`,
      notifTestTitle: 'ಮೆಡ್‌ಗಾರ್ಡ್ ಅಧಿಸೂಚನೆ ಸಕ್ರಿಯ',
      notifTestBody: 'ಯಾವುದೇ ಔಷಧಿ ಅವಧಿ ಮುಗಿಯುತ್ತಿದ್ದಾಗ ಇಲ್ಲಿ ಎಚ್ಚರಿಕೆ ನೀಡಲಾಗುತ್ತದೆ.',
      openTabNote: 'ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಬ್ರೌಸರ್ ಎಚ್ಚರಿಕೆಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.',
    },
    disposed: {
      title: 'ವಿಲೇವಾರಿ ಔಷಧಿಗಳ ಪಟ್ಟಿ',
      subtitle: 'ಅವಧಿ ಮುಗಿದು ಸುರಕ್ಷಿತವಾಗಿ ತೆಗೆದುಹಾಕಿದ ಔಷಧಿಗಳ ದಾಖಲೆ.',
      guideTitle: 'ಸುರಕ್ಷಿತ ವಿಲೇವಾರಿ ಮಾರ್ಗಸೂಚಿ',
      guideBody: 'ಅವಧಿ ಮುಗಿದ ಔಷಧಿಗಳನ್ನು ಎಸೆಯುವ ಮೊದಲು ಈ ಮೂರು ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ.',
      guideSteps: [
        'ಔಷಧಿಗಳನ್ನು ಶೌಚಾಲಯ ಅಥವಾ ಚರಂಡಿಯಲ್ಲಿ ಹಾಕಬೇಡಿ.',
        'ಲಭ್ಯವಿದ್ದರೆ ಫಾರ್ಮಸಿ ಮರುಪಡೆಯುವಿಕೆ ಕೇಂದ್ರವನ್ನು ಬಳಸಿ.',
        'ವೈಯಕ್ತಿಕ ಲೇಬಲ್‌ಗಳನ್ನು ತೆಗೆದು ಮುಚ್ಚಿದ ಚೀಲದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಿ.',
      ],
      emptyTitle: 'ವಿಲೇವಾರಿ ದಾಖಲೆಗಳು ಇಲ್ಲ',
      emptySubtitle: 'ಔಷಧಿ ಅವಧಿ ಮುಗಿದಾಗ ಪಟ್ಟಿಯಿಂದ “ವಿಲೇವಾರಿ ಗುರುತು” ಆಯ್ಕೆಮಾಡಿ.',
      removeRecord: 'ದಾಖಲೆ ಅಳಿಸಿ',
      disposedOn: 'ಸಂಗ್ರಹಿತ',
    },
    confirm: {
      deleteTitle: 'ಔಷಧಿ ಅಳಿಸುವುದೇ?',
      deleteBody: (name) => `"${name}" ಶಾಶ್ವತವಾಗಿ ನಿಮ್ಮ ಫೈರ್‌ಬೇಸ್ ದಾಖಲೆಗಳಿಂದ ಅಳಿಸಲ್ಪಡುತ್ತದೆ.`,
      deleteBtn: 'ಅಳಿಸಿ',
      disposeTitle: 'ವಿಲೇವಾರಿ ಎಂದು ಗುರುತಿಸುವುದೇ?',
      disposeBody: (name) =>
        `"${name}" ವಿಲೇವಾರಿ ಪಟ್ಟಿಗೆ ಸ್ಥಳಾಂತರವಾಗುತ್ತದೆ ಮತ್ತು ಮತ್ತೆ ಜ್ಞಾಪನೆ ನೀಡುವುದಿಲ್ಲ.`,
      disposeBtn: 'ವಿಲೇವಾರಿ ಗುರುತು',
      cancel: 'ರದ್ದುಮಾಡಿ',
    },
    toast: {
      added: 'ಔಷಧಿ ಸೇರಿಸಲಾಗಿದೆ.',
      updated: 'ಔಷಧಿ ನವೀಕರಿಸಲಾಗಿದೆ.',
      deleted: 'ಔಷಧಿ ಅಳಿಸಲಾಗಿದೆ.',
      disposed: 'ವಿಲೇವಾರಿ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
      qtyUpdated: 'ಪ್ರಮಾಣ ನವೀಕರಿಸಲಾಗಿದೆ.',
      prefsSaved: 'ಜ್ಞಾಪನೆ ಸೆಟ್ಟಿಂಗ್ ಉಳಿಸಲಾಗಿದೆ.',
      samplesAdded: 'ಮಾದರಿ ಔಷಧಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
      verifyRequired: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ದೃಢೀಕರಿಸಿ.',
    },
    categories: {
      tablet: 'ಮಾತ್ರೆ',
      capsule: 'ಕ್ಯಾಪ್ಸೂಲ್',
      syrup: 'ಸಿರಪ್',
      injection: 'ಇಂಜೆಕ್ಷನ್',
      ointment: 'ಮುಲಾಮು',
      drops: 'ಹನಿಗಳು',
      inhaler: 'ಇನ್‌ಹೇಲರ್',
      supplement: 'ಪೋಷಕಾಂಶ',
      other: 'ಇತರೆ',
    },
    units: {
      tablets: 'ಮಾತ್ರೆಗಳು',
      capsules: 'ಕ್ಯಾಪ್ಸೂಲ್‌ಗಳು',
      bottles: 'ಬಾಟಲಿಗಳು',
      tubes: 'ಟ್ಯೂಬ್‌ಗಳು',
      strips: 'ಸ್ಟ್ರಿಪ್‌ಗಳು',
      vials: 'ವಯಲ್‌ಗಳು',
      sachets: 'ಸ್ಯಾಚೆಟ್‌ಗಳು',
      units: 'ಘಟಕಗಳು',
    },
    monthsEmpty: 'ಮುಂದಿನ 6 ತಿಂಗಳಲ್ಲಿ ಮುಕ್ತಾಯವಿಲ್ಲ',
    medicinesCount: (n) => `${n} ಔಷಧಿ`,
    errorBoundary: {
      title: 'ಪುಟವನ್ನು ತೋರಿಸುವಲ್ಲಿ ಅಡಚಣೆಯಾಯಿತು',
      subtitle: 'ನಿಮ್ಮ ಉಳಿಸಿದ ಔಷಧಿಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ. ಮುಂದುವರಿಯಲು ರಿಲೋಡ್ ಮಾಡಿ.',
      reload: 'ಮರುಲೋಡ್ ಮಾಡಿ',
    },
  },
};
