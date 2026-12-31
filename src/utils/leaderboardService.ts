import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from './firebase';
import {
  LEADERBOARD_COLLECTION,
  LEADERBOARD_LIMIT,
  clampInt,
  sanitizeAvatarEmoji,
  sanitizeDisplayName,
  sanitizeRegionTag,
  sanitizeWeekKey,
  type LeaderboardEntry,
  type LocalLeaderboardMetrics,
} from './leaderboard';

function parseEntry(id: string, data: Record<string, unknown>): LeaderboardEntry | null {
  if (!data || typeof data.userId !== 'string' || typeof data.displayName !== 'string') {
    return null;
  }
  return {
    userId: id,
    displayName: sanitizeDisplayName(data.displayName),
    avatarEmoji:
      typeof data.avatarEmoji === 'string' ? sanitizeAvatarEmoji(data.avatarEmoji) : '🦚',
    regionTag:
      typeof data.regionTag === 'string' ? sanitizeRegionTag(data.regionTag, 'IN') : 'IN',
    bestPercentage:
      typeof data.bestPercentage === 'number' ? clampInt(data.bestPercentage, 0, 100) : 0,
    totalQuizzes:
      typeof data.totalQuizzes === 'number' ? clampInt(data.totalQuizzes, 0, 100000) : 0,
    totalCorrect:
      typeof data.totalCorrect === 'number' ? clampInt(data.totalCorrect, 0, 1000000) : 0,
    currentStreak:
      typeof data.currentStreak === 'number' ? clampInt(data.currentStreak, 0, 10000) : 0,
    longestStreak:
      typeof data.longestStreak === 'number' ? clampInt(data.longestStreak, 0, 10000) : 0,
    checkInStreak:
      typeof data.checkInStreak === 'number' ? clampInt(data.checkInStreak, 0, 10000) : 0,
    totalXp: typeof data.totalXp === 'number' ? clampInt(data.totalXp, 0, 10000000) : 0,
    weeklyXp: typeof data.weeklyXp === 'number' ? clampInt(data.weeklyXp, 0, 10000000) : 0,
    weekKey:
      typeof data.weekKey === 'string' && /^[0-9]{4}-W[0-9]{2}$/.test(data.weekKey)
        ? data.weekKey
        : '',
    isPublic: data.isPublic === true,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

/** One-time bounded list query strictly scoped to public opt-in entries. */
export async function fetchPublicLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, LEADERBOARD_COLLECTION),
      where('isPublic', '==', true),
      limit(LEADERBOARD_LIMIT),
    );
    const snap = await getDocs(q);
    const entries: LeaderboardEntry[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseEntry(docSnap.id, docSnap.data() as Record<string, unknown>);
      if (parsed && parsed.isPublic) {
        entries.push(parsed);
      }
    });
    return entries;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, LEADERBOARD_COLLECTION);
  }
}

export async function fetchMyLeaderboardEntry(uid: string): Promise<LeaderboardEntry | null> {
  if (!uid) return null;
  const path = `${LEADERBOARD_COLLECTION}/${uid}`;
  try {
    const snap = await getDoc(doc(db, LEADERBOARD_COLLECTION, uid));
    if (!snap.exists()) return null;
    return parseEntry(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export interface UpsertLeaderboardPayload {
  displayName: string;
  avatarEmoji: string;
  regionTag: string;
  isPublic: boolean;
  metrics: LocalLeaderboardMetrics;
}

/**
 * Creates or updates the signed-in owner's /leaderboard/{uid} document using
 * server timestamps and strict key allowlisting that matches firestore.rules.
 */
export async function upsertMyLeaderboardEntry(
  payload: UpsertLeaderboardPayload,
): Promise<LeaderboardEntry> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to publish your score.');
  }
  const uid = user.uid;
  const path = `${LEADERBOARD_COLLECTION}/${uid}`;
  const docRef = doc(db, LEADERBOARD_COLLECTION, uid);

  const safeFields = {
    displayName: sanitizeDisplayName(payload.displayName, user.displayName || 'Bharat Learner'),
    avatarEmoji: sanitizeAvatarEmoji(payload.avatarEmoji, '🦚'),
    regionTag: sanitizeRegionTag(payload.regionTag, 'IN'),
    bestPercentage: clampInt(payload.metrics.bestPercentage, 0, 100),
    totalQuizzes: clampInt(payload.metrics.totalQuizzes, 0, 100000),
    totalCorrect: clampInt(payload.metrics.totalCorrect, 0, 1000000),
    currentStreak: clampInt(payload.metrics.currentStreak, 0, 10000),
    longestStreak: clampInt(payload.metrics.longestStreak, 0, 10000),
    checkInStreak: clampInt(payload.metrics.checkInStreak, 0, 10000),
    totalXp: clampInt(payload.metrics.totalXp, 0, 10000000),
    weeklyXp: clampInt(payload.metrics.weeklyXp, 0, 10000000),
    weekKey: sanitizeWeekKey(payload.metrics.weekKey),
    isPublic: Boolean(payload.isPublic),
    updatedAt: serverTimestamp(),
  };

  let exists = false;
  try {
    const existingSnap = await getDoc(docRef);
    exists = existingSnap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, safeFields);
    } else {
      await setDoc(docRef, {
        userId: uid,
        ...safeFields,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }

  return {
    userId: uid,
    displayName: safeFields.displayName,
    avatarEmoji: safeFields.avatarEmoji,
    regionTag: safeFields.regionTag,
    bestPercentage: safeFields.bestPercentage,
    totalQuizzes: safeFields.totalQuizzes,
    totalCorrect: safeFields.totalCorrect,
    currentStreak: safeFields.currentStreak,
    longestStreak: safeFields.longestStreak,
    checkInStreak: safeFields.checkInStreak,
    totalXp: safeFields.totalXp,
    weeklyXp: safeFields.weeklyXp,
    weekKey: safeFields.weekKey,
    isPublic: safeFields.isPublic,
  };
}

export async function removeMyLeaderboardEntry(): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const uid = user.uid;
  const path = `${LEADERBOARD_COLLECTION}/${uid}`;
  try {
    await deleteDoc(doc(db, LEADERBOARD_COLLECTION, uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
