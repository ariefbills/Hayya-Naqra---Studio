import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  Lock,
  Mic,
  Play,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import {
  getPage,
  getPagesByLevel,
  LEVELS_INFO,
  LevelExamSummary,
} from '../data/curriculum';
import { RecitationEvaluation, UserProfile } from '../types/curriculum';
import { BookmarkRibbonSVG } from './GeometricOrnament';

interface IqraLessonWorkspaceProps {
  profile: UserProfile;
  level: 1 | 2 | 3 | 4;
  pageNumber: number;
  progressionMap: Record<1 | 2 | 3 | 4, LevelExamSummary>;
  isSignedIn: boolean;
  onSelectPage: (level: 1 | 2 | 3 | 4, pageNumber: number) => void;
  onSetBookmark: (level: 1 | 2 | 3 | 4, pageNumber: number) => Promise<void>;
  onMarkCompleted: (
    level: 1 | 2 | 3 | 4,
    pageNumber: number,
    score?: number,
    note?: string
  ) => Promise<void>;
  onSubmitToTeacher: (payload: {
    teacherEmail: string;
    teacherName: string;
    level: 1 | 2 | 3 | 4;
    page: number;
    pageTitle: string;
    submissionType: 'regular' | 'exam';
    arabicSample: string;
    studentNote: string;
    aiScore: number;
    aiSummary: string;
    audioDataUrl: string;
  }) => Promise<void>;
  onRequestGoogleSignIn: () => Promise<void>;
}

export function IqraLessonWorkspace({
  profile,
  level,
  pageNumber,
  progressionMap,
  isSignedIn,
  onSelectPage,
  onSetBookmark,
  onMarkCompleted,
  onSubmitToTeacher,
  onRequestGoogleSignIn,
}: IqraLessonWorkspaceProps) {
  const levelInfo = LEVELS_INFO[level - 1];
  const levelPages = getPagesByLevel(level);
  const currentPage = getPage(level, pageNumber);

  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showLatin, setShowLatin] = useState(true);
  const [arabicScale, setArabicScale] = useState<'sm' | 'md' | 'lg'>('md');

  // Audio playback state & in-memory cache
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState('');

  // Recording & AI correction state
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string>('');
  const [recordedBase64, setRecordedBase64] = useState<string>('');
  const [recordedMimeType, setRecordedMimeType] = useState<string>('audio/webm');
  const [recordedDataUrl, setRecordedDataUrl] = useState<string>('');
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<RecitationEvaluation | null>(null);
  const [evalError, setEvalError] = useState('');

  // Teacher submission inline panel
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [teacherNameInput, setTeacherNameInput] = useState(profile.teacherName || '');
  const [teacherEmailInput, setTeacherEmailInput] = useState(profile.teacherEmail || '');
  const [studentNote, setStudentNote] = useState('');
  const [submittingTeacher, setSubmittingTeacher] = useState(false);
  const [submitStatusMsg, setSubmitStatusMsg] = useState('');

  const pageKey = `${level}-${pageNumber}`;
  const isBookmarkedHere =
    profile.bookmarkLevel === level && profile.bookmarkPage === pageNumber;
  const isCompletedHere = profile.completedPages.includes(pageKey);
  const currentExamSummary = progressionMap[level];
  const prevExamSummary =
    level > 1 ? progressionMap[(level - 1) as 1 | 2 | 3 | 4] : null;
  const isLevelLockedByPrevExam =
    prevExamSummary !== null &&
    !prevExamSummary.isNextLevelUnlocked &&
    (prevExamSummary.hasTeacherAssigned ||
      prevExamSummary.status === 'pending' ||
      prevExamSummary.status === 'failed');

  // Reset per-page recording/evaluation state when switching pages
  useEffect(() => {
    setEvalResult(null);
    setEvalError('');
    setTtsError('');
    setSubmitStatusMsg('');
    setRecordedAudioUrl('');
    setRecordedBase64('');
    setRecordedDataUrl('');
    setRecordSeconds(0);
  }, [level, pageNumber]);

  const stopAnyPlayingAudio = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }
    setPlayingKey(null);
  };

  const playArabicAudio = async (key: string, arabicText: string) => {
    setTtsError('');
    if (playingKey === key) {
      stopAnyPlayingAudio();
      return;
    }
    stopAnyPlayingAudio();
    setPlayingKey(key);

    try {
      const cacheKey = `${level}:${arabicText}`;
      let dataUrl = audioCacheRef.current.get(cacheKey);
      if (!dataUrl) {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ arabicText, level }),
        });
        const json = (await resp.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };
        if (!resp.ok || !json.audioBase64) {
          throw new Error(json.error || 'Gagal memuat suara pelafalan.');
        }
        dataUrl = `data:${json.mimeType || 'audio/wav'};base64,${json.audioBase64}`;
        audioCacheRef.current.set(cacheKey, dataUrl);
      }

      const audio = new Audio(dataUrl);
      activeAudioRef.current = audio;
      audio.onended = () => {
        setPlayingKey(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingKey(null);
        setTtsError('Perangkat gagal memutar berkas audio.');
      };
      await audio.play();
    } catch (err) {
      setPlayingKey(null);
      setTtsError(
        err instanceof Error
          ? err.message
          : 'Tidak dapat memutar audio pelafalan saat ini.'
      );
    }
  };

  const startRecording = async () => {
    setEvalError('');
    setEvalResult(null);
    setSubmitStatusMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : 'audio/mp4';

      const recorder = new MediaRecorder(stream, {
        mimeType: preferredMime,
        audioBitsPerSecond: 24000,
      });

      recordedChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const baseMime = preferredMime.split(';')[0] || 'audio/webm';
        const blob = new Blob(recordedChunksRef.current, { type: baseMime });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        setRecordedMimeType(baseMime);

        const reader = new FileReader();
        reader.onloadend = () => {
          const resultStr = String(reader.result || '');
          setRecordedDataUrl(resultStr);
          const commaIdx = resultStr.indexOf(',');
          if (commaIdx !== -1) {
            setRecordedBase64(resultStr.slice(commaIdx + 1));
          }
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);

      timerRef.current = window.setInterval(() => {
        setRecordSeconds((prev) => {
          if (prev >= 29) {
            stopRecording();
            return 30;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      setEvalError(
        'Izin mikrofon diperlukan untuk merekam bacaan Anda. Silakan izinkan akses mikrofon di browser.'
      );
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleEvaluateRecitation = async () => {
    if (!recordedBase64) {
      setEvalError('Silakan rekam suara bacaan Anda terlebih dahulu.');
      return;
    }
    setEvaluating(true);
    setEvalError('');
    try {
      const targetLatin = currentPage.rows
        .slice(0, 2)
        .map((r) => r.map((t) => t.latin).join(' | '))
        .join(' / ');

      const resp = await fetch('/api/evaluate-recitation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: recordedBase64,
          mimeType: recordedMimeType,
          targetArabic: currentPage.recitationSample,
          targetLatin,
          level,
          pageNumber,
          pageTitle: currentPage.title,
        }),
      });

      const json = (await resp.json()) as RecitationEvaluation & { error?: string };
      if (!resp.ok) {
        throw new Error(json.error || 'Gagal mengevaluasi bacaan.');
      }
      setEvalResult(json);
      if (json.isCorrect) {
        await onMarkCompleted(
          level,
          pageNumber,
          json.accuracyScore,
          `Koreksi AI: Skor ${json.accuracyScore}/100 — ${json.makhrajFeedback}`
        );
      }
    } catch (err) {
      setEvalError(
        err instanceof Error ? err.message : 'Gagal menghubungi layanan koreksi suara.'
      );
    } finally {
      setEvaluating(false);
    }
  };

  const handleSendToTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatusMsg('');
    if (!isSignedIn) {
      setSubmitStatusMsg('Silakan masuk dengan Google terlebih dahulu agar setoran tersimpan ke Cloud Guru.');
      return;
    }
    const cleanEmail = teacherEmailInput.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setSubmitStatusMsg('Mohon masukkan email Google Guru/Pengampu yang valid.');
      return;
    }
    setSubmittingTeacher(true);
    try {
      await onSubmitToTeacher({
        teacherEmail: cleanEmail,
        teacherName: teacherNameInput.trim() || 'Ustadz/Ustadzah',
        level,
        page: pageNumber,
        pageTitle: currentPage.title,
        submissionType: currentPage.isExamPage ? 'exam' : 'regular',
        arabicSample: currentPage.recitationSample,
        studentNote: studentNote.trim(),
        aiScore: evalResult?.accuracyScore || 0,
        aiSummary: evalResult
          ? `Skor AI ${evalResult.accuracyScore}/100. Makhraj: ${evalResult.makhrajFeedback}`
          : currentPage.isExamPage
            ? 'Setoran Ujian Naik Level menunggu keputusan Lulus / Tidak Lulus dari Pengampu.'
            : 'Menunggu simak langsung dari guru.',
        audioDataUrl: recordedDataUrl,
      });
      setSubmitStatusMsg(
        currentPage.isExamPage
          ? 'Setoran Ujian Naik Level berhasil dikirim! Menunggu keputusan Lulus/Tidak Lulus dari Pengampu.'
          : 'Setoran bacaan berhasil dikirim ke Guru/Pengampu di Cloud!'
      );
      setStudentNote('');
    } catch (err) {
      setSubmitStatusMsg(
        err instanceof Error ? err.message : 'Gagal mengirim setoran ke guru.'
      );
    } finally {
      setSubmittingTeacher(false);
    }
  };

  const buildWhatsAppShareUrl = () => {
    const text = [
      `Assalamu'alaikum Ustadz/Ustadzah ${teacherNameInput || ''},`,
      `Saya *${profile.name}* (${profile.gender}, ${profile.age} tahun) menyetorkan ${currentPage.isExamPage ? '*UJIAN NAIK LEVEL*' : 'bacaan'} di aplikasi *Hayya Naqra'*:`,
      `- Jilid / Halaman: Jilid ${level} Halaman ${pageNumber} (${currentPage.title})`,
      `- Tingkat: ${currentPage.tierTitle}`,
      evalResult ? `- Hasil Cek AI: Skor ${evalResult.accuracyScore}/100 (${evalResult.makhrajFeedback})` : '',
      studentNote ? `- Catatan: ${studentNote}` : '',
      `Mohon bimbingan dan penilaian kelulusannya. Jazakumullahu khairan.`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const fontSizeClass =
    arabicScale === 'sm'
      ? 'text-2xl sm:text-3xl'
      : arabicScale === 'lg'
        ? 'text-4xl sm:text-5xl'
        : 'text-3xl sm:text-4xl';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Level Tabs & Guidelines Header */}
      <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Segmented Level Selector */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1310]">
            {LEVELS_INFO.map((lvl) => {
              const active = lvl.level === level;
              const prevInfo =
                lvl.level > 1
                  ? progressionMap[(lvl.level - 1) as 1 | 2 | 3 | 4]
                  : null;
              const tabLocked =
                prevInfo !== null &&
                !prevInfo.isNextLevelUnlocked &&
                (prevInfo.hasTeacherAssigned ||
                  prevInfo.status === 'pending' ||
                  prevInfo.status === 'failed');
              const tabPassed = progressionMap[lvl.level].isNextLevelUnlocked;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => onSelectPage(lvl.level, 1)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-emerald-800 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-emerald-950/50'
                  }`}
                >
                  {tabLocked && <Lock className="w-3.5 h-3.5 opacity-75" />}
                  {!tabLocked && tabPassed && <Check className="w-3.5 h-3.5" />}
                  {lvl.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowGuidelines((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#DDE6E0] dark:border-emerald-800/70 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Info className="w-4 h-4" />
            {showGuidelines ? 'Tutup Petunjuk Jilid' : `Petunjuk Pelaksanaan ${levelInfo.name}`}
          </button>
        </div>

        {showGuidelines && (
          <div className="mt-4 pt-4 border-t border-[#DDE6E0] dark:border-emerald-900/50 grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                Petunjuk Pelaksanaan {levelInfo.name} ({levelInfo.subtitle})
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                {levelInfo.guidelines.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                Target Kemahiran: {levelInfo.targetFluency}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                Tingkat di dalam {levelInfo.name}
              </h3>
              <div className="space-y-2">
                {levelInfo.tiers.map((tier) => (
                  <div
                    key={tier.code}
                    className={`p-2.5 rounded-lg border text-xs ${
                      currentPage.tierCode === tier.code
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-700/40 text-emerald-950 dark:text-emerald-100'
                        : 'bg-slate-50 dark:bg-[#0B1310] border-slate-200 dark:border-emerald-900/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>
                        {tier.code} — {tier.title}
                      </span>
                      <span className="tabular-nums">{tier.pageRange}</span>
                    </div>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">{tier.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Level Gate Banner OR Main Two-Zone Sandbox Layout */}
      {isLevelLockedByPrevExam && prevExamSummary ? (
        <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-8 sm:p-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center mx-auto text-amber-700 dark:text-amber-300">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              Gerbang Kenaikan Level
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Selesaikan Ujian Naik Level Jilid {level - 1} Terlebih Dahulu
            </h2>
            {prevExamSummary.status === 'pending' ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Ujian Naik Level Jilid {level - 1} Anda telah dikirim kepada{' '}
                <strong>{prevExamSummary.latestSubmission?.teacherName}</strong> dan sedang menunggu keputusan{' '}
                <strong>Lulus / Tidak Lulus</strong> untuk membuka {levelInfo.name}.
              </p>
            ) : prevExamSummary.status === 'failed' ? (
              <div className="space-y-2">
                <p className="text-sm text-red-700 dark:text-red-300 font-medium">
                  Hasil Ujian Jilid {level - 1}: Tidak Lulus — perlu mengulang ujian sebelum naik ke {levelInfo.name}.
                </p>
                {prevExamSummary.latestSubmission?.teacherFeedback && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#0B1310] p-3 rounded-lg">
                    Catatan Pengampu: {prevExamSummary.latestSubmission.teacherFeedback}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Untuk masuk ke {levelInfo.name}, silakan kerjakan 2 halaman Ujian Naik Level (Halaman 39–40) pada Jilid {level - 1} dan kirimkan ke Guru/Pengampu ({profile.teacherEmail}) agar dinyatakan <strong>Lulus</strong>.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onSelectPage((level - 1) as 1 | 2 | 3 | 4, 39)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold cursor-pointer"
          >
            Buka Ujian Naik Level Jilid {level - 1} (Hal 39)
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone (Interactive Mushaf Page Stage - 8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8">
            {/* Physical Bookmark Ribbon Overlay when this page is bookmarked */}
            {isBookmarkedHere && (
              <div
                title="Halaman Tanda Batas Anda"
                className="absolute -top-1 right-6 text-amber-600 dark:text-amber-400 flex flex-col items-center"
              >
                <BookmarkRibbonSVG className="w-7 h-10" />
              </div>
            )}

            {/* Exam Page Banner */}
            {currentPage.isExamPage && (
              <div
                className={`mb-5 p-4 rounded-xl border text-xs sm:text-sm space-y-2 ${
                  currentExamSummary.status === 'passed'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-700/30 text-emerald-950 dark:text-emerald-100'
                    : currentExamSummary.status === 'failed'
                      ? 'bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-800/60 text-red-900 dark:text-red-200'
                      : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/60 text-amber-950 dark:text-amber-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    {currentExamSummary.status === 'passed' ? (
                      <Award className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    {currentExamSummary.status === 'passed'
                      ? `LULUS Ujian Naik Level ${levelInfo.name} (${currentExamSummary.latestSubmission?.teacherGrade || 'Disetujui Pengampu'})`
                      : currentExamSummary.status === 'failed'
                        ? `TIDAK LULUS Ujian ${levelInfo.name} — Silakan Ulangi`
                        : currentExamSummary.status === 'pending'
                          ? `Menunggu Keputusan Pengampu (${currentExamSummary.latestSubmission?.teacherName})`
                          : `Ujian Naik Level ${levelInfo.name} · Bagian ${currentPage.examPart || 1} dari 2`}
                  </span>

                  {currentExamSummary.isNextLevelUnlocked && level < 4 && (
                    <button
                      type="button"
                      onClick={() => onSelectPage((level + 1) as 1 | 2 | 3 | 4, 1)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      Masuk ke Jilid {level + 1}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {currentExamSummary.latestSubmission?.teacherFeedback && (
                  <p className="text-xs opacity-90">
                    Catatan Pengampu: {currentExamSummary.latestSubmission.teacherFeedback}
                  </p>
                )}

                {currentExamSummary.status === 'not_started' && (
                  <p className="text-xs opacity-90">
                    Ujian Naik Level terdiri dari 2 halaman (Hal 39 & 40). Rekam bacaan Anda dan kirimkan lewat tombol{' '}
                    <strong>Serahkan ke Guru / Pengampu</strong> agar pengampu dapat menilai kelulusan Anda untuk masuk ke jenjang berikutnya.
                  </p>
                )}
              </div>
            )}

            {/* Page Metadata Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-emerald-900/40 mb-5 pr-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
                  <span>{levelInfo.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>Halaman {pageNumber} / 40</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPage.tierTitle}</span>
                  {currentPage.isExamPage ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-700 dark:text-amber-300">
                        Ujian Naik Level ({currentPage.examPart}/2)
                      </span>
                    </>
                  ) : currentPage.isEvaluation ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-700 dark:text-amber-300">
                        Evaluasi / EBTA
                      </span>
                    </>
                  ) : null}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {currentPage.title}
                </h2>
              </div>
            </div>

            {/* Page Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    playArabicAudio(`page-${level}-${pageNumber}`, currentPage.recitationSample)
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {playingKey === `page-${level}-${pageNumber}` ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  Dengarkan Contoh Halaman
                </button>

                <button
                  type="button"
                  onClick={() => setShowLatin((v) => !v)}
                  className="px-3 py-2 rounded-lg border border-[#DDE6E0] dark:border-emerald-800/70 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {showLatin ? 'Sembunyikan Latin' : 'Tampilkan Latin'}
                </button>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0B1310] text-xs">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setArabicScale(sz)}
                    className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                      arabicScale === sz
                        ? 'bg-white dark:bg-emerald-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
            </div>

            {ttsError && (
              <p className="mb-4 text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">
                {ttsError}
              </p>
            )}

            {/* Instruction & Makhraj Note */}
            <div className="mb-6 p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-900/10 dark:border-emerald-800/40 text-xs sm:text-sm space-y-1">
              <p className="font-semibold text-emerald-950 dark:text-emerald-200">
                Petunjuk: {currentPage.instruction}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Fokus Makhraj & Tajwid: {currentPage.makhrajFocus}
              </p>
            </div>

            {/* Interactive Arabic Rows */}
            <div className="space-y-4">
              {currentPage.rows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  dir="rtl"
                  className="grid gap-3"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(row.length, 4)}, minmax(0, 1fr))`,
                  }}
                >
                  {row.map((tile, tileIdx) => {
                    const tileKey = `tile-${level}-${pageNumber}-${rowIdx}-${tileIdx}`;
                    const isPlayingThis = playingKey === tileKey;
                    return (
                      <button
                        key={tileKey}
                        type="button"
                        onClick={() => playArabicAudio(tileKey, tile.arabic)}
                        className={`group p-4 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[104px] ${
                          isPlayingThis
                            ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-700 dark:border-emerald-400 ring-2 ring-emerald-700/20'
                            : 'bg-[#FAFDFB] dark:bg-[#0B1310] border-[#DDE6E0] dark:border-emerald-900/50 hover:border-emerald-600 dark:hover:border-emerald-500'
                        }`}
                      >
                        <span
                          lang="ar"
                          dir="rtl"
                          className={`font-arabic font-bold text-slate-900 dark:text-white ${fontSizeClass}`}
                        >
                          {tile.arabic}
                        </span>
                        {showLatin && (
                          <span
                            dir="ltr"
                            className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300"
                          >
                            {tile.latin}
                          </span>
                        )}
                        {tile.note && (
                          <span
                            dir="ltr"
                            className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400"
                          >
                            {tile.note}
                          </span>
                        )}
                        <span
                          dir="ltr"
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300"
                        >
                          <Volume2 className="w-3 h-3" />
                          {isPlayingThis ? 'Memutar...' : 'Dengar'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Bottom Page Controls: Prev / Bookmark / Complete / Next */}
            <div className="mt-8 pt-5 border-t border-[#DDE6E0] dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pageNumber <= 1}
                  onClick={() => onSelectPage(level, pageNumber - 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={pageNumber >= 40}
                  onClick={() => onSelectPage(level, pageNumber + 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950 disabled:opacity-40 cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSetBookmark(level, pageNumber)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isBookmarkedHere
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500/50 text-amber-800 dark:text-amber-300'
                      : 'border-[#DDE6E0] dark:border-emerald-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-emerald-950'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {isBookmarkedHere ? 'Tanda Batas Terpasang' : 'Pasang Tanda Batas'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onMarkCompleted(
                      level,
                      pageNumber,
                      evalResult?.accuracyScore || 100,
                      `Menyelesaikan bacaan Jilid ${level} Halaman ${pageNumber}`
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isCompletedHere
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200'
                      : 'bg-emerald-800 hover:bg-emerald-900 text-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {isCompletedHere ? 'Halaman Selesai' : 'Tandai Lulus Halaman'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone (Control & Voice Evaluation Deck - 4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Voice Recorder + AI Tajwid Correction Card */}
          <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Rekam & Koreksi Bacaan
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Bacakan contoh baris halaman ini dengan lantang, lalu periksa makhraj & harakat Anda.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1310] border border-[#DDE6E0] dark:border-emerald-900/40">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                Teks Target Rekaman:
              </p>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-xl text-slate-900 dark:text-white text-center"
              >
                {currentPage.recitationSample}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={startRecording}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Mic className="w-4 h-4" />
                  Mulai Rekam Suara
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap tabular-nums"
                >
                  <Square className="w-3.5 h-3.5" />
                  Hentikan ({recordSeconds}d / 30d)
                </button>
              )}
            </div>

            {recordedAudioUrl && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-emerald-900/40">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Play className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    Putar Rekaman Saya
                  </span>
                </div>
                <audio controls src={recordedAudioUrl} className="w-full h-9" />

                <button
                  type="button"
                  disabled={evaluating}
                  onClick={handleEvaluateRecitation}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {evaluating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Menganalisis Makhraj & Tajwid...
                    </>
                  ) : (
                    'Koreksi Bacaan Sekarang'
                  )}
                </button>
              </div>
            )}

            {evalError && (
              <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">
                {evalError}
              </p>
            )}

            {evalResult && (
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-800/20 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">
                    Hasil Koreksi Bacaan
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      evalResult.isCorrect
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    Skor: {evalResult.accuracyScore}/100
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-200">
                  <strong>Terdengar:</strong> {evalResult.heardTranscription}
                </p>
                <p className="text-slate-700 dark:text-slate-200">
                  <strong>Makhraj:</strong> {evalResult.makhrajFeedback}
                </p>
                <p className="text-slate-700 dark:text-slate-200">
                  <strong>Harakat & Tajwid:</strong> {evalResult.harakatTajwidFeedback}
                </p>
                <p className="text-emerald-900 dark:text-emerald-300 font-medium pt-1">
                  {evalResult.encouragement}
                </p>
              </div>
            )}

            {/* Submit Online to Teacher */}
            <div className="pt-3 border-t border-[#DDE6E0] dark:border-emerald-900/50">
              <button
                type="button"
                onClick={() => setShowSubmitForm((v) => !v)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-800 dark:border-emerald-500 text-emerald-900 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {showSubmitForm
                  ? 'Tutup Form Setoran Guru'
                  : currentPage.isExamPage
                    ? 'Serahkan Ujian Naik Level ke Pengampu'
                    : 'Serahkan ke Guru / Pengampu'}
              </button>

              {showSubmitForm && (
                <form onSubmit={handleSendToTeacher} className="mt-4 space-y-3">
                  {!isSignedIn && (
                    <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200 space-y-2">
                      <p>Masuk dengan Google diperlukan agar setoran tersimpan online di Cloud Guru.</p>
                      <button
                        type="button"
                        onClick={onRequestGoogleSignIn}
                        className="px-3 py-1.5 rounded bg-emerald-800 text-white font-semibold cursor-pointer"
                      >
                        Masuk Google Sekarang
                      </button>
                    </div>
                  )}

                  <input
                    type="text"
                    maxLength={100}
                    placeholder="Nama Ustadz / Ustadzah"
                    value={teacherNameInput}
                    onChange={(e) => setTeacherNameInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                  />
                  <input
                    type="email"
                    required
                    maxLength={150}
                    placeholder="Email Google Guru / Pengampu"
                    value={teacherEmailInput}
                    onChange={(e) => setTeacherEmailInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                  />
                  <textarea
                    rows={2}
                    maxLength={500}
                    placeholder="Catatan untuk guru (opsional)"
                    value={studentNote}
                    onChange={(e) => setStudentNote(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-xs"
                  />

                  <button
                    type="submit"
                    disabled={submittingTeacher || !isSignedIn}
                    className="w-full py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    {submittingTeacher ? 'Mengirim ke Cloud...' : 'Kirim Setoran Online'}
                  </button>

                  <a
                    href={buildWhatsAppShareUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-2 px-4 rounded-lg border border-slate-300 dark:border-emerald-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-50 dark:hover:bg-emerald-950"
                  >
                    Kirim Ringkasan ke WhatsApp Guru
                  </a>

                  {submitStatusMsg && (
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 rounded-lg">
                      {submitStatusMsg}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* 40-Page Navigator Grid */}
          <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Daftar 40 Halaman ({levelInfo.name})
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Hal {pageNumber}/40
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {levelPages.map((pg) => {
                const key = `${level}-${pg.pageNumber}`;
                const active = pg.pageNumber === pageNumber;
                const done = profile.completedPages.includes(key);
                const bookmarked =
                  profile.bookmarkLevel === level && profile.bookmarkPage === pg.pageNumber;
                const isExamSlot = Boolean(pg.isExamPage);

                return (
                  <button
                    key={pg.pageNumber}
                    type="button"
                    onClick={() => onSelectPage(level, pg.pageNumber)}
                    title={`${pg.tierCode}: ${pg.title}`}
                    className={`relative h-9 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer border ${
                      active
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : done
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                          : isExamSlot
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border-amber-400/60 dark:border-amber-700 hover:border-amber-600'
                            : 'bg-slate-50 dark:bg-[#0B1310] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900/50 hover:border-emerald-600'
                    }`}
                  >
                    {pg.pageNumber}
                    {bookmarked && (
                      <span
                        aria-label="Tanda batas"
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white dark:border-[#131F1B]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              Halaman 39–40 berwarna keemasan adalah <strong>Ujian Naik Level</strong>. Titik kuning menandakan posisi Tanda Batas Anda.
            </p>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
