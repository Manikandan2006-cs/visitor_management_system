// Thin wrapper around window.localStorage so the rest of the app never
// touches the browser API directly. Every read/write is guarded so a full
// or unavailable storage never crashes the UI.

const VISITORS_KEY = 'vms_visitors';

function safeParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function loadVisitors() {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(VISITORS_KEY);
  if (!raw) return [];
  return safeParse(raw, []);
}

export function saveVisitors(visitors) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VISITORS_KEY, JSON.stringify(visitors));
  } catch (err) {
    // Most likely quota exceeded (e.g. too many photo data-URIs stored).
    console.error('Could not save visitors to localStorage:', err);
  }
}

export function clearVisitors() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(VISITORS_KEY);
}
