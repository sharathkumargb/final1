import type { StatusFilter } from '../types';
import type { Translations } from '../lib/i18n';

interface KpiStripProps {
  t: Translations;
  total: number;
  totalUnits: number;
  healthy: number;
  expiringSoon: number;
  expired: number;
  reminderDays: number;
  onSelectFilter: (filter: StatusFilter) => void;
}

export function KpiStrip({
  t,
  total,
  totalUnits,
  healthy,
  expiringSoon,
  expired,
  reminderDays,
  onSelectFilter,
}: KpiStripProps) {
  const cards: {
    key: StatusFilter;
    label: string;
    value: number;
    sub: string;
    valueColor: string;
    hoverBorder: string;
  }[] = [
    {
      key: 'all',
      label: t.kpi.total,
      value: total,
      sub: `${totalUnits.toLocaleString()} ${t.kpi.unitsLabel}`,
      valueColor: 'text-[#0b5cab]',
      hoverBorder: 'hover:border-[#0b5cab]/40',
    },
    {
      key: 'healthy',
      label: t.kpi.healthy,
      value: healthy,
      sub: t.kpi.healthySub,
      valueColor: 'text-[#0d9488]',
      hoverBorder: 'hover:border-[#0d9488]/40',
    },
    {
      key: 'expiring_soon',
      label: t.kpi.expiringSoon,
      value: expiringSoon,
      sub: t.kpi.expiringSoonSub(reminderDays),
      valueColor: 'text-amber-600',
      hoverBorder: 'hover:border-amber-400/60',
    },
    {
      key: 'expired',
      label: t.kpi.expired,
      value: expired,
      sub: t.kpi.expiredSub,
      valueColor: 'text-red-600',
      hoverBorder: 'hover:border-red-400/60',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <button
          key={card.key}
          type="button"
          onClick={() => onSelectFilter(card.key)}
          className={`text-left rounded-xl border border-[#e0e8f0] bg-white p-5 transition-colors cursor-pointer ${card.hoverBorder}`}
        >
          <p className="text-xs font-medium text-[#4a6078]">{card.label}</p>
          <p
            className={`mt-2.5 font-display text-3xl font-bold tracking-tight tabular-nums ${card.valueColor}`}
          >
            {card.value}
          </p>
          <p className="mt-1.5 text-xs text-[#647b93] truncate">{card.sub}</p>
        </button>
      ))}
    </div>
  );
}
