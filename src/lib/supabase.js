const STORAGE_KEY = 'cadence.history.v1';
const PREFS_KEY = 'cadence.prefs.v1';
const MAX_HISTORY_ITEMS = 25;

let memoryHistory = [];
let memoryPrefs = { mode: 'standard', intensity: 'balanced', theme: 'light' };

function getEnv(key) {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && key in import.meta.env) {
      return (import.meta.env[key] || '').trim();
    }
  } catch {
    // Ignore when executed outside Vite (e.g. plain Node verification)
  }
  return '';
}

function canUseLocalStorage() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

function readLocalHistory() {
  if (!canUseLocalStorage()) return memoryHistory;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalHistory(items) {
  memoryHistory = items;
  if (!canUseLocalStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Quota exceeded or private mode; memoryHistory already holds state
  }
}

/**
 * Inspects whether Supabase environment variables are configured.
 * Swap this adapter with `@supabase/supabase-js` `createClient(url, anonKey)`
 * once Supabase Auth & database tables from `supabase/schema.sql` are enabled.
 */
export function getStorageStatus() {
  const url = getEnv('VITE_SUPABASE_URL');
  const anonKey = getEnv('VITE_SUPABASE_ANON_KEY');
  const apiUrl = getEnv('VITE_HUMANIZE_API_URL');
  const connected = Boolean(url && anonKey);

  return {
    connected,
    mode: connected ? 'supabase' : 'demo',
    label: connected ? 'Supabase: Connected' : 'Supabase: Demo Mode',
    urlConfigured: Boolean(url),
    anonKeyConfigured: Boolean(anonKey),
    apiConfigured: Boolean(apiUrl),
    supabaseUrl: url,
    humanizeApiUrl: apiUrl,
  };
}

export function getPreferences() {
  if (!canUseLocalStorage()) return memoryPrefs;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return memoryPrefs;
    return { ...memoryPrefs, ...JSON.parse(raw) };
  } catch {
    return memoryPrefs;
  }
}

export function savePreferences(partial) {
  const next = { ...getPreferences(), ...partial };
  memoryPrefs = next;
  if (canUseLocalStorage()) {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }
  return next;
}

export async function listHistory() {
  const items = readLocalHistory();
  return items.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function saveRewrite(entry) {
  const item = {
    id:
      entry.id ||
      (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `cadence-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
    mode: entry.mode,
    intensity: entry.intensity,
    originalText: entry.originalText,
    humanizedText: entry.humanizedText,
    originalScore: entry.originalScore,
    humanizedScore: entry.humanizedScore,
    cuesRemoved: entry.cuesRemoved ?? 0,
    edits: Array.isArray(entry.edits) ? entry.edits.slice(0, 12) : [],
    createdAt: entry.createdAt || new Date().toISOString(),
  };

  const existing = readLocalHistory().filter(
    (row) => !(row.originalText === item.originalText && row.humanizedText === item.humanizedText),
  );
  const next = [item, ...existing].slice(0, MAX_HISTORY_ITEMS);
  writeLocalHistory(next);
  return item;
}

export async function deleteHistoryItem(id) {
  const next = readLocalHistory().filter((item) => item.id !== id);
  writeLocalHistory(next);
  return next;
}

export async function clearHistory() {
  writeLocalHistory([]);
  return [];
}
