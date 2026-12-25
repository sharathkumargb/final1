import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCw } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../lib/i18n';

interface Props {
  children: ReactNode;
  language?: Language;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('MedGuard ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const t = TRANSLATIONS[this.props.language ?? 'en'].errorBoundary;
      let displayDetail = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage) as { error?: string; operationType?: string };
        if (parsed.error && parsed.operationType) {
          displayDetail = `${parsed.operationType}: ${parsed.error}`;
        }
      } catch {
        // Plain error text
      }

      return (
        <div className="min-h-screen bg-[#f4f7fa] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#e0e8f0] rounded-xl p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-[#0f2238]">{t.title}</h2>
            <p className="mt-2 text-sm text-[#4a6078]">{t.subtitle}</p>
            <p className="mt-4 rounded-lg bg-[#f4f7fa] px-3 py-2 font-mono text-xs text-[#4a6078] break-words">
              {displayDetail}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b5cab] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#084480] transition-colors cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
              {t.reload}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
