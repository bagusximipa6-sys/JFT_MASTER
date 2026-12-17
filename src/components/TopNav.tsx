import React from 'react';
import { UI_TEXT } from '../lib/i18n';
import { AppLanguage } from '../types/study';

export type AppSection =
  | 'overview'
  | 'schedule'
  | 'scripts'
  | 'vocabulary'
  | 'grammar'
  | 'hotel'
  | 'tryout'
  | 'progress';

interface TopNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  dueCount: number;
  onStartDailyReview: () => void;
  focusMode?: boolean;
  lang?: AppLanguage;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  dueCount,
  onStartDailyReview,
  focusMode = false,
  lang = 'id',
}) => {
  if (focusMode) return null;

  const t = UI_TEXT[lang].nav;
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'overview', label: t.overview },
    { id: 'scripts', label: t.scripts },
    { id: 'vocabulary', label: t.vocabulary },
    { id: 'grammar', label: t.grammar },
    { id: 'hotel', label: t.hotel },
    { id: 'tryout', label: t.tryout },
  ];

  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#11141B]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-indigo-700 dark:text-zinc-100 dark:hover:text-indigo-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 rounded"
        >
          NihonGo! JFT–N3
        </button>

        {/* Zone 2: 5 Clean Single-Line Text Navigation Links */}
        <nav
          aria-label={t.primaryNavAria}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-zinc-400"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 rounded ${
                  isActive
                    ? 'text-stone-950 font-semibold dark:text-white'
                    : 'hover:text-stone-900 dark:hover:text-zinc-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-3.5 h-0.5 bg-indigo-700 dark:bg-indigo-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartDailyReview}
            className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {dueCount > 0 ? t.reviewDue(dueCount) : t.startReview}
          </button>
        </div>
      </div>

      {/* Mobile secondary single-row link strip (not sticky) */}
      <nav
        aria-label={t.mobileNavAria}
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-stone-100 px-4 py-2 text-xs font-medium text-stone-600 dark:border-zinc-800/80 dark:text-zinc-400"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-1 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-indigo-700 font-semibold dark:text-indigo-400'
                  : 'hover:text-stone-900 dark:hover:text-zinc-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
