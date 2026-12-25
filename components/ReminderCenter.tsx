import { AlertCircle, Bell, BellRing, CheckCircle2, Clock } from 'lucide-react';
import type { ComputedMedicine, Language, ReminderThresholdDays } from '../types';
import { ALLOWED_REMINDER_DAYS } from '../lib/validation';
import { formatDateLocalized } from '../lib/expiry';
import type { BrowserNotificationPermission } from '../lib/notifications';
import type { Translations } from '../lib/i18n';

interface ReminderCenterProps {
  t: Translations;
  language: Language;
  permission: BrowserNotificationPermission;
  notificationsEnabled: boolean;
  reminderDays: ReminderThresholdDays;
  alertMedicines: ComputedMedicine[];
  onEnableNotifications: () => void;
  onSendTestNotification: () => void;
  onChangeThreshold: (days: ReminderThresholdDays) => void;
  onEdit: (medicine: ComputedMedicine) => void;
  onDispose: (medicine: ComputedMedicine) => void;
}

export function ReminderCenter({
  t,
  language,
  permission,
  notificationsEnabled,
  reminderDays,
  alertMedicines,
  onEnableNotifications,
  onSendTestNotification,
  onChangeThreshold,
  onEdit,
  onDispose,
}: ReminderCenterProps) {
  const isActive = permission === 'granted' && notificationsEnabled;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[#0f2238]">{t.reminders.title}</h2>
        <p className="mt-1 text-sm text-[#4a6078]">{t.reminders.subtitle}</p>
      </div>

      {/* Browser Notifications & Threshold Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <div className="rounded-xl border border-[#e0e8f0] bg-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    isActive ? 'bg-teal-50 text-[#0d9488]' : 'bg-[#eaf3fc] text-[#0b5cab]'
                  }`}
                >
                  {isActive ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0f2238]">
                    {t.reminders.browserTitle}
                  </h3>
                  <p className="text-xs text-[#647b93]">{t.reminders.openTabNote}</p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4a6078]">{t.reminders.browserDesc}</p>

            {permission === 'denied' && (
              <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                {t.reminders.deniedNote}
              </p>
            )}
            {permission === 'unsupported' && (
              <p className="mt-3 rounded-lg border border-[#e0e8f0] bg-[#f4f7fa] px-3.5 py-2.5 text-xs text-[#4a6078]">
                {t.reminders.unsupportedNote}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {permission !== 'unsupported' && permission !== 'denied' && (
              <button
                type="button"
                onClick={onEnableNotifications}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-teal-50 text-[#0f766e] border border-teal-200 hover:bg-teal-100/70'
                    : 'bg-[#0b5cab] text-white hover:bg-[#084480]'
                }`}
              >
                {isActive ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    {t.reminders.enabledBtn}
                  </>
                ) : (
                  <>
                    <Bell className="h-4 w-4" />
                    {t.reminders.enableBtn}
                  </>
                )}
              </button>
            )}
            {isActive && (
              <button
                type="button"
                onClick={onSendTestNotification}
                className="rounded-lg border border-[#d6e2ed] bg-white px-4 py-2 text-sm font-medium text-[#334b63] hover:bg-[#f4f7fa] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.reminders.testBtn}
              </button>
            )}
          </div>
        </div>

        {/* Threshold Picker */}
        <div className="rounded-xl border border-[#e0e8f0] bg-white p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0f2238]">
              {t.reminders.thresholdTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4a6078]">{t.reminders.thresholdDesc}</p>

            <div className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-2">
              {ALLOWED_REMINDER_DAYS.map((days) => {
                const selected = days === reminderDays;
                return (
                  <button
                    key={days}
                    type="button"
                    onClick={() => onChangeThreshold(days)}
                    className={`rounded-lg border py-2.5 px-2 text-center text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'border-[#0d9488] bg-[#0d9488] text-white'
                        : 'border-[#d6e2ed] bg-white text-[#334b63] hover:bg-[#f4f7fa]'
                    }`}
                  >
                    {t.reminders.daysOption(days)}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 text-xs text-[#647b93]">
            {t.kpi.expiringSoon}:{' '}
            <span className="font-mono font-semibold text-[#0f2238] tabular-nums">
              {alertMedicines.filter((m) => m.expiryState === 'expiring_soon').length}
            </span>
            <span aria-hidden="true"> · </span>
            {t.kpi.expired}:{' '}
            <span className="font-mono font-semibold text-red-700 tabular-nums">
              {alertMedicines.filter((m) => m.expiryState === 'expired').length}
            </span>
          </p>
        </div>
      </div>

      {/* Active Alerts List */}
      <div className="rounded-xl border border-[#e0e8f0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e0e8f0] flex items-center justify-between">
          <h3 className="font-display text-base font-semibold text-[#0f2238]">
            {t.reminders.activeAlertsTitle}
          </h3>
          <span className="font-mono text-xs text-[#647b93] tabular-nums">
            {t.medicinesCount(alertMedicines.length)}
          </span>
        </div>

        {alertMedicines.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#0d9488]/80" />
            <p className="mt-3 text-sm font-medium text-[#0f2238]">{t.reminders.activeAlertsEmpty}</p>
            <p className="mt-1 text-xs text-[#647b93]">{t.dashboard.noUrgentSub}</p>
          </div>
        ) : (
          <ul className="divide-y divide-[#eef3f7]">
            {alertMedicines.map((med) => (
              <li
                key={med.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-4 hover:bg-[#f7fafd] transition-colors"
              >
                <div className="flex items-start gap-3">
                  {med.expiryState === 'expired' ? (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  ) : (
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#0f2238]">{med.name}</p>
                    <p className="mt-0.5 text-xs text-[#647b93]">
                      <span className="font-mono">{med.batchNumber}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">
                        {formatDateLocalized(med.expiryDate, language)}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span
                        className={
                          med.expiryState === 'expired'
                            ? 'font-medium text-red-700'
                            : 'font-medium text-amber-700'
                        }
                      >
                        {med.daysRemaining < 0
                          ? t.inventory.expiredDaysAgo(Math.abs(med.daysRemaining))
                          : med.daysRemaining === 0
                            ? t.inventory.expiresToday
                            : t.inventory.daysLeft(med.daysRemaining)}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onEdit(med)}
                    className="rounded-lg border border-[#d6e2ed] bg-white px-3 py-1.5 text-xs font-medium text-[#334b63] hover:bg-[#f4f7fa] cursor-pointer whitespace-nowrap"
                  >
                    {t.inventory.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDispose(med)}
                    className="rounded-lg bg-[#0d9488] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0f766e] cursor-pointer whitespace-nowrap"
                  >
                    {t.inventory.dispose}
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
