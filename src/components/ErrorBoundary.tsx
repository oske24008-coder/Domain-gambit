import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BOARD_LAYOUT_STORAGE_KEY } from '../game/abilitiesEngine';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Beklenmeyen bir çalışma hatası oluştu.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught render error:', error, info);
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' });
  };

  private handleResetAndReload = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(BOARD_LAYOUT_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.location.reload();
    } else {
      this.setState({ hasError: false, message: '' });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#090c14] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-amber-400/35 bg-[#121726] p-6 shadow-2xl space-y-4">
            <div className="space-y-1">
              <h1 className="text-xl font-bold text-amber-300">Oyun Güvenli Moda Alındı</h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Beklenmeyen bir hata algılandı. Kayıtlı tahta düzeni uyumsuzsa varsayılan düzene dönerek hemen devam edebilirsiniz.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0b0f19] px-3 py-2 text-xs text-rose-300 break-words">
              {this.state.message}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors"
              >
                Tekrar Dene
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="flex-1 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Varsayılan Tahtaya Dön
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
