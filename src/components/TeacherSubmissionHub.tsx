import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Inbox,
  Printer,
  Send,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  describeMasteryProgress,
  LEVELS_INFO,
  LevelExamSummary,
} from '../data/curriculum';
import { TeacherSubmission, UserProfile } from '../types/curriculum';

interface TeacherSubmissionHubProps {
  profile: UserProfile;
  isSignedIn: boolean;
  userEmail: string | null;
  studentSubmissions: TeacherSubmission[];
  teacherInbox: TeacherSubmission[];
  progressionMap: Record<1 | 2 | 3 | 4, LevelExamSummary>;
  onRefresh: () => Promise<void>;
  onGoogleSignIn: () => Promise<void>;
  onSubmitTeacherReview: (
    submissionId: string,
    review: {
      status: 'reviewed' | 'needs_practice';
      examDecision: '' | 'passed' | 'failed';
      teacherGrade: 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Perlu Latihan';
      teacherFeedback: string;
    }
  ) => Promise<void>;
  onOpenLesson: (level: 1 | 2 | 3 | 4, page: number) => void;
}

export function TeacherSubmissionHub({
  profile,
  isSignedIn,
  userEmail,
  studentSubmissions,
  teacherInbox,
  progressionMap,
  onRefresh,
  onGoogleSignIn,
  onSubmitTeacherReview,
  onOpenLesson,
}: TeacherSubmissionHubProps) {
  const [activeTab, setActiveTab] = useState<'student' | 'teacher' | 'certificate'>('student');
  const [reviewDrafts, setReviewDrafts] = useState<
    Record<
      string,
      {
        status: 'reviewed' | 'needs_practice';
        examDecision: '' | 'passed' | 'failed';
        teacherGrade: 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Perlu Latihan';
        teacherFeedback: string;
      }
    >
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [certLevel, setCertLevel] = useState<1 | 2 | 3 | 4>(profile.bookmarkLevel);

  const mastery = describeMasteryProgress(profile);

  const handleSaveReview = async (sub: TeacherSubmission) => {
    const isExam = sub.submissionType === 'exam' || sub.page >= 39;
    const draft = reviewDrafts[sub.id] || {
      status: 'reviewed' as const,
      examDecision: isExam ? ('passed' as const) : ('' as const),
      teacherGrade: 'Jayyid Jiddan' as const,
      teacherFeedback: isExam
        ? 'Selamat, lulus ujian naik level dan dapat melanjutkan ke jilid berikutnya.'
        : 'Bacaan sudah baik dan lancar, terus istiqomah.',
    };
    setSavingId(sub.id);
    try {
      await onSubmitTeacherReview(sub.id, draft);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 no-print">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Setoran Online Guru & Sertifikat Jilid
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Pantau status setoran bacaan Anda, periksa setoran murid (Portal Pengampu), atau cetak sertifikat kelulusan Jilid.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1310] shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('student')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                activeTab === 'student'
                  ? 'bg-emerald-800 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Setoran Saya ({studentSubmissions.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('teacher')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                activeTab === 'teacher'
                  ? 'bg-emerald-800 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Portal Pengampu ({teacherInbox.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('certificate')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                activeTab === 'certificate'
                  ? 'bg-emerald-800 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Sertifikat Jilid
            </button>
          </div>
        </div>
      </div>

      {!isSignedIn && activeTab !== 'certificate' && (
        <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-8 text-center space-y-4">
          <Send className="w-8 h-8 text-emerald-700 dark:text-emerald-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Masuk dengan Google untuk Setoran Online Cloud
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            Setoran rekaman suara dan penilaian guru disimpan aman di Cloud Firestore. Masuk dengan akun Google Anda untuk mengirim atau memeriksa setoran.
          </p>
          <button
            type="button"
            onClick={onGoogleSignIn}
            className="px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold cursor-pointer"
          >
            Masuk dengan Google
          </button>
        </div>
      )}

      {isSignedIn && activeTab === 'student' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onRefresh}
              className="px-3.5 py-1.5 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-xs font-medium cursor-pointer"
            >
              Segarkan Daftar Setoran
            </button>
          </div>

          {studentSubmissions.length === 0 ? (
            <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Belum ada setoran yang dikirim. Buka menu <strong>Belajar Jilid</strong>, rekam bacaan Anda, lalu klik <strong>Serahkan ke Guru / Pengampu</strong>.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {studentSubmissions.map((sub) => {
                const isExam = sub.submissionType === 'exam' || sub.page >= 39;
                const examPassed =
                  isExam &&
                  (sub.examDecision === 'passed' ||
                    (sub.status === 'reviewed' && sub.examDecision !== 'failed'));
                const examFailed =
                  isExam &&
                  (sub.examDecision === 'failed' || sub.status === 'needs_practice');

                return (
                  <div
                    key={sub.id}
                    className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>Jilid {sub.level} · Halaman {sub.page}</span>
                          {isExam && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-amber-700 dark:text-amber-300">
                                Ujian Naik Level
                              </span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {new Date(sub.createdAtMs).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                          {sub.pageTitle}
                        </h3>
                      </div>

                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1 shrink-0 ${
                          examPassed || (!isExam && sub.status === 'reviewed')
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : examFailed || sub.status === 'needs_practice'
                              ? 'text-red-700 dark:text-red-300'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {examPassed ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Lulus Naik Level
                          </>
                        ) : examFailed ? (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            Tidak Lulus
                          </>
                        ) : sub.status === 'reviewed' ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Dinilai
                          </>
                        ) : sub.status === 'needs_practice' ? (
                          'Perlu Diulang'
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5" />
                            Menunggu Pengampu
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Kepada: <strong>{sub.teacherName}</strong> ({sub.teacherEmail})
                    </p>

                    {sub.audioDataUrl && (
                      <audio controls src={sub.audioDataUrl} className="w-full h-9" />
                    )}

                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#0B1310] p-3 rounded-lg">
                      {sub.aiSummary}
                    </p>

                    {(sub.teacherFeedback || sub.status !== 'pending') && (
                      <div
                        className={`p-3 rounded-lg border text-xs space-y-2 ${
                          examFailed || sub.status === 'needs_practice'
                            ? 'bg-red-50/70 dark:bg-red-950/30 border-red-300/60 dark:border-red-800/40'
                            : 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-800/20'
                        }`}
                      >
                        <p
                          className={`font-bold ${
                            examFailed || sub.status === 'needs_practice'
                              ? 'text-red-800 dark:text-red-300'
                              : 'text-emerald-900 dark:text-emerald-300'
                          }`}
                        >
                          Penilaian Pengampu: {sub.teacherGrade || 'Baik'}
                          {isExam && examPassed
                            ? sub.level < 4
                              ? ` — Dinyatakan LULUS ke Jilid ${sub.level + 1}`
                              : ' — Dinyatakan LULUS Khatam Jilid 4'
                            : isExam && examFailed
                              ? ' — Dinyatakan TIDAK LULUS (Ulangi Ujian)'
                              : ''}
                        </p>
                        {sub.teacherFeedback && (
                          <p className="text-slate-700 dark:text-slate-200">{sub.teacherFeedback}</p>
                        )}
                        {examPassed && sub.level < 4 && (
                          <button
                            type="button"
                            onClick={() => onOpenLesson((sub.level + 1) as 1 | 2 | 3 | 4, 1)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold cursor-pointer"
                          >
                            Masuk ke Jilid {sub.level + 1}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {examFailed && (
                          <button
                            type="button"
                            onClick={() => onOpenLesson(sub.level, 39)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold cursor-pointer"
                          >
                            Ulangi Ujian Jilid {sub.level} (Hal 39)
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {isSignedIn && activeTab === 'teacher' && (
        <div className="space-y-4">
          <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-900/10 dark:border-emerald-800/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-200">
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>
                Kotak Masuk Pengampu untuk email Google: <strong>{userEmail}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1310] border border-[#DDE6E0] dark:border-emerald-800 font-semibold cursor-pointer"
            >
              Muat Ulang Kotak Masuk
            </button>
          </div>

          {teacherInbox.length === 0 ? (
            <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-10 text-center space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <Inbox className="w-8 h-8 mx-auto text-slate-400" />
              <p>
                Belum ada setoran siswa yang ditujukan ke <strong>{userEmail}</strong>.
              </p>
              <p className="text-xs">
                Siswa cukup memasukkan email Google Anda saat mengirim setoran bacaan.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {teacherInbox.map((sub) => {
                const isExam = sub.submissionType === 'exam' || sub.page >= 39;
                const draft = reviewDrafts[sub.id] || {
                  status: sub.status === 'needs_practice' ? 'needs_practice' : 'reviewed',
                  examDecision: isExam
                    ? sub.examDecision ||
                      (sub.status === 'needs_practice' ? 'failed' : 'passed')
                    : '',
                  teacherGrade: sub.teacherGrade || 'Jayyid Jiddan',
                  teacherFeedback: sub.teacherFeedback || '',
                };

                return (
                  <div
                    key={sub.id}
                    className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                          {sub.studentName} · {sub.studentGender} · {sub.studentAge} thn
                          {isExam && ' · UJIAN NAIK LEVEL'}
                        </p>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          Jilid {sub.level} Hal {sub.page} — {sub.pageTitle}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                        AI: {sub.aiScore}/100
                      </span>
                    </div>

                    {sub.arabicSample && (
                      <p
                        lang="ar"
                        dir="rtl"
                        className="font-arabic text-xl text-center p-2.5 rounded-lg bg-slate-50 dark:bg-[#0B1310]"
                      >
                        {sub.arabicSample}
                      </p>
                    )}

                    {sub.audioDataUrl && (
                      <audio controls src={sub.audioDataUrl} className="w-full h-9" />
                    )}

                    {sub.studentNote && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Catatan siswa: {sub.studentNote}
                      </p>
                    )}

                    {sub.status === 'reviewed' ? (
                      <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-xs space-y-1">
                        <p className="font-bold text-emerald-900 dark:text-emerald-300">
                          Sudah Dinilai: {sub.teacherGrade}
                          {isExam && sub.examDecision === 'passed'
                            ? sub.level < 4
                              ? ` · LULUS Naik ke Jilid ${sub.level + 1}`
                              : ' · LULUS Khatam Jilid 4'
                            : ''}
                        </p>
                        <p className="text-slate-700 dark:text-slate-200">{sub.teacherFeedback}</p>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-slate-100 dark:border-emerald-900/40 space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <select
                            aria-label="Predikat Nilai"
                            value={draft.teacherGrade}
                            onChange={(e) =>
                              setReviewDrafts((prev) => ({
                                ...prev,
                                [sub.id]: {
                                  ...draft,
                                  teacherGrade: e.target.value as
                                    | 'Mumtaz'
                                    | 'Jayyid Jiddan'
                                    | 'Jayyid'
                                    | 'Perlu Latihan',
                                },
                              }))
                            }
                            className="px-2.5 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                          >
                            <option value="Mumtaz">Mumtaz (Istimewa)</option>
                            <option value="Jayyid Jiddan">Jayyid Jiddan (Sangat Baik)</option>
                            <option value="Jayyid">Jayyid (Baik)</option>
                            <option value="Perlu Latihan">Perlu Latihan</option>
                          </select>

                          {isExam ? (
                            <select
                              aria-label="Keputusan Ujian Naik Level"
                              value={draft.examDecision || 'passed'}
                              onChange={(e) => {
                                const dec = e.target.value as 'passed' | 'failed';
                                setReviewDrafts((prev) => ({
                                  ...prev,
                                  [sub.id]: {
                                    ...draft,
                                    examDecision: dec,
                                    status: dec === 'passed' ? 'reviewed' : 'needs_practice',
                                    teacherGrade:
                                      dec === 'failed'
                                        ? 'Perlu Latihan'
                                        : draft.teacherGrade === 'Perlu Latihan'
                                          ? 'Jayyid'
                                          : draft.teacherGrade,
                                  },
                                }));
                              }}
                              className="px-2.5 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-amber-400 dark:border-amber-700 text-xs font-semibold"
                            >
                              <option value="passed">
                                {sub.level < 4
                                  ? `LULUS — Masuk ke Jilid ${sub.level + 1}`
                                  : 'LULUS — Khatam Jilid 4'}
                              </option>
                              <option value="failed">TIDAK LULUS — Ulangi Ujian</option>
                            </select>
                          ) : (
                            <select
                              aria-label="Status Kelulusan"
                              value={draft.status}
                              onChange={(e) =>
                                setReviewDrafts((prev) => ({
                                  ...prev,
                                  [sub.id]: {
                                    ...draft,
                                    status: e.target.value as 'reviewed' | 'needs_practice',
                                    examDecision: '',
                                  },
                                }))
                              }
                              className="px-2.5 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                            >
                              <option value="reviewed">Lulus / Disetujui</option>
                              <option value="needs_practice">Ulangi Halaman Ini</option>
                            </select>
                          )}
                        </div>

                        <textarea
                          rows={2}
                          maxLength={1000}
                          placeholder={
                            isExam
                              ? 'Tulis catatan kelulusan ujian atau bagian tajwid yang perlu diperbaiki santri...'
                              : 'Tulis koreksi tajwid/makhraj atau motivasi untuk santri...'
                          }
                          value={draft.teacherFeedback}
                          onChange={(e) =>
                            setReviewDrafts((prev) => ({
                              ...prev,
                              [sub.id]: { ...draft, teacherFeedback: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                        />

                        <button
                          type="button"
                          disabled={savingId === sub.id}
                          onClick={() => handleSaveReview(sub)}
                          className="w-full py-2 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                        >
                          {savingId === sub.id
                            ? 'Menyimpan Penilaian...'
                            : isExam
                              ? 'Simpan Hasil Ujian Naik Level'
                              : 'Simpan Koreksi Guru'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'certificate' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1310]">
              {([1, 2, 3, 4] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCertLevel(lvl)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    certLevel === lvl
                      ? 'bg-emerald-800 text-white'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Syahadah Jilid {lvl} ({mastery.levelCounts[lvl]}/40)
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF
            </button>
          </div>

          <div className="bg-white dark:bg-[#131F1B] border-4 border-double border-emerald-800 dark:border-emerald-500 rounded-2xl p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-6">
            <div className="flex flex-col items-center gap-2">
              <img
                src="/assets/aistudio/hayyanaqra_065f8303.jpeg"
                alt="Logo Hayya Naqra'"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl object-cover border border-[#DDE6E0] dark:border-emerald-800/60"
              />
              <p className="font-arabic text-3xl text-emerald-900 dark:text-emerald-300" lang="ar" dir="rtl">
                شَهَادَةُ الْإِتْمَامِ — حَيَّا نَقْرَأْ
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Syahadah Penyelesaian {LEVELS_INFO[certLevel - 1].name}
              </h2>
            </div>

            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>Diberikan kepada:</p>
              <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-300">
                {profile.name}
              </p>
              <p className="text-xs">
                {profile.gender} · Usia {profile.age} Tahun
              </p>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 max-w-xl mx-auto leading-relaxed">
              Telah menyelesaikan pembelajaran{' '}
              <strong>
                {LEVELS_INFO[certLevel - 1].name} ({LEVELS_INFO[certLevel - 1].subtitle})
              </strong>{' '}
              dengan capaian{' '}
              <strong className="tabular-nums">
                {mastery.levelCounts[certLevel]} dari 40 halaman
              </strong>
              {progressionMap[certLevel].status === 'passed' &&
                ` dan dinyatakan LULUS Ujian Naik Level oleh Pengampu (${progressionMap[certLevel].latestSubmission?.teacherName || 'Pengampu'})`}
              .
              {mastery.levelCounts[certLevel] < 40 &&
                progressionMap[certLevel].status !== 'passed' &&
                ' (Pratinjau progres — tuntaskan 40 halaman & Ujian Naik Level untuk kelulusan penuh Jilid ini.)'}
            </p>

            <div className="pt-6 border-t border-slate-200 dark:border-emerald-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Kurikulum Terstruktur Hayya Naqra’</span>
              </div>
              <span>Rumah Aplikasi Arief · www.apphome.web.id</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
