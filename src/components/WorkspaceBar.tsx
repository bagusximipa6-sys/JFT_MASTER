import React, { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Cloud,
  CloudOff,
  Download,
  Eye,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { ThemeMode } from '../types/study';
import { AppSection } from './TopNav';

interface WorkspaceBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  showRomaji: boolean;
  onToggleRomaji: () => void;
  isOnline: boolean;
  isSyncing: boolean;
  pendingCount: number;
  lastSyncedAt: number;
  onOpenSyncDrawer: () => void;
  activeSection: AppSection;
  onOpenSchedule: () => void;
  onOpenProgress: () => void;
  focusMode?: boolean;
}

export const WorkspaceBar: React.FC<WorkspaceBarProps> = ({
  theme,
  onToggleTheme,
  showFurigana,
  onToggleFurigana,
  showRomaji,
  onToggleRomaji,
  isOnline,
  isSyncing,
  pendingCount,
  lastSyncedAt,
  onOpenSyncDrawer,
  activeSection,
  onOpenSchedule,
  onOpenProgress,
  focusMode = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (focusMode) return null;

  const syncLabel = !isOnline
    ? `Offline (${pendingCount} queued)`
    : isSyncing
      ? 'Syncing...'
      : pendingCount > 0
        ? `Sync pending (${pendingCount})`
        : lastSyncedAt > 0
          ? 'Synced locally'
          : 'Offline ready';

  return (
    <>
      <div className="border-b border-stone-200/80 bg-[#F5F4F0] dark:border-zinc-800/80 dark:bg-[#10131A]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          {/* Left: Study Reading Aids */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-stone-500 dark:text-zinc-400 mr-1">
              Reading aids
            </span>
            <button
              type="button"
              onClick={onToggleFurigana}
              aria-pressed={showFurigana}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showFurigana
                  ? 'bg-white text-stone-900 border border-stone-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700'
                  : 'text-stone-600 hover:bg-stone-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800/60'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Furigana: {showFurigana ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={onToggleRomaji}
              aria-pressed={showRomaji}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showRomaji
                  ? 'bg-white text-stone-900 border border-stone-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700'
                  : 'text-stone-600 hover:bg-stone-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800/60'
              }`}
            >
              Romaji: {showRomaji ? 'On' : 'Off'}
            </button>
          </div>

          {/* Right: Schedule, Progress, Offline Sync, Theme Toggle, PWA Install */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSchedule}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'schedule'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Jadwal 20/30h</span>
            </button>

            <button
              type="button"
              onClick={onOpenProgress}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'progress'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Progress</span>
            </button>

            <button
              type="button"
              onClick={onOpenSyncDrawer}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {!isOnline ? (
                <CloudOff className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              ) : isSyncing ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              ) : (
                <Cloud className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              )}
              <span>{syncLabel}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={() => void install()}
                className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Install App</span>
              </button>
            )}

            {!isInstalled && !isInstallable && isIOS && (
              <button
                type="button"
                onClick={() => setShowIOSGuide(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Install on iOS</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-sm rounded-xl border border-stone-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-[#14171E]">
            <h3 id="ios-install-title" className="text-lg font-semibold text-stone-900 dark:text-zinc-100">
              Install on iPhone / iPad
            </h3>
            <p className="mt-2 text-sm text-stone-600 dark:text-zinc-300 leading-relaxed">
              1. Tap the <strong>Share</strong> icon in Safari’s toolbar.
              <br />
              2. Scroll down and tap <strong>Add to Home Screen</strong> for full offline study access.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full rounded-lg bg-indigo-700 py-2.5 text-sm font-medium text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
