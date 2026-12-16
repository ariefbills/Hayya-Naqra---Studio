# Security Specification — Hayya Naqra'

## 1. Data Invariants
1. User profiles at `/users/{userId}` can only be read, created, or updated by the authenticated owner (`request.auth.uid == userId`) with verified Google email (`request.auth.token.email_verified == true`), or read by an admin.
2. Reading history entries at `/users/{userId}/history/{historyId}` require the parent `/users/{userId}` document to exist (Master Gate), belong strictly to `userId`, and cannot be altered after creation.
3. Teacher submissions at `/submissions/{submissionId}` can only be created by the authenticated student (`studentUid == request.auth.uid`) with initial `status == 'pending'`, empty `teacherFeedback`, empty `teacherGrade`, and empty `reviewedByUid`.
4. Only the assigned teacher (`request.auth.token.email == existing().teacherEmail` with `email_verified == true`) or an admin can transition a submission from `'pending'` or `'needs_practice'` to `'reviewed'` or `'needs_practice'`, updating only review fields (`status`, `teacherFeedback`, `teacherGrade`, `reviewedByUid`, `updatedAt`). Once `status == 'reviewed'`, the submission is terminally locked against further edits (except admin override).
5. All `createdAt` and `updatedAt` fields must equal `request.time`, and immutable fields (`uid`, `studentUid`, `createdAt`, `level`, `page`) cannot change on update.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated create on `/users/u1` -> PERMISSION_DENIED
2. Unverified email user creating `/users/u1` -> PERMISSION_DENIED
3. Identity spoofing: User A creating `/users/u1` with `uid: "userB"` -> PERMISSION_DENIED
4. Shadow field injection: Adding `isAdmin: true` to `/users/u1` -> PERMISSION_DENIED
5. Invalid bookmark range: `bookmarkLevel: 9` or `bookmarkPage: 99` -> PERMISSION_DENIED
6. Array poisoning: `completedPages` with > 120 elements or non-string first element -> PERMISSION_DENIED
7. Fake timestamp: `createdAt` set to client ISO string instead of `request.time` -> PERMISSION_DENIED
8. Resource poisoning: Document ID exceeding 128 chars or containing spaces/slashes -> PERMISSION_DENIED
9. Orphaned history write: Writing `/users/nonexistent/history/h1` without parent user doc -> PERMISSION_DENIED
10. State shortcutting: Student creating `/submissions/s1` with `status: "reviewed"` and `teacherGrade: "Mumtaz"` -> PERMISSION_DENIED
11. Unauthorized teacher review: Random signed-in user reviewing a submission whose `teacherEmail` belongs to someone else -> PERMISSION_DENIED
12. Terminal state tampering: Modifying a submission after `status == "reviewed"` -> PERMISSION_DENIED
