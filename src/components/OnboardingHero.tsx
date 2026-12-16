import React, { useState } from 'react';
import { BookOpen, Cloud, Compass, Sparkles } from 'lucide-react';
import { Gender, UserProfile } from '../types/curriculum';
import { AnimatedCalligraphyTitle, KhatamStarSVG } from './GeometricOrnament';

interface OnboardingHeroProps {
  initialProfile: UserProfile | null;
  isGoogleSignedIn: boolean;
  googleEmail: string | null;
  authLoading: boolean;
  onGoogleSignIn: () => Promise<void>;
  onSaveProfile: (data: {
    name: string;
    gender: Gender;
    age: number;
    teacherName: string;
    teacherEmail: string;
  }) => Promise<void>;
}

export function OnboardingHero({
  initialProfile,
  isGoogleSignedIn,
  googleEmail,
  authLoading,
  onGoogleSignIn,
  onSaveProfile,
}: OnboardingHeroProps) {
  const [name, setName] = useState(initialProfile?.name || '');
  const [gender, setGender] = useState<Gender>(initialProfile?.gender || 'Laki-laki');
  const [age, setAge] = useState(String(initialProfile?.age || 8));
  const [teacherName, setTeacherName] = useState(initialProfile?.teacherName || '');
  const [teacherEmail, setTeacherEmail] = useState(initialProfile?.teacherEmail || '');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmedName = name.trim();
    const numericAge = Number(age);
    if (!trimmedName) {
      setErrorMsg('Mohon masukkan nama lengkap Anda terlebih dahulu.');
      return;
    }
    if (!Number.isFinite(numericAge) || numericAge < 3 || numericAge > 120) {
      setErrorMsg('Mohon masukkan usia yang valid antara 3 hingga 120 tahun.');
      return;
    }
    setSaving(true);
    try {
      await onSaveProfile({
        name: trimmedName,
        gender,
        age: Math.round(numericAge),
        teacherName: teacherName.trim(),
        teacherEmail: teacherEmail.trim().toLowerCase(),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="relative overflow-hidden py-8 lg:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Calligraphy Hero & Visual */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-10 bg-arabesque">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-5">
                <span>Kurikulum Bertahap</span>
                <span aria-hidden="true">·</span>
                <span>4 Jilid (160 Halaman)</span>
                <span aria-hidden="true">·</span>
                <span>Koreksi Suara & Setoran Online</span>
              </div>

              <div className="py-5 px-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 dark:border-emerald-800/40 flex flex-col sm:flex-row items-center justify-center gap-5 mb-6">
                <img
                  src="/assets/aistudio/hayyanaqra_065f8303.jpeg"
                  alt="Logo Resmi Hayya Naqra'"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border border-[#DDE6E0] dark:border-emerald-800/60 shrink-0 shadow-sm"
                />
                <div className="text-center sm:text-left">
                  <AnimatedCalligraphyTitle size="lg" />
                  <p className="text-sm text-emerald-900/80 dark:text-emerald-200/80 mt-2 font-medium">
                    Hayya Naqra’ — Mari Membaca Huruf Al-Qur’an dengan Fasih & Lancar
                  </p>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight text-balance mb-4">
                Dari Pengenalan Huruf Dasar hingga Lancar Membaca Al-Qur’an
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                Kurikulum terstruktur dalam 4 Jilid (masing-masing 38 halaman materi latihan intensif + 2 halaman ujian naik level) dengan petunjuk pelaksanaan jelas, audio pelafalan, koreksi makhraj & tajwid berbasis suara, pita tanda batas halaman, serta setoran online kepada guru atau pengampu.
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-[#DDE6E0] dark:border-emerald-900/50 h-56 sm:h-64 bg-emerald-950">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_rehal_mushaf_1797429475142.jpg"
                  alt="Meja belajar Islami dengan rehal kayu dan kitab mushaf kaligrafi Arab"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-emerald-100 p-6">
                  <KhatamStarSVG className="w-14 h-14 text-amber-400 mb-2" />
                  <p className="text-sm font-medium">Hayya Naqra’ — Ruang Belajar Al-Qur’an</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-white/95">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                    160 Halaman + Ujian Naik Level
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-emerald-300" />
                    Pita Tanda Batas Cloud
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Bebas Karakter Makhluk Hidup
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Registration / Profile Setup + Google Cloud Sign-In */}
          <div className="lg:col-span-5 bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                Data Pembelajar
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                Isi biodata singkat untuk menyiapkan pita tanda batas halaman dan riwayat belajar Anda.
              </p>

              {/* Google Cloud Sign-In Box */}
              <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-800/40">
                <div className="flex items-start gap-3">
                  <Cloud className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {isGoogleSignedIn ? 'Akun Google Terhubung' : 'Simpan Riwayat di Cloud'}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">
                      {isGoogleSignedIn
                        ? googleEmail || 'Tersinkronisasi otomatis ke Cloud'
                        : 'Masuk dengan Google agar tanda batas & setoran guru tersimpan online.'}
                    </p>
                  </div>
                </div>
                {!isGoogleSignedIn && (
                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={onGoogleSignIn}
                    className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-slate-800 dark:text-slate-100 text-sm font-medium hover:bg-slate-50 dark:hover:bg-emerald-950/60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    {authLoading ? 'Menghubungkan...' : 'Masuk dengan Google'}
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Contoh: Ahmad Fauzan / Aisyah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800/70 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                      Gender
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-[#0B1310] border border-slate-200 dark:border-emerald-900/50">
                      {(['Laki-laki', 'Perempuan'] as Gender[]).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGender(g)}
                          className={`py-2 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            gender === g
                              ? 'bg-emerald-800 text-white'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-emerald-950/60'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="student-age"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Usia (Tahun)
                    </label>
                    <input
                      id="student-age"
                      type="number"
                      min={3}
                      max={120}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800/70 text-slate-900 dark:text-slate-100 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-emerald-900/50">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5">
                    Opsional: Data Guru / Pengampu (untuk Setoran Online)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      maxLength={100}
                      placeholder="Nama Ustadz/Ustadzah"
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      aria-label="Nama Guru atau Pengampu"
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800/70 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    <input
                      type="email"
                      maxLength={150}
                      placeholder="Email Google Guru"
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      aria-label="Email Google Guru atau Pengampu"
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800/70 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 px-5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Menyimpan...' : 'Mulai Belajar Sekarang'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
