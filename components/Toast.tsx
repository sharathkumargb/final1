import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  tone?: 'success' | 'info' | 'warning';
  onClose: () => void;
}

export function Toast({ message, tone = 'success', onClose }: ToastProps) {
  const toneStyles =
    tone === 'warning'
      ? 'border-amber-200 bg-amber-50 text-amber-900'
      : tone === 'info'
        ? 'border-[#b9d7ef] bg-[#eef5fc] text-[#084480]'
        : 'border-teal-200 bg-teal-50 text-teal-900';

  const Icon = tone === 'success' ? CheckCircle2 : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-toast-enter fixed top-5 right-5 z-50 flex items-center gap-3 rounded-lg border px-4 py-3 text-sm font-medium shadow-sm ${toneStyles}`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss message"
        className="ml-1 rounded p-0.5 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
