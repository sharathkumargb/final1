import { useState } from 'react';
import { Archive, ShieldAlert, Trash2 } from 'lucide-react';
import type { ComputedMedicine, Language } from '../types';
import { formatDateLocalized } from '../lib/expiry';
import type { Translations } from '../lib/i18n';

interface DisposalLogViewProps {
  t: Translations;
  language: Language;
  disposedMedicines: ComputedMedicine[];
  onDelete: (medicine: ComputedMedicine) => void;
}

export function DisposalLogView({
  t,
  language,
  disposedMedicines,
  onDelete,
}: DisposalLogViewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[#0f2238]">{t.disposed.title}</h2>
        <p className="mt-1 text-sm text-[#4a6078]">{t.disposed.subtitle}</p>
      </div>

      {/* Safe Disposal Editorial Banner */}
      <div className="relative overflow-hidden rounded-xl border border-[#e0e8f0] bg-white">
        {!imageFailed ? (
          <img
            src="/src/assets/images/pharmacy_cabinet_banner_1798166816655.jpg"
            alt="Organized white and teal medicine containers on a minimalist shelf"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-right opacity-35 sm:opacity-65"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef5fc] via-[#f2f7fb] to-[#e6f4f3]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/35"
        />

        <div className="relative z-10 p-6 sm:p-8 max-w-2xl">
          <div className="flex items-center gap-2 text-[#0f766e]">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <h3 className="font-display text-base font-semibold text-[#0f2238]">
              {t.disposed.guideTitle}
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[#4a6078]">{t.disposed.guideBody}</p>
          <ol className="mt-4 space-y-2 text-sm text-[#1f364d]">
            {t.disposed.guideSteps.map((step, idx) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#0b5cab] mt-0.5 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Disposed Records */}
      <div className="rounded-xl border border-[#e0e8f0] bg-white overflow-hidden">
        {disposedMedicines.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Archive className="mx-auto h-9 w-9 text-[#8ea3b8]" />
            <h3 className="mt-3 text-sm font-semibold text-[#0f2238]">{t.disposed.emptyTitle}</h3>
            <p className="mt-1 text-xs text-[#647b93] max-w-sm mx-auto">
              {t.disposed.emptySubtitle}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#eef3f7]">
            {disposedMedicines.map((med) => (
              <li
                key={med.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 hover:bg-[#f7fafd] transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0f2238]">{med.name}</p>
                  <p className="mt-0.5 text-xs text-[#647b93]">
                    {t.categories[med.category]}
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono">{med.batchNumber}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono tabular-nums">
                      {formatDateLocalized(med.expiryDate, language)}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {med.quantity} {t.units[med.unit]}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-medium text-[#647b93]">
                    {t.inventory.statusDisposed}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDelete(med)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0e8f0] px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.disposed.removeRecord}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
