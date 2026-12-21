export const STORAGE_KEY = 'ed_pods_must_know_v1';

export function loadPersistedState(fallbackState) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackState;
    const parsed = JSON.parse(raw);
    return {
      ...fallbackState,
      ...parsed,
      profile: { ...fallbackState.profile, ...(parsed.profile || {}) },
    };
  } catch {
    return fallbackState;
  }
}

export function savePersistedState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}
