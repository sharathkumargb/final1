import type { ComputedMedicine, ExpiryState, Medicine } from '../types';

export function getStartOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function parseIsoDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function getDaysRemaining(expiryDate: string): number {
  const today = getStartOfToday().getTime();
  const target = parseIsoDate(expiryDate).getTime();
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((target - today) / msPerDay);
}

export function classifyExpiry(daysRemaining: number, thresholdDays: number): ExpiryState {
  if (daysRemaining < 0) return 'expired';
  if (daysRemaining <= thresholdDays) return 'expiring_soon';
  return 'healthy';
}

export function computeMedicine(medicine: Medicine, thresholdDays: number): ComputedMedicine {
  const daysRemaining = getDaysRemaining(medicine.expiryDate);
  const expiryState = classifyExpiry(daysRemaining, thresholdDays);
  const isLowStock =
    typeof medicine.lowStockThreshold === 'number' &&
    medicine.lowStockThreshold > 0 &&
    medicine.quantity <= medicine.lowStockThreshold;
  return {
    ...medicine,
    daysRemaining,
    expiryState,
    isLowStock,
  };
}

export function formatDateLocalized(dateStr: string, lang: 'en' | 'kn'): string {
  const date = parseIsoDate(dateStr);
  try {
    return new Intl.DateTimeFormat(lang === 'kn' ? 'kn-IN' : 'en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateStr;
  }
}

export interface ForecastBucket {
  key: string;
  label: string;
  expiredCount: number;
  soonCount: number;
  healthyCount: number;
  total: number;
}

export function buildSixMonthForecast(
  medicines: ComputedMedicine[],
  lang: 'en' | 'kn',
): ForecastBucket[] {
  const today = getStartOfToday();
  const buckets: ForecastBucket[] = [];

  for (let i = 0; i < 6; i++) {
    const start = new Date(today.getFullYear(), today.getMonth() + i, 1);
    const label = new Intl.DateTimeFormat(lang === 'kn' ? 'kn-IN' : 'en-IN', {
      month: 'short',
      year: '2-digit',
    }).format(start);

    const bucketYear = start.getFullYear();
    const bucketMonth = start.getMonth();

    let expiredCount = 0;
    let soonCount = 0;
    let healthyCount = 0;

    for (const med of medicines) {
      if (med.status !== 'active') continue;
      const d = parseIsoDate(med.expiryDate);
      if (d.getFullYear() === bucketYear && d.getMonth() === bucketMonth) {
        if (med.expiryState === 'expired') expiredCount++;
        else if (med.expiryState === 'expiring_soon') soonCount++;
        else healthyCount++;
      }
    }

    buckets.push({
      key: `${bucketYear}-${String(bucketMonth + 1).padStart(2, '0')}`,
      label,
      expiredCount,
      soonCount,
      healthyCount,
      total: expiredCount + soonCount + healthyCount,
    });
  }

  return buckets;
}

export function exportMedicinesCsv(medicines: ComputedMedicine[]): void {
  const headers = [
    'Name',
    'Generic Name',
    'Category',
    'Quantity',
    'Unit',
    'Batch Number',
    'Expiry Date',
    'Days Remaining',
    'Expiry State',
    'Manufacturer',
    'Storage Note',
    'Status',
  ];

  const escapeCsv = (val: unknown): string => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = medicines.map((m) =>
    [
      m.name,
      m.genericName ?? '',
      m.category,
      m.quantity,
      m.unit,
      m.batchNumber,
      m.expiryDate,
      m.daysRemaining,
      m.expiryState,
      m.manufacturer ?? '',
      m.storageNote ?? '',
      m.status,
    ]
      .map(escapeCsv)
      .join(','),
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `medguard-medicines-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
