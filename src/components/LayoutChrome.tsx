import React from 'react';
import { Menu, X } from 'lucide-react';

export type AppSection = 'home' | 'learn' | 'practice' | 'submissions' | 'guide';

interface TopBarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isSignedIn: boolean;
  userName?: string;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'learn', label: 'Belajar Jilid' },
  { id: 'practice', label: 'Latihan & Kuis' },
  { id: 'submissions', label: 'Setoran Guru' },
  { id: 'guide', label: 'Panduan' },
];

export function TopBar({
  activeSection,
  onNavigate,
  isSignedIn,
  userName,
  onPrimaryAction,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNav = (id: AppSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0F1A16]/95 backdrop-blur border-b border-[#DDE6E0] dark:border-emerald-900/50 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark + Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-emerald-900 dark:text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer text-left"
        >
          <img
            src="/assets/aistudio/hayyanaqra_065f8303.jpeg"
            alt="Logo Hayya Naqra'"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-cover border border-[#DDE6E0] dark:border-emerald-800/60 shrink-0"
          />
          <span>Hayya Naqra’</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  active
                    ? 'text-emerald-900 dark:text-emerald-300 border-emerald-700 dark:border-emerald-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-emerald-800 dark:hover:text-emerald-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[160px] truncate"
          >
            {isSignedIn ? userName || 'Profil Cloud' : 'Masuk Google'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-emerald-950"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DDE6E0] dark:border-emerald-900/50 bg-white dark:bg-[#0F1A16] px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="border-t border-[#DDE6E0] dark:border-emerald-900/50 bg-white dark:bg-[#0F1A16] mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <img
            src="/assets/aistudio/hayyanaqra_065f8303.jpeg"
            alt="Logo Hayya Naqra'"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg object-cover border border-[#DDE6E0] dark:border-emerald-800/60 shrink-0"
          />
          <span className="font-semibold text-emerald-900 dark:text-emerald-300">
            Hayya Naqra’
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-emerald-800" aria-hidden="true">
            ·
          </span>
          <span>
            Dikembangkan oleh{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Rumah Aplikasi Arief
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
          <a
            href="https://www.apphome.web.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-800 dark:text-emerald-300 hover:underline font-medium"
          >
            www.apphome.web.id
          </a>
          <span className="text-slate-300 dark:text-emerald-800" aria-hidden="true">
            ·
          </span>
          <a
            href="https://wa.me/6285286451074"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-800 dark:text-emerald-300 hover:underline font-medium tabular-nums"
          >
            WhatsApp: 085286451074
          </a>
        </div>
      </div>
    </footer>
  );
}
