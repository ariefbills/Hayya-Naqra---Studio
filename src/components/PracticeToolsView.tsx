import React, { useRef, useState } from 'react';
import { CheckCircle2, HelpCircle, Loader2, Volume2, XCircle } from 'lucide-react';
import { HIJAIYAH_LETTERS, QUIZ_QUESTIONS } from '../data/curriculum';
import { HijaiyahLetter } from '../types/curriculum';

interface PracticeToolsViewProps {
  onLogQuizActivity: (level: 1 | 2 | 3 | 4, score: number, note: string) => Promise<void>;
}

export function PracticeToolsView({ onLogQuizActivity }: PracticeToolsViewProps) {
  const [activeTab, setActiveTab] = useState<'makhraj' | 'quiz'>('makhraj');
  const [harakat, setHarakat] = useState<'fathah' | 'kasrah' | 'dhammah'>('fathah');
  const [makhrajFilter, setMakhrajFilter] = useState<'Semua' | HijaiyahLetter['makhrajGroup']>('Semua');
  const [selectedLetter, setSelectedLetter] = useState<HijaiyahLetter>(HIJAIYAH_LETTERS[0]);

  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioErr, setAudioErr] = useState('');

  // Quiz state
  const [quizLevel, setQuizLevel] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filteredLetters =
    makhrajFilter === 'Semua'
      ? HIJAIYAH_LETTERS
      : HIJAIYAH_LETTERS.filter((l) => l.makhrajGroup === makhrajFilter);

  const levelQuestions = QUIZ_QUESTIONS.filter((q) => q.level === quizLevel);

  const playSound = async (id: string, arabicText: string) => {
    setAudioErr('');
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }
    setPlayingId(id);
    try {
      let dataUrl = audioCacheRef.current.get(arabicText);
      if (!dataUrl) {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ arabicText, level: 1 }),
        });
        const json = (await resp.json()) as { audioBase64?: string; mimeType?: string; error?: string };
        if (!resp.ok || !json.audioBase64) {
          throw new Error(json.error || 'Gagal memutar suara huruf.');
        }
        dataUrl = `data:${json.mimeType || 'audio/wav'};base64,${json.audioBase64}`;
        audioCacheRef.current.set(arabicText, dataUrl);
      }
      const audio = new Audio(dataUrl);
      activeAudioRef.current = audio;
      audio.onended = () => setPlayingId(null);
      await audio.play();
    } catch (err) {
      setPlayingId(null);
      setAudioErr(err instanceof Error ? err.message : 'Gagal memutar audio.');
    }
  };

  const handleSelectOption = (qId: string, optionId: string) => {
    if (quizSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionId }));
  };

  const handleFinishQuiz = async () => {
    setQuizSubmitted(true);
    const correctCount = levelQuestions.filter(
      (q) => answers[q.id] === q.correctOptionId
    ).length;
    const score = Math.round((correctCount / levelQuestions.length) * 100);
    await onLogQuizActivity(
      quizLevel,
      score,
      `Kuis Jilid ${quizLevel}: benar ${correctCount} dari ${levelQuestions.length} soal`
    );
  };

  const resetQuiz = (lvl: 1 | 2 | 3 | 4) => {
    setQuizLevel(lvl);
    setAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Latihan Interaktif Makhraj & Kuis
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Lengkapi belajar Anda dengan papan bunyi 28 huruf Hijaiyah serta kuis evaluasi per jilid.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1310] shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('makhraj')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                activeTab === 'makhraj'
                  ? 'bg-emerald-800 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Papan Makhraj & Hijaiyah
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                activeTab === 'quiz'
                  ? 'bg-emerald-800 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Kuis Tebak Huruf & Tajwid
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'makhraj' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Harakat Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0B1310]">
                {(['fathah', 'kasrah', 'dhammah'] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHarakat(h)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                      harakat === h
                        ? 'bg-white dark:bg-emerald-900 text-emerald-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>

              {/* Makhraj Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['Semua', 'Al-Jauf', 'Al-Halq', 'Al-Lisan', 'Asy-Syafatan'] as const).map(
                  (grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setMakhrajFilter(grp)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                        makhrajFilter === grp
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'border-[#DDE6E0] dark:border-emerald-900/50 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {grp}
                    </button>
                  )
                )}
              </div>
            </div>

            {audioErr && (
              <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">
                {audioErr}
              </p>
            )}

            <div dir="rtl" className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
              {filteredLetters.map((item) => {
                const displayChar = item[harakat];
                const isSelected = selectedLetter.letter === item.letter;
                const isPlaying = playingId === `letter-${item.letter}`;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => {
                      setSelectedLetter(item);
                      void playSound(`letter-${item.letter}`, displayChar);
                    }}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[84px] ${
                      isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-700 dark:border-emerald-400'
                        : 'bg-[#FAFDFB] dark:bg-[#0B1310] border-[#DDE6E0] dark:border-emerald-900/50 hover:border-emerald-600'
                    }`}
                  >
                    <span
                      lang="ar"
                      dir="rtl"
                      className="font-arabic text-3xl font-bold text-slate-900 dark:text-white"
                    >
                      {displayChar}
                    </span>
                    <span dir="ltr" className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mt-1">
                      {item.name}
                    </span>
                    {isPlaying && (
                      <Loader2 className="w-3 h-3 animate-spin text-emerald-700 dark:text-emerald-300 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Makhraj Card */}
          <div className="lg:col-span-4 bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 space-y-4">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Detail Makharijul Huruf
            </p>
            <div className="p-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 text-center">
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-6xl font-bold text-emerald-950 dark:text-white"
              >
                {selectedLetter[harakat]}
              </p>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-2">
                Huruf {selectedLetter.name} ({selectedLetter.latinBase})
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-slate-700 dark:text-slate-200">
                <strong>Kelompok Makhraj:</strong> {selectedLetter.makhrajGroup}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Cara Pengucapan:</strong> {selectedLetter.makhrajDetail}
              </p>
            </div>

            <button
              type="button"
              onClick={() => playSound(`detail-${selectedLetter.letter}`, selectedLetter[harakat])}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Dengarkan Pelafalan {selectedLetter.name}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1310]">
              {([1, 2, 3, 4] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => resetQuiz(lvl)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    quizLevel === lvl
                      ? 'bg-emerald-800 text-white'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Kuis Jilid {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {levelQuestions.map((q, idx) => {
              const chosen = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-5 rounded-xl bg-[#FAFDFB] dark:bg-[#0B1310] border border-[#DDE6E0] dark:border-emerald-900/50 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {idx + 1}. {q.prompt}
                      </p>
                      {q.arabicDisplay && (
                        <p
                          lang="ar"
                          dir="rtl"
                          className="font-arabic text-3xl text-emerald-900 dark:text-emerald-300"
                        >
                          {q.arabicDisplay}
                        </p>
                      )}
                    </div>
                    {q.audioToPlay && (
                      <button
                        type="button"
                        onClick={() => playSound(`quiz-${q.id}`, q.audioToPlay!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Dengar Soal
                      </button>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const isPicked = chosen === opt.id;
                      const isCorrect = opt.id === q.correctOptionId;
                      let stateStyle =
                        'border-[#DDE6E0] dark:border-emerald-900/50 bg-white dark:bg-[#131F1B] text-slate-800 dark:text-slate-200';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          stateStyle =
                            'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200';
                        } else if (isPicked && !isCorrect) {
                          stateStyle =
                            'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-300';
                        }
                      } else if (isPicked) {
                        stateStyle =
                          'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(q.id, opt.id)}
                          className={`p-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${stateStyle}`}
                        >
                          <span className="text-xs sm:text-sm font-medium">{opt.label}</span>
                          {opt.arabic && (
                            <span
                              lang="ar"
                              dir="rtl"
                              className="font-arabic text-2xl font-bold shrink-0"
                            >
                              {opt.arabic}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="flex items-start gap-2 pt-2 text-xs text-slate-700 dark:text-slate-300">
                      {chosen === q.correctOptionId ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      )}
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {!quizSubmitted ? (
              <button
                type="button"
                onClick={handleFinishQuiz}
                disabled={Object.keys(answers).length < levelQuestions.length}
                className="px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                Periksa Jawaban Kuis
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-300 inline-flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" />
                  Skor Kuis Jilid {quizLevel}:{' '}
                  <span className="tabular-nums">
                    {levelQuestions.filter((q) => answers[q.id] === q.correctOptionId).length} /{' '}
                    {levelQuestions.length}
                  </span>{' '}
                  Benar
                </p>
                <button
                  type="button"
                  onClick={() => resetQuiz(quizLevel)}
                  className="px-4 py-2 rounded-lg border border-[#DDE6E0] dark:border-emerald-800 text-xs font-semibold cursor-pointer"
                >
                  Ulangi Kuis
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
