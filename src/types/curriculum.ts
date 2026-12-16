export type Gender = 'Laki-laki' | 'Perempuan';

export interface ArabicTile {
  arabic: string;
  latin: string;
  note?: string;
}

export interface IqraPage {
  level: 1 | 2 | 3 | 4;
  pageNumber: number;
  tierCode: string;
  tierTitle: string;
  title: string;
  instruction: string;
  makhrajFocus: string;
  rows: ArabicTile[][];
  recitationSample: string;
  isEvaluation?: boolean;
  isExamPage?: boolean;
  examPart?: 1 | 2;
}

export interface LevelTierInfo {
  code: string;
  title: string;
  pageRange: string;
  summary: string;
}

export interface LevelInfo {
  level: 1 | 2 | 3 | 4;
  name: string;
  arabicName: string;
  subtitle: string;
  description: string;
  targetFluency: string;
  guidelines: string[];
  tiers: LevelTierInfo[];
  totalPages: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  gender: Gender;
  age: number;
  bookmarkLevel: 1 | 2 | 3 | 4;
  bookmarkPage: number;
  completedPages: string[]; // e.g. ["1-1", "1-2"]
  dailyGoalPages: number;
  streakDays: number;
  lastPracticeDate: string; // YYYY-MM-DD
  teacherEmail: string;
  teacherName: string;
}

export interface ReadingHistoryEntry {
  id: string;
  uid: string;
  level: 1 | 2 | 3 | 4;
  page: number;
  tierTitle: string;
  activityType: 'read' | 'ai_check' | 'quiz' | 'submission';
  score: number;
  note: string;
  createdAtMs: number;
}

export interface RecitationEvaluation {
  isCorrect: boolean;
  accuracyScore: number;
  heardTranscription: string;
  makhrajFeedback: string;
  harakatTajwidFeedback: string;
  encouragement: string;
}

export interface TeacherSubmission {
  id: string;
  studentUid: string;
  studentName: string;
  studentGender: Gender;
  studentAge: number;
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
  status: 'pending' | 'reviewed' | 'needs_practice';
  examDecision: '' | 'passed' | 'failed';
  teacherFeedback: string;
  teacherGrade: '' | 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Perlu Latihan';
  reviewedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface HijaiyahLetter {
  letter: string;
  name: string;
  fathah: string;
  kasrah: string;
  dhammah: string;
  latinBase: string;
  makhrajGroup: 'Al-Jauf' | 'Al-Halq' | 'Al-Lisan' | 'Asy-Syafatan';
  makhrajDetail: string;
}

export interface QuizQuestion {
  id: string;
  level: 1 | 2 | 3 | 4;
  prompt: string;
  arabicDisplay?: string;
  audioToPlay?: string;
  options: { id: string; label: string; arabic?: string }[];
  correctOptionId: string;
  explanation: string;
}
