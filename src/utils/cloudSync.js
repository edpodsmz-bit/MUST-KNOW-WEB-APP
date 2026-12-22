import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export async function loadUserProgress(uid, fallbackState) {
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return fallbackState;
  const data = snap.data();
  return {
    ...fallbackState,
    ...data,
    profile: { ...fallbackState.profile, ...(data.profile || {}) },
  };
}

export async function saveUserProgress(uid, state) {
  const ref = doc(db, 'users', uid);
  await setDoc(
    ref,
    {
      profile: state.profile,
      completedVideos: state.completedVideos || [],
      reviewedFlashcards: state.reviewedFlashcards || [],
      masteredFlashcards: state.masteredFlashcards || [],
      mcqAnswers: state.mcqAnswers || {},
      mcqFlagged: state.mcqFlagged || [],
      mcqBestScore: state.mcqBestScore || 0,
      revisions: state.revisions || [],
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
