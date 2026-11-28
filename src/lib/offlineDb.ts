import {
  SessionRecord,
  SRSState,
  StudyDatabaseSnapshot,
  SyncQueueEntry,
  UserPreferences,
} from '../types/study';

const DB_NAME = 'kotonoha_jft_a2_db';
const DB_VERSION = 1;
const STORE_KV = 'kv_store';
const FALLBACK_KEY = 'kotonoha_jft_a2_snapshot_v1';
const QUEUE_KEY = 'kotonoha_jft_a2_sync_queue_v1';
const LAST_SYNC_KEY = 'kotonoha_jft_a2_last_sync_v1';
const DEVICE_ID_KEY = 'kotonoha_jft_a2_device_id';

export const SYNC_CHANNEL_NAME = 'kotonoha_jft_a2_sync_channel';

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  language: 'id',
  showFurigana: true,
  showRomaji: false,
  dailyGoal: 20,
  scheduleTrack: '20d',
  completedScheduleDays: [],
  updatedAt: 0,
};

function getOrCreateDeviceId(): string {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = `dev_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch {
    return 'dev_local';
  }
}

export function createEmptySnapshot(): StudyDatabaseSnapshot {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    version: 1,
    deviceId: getOrCreateDeviceId(),
    exportedAt: Date.now(),
    preferences: {
      ...DEFAULT_PREFERENCES,
      theme: prefersDark ? 'dark' : 'light',
      updatedAt: Date.now(),
    },
    srsStates: {},
    sessions: [],
    bookmarks: [],
  };
}

function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IDB open failed'));
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readonly');
    const store = tx.objectStore(STORE_KV);
    const req = store.get(key);
    req.onsuccess = () => resolve((req.result as T) ?? null);
    req.onerror = () => reject(req.error);
  });
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readwrite');
    const store = tx.objectStore(STORE_KV);
    const req = store.put(value, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function loadSnapshot(): Promise<StudyDatabaseSnapshot> {
  try {
    const fromIdb = await idbGet<StudyDatabaseSnapshot>('snapshot');
    if (fromIdb && fromIdb.version === 1) {
      return fromIdb;
    }
  } catch {
    // Fallback to localStorage
  }

  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StudyDatabaseSnapshot;
      if (parsed && parsed.version === 1) {
        return parsed;
      }
    }
  } catch {
    // Return fresh snapshot
  }

  const fresh = createEmptySnapshot();
  await saveSnapshot(fresh);
  return fresh;
}

export async function saveSnapshot(snapshot: StudyDatabaseSnapshot): Promise<void> {
  const payload: StudyDatabaseSnapshot = {
    ...snapshot,
    exportedAt: Date.now(),
  };

  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }

  try {
    await idbSet('snapshot', payload);
  } catch {
    // Ignore IDB errors if restricted
  }
}

export async function loadSyncQueue(): Promise<SyncQueueEntry[]> {
  try {
    const fromIdb = await idbGet<SyncQueueEntry[]>('syncQueue');
    if (Array.isArray(fromIdb)) return fromIdb;
  } catch {
    // Fallback
  }
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as SyncQueueEntry[]) : [];
  } catch {
    return [];
  }
}

export async function saveSyncQueue(queue: SyncQueueEntry[]): Promise<void> {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch {
    // Ignore
  }
  try {
    await idbSet('syncQueue', queue);
  } catch {
    // Ignore
  }
}

export function getLastSyncedAt(): number {
  try {
    const val = localStorage.getItem(LAST_SYNC_KEY);
    return val ? Number(val) : 0;
  } catch {
    return 0;
  }
}

export function setLastSyncedAt(ts: number): void {
  try {
    localStorage.setItem(LAST_SYNC_KEY, String(ts));
  } catch {
    // Ignore
  }
}

/**
 * Deterministic CRDT-style merge of two snapshots:
 * - SRS states: keep entry with newer updatedAt (tie-breaker: higher repetitions)
 * - Sessions: union by id, sorted newest first
 * - Bookmarks: union of unique IDs
 * - Preferences: keep newer updatedAt
 */
export function mergeSnapshots(
  local: StudyDatabaseSnapshot,
  incoming: StudyDatabaseSnapshot
): StudyDatabaseSnapshot {
  const mergedSrs: Record<string, SRSState> = { ...local.srsStates };
  for (const [id, remoteState] of Object.entries(incoming.srsStates || {})) {
    const localState = mergedSrs[id];
    if (
      !localState ||
      remoteState.updatedAt > localState.updatedAt ||
      (remoteState.updatedAt === localState.updatedAt &&
        remoteState.repetitions > localState.repetitions)
    ) {
      mergedSrs[id] = remoteState;
    }
  }

  const sessionMap = new Map<string, SessionRecord>();
  for (const s of local.sessions || []) sessionMap.set(s.id, s);
  for (const s of incoming.sessions || []) {
    const existing = sessionMap.get(s.id);
    if (!existing || s.updatedAt >= existing.updatedAt) {
      sessionMap.set(s.id, s);
    }
  }
  const mergedSessions = Array.from(sessionMap.values()).sort(
    (a, b) => b.completedAt - a.completedAt
  );

  const mergedBookmarks = Array.from(
    new Set([...(local.bookmarks || []), ...(incoming.bookmarks || [])])
  );

  const newerPrefs =
    (incoming.preferences?.updatedAt ?? 0) > (local.preferences?.updatedAt ?? 0)
      ? incoming.preferences
      : local.preferences;
  const mergedScheduleDays = Array.from(
    new Set([
      ...(local.preferences?.completedScheduleDays || []),
      ...(incoming.preferences?.completedScheduleDays || []),
    ])
  );
  const mergedPrefs: UserPreferences = {
    ...DEFAULT_PREFERENCES,
    ...newerPrefs,
    completedScheduleDays: mergedScheduleDays,
  };

  return {
    version: 1,
    deviceId: local.deviceId,
    exportedAt: Date.now(),
    preferences: mergedPrefs,
    srsStates: mergedSrs,
    sessions: mergedSessions,
    bookmarks: mergedBookmarks,
  };
}

export function estimateStorageBytes(snapshot: StudyDatabaseSnapshot): number {
  try {
    return new Blob([JSON.stringify(snapshot)]).size;
  } catch {
    return JSON.stringify(snapshot).length;
  }
}
