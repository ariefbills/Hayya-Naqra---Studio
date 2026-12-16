import {
  HijaiyahLetter,
  IqraPage,
  LevelInfo,
  QuizQuestion,
  TeacherSubmission,
  UserProfile,
} from '../types/curriculum';
import { LEVEL_1_PAGES } from './level1';
import { LEVEL_2_PAGES } from './level2';
import { LEVEL_3_PAGES } from './level3';
import { LEVEL_4_PAGES } from './level4';

export const LEVELS_INFO: LevelInfo[] = [
  {
    level: 1,
    name: 'Jilid 1',
    arabicName: 'الْمُسْتَوَى الْأَوَّل',
    subtitle: 'Dasar Huruf Tunggal & Fathah',
    description:
      'Memulai dari nol: pengenalan 28 huruf Hijaiyah berharakat Fathah, makhraj dasar, pembeda huruf mirip bunyi, hingga transisi awal kata bersambung.',
    targetFluency:
      'Mampu mengenali dan melafalkan seluruh huruf Hijaiyah berharakat Fathah secara langsung (tanpa mengeja) dengan suara pendek dan tegas.',
    guidelines: [
      'Gunakan metode CBSA (Cara Belajar Siswa Aktif): baca langsung bunyi hurufnya (misal "Ba", bukan "Ba fathah Ba").',
      'Bacalah setiap huruf dengan suara PENDEK (1 ketukan tegas), jangan diseret atau diayun-ayun.',
      'Guru atau pembelajar cukup memandu huruf yang keliru; ulangi halaman hingga lancar sebelum berpindah halaman.',
      'Perhatikan kelompok huruf yang mirip makhrajnya (س/ش/ص, ت/ط, د/ض, ذ/ز/ظ, ح/هـ/خ, ا/ع).',
    ],
    tiers: [
      { code: '1A', title: 'Huruf Tunggal Awal (اَ – ضَ)', pageRange: 'Hal 1–10', summary: 'Pengenalan 15 huruf pertama dan evaluasi dasar.' },
      { code: '1B', title: 'Huruf Lanjutan & Tenggorokan (طَ – يَ)', pageRange: 'Hal 11–20', summary: 'Pengenalan 13 huruf berikutnya serta Ta Marbuthah.' },
      { code: '1C', title: 'Rangkaian Kata Fathah Terpisah', pageRange: 'Hal 21–26', summary: 'Membaca gabungan 2 hingga 3 huruf dalam tempo seragam.' },
      { code: '1D', title: 'Transisi Sambung & Latihan Kata Fathah', pageRange: 'Hal 27–34', summary: 'Perubahan bentuk awal sambung serta latihan intensif kata Fathah.' },
      { code: '1E', title: 'Pemantapan Intensif & Pra-Ujian Jilid 1', pageRange: 'Hal 35–38', summary: 'Kecepatan baca acak, pembeda makhraj, dan simulasi EBTA.' },
      { code: '1U', title: 'Ujian Naik Level (Jilid 1 → 2)', pageRange: 'Hal 39–40', summary: '2 halaman ujian kelulusan Jilid 1 dengan penilaian pengampu sebelum masuk Jilid 2.' },
    ],
    totalPages: 40,
  },
  {
    level: 2,
    name: 'Jilid 2',
    arabicName: 'الْمُسْتَوَى الثَّانِي',
    subtitle: 'Huruf Bersambung, Harakat & Mad Thabi’i',
    description:
      'Memahami perubahan bentuk huruf di awal, tengah, dan akhir kata; menguasai Kasrah, Dhammah, Tanwin, dan membedakan bacaan pendek vs panjang 2 harakat (Mad Thabi’i).',
    targetFluency:
      'Lancar membaca kata bersambung berharakat lengkap (Fathah, Kasrah, Dhammah, Tanwin) dan konsisten membedakan bunyi pendek 1 ketukan dengan panjang 2 harakat.',
    guidelines: [
      'Kenali 6 huruf yang tidak bisa disambung ke kiri: ا د ذ ر ز و.',
      'Pastikan vokal Kasrah ("i") dan Dhammah ("u") terdengar murni, bukan "e" atau "o".',
      'Pada bagian Mad Thabi’i (Hal 24–38), disiplinkan panjang tepat 2 harakat (1 ayunan) tanpa memanjangkan huruf yang seharusnya pendek.',
      'Selesaikan Ujian Naik Level (Hal 39–40) dan serahkan kepada Guru/Pengampu untuk persetujuan masuk Jilid 3.',
    ],
    tiers: [
      { code: '2A', title: 'Huruf Bersambung Fathah', pageRange: 'Hal 1–8', summary: 'Bentuk awal, tengah, akhir dan latihan kata panjang.' },
      { code: '2B', title: 'Harakat Kasrah & Dhammah', pageRange: 'Hal 9–16', summary: 'Kombinasi vokal a-i-u dalam kata bersambung.' },
      { code: '2C', title: 'Tanwin (ـً ـٍ ـٌ)', pageRange: 'Hal 17–23', summary: 'Penguasaan bunyi an, in, un termasuk Ta Marbuthah.' },
      { code: '2D', title: 'Mad Thabi’i (Panjang 2 Harakat)', pageRange: 'Hal 24–32', summary: 'Alif, Ya sukun, Waw sukun, harakat berdiri & Alif Maqshurah.' },
      { code: '2E', title: 'Latihan Intensif Sambung, Tanwin & Mad', pageRange: 'Hal 33–38', summary: 'Latihan intensif kalimat, ayat pendek & simulasi EBTA Jilid 2.' },
      { code: '2U', title: 'Ujian Naik Level (Jilid 2 → 3)', pageRange: 'Hal 39–40', summary: '2 halaman ujian kelulusan Jilid 2 dengan penilaian pengampu sebelum masuk Jilid 3.' },
    ],
    totalPages: 40,
  },
  {
    level: 3,
    name: 'Jilid 3',
    arabicName: 'الْمُسْتَوَى الثَّالِث',
    subtitle: 'Sukun, Qalqalah, Tasydid & Hukum Tajwid',
    description:
      'Menguasai bacaan huruf mati (Sukun), pantulan Qalqalah, huruf Lin, penekanan Tasydid, Alif Lam Qamariyah/Syamsiyah, hukum Nun Sukun/Tanwin, Mim Sukun, serta hukum Ra & Lafdzul Jalalah.',
    targetFluency:
      'Mampu membaca rangkaian ayat Al-Qur’an pendek dengan hukum sukun, qalqalah, tasydid, dengung ghunnah, serta hukum Nun dan Mim Sukun secara tartil.',
    guidelines: [
      'Huruf Sukun dibaca mantap dan tidak memantul, KECUALI 5 huruf Qalqalah (ق ط ب ج د).',
      'Setiap Nun tasydid (نّ) dan Mim tasydid (مّ) wajib didengungkan selama 2–3 harakat.',
      'Bedakan dengan jelas 4 kondisi Nun Sukun/Tanwin: jelas (Idzhar), melebur (Idgham), berubah Mim (Iqlab), dan samar (Ikhfa).',
      'Selesaikan Ujian Naik Level (Hal 39–40) dan serahkan kepada Guru/Pengampu untuk validasi dengung, qalqalah, dan naik ke Jilid 4.',
    ],
    tiers: [
      { code: '3A', title: 'Sukun, Qalqalah & Huruf Lin', pageRange: 'Hal 1–8', summary: 'Ketukan huruf mati, pantulan Sughra/Kubra, dan bunyi au/ai.' },
      { code: '3B', title: 'Tasydid, Ghunnah & Alif Lam', pageRange: 'Hal 9–15', summary: 'Tekanan huruf ganda, dengung, dan Alif Lam Qamariyah/Syamsiyah.' },
      { code: '3C', title: 'Hukum Nun Sukun, Tanwin & Mim Sukun', pageRange: 'Hal 16–24', summary: 'Idzhar, Idgham, Iqlab, Ikhfa, serta hukum Mim Sukun.' },
      { code: '3D', title: 'Lafdzul Jalalah, Ra & Hamzah Washal', pageRange: 'Hal 25–32', summary: 'Bacaan tebal-tipis Allah dan Ra, Hamzah Washal & Idgham sukun.' },
      { code: '3E', title: 'Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3', pageRange: 'Hal 33–38', summary: 'Latihan tartil ayat surat-surat pendek dan simulasi EBTA Jilid 3.' },
      { code: '3U', title: 'Ujian Naik Level (Jilid 3 → 4)', pageRange: 'Hal 39–40', summary: '2 halaman ujian kelulusan Jilid 3 dengan penilaian pengampu sebelum masuk Jilid 4.' },
    ],
    totalPages: 40,
  },
  {
    level: 4,
    name: 'Jilid 4',
    arabicName: 'الْمُسْتَوَى الرَّابِع',
    subtitle: 'Tajwid Lanjutan, Waqaf & Mahir Al-Qur’an',
    description:
      'Tahap pematangan menuju kemahiran membaca Mushaf Al-Qur’an: Mad Far’i (4–6 harakat), Fawatihus Suwar, tanda Waqaf & Ibtida’, ayat Gharib, hingga tadarus surat pilihan dan ayat-ayat panjang.',
    targetFluency:
      'Mahir membaca Mushaf Al-Qur’an secara mandiri dengan tartil, panjang mad yang akurat, waqaf-ibtida’ yang tepat, dan kesadaran terhadap bacaan gharib.',
    guidelines: [
      'Seragamkan ukuran panjang Mad Far’i (4–5 harakat untuk Wajib/Jaiz, 6 harakat untuk Mad Lazim).',
      'Perhatikan tanda-tanda Waqaf (م، لا، ج، قلى، صلى، ؞ ؞) agar berhenti dan memulai kembali di tempat yang benar.',
      'Pelajari ayat-ayat Gharibah (Saktah, Imalah, Isymam, Tashil, Naql) sebagai bekal membaca 30 Juz.',
      'Pada tingkat 4U (Hal 39–40), selesaikan 2 halaman Ujian Akhir Khatam dan setorkan kepada Guru/Pengampu.',
    ],
    tiers: [
      { code: '4A', title: 'Mad Far’i (Bacaan Panjang Lanjutan)', pageRange: 'Hal 1–8', summary: 'Mad Wajib, Jaiz, Aridh Lissukun, Iwadh, Shilah, Badal & Tamkin.' },
      { code: '4B', title: 'Mad Lazim & Fawatihus Suwar', pageRange: 'Hal 9–15', summary: 'Bacaan 6 harakat dan huruf pembuka surat Al-Qur’an.' },
      { code: '4C', title: 'Waqaf, Ibtida’ & Bacaan Gharib', pageRange: 'Hal 16–22', summary: 'Tanda berhenti, Nun Wiqayah, Saktah, Imalah, Isymam & Tashil.' },
      { code: '4D', title: 'Praktik Tadarus Al-Qur’an Lancar', pageRange: 'Hal 23–32', summary: 'Tadarus surat pendek pilihan, Al-Baqarah 1–7, Ayat Kursi & Adh-Dhuha.' },
      { code: '4E', title: 'Pemantapan Tadarus Ayat Panjang & Pra-Khatam', pageRange: 'Hal 33–38', summary: 'Tadarus Al-Mulk, akhir Al-Baqarah, Al-Hasyr & persiapan khatam.' },
      { code: '4U', title: 'Ujian Akhir Khatam (Mahir Al-Qur’an)', pageRange: 'Hal 39–40', summary: '2 halaman ujian kelulusan akhir Jilid 4 dengan pengesahan pengampu.' },
    ],
    totalPages: 40,
  },
];

export const ALL_PAGES: IqraPage[] = [
  ...LEVEL_1_PAGES,
  ...LEVEL_2_PAGES,
  ...LEVEL_3_PAGES,
  ...LEVEL_4_PAGES,
];

export function getPagesByLevel(level: 1 | 2 | 3 | 4): IqraPage[] {
  switch (level) {
    case 1:
      return LEVEL_1_PAGES;
    case 2:
      return LEVEL_2_PAGES;
    case 3:
      return LEVEL_3_PAGES;
    case 4:
      return LEVEL_4_PAGES;
  }
}

export function getPage(level: 1 | 2 | 3 | 4, pageNumber: number): IqraPage {
  const pages = getPagesByLevel(level);
  const clamped = Math.max(1, Math.min(40, pageNumber));
  return pages[clamped - 1];
}

export function describeMasteryProgress(profile: UserProfile): {
  headline: string;
  detail: string;
  nextMilestone: string;
  overallPercent: number;
  levelCounts: Record<1 | 2 | 3 | 4, number>;
} {
  const levelCounts: Record<1 | 2 | 3 | 4, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const key of profile.completedPages) {
    const [lvlStr] = key.split('-');
    const lvl = Number(lvlStr) as 1 | 2 | 3 | 4;
    if (lvl >= 1 && lvl <= 4) {
      levelCounts[lvl] += 1;
    }
  }
  const totalCompleted = profile.completedPages.length;
  const overallPercent = Math.min(100, Math.round((totalCompleted / 160) * 100));
  const currentPage = getPage(profile.bookmarkLevel, profile.bookmarkPage);
  const levelInfo = LEVELS_INFO[profile.bookmarkLevel - 1];

  let proficiencyStage = '';
  if (totalCompleted === 0 && profile.bookmarkLevel === 1 && profile.bookmarkPage <= 1) {
    proficiencyStage =
      'Baru memulai langkah awal mengenal huruf Hijaiyah tunggal berharakat Fathah.';
  } else if (profile.bookmarkLevel === 1) {
    proficiencyStage =
      profile.bookmarkPage < 20
        ? 'Sedang mengenal huruf Hijaiyah tunggal berharakat Fathah dan makhraj dasarnya.'
        : profile.bookmarkPage >= 39
          ? 'Sedang menempuh Ujian Naik Level Jilid 1 (Halaman 39–40) untuk melangkah ke Jilid 2.'
          : 'Sudah mengenal 28 huruf Hijaiyah Fathah dan sedang melancarkan rangkaian kata sebelum huruf bersambung.';
  } else if (profile.bookmarkLevel === 2) {
    proficiencyStage =
      profile.bookmarkPage < 17
        ? 'Sudah menguasai huruf tunggal Fathah (Jilid 1), kini mahir huruf bersambung dan harakat Kasrah-Dhammah.'
        : profile.bookmarkPage >= 39
          ? 'Sedang menempuh Ujian Naik Level Jilid 2 (Halaman 39–40) untuk melangkah ke Jilid 3.'
          : 'Sudah menguasai harakat dasar & tanwin, sedang memantapkan bacaan panjang 2 harakat (Mad Thabi’i).';
  } else if (profile.bookmarkLevel === 3) {
    proficiencyStage =
      profile.bookmarkPage < 16
        ? 'Sudah menguasai harakat lengkap & Mad Thabi’i, kini sedang melatih Sukun, Qalqalah, Tasydid, dan Alif Lam.'
        : profile.bookmarkPage >= 39
          ? 'Sedang menempuh Ujian Naik Level Jilid 3 (Halaman 39–40) untuk melangkah ke Jilid 4.'
          : 'Sudah menguasai bacaan Sukun & Tasydid, kini mendalami hukum Nun Sukun, Tanwin, Mim Sukun, dan hukum Ra.';
  } else {
    proficiencyStage =
      profile.bookmarkPage < 23
        ? 'Sudah menguasai kaidah dasar tajwid (Jilid 1–3), kini mempelajari Mad Far’i, tanda Waqaf, dan bacaan Gharib.'
        : profile.bookmarkPage >= 39
          ? 'Sedang menempuh Ujian Akhir Khatam Jilid 4 (Halaman 39–40) menuju kemahiran membaca Mushaf Al-Qur’an.'
          : 'Sudah berada pada tahap mahir tadarus ayat dan surat Al-Qur’an secara tartil dan lancar.';
  }

  const nextMilestone =
    profile.bookmarkPage < 39
      ? `Target berikutnya: menyelesaikan Halaman ${profile.bookmarkPage + 1} (${levelInfo.name}) hingga Ujian Naik Level (Hal 39–40).`
      : profile.bookmarkPage === 39
        ? `Target berikutnya: menuntaskan Ujian Naik Level Bagian 2 (Halaman 40) pada ${levelInfo.name}.`
        : profile.bookmarkLevel < 4
          ? `Target berikutnya: menyelesaikan penilaian Ujian Naik Level ${levelInfo.name} bersama pengampu lalu naik ke Jilid ${profile.bookmarkLevel + 1}.`
          : 'Target berikutnya: menyelesaikan penilaian Ujian Akhir Khatam Jilid 4 & tadarus mandiri Mushaf Al-Qur’an 30 Juz.';

  return {
    headline: `Tanda Batas: ${levelInfo.name} · Halaman ${profile.bookmarkPage} dari 40`,
    detail: `${proficiencyStage} Total halaman dikuasai: ${totalCompleted} dari 160 halaman (${overallPercent}%).`,
    nextMilestone,
    overallPercent,
    levelCounts,
  };
}

export type ExamProgressionStatus =
  | 'not_started'
  | 'pending'
  | 'passed'
  | 'failed'
  | 'passed_self';

export interface LevelExamSummary {
  level: 1 | 2 | 3 | 4;
  status: ExamProgressionStatus;
  completedExamPages: boolean;
  hasTeacherAssigned: boolean;
  latestSubmission?: TeacherSubmission;
  isNextLevelUnlocked: boolean;
}

export function getLevelProgressionMap(
  profile: UserProfile,
  submissions: TeacherSubmission[]
): Record<1 | 2 | 3 | 4, LevelExamSummary> {
  const hasTeacherAssigned = Boolean(profile.teacherEmail?.trim());
  const result = {} as Record<1 | 2 | 3 | 4, LevelExamSummary>;

  for (const lvl of [1, 2, 3, 4] as const) {
    const examSubs = submissions
      .filter(
        (s) =>
          s.level === lvl &&
          (s.submissionType === 'exam' || s.page >= 39)
      )
      .sort((a, b) => b.createdAtMs - a.createdAtMs);

    const latestSubmission = examSubs[0];
    const completedExamPages =
      profile.completedPages.includes(`${lvl}-39`) &&
      profile.completedPages.includes(`${lvl}-40`);

    let status: ExamProgressionStatus = 'not_started';
    if (latestSubmission) {
      if (
        latestSubmission.examDecision === 'passed' ||
        (latestSubmission.status === 'reviewed' &&
          latestSubmission.examDecision !== 'failed')
      ) {
        status = 'passed';
      } else if (
        latestSubmission.examDecision === 'failed' ||
        latestSubmission.status === 'needs_practice'
      ) {
        status = 'failed';
      } else {
        status = 'pending';
      }
    } else if (!hasTeacherAssigned && completedExamPages) {
      status = 'passed_self';
    }

    const isNextLevelUnlocked =
      status === 'passed' || status === 'passed_self';

    result[lvl] = {
      level: lvl,
      status,
      completedExamPages,
      hasTeacherAssigned,
      latestSubmission,
      isNextLevelUnlocked,
    };
  }

  return result;
}

export const HIJAIYAH_LETTERS: HijaiyahLetter[] = [
  { letter: 'ا', name: 'Alif', fathah: 'اَ', kasrah: 'اِ', dhammah: 'اُ', latinBase: 'A / I / U', makhrajGroup: 'Al-Jauf', makhrajDetail: 'Rongga mulut & tenggorokan' },
  { letter: 'ب', name: 'Ba', fathah: 'بَ', kasrah: 'بِ', dhammah: 'بُ', latinBase: 'Ba / Bi / Bu', makhrajGroup: 'Asy-Syafatan', makhrajDetail: 'Merapatkan kedua bibir' },
  { letter: 'ت', name: 'Ta', fathah: 'تَ', kasrah: 'تِ', dhammah: 'تُ', latinBase: 'Ta / Ti / Tu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke pangkal gigi seri atas' },
  { letter: 'ث', name: 'Tsa', fathah: 'ثَ', kasrah: 'ثِ', dhammah: 'ثُ', latinBase: 'Tsa / Tsi / Tsu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah menyentuh ujung gigi seri atas' },
  { letter: 'ج', name: 'Jim', fathah: 'جَ', kasrah: 'جِ', dhammah: 'جُ', latinBase: 'Ja / Ji / Ju', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Tengah lidah ke langit-langit atas' },
  { letter: 'ح', name: 'Ha', fathah: 'حَ', kasrah: 'حِ', dhammah: 'حُ', latinBase: 'Ha / Hi / Hu', makhrajGroup: 'Al-Halq', makhrajDetail: 'Tengah tenggorokan (bersih/nyaring)' },
  { letter: 'خ', name: 'Kha', fathah: 'خَ', kasrah: 'خِ', dhammah: 'خُ', latinBase: 'Kha / Khi / Khu', makhrajGroup: 'Al-Halq', makhrajDetail: 'Ujung tenggorokan bagian atas' },
  { letter: 'د', name: 'Dal', fathah: 'دَ', kasrah: 'دِ', dhammah: 'دُ', latinBase: 'Da / Di / Du', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke pangkal gigi seri atas' },
  { letter: 'ذ', name: 'Dzal', fathah: 'ذَ', kasrah: 'ذِ', dhammah: 'ذُ', latinBase: 'Dza / Dzi / Dzu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke ujung gigi seri atas' },
  { letter: 'ر', name: 'Ra', fathah: 'رَ', kasrah: 'رِ', dhammah: 'رُ', latinBase: 'Ra / Ri / Ru', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Punggung ujung lidah ke gusi atas' },
  { letter: 'ز', name: 'Zay', fathah: 'زَ', kasrah: 'زِ', dhammah: 'زُ', latinBase: 'Za / Zi / Zu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah dekat gigi seri bawah (berdesis)' },
  { letter: 'س', name: 'Sin', fathah: 'سَ', kasrah: 'سِ', dhammah: 'سُ', latinBase: 'Sa / Si / Su', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah dekat gigi seri bawah (tipis)' },
  { letter: 'ش', name: 'Syin', fathah: 'شَ', kasrah: 'شِ', dhammah: 'شُ', latinBase: 'Sya / Syi / Syu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Tengah lidah (menyebar angin)' },
  { letter: 'ص', name: 'Shad', fathah: 'صَ', kasrah: 'صِ', dhammah: 'صُ', latinBase: 'Sha / Shi / Shu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah + pangkal lidah terangkat (tebal)' },
  { letter: 'ض', name: 'Dhad', fathah: 'ضَ', kasrah: 'ضِ', dhammah: 'ضُ', latinBase: 'Dha / Dhi / Dhu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Sisi lidah menempel ke geraham atas' },
  { letter: 'ط', name: 'Tha', fathah: 'طَ', kasrah: 'طِ', dhammah: 'طُ', latinBase: 'Tha / Thi / Thu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke pangkal gigi seri atas (tebal)' },
  { letter: 'ظ', name: 'Zha', fathah: 'ظَ', kasrah: 'ظِ', dhammah: 'ظُ', latinBase: 'Zha / Zhi / Zhu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke ujung gigi seri atas (tebal)' },
  { letter: 'ع', name: 'Ain', fathah: 'عَ', kasrah: 'عِ', dhammah: 'عُ', latinBase: '‘A / ‘I / ‘U', makhrajGroup: 'Al-Halq', makhrajDetail: 'Tengah tenggorokan' },
  { letter: 'غ', name: 'Ghain', fathah: 'غَ', kasrah: 'غِ', dhammah: 'غُ', latinBase: 'Gha / Ghi / Ghu', makhrajGroup: 'Al-Halq', makhrajDetail: 'Ujung tenggorokan bagian atas' },
  { letter: 'ف', name: 'Fa', fathah: 'فَ', kasrah: 'فِ', dhammah: 'فُ', latinBase: 'Fa / Fi / Fu', makhrajGroup: 'Asy-Syafatan', makhrajDetail: 'Ujung gigi seri atas ke bibir bawah dalam' },
  { letter: 'ق', name: 'Qaf', fathah: 'قَ', kasrah: 'قِ', dhammah: 'قُ', latinBase: 'Qa / Qi / Qu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Pangkal lidah belakang ke langit-langit lunak' },
  { letter: 'ك', name: 'Kaf', fathah: 'كَ', kasrah: 'كِ', dhammah: 'كُ', latinBase: 'Ka / Ki / Ku', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Pangkal lidah depan sedikit dari Qaf' },
  { letter: 'ل', name: 'Lam', fathah: 'لَ', kasrah: 'لِ', dhammah: 'لُ', latinBase: 'La / Li / Lu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Tepi ujung lidah ke gusi atas' },
  { letter: 'م', name: 'Mim', fathah: 'مَ', kasrah: 'مِ', dhammah: 'مُ', latinBase: 'Ma / Mi / Mu', makhrajGroup: 'Asy-Syafatan', makhrajDetail: 'Merapatkan kedua bibir dengan dengung ringan' },
  { letter: 'ن', name: 'Nun', fathah: 'نَ', kasrah: 'نِ', dhammah: 'نُ', latinBase: 'Na / Ni / Nu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Ujung lidah ke gusi atas + dengung' },
  { letter: 'و', name: 'Waw', fathah: 'وَ', kasrah: 'وِ', dhammah: 'وُ', latinBase: 'Wa / Wi / Wu', makhrajGroup: 'Asy-Syafatan', makhrajDetail: 'Memoncongkan kedua bibir' },
  { letter: 'ه', name: 'Ha', fathah: 'هَ', kasrah: 'هِ', dhammah: 'هُ', latinBase: 'Ha / Hi / Hu', makhrajGroup: 'Al-Halq', makhrajDetail: 'Pangkal tenggorokan (lembut dari dada)' },
  { letter: 'ي', name: 'Ya', fathah: 'يَ', kasrah: 'يِ', dhammah: 'يُ', latinBase: 'Ya / Yi / Yu', makhrajGroup: 'Al-Lisan', makhrajDetail: 'Tengah lidah tanpa menempel langit-langit' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-1',
    level: 1,
    prompt: 'Manakah huruf yang dibunyikan "Tsa" (ujung lidah menyentuh ujung gigi seri atas)?',
    audioToPlay: 'ثَ',
    options: [
      { id: 'a', label: 'Titik dua di atas', arabic: 'تَ' },
      { id: 'b', label: 'Titik tiga di atas', arabic: 'ثَ' },
      { id: 'c', label: 'Titik satu di bawah', arabic: 'بَ' },
      { id: 'd', label: 'Tanpa titik', arabic: 'حَ' },
    ],
    correctOptionId: 'b',
    explanation: 'Huruf ثَ (Tsa) memiliki tiga titik di atas dan dilafalkan lembut dengan ujung lidah menyentuh ujung gigi seri atas.',
  },
  {
    id: 'q1-2',
    level: 1,
    prompt: 'Manakah huruf yang keluar dari tengah tenggorokan (bersih/halus tanpa titik)?',
    arabicDisplay: 'Ha (ح)',
    options: [
      { id: 'a', label: 'Jim', arabic: 'جَ' },
      { id: 'b', label: 'Kha', arabic: 'خَ' },
      { id: 'c', label: 'Ha', arabic: 'حَ' },
      { id: 'd', label: 'Ghain', arabic: 'غَ' },
    ],
    correctOptionId: 'c',
    explanation: 'Huruf حَ tidak memiliki titik dan keluar dari tengah tenggorokan dengan suara bersih.',
  },
  {
    id: 'q1-3',
    level: 1,
    prompt: 'Bagaimana bunyi bacaan rangkaian huruf Fathah berikut?',
    arabicDisplay: 'كَ تَ بَ',
    options: [
      { id: 'a', label: 'Ka Ta Ba (pendek semua)' },
      { id: 'b', label: 'Kaa Ta Ba (panjang di awal)' },
      { id: 'c', label: 'Ka Ti Bu' },
      { id: 'd', label: 'Qa Ta Ba' },
    ],
    correctOptionId: 'a',
    explanation: 'Pada Jilid 1 semua huruf berharakat Fathah dibaca pendek satu ketukan tegas: Ka Ta Ba.',
  },
  {
    id: 'q2-1',
    level: 2,
    prompt: 'Manakah kelompok huruf yang TIDAK bisa menyambung dengan huruf setelahnya (ke kiri)?',
    options: [
      { id: 'a', label: 'ا د ذ ر ز و' },
      { id: 'b', label: 'ب ت ث ن ي' },
      { id: 'c', label: 'ج ح خ ع غ' },
      { id: 'd', label: 'س ش ص ض' },
    ],
    correctOptionId: 'a',
    explanation: 'Keenam huruf ا د ذ ر ز و hanya dapat disambung dari kanan, tidak dapat disambung ke huruf berikutnya.',
  },
  {
    id: 'q2-2',
    level: 2,
    prompt: 'Kata manakah yang mengandung bacaan Mad Thabi’i (panjang 2 harakat)?',
    options: [
      { id: 'a', label: 'كَتَبَ', arabic: 'كَتَبَ' },
      { id: 'b', label: 'قَالَ', arabic: 'قَالَ' },
      { id: 'c', label: 'عَمِلَ', arabic: 'عَمِلَ' },
      { id: 'd', label: 'نَصَرَ', arabic: 'نَصَرَ' },
    ],
    correctOptionId: 'b',
    explanation: 'Pada kata قَالَ terdapat huruf Qaf Fathah diikuti Alif, sehingga dibaca panjang 2 harakat: Qaa-la.',
  },
  {
    id: 'q2-3',
    level: 2,
    prompt: 'Bagaimana cara membaca Tanwin Fathatain pada kata رَحْمَةً?',
    arabicDisplay: 'رَحْمَةً',
    options: [
      { id: 'a', label: 'Rah-ma-tun' },
      { id: 'b', label: 'Rah-ma-tin' },
      { id: 'c', label: 'Rah-ma-tan' },
      { id: 'd', label: 'Rah-ma-taa' },
    ],
    correctOptionId: 'c',
    explanation: 'Fathatain (ـً) berbunyi "an", sehingga Ta Marbuthah bertanwin dibaca "tan": Rah-ma-tan.',
  },
  {
    id: 'q3-1',
    level: 3,
    prompt: 'Lima huruf apakah yang harus memantul (Qalqalah) ketika berharakat Sukun?',
    options: [
      { id: 'a', label: 'ق ط ب ج د' },
      { id: 'b', label: 'ي ن م و ل' },
      { id: 'c', label: 'ء هـ ع ح غ خ' },
      { id: 'd', label: 'س ش ص ض ظ' },
    ],
    correctOptionId: 'a',
    explanation: 'Huruf Qalqalah adalah Qaf, Tha, Ba, Jim, dan Dal (disingkat baju di thoqo).',
  },
  {
    id: 'q3-2',
    level: 3,
    prompt: 'Hukum bacaan apakah yang berlaku pada potongan kata مِنْ بَعْدِ?',
    arabicDisplay: 'مِنْ بَعْدِ',
    options: [
      { id: 'a', label: 'Idzhar Halqi' },
      { id: 'b', label: 'Iqlab (berubah bunyi Mim dengung)' },
      { id: 'c', label: 'Idgham Bilaghunnah' },
      { id: 'd', label: 'Idzhar Syafawi' },
    ],
    correctOptionId: 'b',
    explanation: 'Nun sukun bertemu Ba (ب) dihukumi Iqlab: suara Nun berubah menjadi Mim yang didengungkan.',
  },
  {
    id: 'q3-3',
    level: 3,
    prompt: 'Bagaimana membaca kata الشَّمْسُ?',
    arabicDisplay: 'اَلشَّمْسُ',
    options: [
      { id: 'a', label: 'Al-syam-su (Lam jelas)' },
      { id: 'b', label: 'Asy-syam-su (Alif Lam Syamsiyah)' },
      { id: 'c', label: 'As-sam-su' },
      { id: 'd', label: 'Al-syam-si' },
    ],
    correctOptionId: 'b',
    explanation: 'Syin adalah huruf Syamsiyah, sehingga Lam dileburkan ke Syin yang bertasydid: Asy-syam-su.',
  },
  {
    id: 'q4-1',
    level: 4,
    prompt: 'Berapa harakat panjang bacaan Mad Wajib Muttashil seperti pada kata السَّمَاءِ?',
    arabicDisplay: 'السَّمَاءِ',
    options: [
      { id: 'a', label: '1 harakat' },
      { id: 'b', label: '2 harakat' },
      { id: 'c', label: '4–5 harakat' },
      { id: 'd', label: 'Tidak dipanjangkan' },
    ],
    correctOptionId: 'c',
    explanation: 'Mad Thabi’i bertemu Hamzah dalam satu kata (Mad Wajib Muttashil) dibaca panjang 4–5 harakat.',
  },
  {
    id: 'q4-2',
    level: 4,
    prompt: 'Apa arti tanda Waqaf (لا) di tengah ayat Al-Qur’an?',
    arabicDisplay: 'لا',
    options: [
      { id: 'a', label: 'Wajib berhenti' },
      { id: 'b', label: 'Dilarang berhenti (lanjutkan bacaan)' },
      { id: 'c', label: 'Berhenti sejenak tanpa napas' },
      { id: 'd', label: 'Tanda akhir surat' },
    ],
    correctOptionId: 'b',
    explanation: 'Tanda لا (Laa waqfa fih) menandakan sebaiknya tidak berhenti di tempat tersebut karena makna kalimat belum selesai.',
  },
  {
    id: 'q4-3',
    level: 4,
    prompt: 'Bagaimana membaca pembuka surat يٰسٓ dengan benar?',
    arabicDisplay: 'يٰسٓ',
    options: [
      { id: 'a', label: 'Ya-sa (pendek semua)' },
      { id: 'b', label: 'Yaa (2 harakat) Siiiiiin (6 harakat)' },
      { id: 'c', label: 'Yaa-siin (2-2 harakat)' },
      { id: 'd', label: 'Ya-si-na' },
    ],
    correctOptionId: 'b',
    explanation: 'Huruf Ya termasuk kelompok حَيٌّ طَهُرَ (2 harakat), sedangkan Sin termasuk نَقَصَ عَسَلُكُمْ (Mad Lazim Harfi 6 harakat).',
  },
];
