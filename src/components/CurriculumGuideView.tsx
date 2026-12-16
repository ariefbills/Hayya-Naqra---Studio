import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { LEVELS_INFO } from '../data/curriculum';

interface CurriculumGuideViewProps {
  onOpenLevel: (level: 1 | 2 | 3 | 4) => void;
}

export function CurriculumGuideView({ onOpenLevel }: CurriculumGuideViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Panduan & Petunjuk Pelaksanaan Hayya Naqra’
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Kurikulum Hayya Naqra’ disusun secara sistematis dalam 4 Jilid (masing-masing 38 halaman materi intensif + 2 halaman Ujian Naik Level = 160 halaman terstruktur) dari pengenalan huruf hijaiyah paling dasar hingga mahir membaca Al-Qur’an secara tartil.
        </p>
      </div>

      <div className="space-y-6">
        {LEVELS_INFO.map((lvl) => (
          <section
            key={lvl.level}
            className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-emerald-900/40">
              <div>
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                  {lvl.name} · 40 Halaman (38 Materi + 2 Ujian Naik Level)
                </p>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {lvl.subtitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenLevel(lvl.level)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer shrink-0 whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Buka {lvl.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
                  Petunjuk Pelaksanaan
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {lvl.guidelines.map((g, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-lg">
                  <strong>Target Akhir {lvl.name}:</strong> {lvl.targetFluency}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
                  Tingkatan Materi ({lvl.name})
                </h3>
                <div className="space-y-2.5">
                  {lvl.tiers.map((tier) => (
                    <div
                      key={tier.code}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1310] border border-slate-200 dark:border-emerald-900/40 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                        <span>
                          {tier.code} — {tier.title}
                        </span>
                        <span className="tabular-nums text-emerald-800 dark:text-emerald-300">
                          {tier.pageRange}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">{tier.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
