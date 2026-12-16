import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  Gender,
  ReadingHistoryEntry,
  TeacherSubmission,
  UserProfile,
} from '../types/curriculum';

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function clampInt(value: number, min: number, max: number): number {
  const rounded = Math.round(Number.isFinite(value) ? value : min);
  return Math.max(min, Math.min(max, rounded));
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      uid: String(d.uid || uid),
      name: String(d.name || ''),
      gender: d.gender === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
      age: Number(d.age || 10),
      bookmarkLevel: clampInt(Number(d.bookmarkLevel || 1), 1, 4) as 1 | 2 | 3 | 4,
      bookmarkPage: clampInt(Number(d.bookmarkPage || 1), 1, 40),
      completedPages: Array.isArray(d.completedPages)
        ? d.completedPages.map(String).slice(0, 160)
        : [],
      dailyGoalPages: clampInt(Number(d.dailyGoalPages || 2), 1, 40),
      streakDays: clampInt(Number(d.streakDays || 0), 0, 10000),
      lastPracticeDate: String(d.lastPracticeDate || ''),
      teacherEmail: String(d.teacherEmail || ''),
      teacherName: String(d.teacherName || ''),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const path = `users/${profile.uid}`;
  try {
    const ref = doc(db, 'users', profile.uid);
    const existing = await getDoc(ref);
    const payload = {
      uid: sanitizeString(profile.uid, 128),
      name: sanitizeString(profile.name || 'Santri', 100),
      gender: (profile.gender === 'Perempuan' ? 'Perempuan' : 'Laki-laki') as Gender,
      age: clampInt(profile.age, 3, 120),
      bookmarkLevel: clampInt(profile.bookmarkLevel, 1, 4),
      bookmarkPage: clampInt(profile.bookmarkPage, 1, 40),
      completedPages: profile.completedPages.map((p) => sanitizeString(p, 12)).slice(0, 160),
      dailyGoalPages: clampInt(profile.dailyGoalPages || 2, 1, 40),
      streakDays: clampInt(profile.streakDays || 0, 0, 10000),
      lastPracticeDate: sanitizeString(profile.lastPracticeDate || '', 20),
      teacherEmail: sanitizeString(profile.teacherEmail || '', 150).toLowerCase(),
      teacherName: sanitizeString(profile.teacherName || '', 100),
      updatedAt: serverTimestamp(),
    };

    if (!existing.exists()) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function addReadingHistory(
  uid: string,
  entry: Omit<ReadingHistoryEntry, 'id' | 'uid' | 'createdAtMs'>
): Promise<ReadingHistoryEntry> {
  const path = `users/${uid}/history`;
  try {
    const docRef = await addDoc(collection(db, 'users', uid, 'history'), {
      uid: sanitizeString(uid, 128),
      level: clampInt(entry.level, 1, 4),
      page: clampInt(entry.page, 1, 40),
      tierTitle: sanitizeString(entry.tierTitle || 'Latihan', 120),
      activityType: entry.activityType,
      score: clampInt(entry.score, 0, 100),
      note: sanitizeString(entry.note || '', 500),
      createdAt: serverTimestamp(),
    });
    return {
      id: docRef.id,
      uid,
      ...entry,
      createdAtMs: Date.now(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchReadingHistory(uid: string): Promise<ReadingHistoryEntry[]> {
  const path = `users/${uid}/history`;
  try {
    const q = query(
      collection(db, 'users', uid, 'history'),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const ts = d.createdAt as Timestamp | undefined;
      return {
        id: docSnap.id,
        uid: String(d.uid || uid),
        level: clampInt(Number(d.level || 1), 1, 4) as 1 | 2 | 3 | 4,
        page: clampInt(Number(d.page || 1), 1, 40),
        tierTitle: String(d.tierTitle || ''),
        activityType: (d.activityType || 'read') as ReadingHistoryEntry['activityType'],
        score: Number(d.score || 0),
        note: String(d.note || ''),
        createdAtMs: ts?.toMillis ? ts.toMillis() : Date.now(),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createTeacherSubmission(
  profile: UserProfile,
  payload: {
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
  }
): Promise<TeacherSubmission> {
  const path = 'submissions';
  try {
    // Master Gate in firestore.rules requires /users/{uid} to exist before submission creation
    await saveUserProfile(profile);

    const normalizedTeacherEmail = sanitizeString(payload.teacherEmail, 150).toLowerCase();
    const safeAudio =
      payload.audioDataUrl.length <= 255000 ? payload.audioDataUrl : '';
    const subType = payload.submissionType === 'exam' ? 'exam' : 'regular';

    const docRef = await addDoc(collection(db, 'submissions'), {
      studentUid: sanitizeString(profile.uid, 128),
      studentName: sanitizeString(profile.name, 100),
      studentGender: profile.gender,
      studentAge: clampInt(profile.age, 3, 120),
      teacherEmail: normalizedTeacherEmail,
      teacherName: sanitizeString(payload.teacherName || 'Ustadz/Ustadzah', 100),
      level: clampInt(payload.level, 1, 4),
      page: clampInt(payload.page, 1, 40),
      pageTitle: sanitizeString(payload.pageTitle, 150),
      submissionType: subType,
      arabicSample: sanitizeString(payload.arabicSample, 500),
      studentNote: sanitizeString(payload.studentNote, 500),
      aiScore: clampInt(payload.aiScore, 0, 100),
      aiSummary: sanitizeString(payload.aiSummary, 600),
      audioDataUrl: safeAudio,
      status: 'pending',
      examDecision: '',
      teacherFeedback: '',
      teacherGrade: '',
      reviewedByUid: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id: docRef.id,
      studentUid: profile.uid,
      studentName: profile.name,
      studentGender: profile.gender,
      studentAge: profile.age,
      teacherEmail: normalizedTeacherEmail,
      teacherName: payload.teacherName || 'Ustadz/Ustadzah',
      level: payload.level,
      page: payload.page,
      pageTitle: payload.pageTitle,
      submissionType: subType,
      arabicSample: payload.arabicSample,
      studentNote: payload.studentNote,
      aiScore: payload.aiScore,
      aiSummary: payload.aiSummary,
      audioDataUrl: safeAudio,
      status: 'pending',
      examDecision: '',
      teacherFeedback: '',
      teacherGrade: '',
      reviewedByUid: '',
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

function mapSubmissionDoc(docSnap: { id: string; data: () => Record<string, unknown> }): TeacherSubmission {
  const d = docSnap.data();
  const createdTs = d.createdAt as Timestamp | undefined;
  const updatedTs = d.updatedAt as Timestamp | undefined;
  const pageNum = clampInt(Number(d.page || 1), 1, 40);
  return {
    id: docSnap.id,
    studentUid: String(d.studentUid || ''),
    studentName: String(d.studentName || ''),
    studentGender: d.studentGender === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
    studentAge: Number(d.studentAge || 10),
    teacherEmail: String(d.teacherEmail || ''),
    teacherName: String(d.teacherName || ''),
    level: clampInt(Number(d.level || 1), 1, 4) as 1 | 2 | 3 | 4,
    page: pageNum,
    pageTitle: String(d.pageTitle || ''),
    submissionType:
      d.submissionType === 'exam' || pageNum >= 39 ? 'exam' : 'regular',
    arabicSample: String(d.arabicSample || ''),
    studentNote: String(d.studentNote || ''),
    aiScore: Number(d.aiScore || 0),
    aiSummary: String(d.aiSummary || ''),
    audioDataUrl: String(d.audioDataUrl || ''),
    status: (d.status || 'pending') as TeacherSubmission['status'],
    examDecision: (d.examDecision || '') as TeacherSubmission['examDecision'],
    teacherFeedback: String(d.teacherFeedback || ''),
    teacherGrade: (d.teacherGrade || '') as TeacherSubmission['teacherGrade'],
    reviewedByUid: String(d.reviewedByUid || ''),
    createdAtMs: createdTs?.toMillis ? createdTs.toMillis() : Date.now(),
    updatedAtMs: updatedTs?.toMillis ? updatedTs.toMillis() : Date.now(),
  };
}

export async function fetchStudentSubmissions(uid: string): Promise<TeacherSubmission[]> {
  const path = 'submissions';
  try {
    const q = query(
      collection(db, 'submissions'),
      where('studentUid', '==', uid),
      limit(40)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map(mapSubmissionDoc)
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchTeacherInbox(teacherEmail: string): Promise<TeacherSubmission[]> {
  const path = 'submissions';
  try {
    const normalized = teacherEmail.trim().toLowerCase();
    const q = query(
      collection(db, 'submissions'),
      where('teacherEmail', '==', normalized),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map(mapSubmissionDoc)
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function submitTeacherReview(
  submissionId: string,
  reviewerUid: string,
  review: {
    status: 'reviewed' | 'needs_practice';
    examDecision: '' | 'passed' | 'failed';
    teacherGrade: 'Mumtaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Perlu Latihan';
    teacherFeedback: string;
  }
): Promise<void> {
  const path = `submissions/${submissionId}`;
  try {
    await updateDoc(doc(db, 'submissions', submissionId), {
      status: review.status,
      examDecision: review.examDecision,
      teacherGrade: review.teacherGrade,
      teacherFeedback: sanitizeString(review.teacherFeedback, 1000),
      reviewedByUid: sanitizeString(reviewerUid, 128),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}
