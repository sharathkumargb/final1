import type { Timestamp } from 'firebase/firestore';

export type Language = 'en' | 'kn';

export type MedicineCategory =
  | 'tablet'
  | 'capsule'
  | 'syrup'
  | 'injection'
  | 'ointment'
  | 'drops'
  | 'inhaler'
  | 'supplement'
  | 'other';

export type MedicineUnit =
  | 'tablets'
  | 'capsules'
  | 'bottles'
  | 'tubes'
  | 'strips'
  | 'vials'
  | 'sachets'
  | 'units';

export type MedicineStatus = 'active' | 'disposed';

export type ExpiryState = 'expired' | 'expiring_soon' | 'healthy';

export type ReminderThresholdDays = 7 | 14 | 30 | 60 | 90;

export type ActiveView = 'dashboard' | 'inventory' | 'reminders' | 'disposed';

export type StatusFilter = 'all' | 'expired' | 'expiring_soon' | 'healthy' | 'low_stock';

export type SortKey = 'expiry_asc' | 'expiry_desc' | 'name_asc' | 'qty_asc';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  language: Language;
  reminderDays: ReminderThresholdDays;
  notificationsEnabled: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Medicine {
  id: string;
  ownerId: string;
  name: string;
  genericName?: string;
  category: MedicineCategory;
  quantity: number;
  unit: MedicineUnit;
  batchNumber: string;
  expiryDate: string; // YYYY-MM-DD
  storageNote?: string;
  manufacturer?: string;
  lowStockThreshold?: number;
  status: MedicineStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface MedicineFormValues {
  name: string;
  genericName: string;
  category: MedicineCategory;
  quantity: string;
  unit: MedicineUnit;
  batchNumber: string;
  expiryDate: string;
  storageNote: string;
  manufacturer: string;
  lowStockThreshold: string;
}

export interface ComputedMedicine extends Medicine {
  daysRemaining: number;
  expiryState: ExpiryState;
  isLowStock: boolean;
}
