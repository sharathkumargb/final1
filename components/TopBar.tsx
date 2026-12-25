import { Download, Menu, Plus } from 'lucide-react';
import type { ActiveView, Language } from '../types';
import type { Translations } from '../lib/i18n';

interface TopBarProps {
  t: Translations;
  activeView: ActiveView;
  language: Language;
  showExport: boolean;
  onOpenMenu: () => void;
  onLanguageChange: (lang: Language) => void;
  onExportCsv: () => void;
  onAddMedicine: () => void;
}

export function TopBar({
  t,
  activeView,
  language,
  showExport,
  onOpenMenu,
  onLanguageChange,
  onExportCsv,
  onAddMedicine,
}: TopBarProps) {
  const viewTitle =
    activeView === 'dashboard'
      ? t.nav.dashboard
      : activeView === 'inventory'
        ? t.nav.inventory
        : activeView === 'reminders'
          ? t.nav.reminders
          : t.nav.disposed;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#e0e8f0] bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label={t.topBar.openMenu}
          className="lg:hidden rounded-lg p-2 text-[#4a6078] hover:bg-[#f4f7fa] hover:text-[#0f2238] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="truncate font-display text-lg sm:text-xl font-bold text-[#0f2238]">
          {viewTitle}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Language Switcher (English / Kannada) */}
        <div
          className="inline-flex items-center rounded-lg border border-[#e0e8f0] bg-[#f4f7fa] p-0.5"
          role="group"
          aria-label="Language switch"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              language === 'en'
                ? 'bg-white text-[#0b5cab] shadow-xs'
                : 'text-[#4a6078] hover:text-[#0f2238]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('kn')}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              language === 'kn'
                ? 'bg-white text-[#0b5cab] shadow-xs'
                : 'text-[#4a6078] hover:text-[#0f2238]'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>

        {showExport && (
          <button
            type="button"
            onClick={onExportCsv}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#d6e2ed] bg-white px-3 py-2 text-xs font-medium text-[#334b63] hover:bg-[#f4f7fa] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.topBar.exportCsv}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onAddMedicine}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b5cab] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#084480] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden xs:inline sm:inline">{t.topBar.addMedicine}</span>
        </button>
      </div>
    </header>
  );
}
