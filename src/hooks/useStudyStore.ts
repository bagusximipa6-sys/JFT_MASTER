import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  createEmptySnapshot,
  estimateStorageBytes,
  getLastSyncedAt,
  loadSnapshot,
  loadSyncQueue,
  mergeSnapshots,
  saveSnapshot,
  saveSyncQueue,
  setLastSyncedAt,
  SYNC_CHANNEL_NAME,
} from '../lib/offlineDb';
import { calculateSM2 } from '../lib/srs';
import {
  SessionRecord,
  SRSQuality,
  SRSState,
  StudyDatabaseSnapshot,
  SyncQueueEntry,
  ThemeMode,
  UserPreferences,
} from '../types/study';
import { useOnlineStatus } from './usePWAInstall';

export function useStudyStore() {
  const isOnline = useOnlineStatus();
  const [snapshot, setSnapshot] = useState<StudyDatabaseSnapshot>(() => createEmptySnapshot());
  const [syncQueue, setSyncQueue] = useState<SyncQueueEntry[]>([]);
  const [lastSyncedAt, setLastSyncedAtState] = useState<number>(() => getLastSyncedAt());
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const channelRef = useRef<BroadcastChannel | null>(null);

  // Apply theme class and lang attribute on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (snapshot.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = snapshot.preferences.language ?? 'id';
  }, [snapshot.preferences.language, snapshot.preferences.theme]);

  // Initial load from IndexedDB / localStorage + BroadcastChannel setup
  useEffect(() => {
    let active = true;
    Promise.all([loadSnapshot(), loadSyncQueue()]).then(([loaded, queue]) => {
      if (!active) return;
      setSnapshot(loaded);
      setSyncQueue(queue);
      setIsLoaded(true);
    });

    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channelRef.current = ch;
      ch.onmessage = (event) => {
        if (event.data?.type === 'SNAPSHOT_SYNC' && event.data.payload) {
          setSnapshot((prev) => mergeSnapshots(prev, event.data.payload));
        }
      };
    }

    return () => {
      active = false;
      channelRef.current?.close();
    };
  }, []);

  const commitChange = useCallback(
    async (
      updater: (prev: StudyDatabaseSnapshot) => StudyDatabaseSnapshot,
      queueEntry?: Omit<SyncQueueEntry, 'id' | 'timestamp'>
    ) => {
      setSnapshot((prev) => {
        const next = updater(prev);
        void saveSnapshot(next);
        channelRef.current?.postMessage({ type: 'SNAPSHOT_SYNC', payload: next });
        return next;
      });

      if (queueEntry) {
        const entry: SyncQueueEntry = {
          ...queueEntry,
          id: `sq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
        };
        setSyncQueue((prevQ) => {
          const nextQ = [...prevQ, entry];
          void saveSyncQueue(nextQ);
          return nextQ;
        });
      }
    },
    []
  );

  // Auto-flush sync queue when returning online
  const syncNow = useCallback(async () => {
    if (!isOnline) return false;
    setIsSyncing(true);
    await saveSnapshot(snapshot);
    await saveSyncQueue([]);
    const now = Date.now();
    setLastSyncedAt(now);
    setLastSyncedAtState(now);
    setSyncQueue([]);
    channelRef.current?.postMessage({ type: 'SNAPSHOT_SYNC', payload: snapshot });
    setTimeout(() => setIsSyncing(false), 260);
    return true;
  }, [isOnline, snapshot]);

  useEffect(() => {
    if (isOnline && isLoaded && syncQueue.length > 0) {
      void syncNow();
    }
  }, [isOnline, isLoaded, syncQueue.length, syncNow]);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      void commitChange(
        (prev) => ({
          ...prev,
          preferences: {
            ...prev.preferences,
            ...patch,
            updatedAt: Date.now(),
          },
        }),
        { entityType: 'preferences', entityId: 'prefs' }
      );
    },
    [commitChange]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = snapshot.preferences.theme === 'dark' ? 'light' : 'dark';
    updatePreferences({ theme: nextTheme });
  }, [snapshot.preferences.theme, updatePreferences]);

  const recordSRSReview = useCallback(
    (itemId: string, itemType: 'vocab' | 'grammar' | 'kanji', quality: SRSQuality) => {
      void commitChange(
        (prev) => {
          const updated = calculateSM2(prev.srsStates[itemId], itemId, itemType, quality);
          return {
            ...prev,
            srsStates: {
              ...prev.srsStates,
              [itemId]: updated,
            },
          };
        },
        { entityType: 'srs', entityId: itemId }
      );
    },
    [commitChange]
  );

  const saveSession = useCallback(
    (session: SessionRecord) => {
      void commitChange(
        (prev) => ({
          ...prev,
          sessions: [session, ...prev.sessions].slice(0, 60),
        }),
        { entityType: 'session', entityId: session.id }
      );
    },
    [commitChange]
  );

  const toggleBookmark = useCallback(
    (itemId: string) => {
      void commitChange(
        (prev) => {
          const exists = prev.bookmarks.includes(itemId);
          return {
            ...prev,
            bookmarks: exists
              ? prev.bookmarks.filter((id) => id !== itemId)
              : [...prev.bookmarks, itemId],
          };
        },
        { entityType: 'bookmark', entityId: itemId }
      );
    },
    [commitChange]
  );

  const importAndMergeSnapshot = useCallback(
    async (incoming: StudyDatabaseSnapshot) => {
      const merged = mergeSnapshots(snapshot, incoming);
      setSnapshot(merged);
      await saveSnapshot(merged);
      if (isOnline) {
        await saveSyncQueue([]);
        setSyncQueue([]);
        const now = Date.now();
        setLastSyncedAt(now);
        setLastSyncedAtState(now);
      }
      channelRef.current?.postMessage({ type: 'SNAPSHOT_SYNC', payload: merged });
      return merged;
    },
    [isOnline, snapshot]
  );

  const resetAllProgress = useCallback(async () => {
    const fresh = createEmptySnapshot();
    fresh.preferences = { ...snapshot.preferences, updatedAt: Date.now() };
    setSnapshot(fresh);
    setSyncQueue([]);
    await saveSnapshot(fresh);
    await saveSyncQueue([]);
    channelRef.current?.postMessage({ type: 'SNAPSHOT_SYNC', payload: fresh });
  }, [snapshot.preferences]);

  const storageBytes = useMemo(() => estimateStorageBytes(snapshot), [snapshot]);

  const srsMap: Record<string, SRSState> = snapshot.srsStates;

  // Today's reviewed item count + study streak
  const todayStats = useMemo(() => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayMs = startOfToday.getTime();

    const reviewedToday = Object.values(snapshot.srsStates).filter(
      (s) => s.lastReviewedAt >= todayMs
    ).length;

    const sessionsToday = snapshot.sessions.filter((s) => s.completedAt >= todayMs).length;

    // Calculate consecutive study days
    const activeDaySet = new Set<string>();
    for (const s of Object.values(snapshot.srsStates)) {
      if (s.lastReviewedAt > 0) {
        activeDaySet.add(new Date(s.lastReviewedAt).toISOString().slice(0, 10));
      }
    }
    for (const sess of snapshot.sessions) {
      activeDaySet.add(new Date(sess.completedAt).toISOString().slice(0, 10));
    }

    let streak = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    while (activeDaySet.has(cursor.toISOString().slice(0, 10))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return {
      reviewedToday: reviewedToday + sessionsToday,
      streak,
    };
  }, [snapshot.srsStates, snapshot.sessions]);

  return {
    isLoaded,
    isOnline,
    isSyncing,
    snapshot,
    srsMap,
    syncQueue,
    lastSyncedAt,
    storageBytes,
    todayStats,
    updatePreferences,
    toggleTheme,
    recordSRSReview,
    saveSession,
    toggleBookmark,
    syncNow,
    importAndMergeSnapshot,
    resetAllProgress,
  };
}
