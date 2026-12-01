// Progress through the gifts, kept in this browser so a refresh (or reopening
// the link) keeps her place. It's wiped only when she goes back to the PIN.
// Small wrapper so a blocked localStorage (private mode etc.) never breaks the site.
const KEY = "anniversary-progress-v1";

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* ignore */
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
