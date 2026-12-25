import { useState } from 'react';
import type { ForecastBucket } from '../lib/expiry';
import type { Translations } from '../lib/i18n';

interface ExpiryForecastChartProps {
  t: Translations;
  buckets: ForecastBucket[];
  healthyCount: number;
  soonCount: number;
  expiredCount: number;
}

export function ExpiryForecastChart({
  t,
  buckets,
  healthyCount,
  soonCount,
  expiredCount,
}: ExpiryForecastChartProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const maxTotal = Math.max(1, ...buckets.map((b) => b.total));
  const totalActive = healthyCount + soonCount + expiredCount;
  const anyForecast = buckets.some((b) => b.total > 0);

  // SVG Donut ring geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const healthyLen = totalActive > 0 ? (healthyCount / totalActive) * circumference : 0;
  const soonLen = totalActive > 0 ? (soonCount / totalActive) * circumference : 0;
  const expiredLen = totalActive > 0 ? (expiredCount / totalActive) * circumference : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
      {/* 6-Month Forecast Stacked Bar Chart */}
      <div className="lg:col-span-2 rounded-xl border border-[#e0e8f0] bg-white p-6 flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0f2238]">
              {t.dashboard.forecastTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[#647b93]">{t.dashboard.forecastSubtitle}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#4a6078]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-red-500" aria-hidden="true" />
              {t.inventory.statusExpired}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" aria-hidden="true" />
              {t.inventory.statusSoon}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#0d9488]" aria-hidden="true" />
              {t.inventory.statusHealthy}
            </span>
          </div>
        </div>

        <div className="mt-6 flex-1 flex flex-col justify-end min-h-[200px]">
          {!anyForecast ? (
            <div className="flex h-[180px] items-center justify-center rounded-lg border border-dashed border-[#d6e2ed] bg-[#f8fbfd] px-4 text-center text-sm text-[#647b93]">
              {t.monthsEmpty}
            </div>
          ) : (
            <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-[188px] pt-6 border-b border-[#e0e8f0]">
              {buckets.map((bucket) => {
                const heightPct = (bucket.total / maxTotal) * 100;
                const isHovered = hoveredKey === bucket.key;
                return (
                  <div
                    key={bucket.key}
                    className="relative flex flex-col items-center justify-end h-full group"
                    onMouseEnter={() => setHoveredKey(bucket.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  >
                    {bucket.total > 0 && (
                      <span
                        className={`mb-1.5 font-mono text-xs tabular-nums transition-opacity ${
                          isHovered ? 'text-[#0b5cab] font-semibold' : 'text-[#647b93]'
                        }`}
                      >
                        {bucket.total}
                      </span>
                    )}
                    <div
                      className="w-full max-w-[44px] flex flex-col-reverse overflow-hidden rounded-t-md bg-[#eef4f9] transition-transform duration-150"
                      style={{ height: bucket.total > 0 ? `${Math.max(12, heightPct * 0.82)}%` : '4px' }}
                    >
                      {bucket.healthyCount > 0 && (
                        <div
                          className="w-full bg-[#0d9488]"
                          style={{ height: `${(bucket.healthyCount / bucket.total) * 100}%` }}
                        />
                      )}
                      {bucket.soonCount > 0 && (
                        <div
                          className="w-full bg-amber-500"
                          style={{ height: `${(bucket.soonCount / bucket.total) * 100}%` }}
                        />
                      )}
                      {bucket.expiredCount > 0 && (
                        <div
                          className="w-full bg-red-500"
                          style={{ height: `${(bucket.expiredCount / bucket.total) * 100}%` }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {anyForecast && (
            <div className="mt-2.5 grid grid-cols-6 gap-2 sm:gap-4 text-center">
              {buckets.map((bucket) => (
                <span key={bucket.key} className="text-xs text-[#647b93] truncate">
                  {bucket.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Safety Mix Donut Ring */}
      <div className="rounded-xl border border-[#e0e8f0] bg-white p-6 flex flex-col">
        <h2 className="font-display text-base font-semibold text-[#0f2238]">
          {t.dashboard.healthMixTitle}
        </h2>
        <p className="mt-0.5 text-xs text-[#647b93]">{t.dashboard.healthMixSubtitle}</p>

        <div className="mt-5 flex-1 flex flex-col items-center justify-center">
          <div className="relative h-36 w-36">
            <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#edf3f8"
                strokeWidth="16"
              />
              {totalActive > 0 && (
                <>
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#0d9488"
                    strokeWidth="16"
                    strokeDasharray={`${healthyLen} ${circumference}`}
                    strokeDashoffset={0}
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="16"
                    strokeDasharray={`${soonLen} ${circumference}`}
                    strokeDashoffset={-healthyLen}
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="16"
                    strokeDasharray={`${expiredLen} ${circumference}`}
                    strokeDashoffset={-(healthyLen + soonLen)}
                  />
                </>
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-bold text-[#0f2238] tabular-nums">
                {totalActive}
              </span>
              <span className="text-[11px] text-[#647b93]">{t.inventory.filterAll}</span>
            </div>
          </div>

          <div className="mt-6 w-full space-y-2.5 text-sm">
            {[
              { label: t.inventory.statusHealthy, count: healthyCount, color: 'bg-[#0d9488]' },
              { label: t.inventory.statusSoon, count: soonCount, color: 'bg-amber-600' },
              { label: t.inventory.statusExpired, count: expiredCount, color: 'bg-red-600' },
            ].map((row) => {
              const pct = totalActive > 0 ? Math.round((row.count / totalActive) * 100) : 0;
              return (
                <div key={row.label} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[#4a6078]">
                    <span className={`h-2.5 w-2.5 rounded-xs ${row.color}`} aria-hidden="true" />
                    {row.label}
                  </span>
                  <span className="font-mono text-xs text-[#0f2238] tabular-nums">
                    {row.count} <span className="text-[#647b93]">({pct}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
