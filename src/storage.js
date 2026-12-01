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

// Testing bypass for the box countdown (see MemoryBox). Cleared with the rest
// when she goes back to the PIN.
const GATE_KEY = "anniversary-gate-open-v1";
export function gateBypassed() {
  try {
    return localStorage.getItem(GATE_KEY) === "1";
  } catch {
    return false;
  }
}
export function setGateBypassed() {
  try {
    localStorage.setItem(GATE_KEY, "1");
  } catch {
    /* ignore */
  }
}
export function clearGateBypass() {
  try {
    localStorage.removeItem(GATE_KEY);
  } catch {
    /* ignore */
  }
}
