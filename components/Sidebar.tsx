import {
  Archive,
  Bell,
  LayoutDashboard,
  LogOut,
  Pill,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ActiveView } from '../types';
import type { Translations } from '../lib/i18n';

interface SidebarProps {
  t: Translations;
  activeView: ActiveView;
  alertCount: number;
  userName: string;
  userEmail: string;
  mobileOpen: boolean;
  onSelectView: (view: ActiveView) => void;
  onCloseMobile: () => void;
  onSignOut: () => void;
}

export function Sidebar({
  t,
  activeView,
  alertCount,
  userName,
  userEmail,
  mobileOpen,
  onSelectView,
  onCloseMobile,
  onSignOut,
}: SidebarProps) {
  const navItems: { id: ActiveView; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'inventory', label: t.nav.inventory, icon: Pill },
    { id: 'reminders', label: t.nav.reminders, icon: Bell, count: alertCount },
    { id: 'disposed', label: t.nav.disposed, icon: Archive },
  ];

  const initials = userName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'M';

  const content = (
    <div className="flex h-full flex-col bg-white border-r border-[#e0e8f0]">
      {/* Brand Row */}
      <div className="flex h-16 items-center justify-between px-5 border-b border-[#e0e8f0]">
        <button
          type="button"
          onClick={() => {
            onSelectView('dashboard');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-[#0f2238] cursor-pointer whitespace-nowrap"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b5cab] text-white shrink-0">
            <ShieldCheck className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">{t.brandName}</span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden rounded-lg p-1.5 text-[#647b93] hover:bg-[#f2f7fb] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectView(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#eaf3fc] text-[#0b5cab]'
                  : 'text-[#4a6078] hover:bg-[#f4f7fa] hover:text-[#0f2238]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#0b5cab]' : 'text-[#647b93]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.count === 'number' && item.count > 0 && (
                <span className="font-mono text-xs font-semibold tabular-nums text-[#0f766e]">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Account Footer */}
      <div className="border-t border-[#e0e8f0] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6f4f3] text-xs font-semibold text-[#0f766e]">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#0f2238]">{userName}</p>
            <p className="truncate text-xs text-[#647b93]">{userEmail}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#e0e8f0] px-3 py-2 text-xs font-medium text-[#4a6078] hover:bg-[#f4f7fa] hover:text-[#0f2238] transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{t.nav.signOut}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-[248px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {content}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0f2238]/35 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[268px] max-w-[82vw] h-full">{content}</div>
        </div>
      )}
    </>
  );
}
