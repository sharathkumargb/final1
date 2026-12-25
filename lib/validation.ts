import type { MedicineCategory, MedicineFormValues, MedicineUnit, ReminderThresholdDays } from '../types';

// Exact constants and regexes synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VALIDATION_CONSTRAINTS = {
  ID_MAX_LENGTH: 128,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  DISPLAY_NAME_MIN: 1,
  DISPLAY_NAME_MAX: 100,
  EMAIL_MIN: 3,
  EMAIL_MAX: 254,
  NAME_MIN: 1,
  NAME_MAX: 120,
  GENERIC_NAME_MAX: 120,
  BATCH_MIN: 1,
  BATCH_MAX: 60,
  BATCH_PATTERN: /^[a-zA-Z0-9\-_\/. ]+$/,
  EXPIRY_DATE_LENGTH: 10,
  EXPIRY_DATE_PATTERN: /^\d{4}-\d{2}-\d{2}$/,
  STORAGE_NOTE_MAX: 160,
  MANUFACTURER_MAX: 100,
  QUANTITY_MIN: 0,
  QUANTITY_MAX: 100000,
  LOW_STOCK_MIN: 0,
  LOW_STOCK_MAX: 10000,
} as const;

export const ALLOWED_CATEGORIES: MedicineCategory[] = [
  'tablet',
  'capsule',
  'syrup',
  'injection',
  'ointment',
  'drops',
  'inhaler',
  'supplement',
  'other',
];

export const ALLOWED_UNITS: MedicineUnit[] = [
  'tablets',
  'capsules',
  'bottles',
  'tubes',
  'strips',
  'vials',
  'sachets',
  'units',
];

export const ALLOWED_REMINDER_DAYS: ReminderThresholdDays[] = [7, 14, 30, 60, 90];

export interface MedicineValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof MedicineFormValues, string>>;
}

export function isValidCalendarDate(dateStr: string): boolean {
  if (!VALIDATION_CONSTRAINTS.EXPIRY_DATE_PATTERN.test(dateStr)) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function validateMedicineForm(values: MedicineFormValues): MedicineValidationResult {
  const errors: Partial<Record<keyof MedicineFormValues, string>> = {};
  const name = values.name.trim();
  const genericName = values.genericName.trim();
  const batchNumber = values.batchNumber.trim();
  const expiryDate = values.expiryDate.trim();
  const storageNote = values.storageNote.trim();
  const manufacturer = values.manufacturer.trim();
  const quantityNum = Number(values.quantity);

  if (name.length < VALIDATION_CONSTRAINTS.NAME_MIN || name.length > VALIDATION_CONSTRAINTS.NAME_MAX) {
    errors.name = 'name_invalid';
  }

  if (genericName.length > VALIDATION_CONSTRAINTS.GENERIC_NAME_MAX) {
    errors.genericName = 'generic_invalid';
  }

  if (!ALLOWED_CATEGORIES.includes(values.category)) {
    errors.category = 'category_invalid';
  }

  if (!ALLOWED_UNITS.includes(values.unit)) {
    errors.unit = 'unit_invalid';
  }

  if (
    values.quantity.trim() === '' ||
    !Number.isFinite(quantityNum) ||
    quantityNum < VALIDATION_CONSTRAINTS.QUANTITY_MIN ||
    quantityNum > VALIDATION_CONSTRAINTS.QUANTITY_MAX
  ) {
    errors.quantity = 'quantity_invalid';
  }

  if (
    batchNumber.length < VALIDATION_CONSTRAINTS.BATCH_MIN ||
    batchNumber.length > VALIDATION_CONSTRAINTS.BATCH_MAX ||
    !VALIDATION_CONSTRAINTS.BATCH_PATTERN.test(batchNumber)
  ) {
    errors.batchNumber = 'batch_invalid';
  }

  if (
    expiryDate.length !== VALIDATION_CONSTRAINTS.EXPIRY_DATE_LENGTH ||
    !isValidCalendarDate(expiryDate)
  ) {
    errors.expiryDate = 'expiry_invalid';
  }

  if (storageNote.length > VALIDATION_CONSTRAINTS.STORAGE_NOTE_MAX) {
    errors.storageNote = 'storage_invalid';
  }

  if (manufacturer.length > VALIDATION_CONSTRAINTS.MANUFACTURER_MAX) {
    errors.manufacturer = 'manufacturer_invalid';
  }

  if (values.lowStockThreshold.trim() !== '') {
    const thresholdNum = Number(values.lowStockThreshold);
    if (
      !Number.isFinite(thresholdNum) ||
      thresholdNum < VALIDATION_CONSTRAINTS.LOW_STOCK_MIN ||
      thresholdNum > VALIDATION_CONSTRAINTS.LOW_STOCK_MAX
    ) {
      errors.lowStockThreshold = 'threshold_invalid';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateMedicineId(): string {
  const raw =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 20)
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  return `med_${raw}`;
}
