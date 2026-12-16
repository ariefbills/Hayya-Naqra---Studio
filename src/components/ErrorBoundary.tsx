import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi kendala tak terduga pada aplikasi.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      let friendly = this.state.message;
      if (friendly.includes('Missing or insufficient permissions')) {
        friendly =
          'Akses data Cloud ditolak oleh aturan keamanan. Pastikan Anda telah masuk dengan akun Google yang terverifikasi.';
      }
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAF8] dark:bg-[#0B1310] p-6">
          <div className="max-w-md w-full bg-white dark:bg-[#131F1B] border border-slate-200 dark:border-emerald-900/50 rounded-2xl p-8 text-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">
              Terjadi Gangguan Sistem
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              {friendly}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-emerald-800 text-white text-sm font-medium hover:bg-emerald-900 transition-colors"
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
