import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import {
  describeMasteryProgress,
  getPage,
  LEVELS_INFO,
  LevelExamSummary,
} from '../data/curriculum';
import { ReadingHistoryEntry, UserProfile } from '../types/curriculum';
import {
  AnimatedCalligraphyTitle,
  BookmarkRibbonSVG,
  KhatamStarSVG,
} from './GeometricOrnament';

interface DashboardHomeProps {
  profile: UserProfile;
  history: ReadingHistoryEntry[];
  progressionMap: Record<1 | 2 | 3 | 4, LevelExamSummary>;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenLesson: (level: 1 | 2 | 3 | 4, page: number) => void;
  onNavigatePractice: () => void;
  onNavigateSubmissions: () => void;
  onOpenProfileModal: () => void;
}

export function DashboardHome({
  profile,
  history,
  progressionMap,
  isDarkMode,
  onToggleDarkMode,
  onOpenLesson,
  onNavigatePractice,
  onNavigateSubmissions,
  onOpenProfileModal,
}: DashboardHomeProps) {
  const mastery = describeMasteryProgress(profile);
  const bookmarkedPage = getPage(profile.bookmarkLevel, profile.bookmarkPage);
  const [coverErr, setCoverErr] = useState(false);
  const [lanternErr, setLanternErr] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Top Workspace Banner with Animated Calligraphy + Bookmark Status */}
      <section className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8 bg-arabesque flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <span>Assalamu’alaikum,</span>
                <strong className="text-slate-900 dark:text-white font-semibold">
                  {profile.name}
                </strong>
                <span aria-hidden="true">·</span>
                <span>{profile.gender}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{profile.age} tahun</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DDE6E0] dark:border-emerald-800/60 bg-slate-50 dark:bg-[#0B1310] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {isDarkMode ? 'Mode Terang' : 'Mode Malam'}
                </button>
                <button
                  type="button"
                  onClick={onOpenProfileModal}
                  className="px-3 py-1.5 rounded-lg border border-[#DDE6E0] dark:border-emerald-800/60 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Ubah Biodata
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 dark:border-emerald-800/40 mb-6">
              <div>
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                  Capaian Kemampuan Membaca Saat Ini
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {mastery.headline}
                </h1>
              </div>
              <AnimatedCalligraphyTitle size="md" />
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-3">
              {mastery.detail}
            </p>
            <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium">
              {mastery.nextMilestone}
            </p>
          </div>

          {/* Progress Bar + Action Buttons */}
          <div className="mt-6 pt-5 border-t border-[#DDE6E0] dark:border-emerald-900/50 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                <span>Progres Keseluruhan (4 Jilid)</span>
                <span className="tabular-nums font-semibold text-emerald-800 dark:text-emerald-300">
                  {profile.completedPages.length} / 160 Halaman ({mastery.overallPercent}%)
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-[#0B1310] overflow-hidden">
                <div
                  className="h-full bg-emerald-700 dark:bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${mastery.overallPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(profile.bookmarkLevel, profile.bookmarkPage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Lanjutkan Tanda Batas (Hal {profile.bookmarkPage})
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onNavigatePractice}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-slate-800 dark:text-slate-100 text-sm font-medium hover:bg-slate-50 dark:hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
              >
                Latihan Makhraj & Kuis
              </button>

              <button
                type="button"
                onClick={onNavigateSubmissions}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-slate-800 dark:text-slate-100 text-sm font-medium hover:bg-slate-50 dark:hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Setoran Guru
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Physical-style Bookmark Card */}
        <div className="lg:col-span-4 bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="relative h-44 bg-emerald-950">
            {!lanternErr ? (
              <img
                src="/src/assets/images/lantern_study_motif_1797429475257.jpg"
                alt="Lentera kuningan Islami dan pita pembatas halaman"
                referrerPolicy="no-referrer"
                onError={() => setLanternErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <KhatamStarSVG className="w-16 h-16 text-amber-400" />
              </div>
            )}
            <div className="absolute top-0 right-5 text-amber-500 drop-shadow">
              <BookmarkRibbonSVG className="w-8 h-11" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
              <p className="text-xs font-medium text-amber-300">Pita Pembatas Halaman</p>
              <p className="text-base font-bold text-white">
                Jilid {profile.bookmarkLevel} · Halaman {profile.bookmarkPage}
              </p>
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {bookmarkedPage.tierTitle}
              </p>
              <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {bookmarkedPage.title}
              </h2>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1310] border border-[#DDE6E0] dark:border-emerald-900/40 text-center">
                <p className="font-arabic text-2xl text-emerald-900 dark:text-emerald-300" lang="ar" dir="rtl">
                  {bookmarkedPage.rows[0]?.[0]?.arabic || ''}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#DDE6E0] dark:border-emerald-900/50 text-center">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0B1310]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Streak Belajar</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {profile.streakDays} Hari
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0B1310]">
                <p className="text-xs text-slate-500 dark:text-slate-400">Target Harian</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {profile.dailyGoalPages} Hal/hari
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Jilid Curriculum Cards */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Pilih Jilid Pembelajaran (1–4)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Setiap jilid memiliki 38 halaman materi intensif dan 2 halaman Ujian Naik Level di bagian akhir.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {LEVELS_INFO.map((lvl) => {
            const doneCount = mastery.levelCounts[lvl.level];
            const pct = Math.round((doneCount / lvl.totalPages) * 100);
            const isBookmarkedHere = profile.bookmarkLevel === lvl.level;
            const targetPage = isBookmarkedHere ? profile.bookmarkPage : 1;
            const examInfo = progressionMap[lvl.level];
            const prevExamInfo =
              lvl.level > 1
                ? progressionMap[(lvl.level - 1) as 1 | 2 | 3 | 4]
                : null;
            const blockedByPrevExam =
              prevExamInfo !== null &&
              !prevExamInfo.isNextLevelUnlocked &&
              (prevExamInfo.hasTeacherAssigned ||
                prevExamInfo.status === 'pending' ||
                prevExamInfo.status === 'failed');

            return (
              <div
                key={lvl.level}
                className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
                        <span>{lvl.name}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">40 Halaman</span>
                        {examInfo.status === 'passed' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                              Lulus Ujian Pengampu
                            </span>
                          </>
                        )}
                        {examInfo.status === 'pending' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 dark:text-amber-300 font-semibold">
                              Ujian Menunggu Pengampu
                            </span>
                          </>
                        )}
                        {examInfo.status === 'failed' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-red-700 dark:text-red-300 font-semibold">
                              Ulangi Ujian Naik Level
                            </span>
                          </>
                        )}
                        {isBookmarkedHere && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 dark:text-amber-300 font-semibold">
                              Posisi Tanda Batas
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {lvl.subtitle}
                      </h3>
                    </div>

                    <div className="relative w-14 h-12 rounded-lg overflow-hidden border border-[#DDE6E0] dark:border-emerald-900/60 shrink-0 bg-emerald-900">
                      {!coverErr ? (
                        <img
                          src="/src/assets/images/ornament_jilid_cover_1797429475172.jpg"
                          alt={`Sampul geometris ${lvl.name}`}
                          referrerPolicy="no-referrer"
                          onError={() => setCoverErr(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-sm">
                          {lvl.level}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {lvl.description}
                  </p>

                  {/* Sub-tier breakdown */}
                  <div className="space-y-1.5 mb-5 pt-3 border-t border-slate-100 dark:border-emerald-900/40">
                    {lvl.tiers.map((t) => (
                      <div
                        key={t.code}
                        className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 gap-2"
                      >
                        <span className="truncate">
                          <strong className="text-slate-800 dark:text-slate-100">{t.code}:</strong>{' '}
                          {t.title}
                        </span>
                        <span className="tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                          {t.pageRange}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5">
                    <span>Kemajuan {lvl.name}</span>
                    <span className="tabular-nums font-semibold">
                      {doneCount}/40 halaman ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-[#0B1310] overflow-hidden mb-4">
                    <div
                      className="h-full bg-emerald-700 dark:bg-emerald-500 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {blockedByPrevExam && (
                    <p className="mb-3 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 px-3 py-2 rounded-lg">
                      Selesaikan & lulus Ujian Naik Level Jilid {lvl.level - 1} bersama pengampu untuk masuk ke {lvl.name}.
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lvl.level, targetPage)}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {blockedByPrevExam
                        ? `Lihat Syarat ${lvl.name}`
                        : isBookmarkedHere
                          ? `Lanjutkan Hal ${targetPage}`
                          : doneCount > 0
                            ? `Buka ${lvl.name}`
                            : `Mulai ${lvl.name} (Hal 1)`}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {!blockedByPrevExam && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lvl.level, 39)}
                        className="py-2.5 px-3.5 rounded-lg border border-amber-600/50 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Ujian (Hal 39–40)
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Reading History */}
      <section className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Riwayat Bacaan & Latihan Terakhir
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Rekam jejak halaman yang telah dibaca, evaluasi suara AI, dan setoran ke guru.
            </p>
          </div>
          {mastery.levelCounts[1] >= 40 ||
          mastery.levelCounts[2] >= 40 ||
          mastery.levelCounts[3] >= 40 ||
          mastery.levelCounts[4] >= 40 ||
          progressionMap[1].status === 'passed' ||
          progressionMap[2].status === 'passed' ||
          progressionMap[3].status === 'passed' ||
          progressionMap[4].status === 'passed' ? (
            <button
              type="button"
              onClick={onNavigateSubmissions}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Award className="w-4 h-4" />
              Lihat Sertifikat Jilid
            </button>
          ) : null}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-500 dark:text-slate-400">
            Belum ada riwayat aktivitas tercatat. Mulailah membaca halaman pertama pada Jilid pilihan Anda.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-emerald-900/40">
            {history.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Jilid {item.level} · Halaman {item.page} — {item.tierTitle}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {item.note}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                  {item.score > 0 && (
                    <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                      Skor: {item.score}/100
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(item.createdAtMs).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
