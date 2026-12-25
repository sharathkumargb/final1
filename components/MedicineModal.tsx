import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Medicine, MedicineFormValues } from '../types';
import {
  ALLOWED_CATEGORIES,
  ALLOWED_UNITS,
  VALIDATION_CONSTRAINTS,
  validateMedicineForm,
} from '../lib/validation';
import type { Translations } from '../lib/i18n';

interface MedicineModalProps {
  open: boolean;
  t: Translations;
  editingMedicine: Medicine | null;
  busy: boolean;
  onClose: () => void;
  onSubmit: (values: MedicineFormValues) => Promise<void>;
}

const DEFAULT_VALUES: MedicineFormValues = {
  name: '',
  genericName: '',
  category: 'tablet',
  quantity: '10',
  unit: 'tablets',
  batchNumber: '',
  expiryDate: '',
  storageNote: '',
  manufacturer: '',
  lowStockThreshold: '',
};

export function MedicineModal({
  open,
  t,
  editingMedicine,
  busy,
  onClose,
  onSubmit,
}: MedicineModalProps) {
  const [values, setValues] = useState<MedicineFormValues>(DEFAULT_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof MedicineFormValues, string>>>({});

  useEffect(() => {
    if (!open) return;
    if (editingMedicine) {
      setValues({
        name: editingMedicine.name,
        genericName: editingMedicine.genericName ?? '',
        category: editingMedicine.category,
        quantity: String(editingMedicine.quantity),
        unit: editingMedicine.unit,
        batchNumber: editingMedicine.batchNumber,
        expiryDate: editingMedicine.expiryDate,
        storageNote: editingMedicine.storageNote ?? '',
        manufacturer: editingMedicine.manufacturer ?? '',
        lowStockThreshold:
          typeof editingMedicine.lowStockThreshold === 'number'
            ? String(editingMedicine.lowStockThreshold)
            : '',
      });
    } else {
      setValues(DEFAULT_VALUES);
    }
    setErrors({});
  }, [open, editingMedicine]);

  if (!open) return null;

  const setField = <K extends keyof MedicineFormValues>(key: K, value: MedicineFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = validateMedicineForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    await onSubmit(values);
  };

  const getErrorText = (key: keyof MedicineFormValues): string | null => {
    const errCode = errors[key];
    if (!errCode) return null;
    return t.modal.validation[errCode as keyof Translations['modal']['validation']] ?? errCode;
  };

  const inputClass = (hasErr: boolean) =>
    `w-full rounded-lg border px-3.5 py-2 text-sm text-[#0f2238] placeholder:text-[#8ea3b8] focus:outline-none focus:ring-2 ${
      hasErr
        ? 'border-red-300 bg-red-50/40 focus:border-red-500 focus:ring-red-500/15'
        : 'border-[#d6e2ed] bg-white focus:border-[#0b5cab] focus:ring-[#0b5cab]/15'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f2238]/35 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="medicine-modal-title"
    >
      <div className="animate-modal-enter w-full max-w-xl max-h-[90vh] flex flex-col rounded-xl border border-[#e0e8f0] bg-white overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e0e8f0]">
          <h2 id="medicine-modal-title" className="font-display text-lg font-bold text-[#0f2238]">
            {editingMedicine ? t.modal.editTitle : t.modal.addTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label={t.modal.cancel}
            className="rounded-lg p-1.5 text-[#647b93] hover:bg-[#f2f7fb] hover:text-[#0f2238] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {/* Medicine Name */}
          <div>
            <label htmlFor="med-name" className="block text-sm font-medium text-[#1f364d] mb-1.5">
              {t.modal.nameLabel} <span className="text-red-500">*</span>
            </label>
            <input
              id="med-name"
              type="text"
              maxLength={VALIDATION_CONSTRAINTS.NAME_MAX}
              value={values.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder={t.modal.namePlaceholder}
              className={inputClass(Boolean(errors.name))}
            />
            {getErrorText('name') && (
              <p className="mt-1 text-xs text-red-600">{getErrorText('name')}</p>
            )}
          </div>

          {/* Batch & Expiry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-batch" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.modal.batchLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="med-batch"
                type="text"
                maxLength={VALIDATION_CONSTRAINTS.BATCH_MAX}
                value={values.batchNumber}
                onChange={(e) => setField('batchNumber', e.target.value)}
                placeholder={t.modal.batchPlaceholder}
                className={`${inputClass(Boolean(errors.batchNumber))} font-mono`}
              />
              {getErrorText('batchNumber') && (
                <p className="mt-1 text-xs text-red-600">{getErrorText('batchNumber')}</p>
              )}
            </div>

            <div>
              <label htmlFor="med-expiry" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.modal.expiryLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="med-expiry"
                type="date"
                value={values.expiryDate}
                onChange={(e) => setField('expiryDate', e.target.value)}
                className={`${inputClass(Boolean(errors.expiryDate))} font-mono`}
              />
              {getErrorText('expiryDate') && (
                <p className="mt-1 text-xs text-red-600">{getErrorText('expiryDate')}</p>
              )}
            </div>
          </div>

          {/* Quantity, Unit & Category */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="med-qty" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.modal.quantityLabel} <span className="text-red-500">*</span>
              </label>
              <input
                id="med-qty"
                type="number"
                min={0}
                max={VALIDATION_CONSTRAINTS.QUANTITY_MAX}
                step="1"
                value={values.quantity}
                onChange={(e) => setField('quantity', e.target.value)}
                className={`${inputClass(Boolean(errors.quantity))} font-mono tabular-nums`}
              />
              {getErrorText('quantity') && (
                <p className="mt-1 text-xs text-red-600">{getErrorText('quantity')}</p>
              )}
            </div>

            <div>
              <label htmlFor="med-unit" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.modal.unitLabel}
              </label>
              <select
                id="med-unit"
                value={values.unit}
                onChange={(e) => setField('unit', e.target.value as MedicineFormValues['unit'])}
                className={inputClass(Boolean(errors.unit))}
              >
                {ALLOWED_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {t.units[unit]}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="med-category" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                {t.modal.categoryLabel}
              </label>
              <select
                id="med-category"
                value={values.category}
                onChange={(e) =>
                  setField('category', e.target.value as MedicineFormValues['category'])
                }
                className={inputClass(Boolean(errors.category))}
              >
                {ALLOWED_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-[#eef3f7]">
            <p className="text-xs font-medium text-[#647b93] mb-3">{t.modal.optional}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="med-generic" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                  {t.modal.genericLabel}
                </label>
                <input
                  id="med-generic"
                  type="text"
                  maxLength={VALIDATION_CONSTRAINTS.GENERIC_NAME_MAX}
                  value={values.genericName}
                  onChange={(e) => setField('genericName', e.target.value)}
                  placeholder={t.modal.genericPlaceholder}
                  className={inputClass(Boolean(errors.genericName))}
                />
              </div>

              <div>
                <label htmlFor="med-mfg" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                  {t.modal.manufacturerLabel}
                </label>
                <input
                  id="med-mfg"
                  type="text"
                  maxLength={VALIDATION_CONSTRAINTS.MANUFACTURER_MAX}
                  value={values.manufacturer}
                  onChange={(e) => setField('manufacturer', e.target.value)}
                  placeholder={t.modal.manufacturerPlaceholder}
                  className={inputClass(Boolean(errors.manufacturer))}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="med-lowstock" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                  {t.modal.lowStockLabel}
                </label>
                <input
                  id="med-lowstock"
                  type="number"
                  min={0}
                  max={VALIDATION_CONSTRAINTS.LOW_STOCK_MAX}
                  step="1"
                  value={values.lowStockThreshold}
                  onChange={(e) => setField('lowStockThreshold', e.target.value)}
                  placeholder={t.modal.lowStockPlaceholder}
                  className={`${inputClass(Boolean(errors.lowStockThreshold))} font-mono tabular-nums`}
                />
                {getErrorText('lowStockThreshold') && (
                  <p className="mt-1 text-xs text-red-600">{getErrorText('lowStockThreshold')}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="med-storage" className="block text-sm font-medium text-[#1f364d] mb-1.5">
                  {t.modal.storageLabel}
                </label>
                <input
                  id="med-storage"
                  type="text"
                  maxLength={VALIDATION_CONSTRAINTS.STORAGE_NOTE_MAX}
                  value={values.storageNote}
                  onChange={(e) => setField('storageNote', e.target.value)}
                  placeholder={t.modal.storagePlaceholder}
                  className={inputClass(Boolean(errors.storageNote))}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#e0e8f0]">
            <button
              type="button"
              onClick={onClose}
              disabled={busy}
              className="rounded-lg border border-[#d6e2ed] px-4 py-2 text-sm font-medium text-[#334b63] hover:bg-[#f4f7fa] transition-colors cursor-pointer"
            >
              {t.modal.cancel}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-[#0b5cab] px-5 py-2 text-sm font-medium text-white hover:bg-[#084480] transition-colors cursor-pointer disabled:opacity-60"
            >
              {busy ? t.modal.saving : editingMedicine ? t.modal.save : t.modal.add}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
