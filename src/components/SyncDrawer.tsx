import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { StudyDatabaseSnapshot, SyncQueueEntry } from '../types/study';

interface SyncDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isOnline: boolean;
  isSyncing: boolean;
  snapshot: StudyDatabaseSnapshot;
  syncQueue: SyncQueueEntry[];
  lastSyncedAt: number;
  storageBytes: number;
  onSyncNow: () => Promise<boolean>;
  onImportSnapshot: (incoming: StudyDatabaseSnapshot) => Promise<StudyDatabaseSnapshot>;
  onResetAll: () => Promise<void>;
}

export const SyncDrawer: React.FC<SyncDrawerProps> = ({
  isOpen,
  onClose,
  isOnline,
  isSyncing,
  snapshot,
  syncQueue,
  lastSyncedAt,
  storageBytes,
  onSyncNow,
  onImportSnapshot,
  onResetAll,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const formattedSize =
    storageBytes < 1024 ? `${storageBytes} B` : `${(storageBytes / 1024).toFixed(1)} KB`;

  const lastSyncLabel =
    lastSyncedAt > 0
      ? new Date(lastSyncedAt).toLocaleString([], {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Not synced yet';

  const handleExport = () => {
    const dataStr = JSON.stringify(snapshot, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotonoha-jft-a2-sync-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported portable sync bundle to your device.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StudyDatabaseSnapshot;
      if (!parsed || parsed.version !== 1 || !parsed.srsStates) {
        setStatusMessage('Invalid sync file format. Please select a Kotonoha A2 backup JSON.');
        return;
      }
      await onImportSnapshot(parsed);
      setStatusMessage(
        `Merged ${Object.keys(parsed.srsStates).length} card states and ${parsed.sessions?.length ?? 0} sessions seamlessly.`
      );
    } catch {
      setStatusMessage('Could not read the selected JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleManualSync = async () => {
    const ok = await onSyncNow();
    setStatusMessage(
      ok
        ? 'All local IndexedDB changes synchronized and broadcast across open tabs.'
        : 'Currently offline. Changes remain safely queued in IndexedDB until connection returns.'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sync-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-white dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <h2 id="sync-drawer-title" className="font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
              Offline Storage & Sync
            </h2>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              IndexedDB local-first persistence · Cross-tab live sync
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sync panel"
            className="rounded-lg p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Connectivity & Queue Status */}
          <div className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                {isOnline ? (
                  <>
                    <Cloud className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    <span>Connected</span>
                  </>
                ) : (
                  <>
                    <CloudOff className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>Offline Mode Active</span>
                  </>
                )}
              </div>
              <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                {syncQueue.length} queued
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
              Your vocabulary reviews, SM-2 intervals, and Tryout JFT 2 attempts are saved
              immediately to IndexedDB and work offline without interruption.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-stone-200 pt-3 text-xs dark:border-zinc-800">
              <div>
                <div className="text-stone-500 dark:text-zinc-400">Last synced</div>
                <div className="font-mono-num mt-0.5 font-medium text-stone-900 dark:text-zinc-100">
                  {lastSyncLabel}
                </div>
              </div>
              <div>
                <div className="text-stone-500 dark:text-zinc-400">Local footprint</div>
                <div className="font-mono-num mt-0.5 font-medium text-stone-900 dark:text-zinc-100">
                  {formattedSize}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleManualSync()}
              disabled={isSyncing}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 disabled:opacity-60 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
              {isSyncing ? 'Synchronizing...' : 'Sync Now'}
            </button>
          </div>

          {/* Stored Records Summary */}
          <div>
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Stored study data
            </h3>
            <dl className="mt-3 divide-y divide-stone-100 rounded-xl border border-stone-200 bg-white text-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#10131A]">
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-stone-600 dark:text-zinc-400">SRS card states</dt>
                <dd className="font-mono-num font-semibold text-stone-900 dark:text-zinc-100">
                  {Object.keys(snapshot.srsStates).length}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-stone-600 dark:text-zinc-400">Completed sessions</dt>
                <dd className="font-mono-num font-semibold text-stone-900 dark:text-zinc-100">
                  {snapshot.sessions.length}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-stone-600 dark:text-zinc-400">Bookmarked items</dt>
                <dd className="font-mono-num font-semibold text-stone-900 dark:text-zinc-100">
                  {snapshot.bookmarks.length}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-stone-600 dark:text-zinc-400">Device ID</dt>
                <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                  {snapshot.deviceId}
                </dd>
              </div>
            </dl>
          </div>

          {/* Cross-device Portable Merge */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Cross-device snapshot sync
            </h3>
            <p className="text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
              Export your progress bundle to transfer to another device, or import an existing
              bundle. Timestamp-based merge preserves your newest reviews without overwriting.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Import & Merge
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => void handleImportFile(e)}
                className="hidden"
              />
            </div>
          </div>

          {statusMessage && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Reset Progress */}
          <div className="border-t border-stone-200 pt-5 dark:border-zinc-800">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset local study history
              </button>
            ) : (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900/50 dark:bg-red-950/30">
                <p className="text-xs font-medium text-red-900 dark:text-red-200">
                  Clear all SRS intervals, sessions, and bookmarks on this device?
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await onResetAll();
                      setConfirmReset(false);
                      setStatusMessage('Local study history cleared.');
                    }}
                    className="rounded-md bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
