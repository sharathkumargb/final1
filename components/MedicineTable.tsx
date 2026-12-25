import {
  AlertCircle,
  Archive,
  CheckCircle2,
  Clock,
  Minus,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type { ComputedMedicine, Language } from '../types';
import { formatDateLocalized } from '../lib/expiry';
import type { Translations } from '../lib/i18n';

interface MedicineTableProps {
  t: Translations;
  language: Language;
  medicines: ComputedMedicine[];
  compact?: boolean;
  onEdit: (medicine: ComputedMedicine) => void;
  onAdjustQty: (medicine: ComputedMedicine, delta: number) => void;
  onDispose: (medicine: ComputedMedicine) => void;
  onDelete: (medicine: ComputedMedicine) => void;
}

export function MedicineTable({
  t,
  language,
  medicines,
  compact = false,
  onEdit,
  onAdjustQty,
  onDispose,
  onDelete,
}: MedicineTableProps) {
  const renderStatus = (med: ComputedMedicine) => {
    if (med.expiryState === 'expired') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 whitespace-nowrap">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{t.inventory.statusExpired}</span>
        </span>
      );
    }
    if (med.expiryState === 'expiring_soon') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>{t.inventory.statusSoon}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f766e] whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{t.inventory.statusHealthy}</span>
      </span>
    );
  };

  const renderDaysText = (med: ComputedMedicine) => {
    if (med.daysRemaining < 0) {
      return t.inventory.expiredDaysAgo(Math.abs(med.daysRemaining));
    }
    if (med.daysRemaining === 0) {
      return t.inventory.expiresToday;
    }
    return t.inventory.daysLeft(med.daysRemaining);
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e0e8f0] text-xs font-medium text-[#647b93]">
              <th className="py-3 pl-5 pr-4">{t.inventory.colMedicine}</th>
              {!compact && <th className="py-3 px-4">{t.inventory.colCategory}</th>}
              <th className="py-3 px-4">{t.inventory.colBatch}</th>
              <th className="py-3 px-4 text-right">{t.inventory.colQuantity}</th>
              <th className="py-3 px-4">{t.inventory.colExpiry}</th>
              <th className="py-3 px-4">{t.inventory.colStatus}</th>
              <th className="py-3 pl-4 pr-5 text-right">{t.inventory.colActions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef3f7]">
            {medicines.map((med) => (
              <tr
                key={med.id}
                className="group hover:bg-[#f7fafd] transition-colors"
              >
                <td className="py-3.5 pl-5 pr-4">
                  <div className="font-medium text-sm text-[#0f2238]">{med.name}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[#647b93]">
                    {med.genericName && <span>{med.genericName}</span>}
                    {med.genericName && med.manufacturer && <span aria-hidden="true">·</span>}
                    {med.manufacturer && <span>{med.manufacturer}</span>}
                    {!med.genericName && !med.manufacturer && med.storageNote && (
                      <span className="truncate max-w-[220px]">{med.storageNote}</span>
                    )}
                    {med.isLowStock && (
                      <>
                        {(med.genericName || med.manufacturer || med.storageNote) && (
                          <span aria-hidden="true">·</span>
                        )}
                        <span className="font-medium text-amber-700">{t.inventory.lowStock}</span>
                      </>
                    )}
                  </div>
                </td>
                {!compact && (
                  <td className="py-3.5 px-4 text-sm text-[#4a6078] whitespace-nowrap">
                    {t.categories[med.category]}
                  </td>
                )}
                <td className="py-3.5 px-4 font-mono text-xs text-[#334b63] whitespace-nowrap">
                  {med.batchNumber}
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAdjustQty(med, -1)}
                      disabled={med.quantity <= 0}
                      aria-label={t.inventory.decrementQty}
                      className="rounded p-1 text-[#647b93] hover:bg-[#e8f0f7] hover:text-[#0f2238] disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[2.5rem] text-center font-mono text-sm font-medium text-[#0f2238] tabular-nums">
                      {med.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjustQty(med, 1)}
                      aria-label={t.inventory.incrementQty}
                      className="rounded p-1 text-[#647b93] hover:bg-[#e8f0f7] hover:text-[#0f2238] cursor-pointer transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-xs text-[#647b93] ml-0.5">{t.units[med.unit]}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-mono text-xs font-medium text-[#0f2238] tabular-nums">
                    {formatDateLocalized(med.expiryDate, language)}
                  </div>
                  <div
                    className={`mt-0.5 text-xs tabular-nums ${
                      med.expiryState === 'expired'
                        ? 'text-red-700'
                        : med.expiryState === 'expiring_soon'
                          ? 'text-amber-700'
                          : 'text-[#647b93]'
                    }`}
                  >
                    {renderDaysText(med)}
                  </div>
                </td>
                <td className="py-3.5 px-4">{renderStatus(med)}</td>
                <td className="py-3.5 pl-4 pr-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(med)}
                      title={t.inventory.edit}
                      aria-label={`${t.inventory.edit} ${med.name}`}
                      className="rounded-lg p-2 text-[#4a6078] hover:bg-[#eaf3fc] hover:text-[#0b5cab] transition-colors cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDispose(med)}
                      title={t.inventory.dispose}
                      aria-label={`${t.inventory.dispose} ${med.name}`}
                      className="rounded-lg p-2 text-[#4a6078] hover:bg-teal-50 hover:text-[#0f766e] transition-colors cursor-pointer"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(med)}
                      title={t.inventory.delete}
                      aria-label={`${t.inventory.delete} ${med.name}`}
                      className="rounded-lg p-2 text-[#4a6078] hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-[#eef3f7]">
        {medicines.map((med) => (
          <div key={med.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-[#0f2238] truncate">{med.name}</p>
                <p className="mt-0.5 text-xs text-[#647b93]">
                  {t.categories[med.category]}
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono">{med.batchNumber}</span>
                </p>
              </div>
              {renderStatus(med)}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-mono font-medium text-[#0f2238] tabular-nums">
                  {formatDateLocalized(med.expiryDate, language)}
                </span>
                <span className="ml-2 text-[#647b93] tabular-nums">{renderDaysText(med)}</span>
              </div>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onAdjustQty(med, -1)}
                  disabled={med.quantity <= 0}
                  aria-label={t.inventory.decrementQty}
                  className="rounded-md border border-[#e0e8f0] p-1 text-[#4a6078] disabled:opacity-30 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 font-mono text-xs font-semibold text-[#0f2238] tabular-nums">
                  {med.quantity} {t.units[med.unit]}
                </span>
                <button
                  type="button"
                  onClick={() => onAdjustQty(med, 1)}
                  aria-label={t.inventory.incrementQty}
                  className="rounded-md border border-[#e0e8f0] p-1 text-[#4a6078] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {med.isLowStock && (
              <p className="mt-2 text-xs font-medium text-amber-700">{t.inventory.lowStock}</p>
            )}

            <div className="mt-3 flex items-center gap-2 pt-2.5 border-t border-[#f0f4f8]">
              <button
                type="button"
                onClick={() => onEdit(med)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#e0e8f0] py-2 text-xs font-medium text-[#334b63] hover:bg-[#f4f7fa] cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                {t.inventory.edit}
              </button>
              <button
                type="button"
                onClick={() => onDispose(med)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#e0e8f0] py-2 text-xs font-medium text-[#0f766e] hover:bg-teal-50 cursor-pointer"
              >
                <Archive className="h-3.5 w-3.5" />
                {t.inventory.dispose}
              </button>
              <button
                type="button"
                onClick={() => onDelete(med)}
                aria-label={`${t.inventory.delete} ${med.name}`}
                className="rounded-lg border border-[#e0e8f0] p-2 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
