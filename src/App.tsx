import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { LogOut, X } from 'lucide-react';
import { CurriculumGuideView } from './components/CurriculumGuideView';
import { DashboardHome } from './components/DashboardHome';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IqraLessonWorkspace } from './components/IqraLessonWorkspace';
import { AppFooter, AppSection, TopBar } from './components/LayoutChrome';
import { OnboardingHero } from './components/OnboardingHero';
import { PracticeToolsView } from './components/PracticeToolsView';
import { TeacherSubmissionHub } from './components/TeacherSubmissionHub';
import { getLevelProgressionMap, getPage } from './data/curriculum';
import {
  auth,
  signInWithGooglePopup,
  signOutFirebase,
} from './lib/firebase';
import {
  addReadingHistory,
  createTeacherSubmission,
  fetchReadingHistory,
  fetchStudentSubmissions,
  fetchTeacherInbox,
  fetchUserProfile,
  saveUserProfile,
  submitTeacherReview,
} from './services/firestoreService';
import {
  Gender,
  ReadingHistoryEntry,
  TeacherSubmission,
  UserProfile,
} from './types/curriculum';

const LOCAL_PROFILE_KEY = 'hayya_naqra_profile_v1';
const LOCAL_HISTORY_KEY = 'hayya_naqra_history_v1';
const DARK_MODE_KEY = 'hayya_naqra_dark_v1';

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadLocalProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function loadLocalHistory(): ReadingHistoryEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ReadingHistoryEntry[];
  } catch {
    return [];
  }
}

function MainApp() {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [profile, setProfile] = useState<UserProfile | null>(() => loadLocalProfile());
  const [history, setHistory] = useState<ReadingHistoryEntry[]>(() => loadLocalHistory());
  const [studentSubmissions, setStudentSubmissions] = useState<TeacherSubmission[]>([]);
  const [teacherInbox, setTeacherInbox] = useState<TeacherSubmission[]>([]);

  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3 | 4>(
    () => loadLocalProfile()?.bookmarkLevel || 1
  );
  const [activePage, setActivePage] = useState<number>(
    () => loadLocalProfile()?.bookmarkPage || 1
  );

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DARK_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [showProfileModal, setShowProfileModal] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(DARK_MODE_KEY, String(isDarkMode));
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  const loadCloudData = useCallback(async (user: User) => {
    const [cloudProfile, hist, subs, inbox] = await Promise.all([
      fetchUserProfile(user.uid),
      fetchReadingHistory(user.uid),
      fetchStudentSubmissions(user.uid),
      user.email ? fetchTeacherInbox(user.email) : Promise.resolve([]),
    ]);

    let activeProf: UserProfile | null = cloudProfile;
    if (!activeProf) {
      const local = loadLocalProfile();
      if (local && local.name) {
        activeProf = {
          ...local,
          uid: user.uid,
        };
        await saveUserProfile(activeProf);
      }
    }

    if (activeProf) {
      // Sinkronkan kelulusan ujian dari pengampu ke halaman selesai & promosi jilid
      let updatedCompleted = [...activeProf.completedPages];
      let promotedLevel = activeProf.bookmarkLevel;
      let promotedPage = activeProf.bookmarkPage;
      let changed = false;

      for (const lvl of [1, 2, 3, 4] as const) {
        const passedExam = subs.find(
          (s) =>
            s.level === lvl &&
            (s.submissionType === 'exam' || s.page >= 39) &&
            s.examDecision === 'passed'
        );
        if (passedExam) {
          for (const p of [39, 40]) {
            const k = `${lvl}-${p}`;
            if (!updatedCompleted.includes(k)) {
              updatedCompleted.push(k);
              changed = true;
            }
          }
          if (promotedLevel === lvl && promotedPage >= 39 && lvl < 4) {
            promotedLevel = (lvl + 1) as 1 | 2 | 3 | 4;
            promotedPage = 1;
            changed = true;
          }
        }
      }

      if (changed) {
        activeProf = {
          ...activeProf,
          completedPages: updatedCompleted.slice(0, 160),
          bookmarkLevel: promotedLevel,
          bookmarkPage: promotedPage,
        };
        await saveUserProfile(activeProf);
      }

      setProfile(activeProf);
      setActiveLevel(activeProf.bookmarkLevel);
      setActivePage(activeProf.bookmarkPage);
      localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(activeProf));
    }

    setHistory(hist);
    setStudentSubmissions(subs);
    setTeacherInbox(inbox);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (user) {
        try {
          await loadCloudData(user);
        } catch (err) {
          console.error('Cloud load error:', err);
        }
      }
    });
    return unsub;
  }, [loadCloudData]);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const cred = await signInWithGooglePopup();
      await loadCloudData(cred.user);
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Login Google dibatalkan atau gagal.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOutFirebase();
    setShowProfileModal(false);
    setStudentSubmissions([]);
    setTeacherInbox([]);
  };

  const persistProfile = async (next: UserProfile) => {
    setProfile(next);
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(next));
    if (firebaseUser) {
      await saveUserProfile({ ...next, uid: firebaseUser.uid });
    }
  };

  const handleSaveInitialProfile = async (data: {
    name: string;
    gender: Gender;
    age: number;
    teacherName: string;
    teacherEmail: string;
  }) => {
    const uid = firebaseUser?.uid || profile?.uid || 'local-student';
    const nextProfile: UserProfile = {
      uid,
      name: data.name,
      gender: data.gender,
      age: data.age,
      bookmarkLevel: profile?.bookmarkLevel || 1,
      bookmarkPage: profile?.bookmarkPage || 1,
      completedPages: profile?.completedPages || [],
      dailyGoalPages: profile?.dailyGoalPages || 2,
      streakDays: profile?.streakDays || 1,
      lastPracticeDate: profile?.lastPracticeDate || todayIsoDate(),
      teacherName: data.teacherName,
      teacherEmail: data.teacherEmail,
    };
    await persistProfile(nextProfile);
    setActiveSection('home');
    setShowProfileModal(false);
  };

  const handleSetBookmark = async (level: 1 | 2 | 3 | 4, pageNumber: number) => {
    if (!profile) return;
    await persistProfile({
      ...profile,
      bookmarkLevel: level,
      bookmarkPage: pageNumber,
    });
  };

  const recordHistoryItem = async (
    level: 1 | 2 | 3 | 4,
    page: number,
    activityType: ReadingHistoryEntry['activityType'],
    score: number,
    note: string
  ) => {
    const pageInfo = getPage(level, page);
    if (firebaseUser) {
      const created = await addReadingHistory(firebaseUser.uid, {
        level,
        page,
        tierTitle: pageInfo.tierTitle,
        activityType,
        score,
        note,
      });
      setHistory((prev) => [created, ...prev].slice(0, 30));
    } else {
      const localItem: ReadingHistoryEntry = {
        id: `local-${Date.now()}`,
        uid: 'local-student',
        level,
        page,
        tierTitle: pageInfo.tierTitle,
        activityType,
        score,
        note,
        createdAtMs: Date.now(),
      };
      setHistory((prev) => {
        const next = [localItem, ...prev].slice(0, 30);
        localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(next));
        return next;
      });
    }
  };

  const handleMarkCompleted = async (
    level: 1 | 2 | 3 | 4,
    pageNumber: number,
    score = 100,
    note = ''
  ) => {
    if (!profile) return;
    const key = `${level}-${pageNumber}`;
    const already = profile.completedPages.includes(key);
    const updatedPages = already
      ? profile.completedPages
      : [...profile.completedPages, key].slice(0, 160);

    const today = todayIsoDate();
    let streak = profile.streakDays;
    if (profile.lastPracticeDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak = profile.lastPracticeDate === yesterday ? streak + 1 : 1;
    }

    const hasTeacher = Boolean(profile.teacherEmail?.trim());
    const hasPendingOrFailedExam = studentSubmissions.some(
      (s) =>
        s.level === level &&
        (s.submissionType === 'exam' || s.page >= 39) &&
        s.examDecision !== 'passed'
    );
    const canAutoPromote =
      pageNumber === 40 &&
      level < 4 &&
      !hasTeacher &&
      !hasPendingOrFailedExam;

    const nextBookmarkLevel = canAutoPromote
      ? ((level + 1) as 1 | 2 | 3 | 4)
      : level;
    const nextBookmarkPage = canAutoPromote
      ? 1
      : pageNumber < 40
        ? pageNumber + 1
        : 40;

    await persistProfile({
      ...profile,
      completedPages: updatedPages,
      bookmarkLevel: nextBookmarkLevel,
      bookmarkPage: nextBookmarkPage,
      streakDays: streak,
      lastPracticeDate: today,
    });

    await recordHistoryItem(
      level,
      pageNumber,
      score < 100 ? 'ai_check' : 'read',
      score,
      note || `Selesai halaman ${pageNumber} Jilid ${level}`
    );
  };

  const handleSubmitToTeacher = async (payload: {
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
  }) => {
    if (!firebaseUser || !profile) {
      throw new Error('Silakan masuk dengan Google dan lengkapi profil terlebih dahulu.');
    }
    const updatedProfile: UserProfile = {
      ...profile,
      uid: firebaseUser.uid,
      teacherEmail: payload.teacherEmail,
      teacherName: payload.teacherName,
    };
    const created = await createTeacherSubmission(updatedProfile, payload);
    setProfile(updatedProfile);
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(updatedProfile));
    setStudentSubmissions((prev) => [created, ...prev]);

    if (firebaseUser.email?.toLowerCase() === payload.teacherEmail.toLowerCase()) {
      setTeacherInbox((prev) => [created, ...prev]);
    }

    await recordHistoryItem(
      payload.level,
      payload.page,
      'submission',
      payload.aiScore,
      payload.submissionType === 'exam'
        ? `Ujian Naik Level Jilid ${payload.level} dikirim ke ${payload.teacherName}`
        : `Setoran dikirim kepada ${payload.teacherName}`
    );
  };

  const handleTeacherReview = async (
    submissionId: string,
    review: {
      status: 'reviewed' | 'needs_practice';
      examDecision: '' | 'passed' | 'failed';
      teacherGrade: 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Perlu Latihan';
      teacherFeedback: string;
    }
  ) => {
    if (!firebaseUser) return;
    await submitTeacherReview(submissionId, firebaseUser.uid, review);
    await loadCloudData(firebaseUser);
  };

  const handleTopBarPrimaryAction = () => {
    if (firebaseUser) {
      setShowProfileModal(true);
    } else {
      void handleGoogleSignIn();
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAF8] dark:bg-[#0B1310]">
        <div className="text-center space-y-2">
          <p className="font-arabic text-4xl text-emerald-800 dark:text-emerald-300" lang="ar" dir="rtl">
            حَيَّا نَقْرَأْ
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Menyiapkan ruang belajar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF8] dark:bg-[#0B1310] text-slate-900 dark:text-slate-100">
      <TopBar
        activeSection={activeSection}
        onNavigate={(sec) => {
          if (!profile && sec !== 'guide') {
            setActiveSection('home');
          } else {
            setActiveSection(sec);
          }
        }}
        isSignedIn={Boolean(firebaseUser)}
        userName={profile?.name || firebaseUser?.displayName || undefined}
        onPrimaryAction={handleTopBarPrimaryAction}
      />

      {authError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-4 w-full">
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 flex items-center justify-between">
            <span>{authError}</span>
            <button
              type="button"
              onClick={() => setAuthError('')}
              className="font-semibold underline cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {!profile && activeSection !== 'guide' ? (
          <OnboardingHero
            initialProfile={profile}
            isGoogleSignedIn={Boolean(firebaseUser)}
            googleEmail={firebaseUser?.email || null}
            authLoading={authLoading}
            onGoogleSignIn={handleGoogleSignIn}
            onSaveProfile={handleSaveInitialProfile}
          />
        ) : activeSection === 'home' && profile ? (
          <DashboardHome
            profile={profile}
            history={history}
            progressionMap={getLevelProgressionMap(profile, studentSubmissions)}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode((v) => !v)}
            onOpenLesson={(lvl, pg) => {
              setActiveLevel(lvl);
              setActivePage(pg);
              setActiveSection('learn');
            }}
            onNavigatePractice={() => setActiveSection('practice')}
            onNavigateSubmissions={() => setActiveSection('submissions')}
            onOpenProfileModal={() => setShowProfileModal(true)}
          />
        ) : activeSection === 'learn' && profile ? (
          <IqraLessonWorkspace
            profile={profile}
            level={activeLevel}
            pageNumber={activePage}
            progressionMap={getLevelProgressionMap(profile, studentSubmissions)}
            isSignedIn={Boolean(firebaseUser)}
            onSelectPage={(lvl, pg) => {
              setActiveLevel(lvl);
              setActivePage(pg);
            }}
            onSetBookmark={handleSetBookmark}
            onMarkCompleted={handleMarkCompleted}
            onSubmitToTeacher={handleSubmitToTeacher}
            onRequestGoogleSignIn={handleGoogleSignIn}
          />
        ) : activeSection === 'practice' && profile ? (
          <PracticeToolsView
            onLogQuizActivity={async (lvl, score, note) => {
              await recordHistoryItem(lvl, 1, 'quiz', score, note);
            }}
          />
        ) : activeSection === 'submissions' && profile ? (
          <TeacherSubmissionHub
            profile={profile}
            isSignedIn={Boolean(firebaseUser)}
            userEmail={firebaseUser?.email || null}
            studentSubmissions={studentSubmissions}
            teacherInbox={teacherInbox}
            progressionMap={getLevelProgressionMap(profile, studentSubmissions)}
            onRefresh={async () => {
              if (firebaseUser) await loadCloudData(firebaseUser);
            }}
            onGoogleSignIn={handleGoogleSignIn}
            onSubmitTeacherReview={handleTeacherReview}
            onOpenLesson={(lvl, pg) => {
              setActiveLevel(lvl);
              setActivePage(pg);
              setActiveSection('learn');
            }}
          />
        ) : (
          <CurriculumGuideView
            onOpenLevel={(lvl) => {
              setActiveLevel(lvl);
              setActivePage(1);
              setActiveSection(profile ? 'learn' : 'home');
            }}
          />
        )}
      </main>

      <AppFooter />

      {/* Profile & Account Modal */}
      {showProfileModal && profile && (
        <ProfileModal
          profile={profile}
          isSignedIn={Boolean(firebaseUser)}
          googleEmail={firebaseUser?.email || null}
          onClose={() => setShowProfileModal(false)}
          onSave={handleSaveInitialProfile}
          onSignIn={handleGoogleSignIn}
          onSignOut={handleSignOut}
        />
      )}
    </div>
  );
}

function ProfileModal({
  profile,
  isSignedIn,
  googleEmail,
  onClose,
  onSave,
  onSignIn,
  onSignOut,
}: {
  profile: UserProfile;
  isSignedIn: boolean;
  googleEmail: string | null;
  onClose: () => void;
  onSave: (data: {
    name: string;
    gender: Gender;
    age: number;
    teacherName: string;
    teacherEmail: string;
  }) => Promise<void>;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
}) {
  const [name, setName] = useState(profile.name);
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [age, setAge] = useState(String(profile.age));
  const [teacherName, setTeacherName] = useState(profile.teacherName);
  const [teacherEmail, setTeacherEmail] = useState(profile.teacherEmail);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        name: name.trim() || profile.name,
        gender,
        age: Math.max(3, Math.min(120, Number(age) || profile.age)),
        teacherName: teacherName.trim(),
        teacherEmail: teacherEmail.trim().toLowerCase(),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white dark:bg-[#131F1B] border border-[#DDE6E0] dark:border-emerald-900/60 rounded-2xl max-w-md w-full p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Profil & Akun Cloud
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-emerald-950 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1310] border border-slate-200 dark:border-emerald-900/50 flex items-center justify-between gap-3 text-xs">
          <div className="min-w-0">
            <p className="font-semibold text-slate-900 dark:text-white">
              {isSignedIn ? 'Akun Google Aktif' : 'Mode Penyimpanan Lokal'}
            </p>
            <p className="text-slate-500 dark:text-slate-400 truncate">
              {isSignedIn ? googleEmail : 'Masuk Google untuk sinkronisasi lintas perangkat'}
            </p>
          </div>
          {isSignedIn ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 font-semibold cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="px-3 py-1.5 rounded-lg bg-emerald-800 text-white font-semibold cursor-pointer shrink-0"
            >
              Masuk Google
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-sm"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Usia</label>
              <input
                type="number"
                min={3}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-sm tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Nama Guru / Pengampu</label>
            <input
              type="text"
              maxLength={100}
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Email Google Guru / Pengampu</label>
            <input
              type="email"
              maxLength={150}
              value={teacherEmail}
              onChange={(e) => setTeacherEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0B1310] border border-slate-300 dark:border-emerald-800 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-emerald-800 text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
