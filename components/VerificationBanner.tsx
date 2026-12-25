import { MailCheck, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { Translations } from '../lib/i18n';

interface VerificationBannerProps {
  t: Translations['verify'];
  onResend: () => Promise<void>;
  onRefresh: () => Promise<boolean>;
}

export function VerificationBanner({ t, onResend, onRefresh }: VerificationBannerProps) {
  const [statusNote, setStatusNote] = useState<string>('');
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleResend = async () => {
    setBusy(true);
    setStatusNote('');
    setIsError(false);
    try {
      await onResend();
      setStatusNote(t.resent);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      setIsError(true);
      setStatusNote(code === 'auth/too-many-requests' ? t.tooManyRequests : t.resendFailed);
    } finally {
      setBusy(false);
    }
  };

  const handleRefresh = async () => {
    setBusy(true);
    setStatusNote('');
    setIsError(false);
    try {
      const verified = await onRefresh();
      if (!verified) {
        setStatusNote(t.stillUnverified);
      }
    } catch {
      setIsError(true);
      setStatusNote(t.refreshFailed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mb-6 flex flex-col gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div>
          <p className="text-sm font-semibold text-amber-950">{t.title}</p>
          <p className="mt-0.5 text-sm text-amber-900/80">{t.body}</p>
          {statusNote && (
            <p className={`mt-1.5 text-xs font-medium ${isError ? 'text-red-700' : 'text-amber-950'}`}>
              {statusNote}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleResend}
          disabled={busy}
          className="rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-medium text-amber-900 hover:bg-amber-100/60 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          {t.resend}
        </button>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-amber-800 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
          {t.refresh}
        </button>
      </div>
    </div>
  );
}
