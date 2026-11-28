import React from 'react';
import { OptionVisualId, QuestionVisualId } from '../types/study';

interface QuestionVisualProps {
  visualId: QuestionVisualId;
  noticeBox?: {
    title: string;
    lines: string[];
  };
}

export const QuestionVisual: React.FC<QuestionVisualProps> = ({ visualId, noticeBox }) => {
  const renderSignFrame = (
    badgeColor: string,
    icon: React.ReactNode,
    fallbackTitle: string,
    fallbackLines: string[] = []
  ) => {
    const title = noticeBox?.title ?? fallbackTitle;
    const lines = noticeBox?.lines ?? fallbackLines;
    return (
      <div className="mx-auto max-w-md rounded-xl border-2 border-stone-800 bg-white p-5 shadow-xs dark:border-zinc-400 dark:bg-[#10131A]">
        <div className="flex items-center gap-4">
          <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg ${badgeColor}`}>
            {icon}
          </div>
          <div className="min-w-0 flex-1 text-left">
            <div className="font-jp text-lg sm:text-xl font-bold tracking-wide text-stone-900 dark:text-white">
              {title}
            </div>
            {lines.map((line, i) => (
              <div key={i} className="font-jp mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  switch (visualId) {
    case 'sign-closed-wed':
      return renderSignFrame(
        'bg-stone-100 border border-stone-300 dark:bg-zinc-900 dark:border-zinc-700',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <path d="M16 14 L32 6 L48 14" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
          <circle cx="32" cy="6" r="2.5" className="fill-stone-800 dark:fill-zinc-200" />
          <rect x="10" y="14" width="44" height="38" rx="4" className="fill-red-600" />
          <text x="32" y="34" textAnchor="middle" className="fill-white text-[12px] font-bold">CLOSE</text>
          <text x="32" y="46" textAnchor="middle" className="fill-red-100 text-[9px]">水曜定休</text>
        </svg>,
        '本日 定休日',
        ['毎週水曜日はお休みです。']
      );

    case 'sign-watch-step':
      return renderSignFrame(
        'bg-amber-50 border border-amber-300 dark:bg-amber-950/40 dark:border-amber-700',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <polygon points="32,6 58,54 6,54" className="fill-amber-400 stroke-stone-900" strokeWidth="2.5" />
          <polyline points="18,46 28,46 28,38 38,38 38,30 46,30" fill="none" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="28" cy="22" r="3" className="fill-stone-900" />
          <line x1="28" y1="25" x2="25" y2="34" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
        </svg>,
        '足元注意',
        ['段差があります。すべりやすいので気をつけてください。']
      );

    case 'sign-no-entry':
      return renderSignFrame(
        'bg-red-50 border border-red-200 dark:bg-red-950/30 dark:border-red-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="none" stroke="#dc2626" strokeWidth="5" />
          <circle cx="32" cy="20" r="4.5" className="fill-stone-800 dark:fill-zinc-200" />
          <path d="M24 44 L26 28 L38 28 L40 44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-800 dark:text-zinc-200" />
          <line x1="15" y1="15" x2="49" y2="49" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        </svg>,
        '関係者以外 立入禁止',
        ['かんけいしゃ いがい たちいりきんし']
      );

    case 'sign-out-of-order':
      return renderSignFrame(
        'bg-amber-50 border border-amber-300 dark:bg-amber-950/30 dark:border-amber-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="16" y="8" width="32" height="48" rx="3" className="fill-sky-100 stroke-stone-700 dark:fill-zinc-800 dark:stroke-zinc-300" strokeWidth="2.5" />
          <rect x="20" y="13" width="24" height="18" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="1.5" />
          <rect x="20" y="42" width="18" height="8" rx="1" className="fill-stone-700 dark:fill-zinc-500" />
          <line x1="12" y1="22" x2="52" y2="42" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="12" y1="42" x2="52" y2="22" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        </svg>,
        '故障中',
        ['ただいま使えません。ご迷惑をおかけします。']
      );

    case 'sign-no-photo':
      return renderSignFrame(
        'bg-red-50 border border-red-200 dark:bg-red-950/30 dark:border-red-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="14" y="22" width="36" height="24" rx="4" className="fill-stone-800 dark:fill-zinc-200" />
          <path d="M24 22 L27 16 L37 16 L40 22" className="fill-stone-800 dark:fill-zinc-200" />
          <circle cx="32" cy="34" r="7" className="fill-white dark:fill-zinc-900" />
          <circle cx="32" cy="32" r="26" fill="none" stroke="#dc2626" strokeWidth="4.5" />
          <line x1="14" y1="14" x2="50" y2="50" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        </svg>,
        '建物内 撮影禁止',
        ['カメラ・スマホでの写真や動画はご遠慮ください。']
      );

    case 'sign-no-rush':
      return renderSignFrame(
        'bg-red-50 border border-red-200 dark:bg-red-950/30 dark:border-red-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="28" y="10" width="28" height="40" rx="3" className="fill-sky-100 stroke-stone-700 dark:fill-zinc-800 dark:stroke-zinc-300" strokeWidth="2" />
          <line x1="42" y1="10" x2="42" y2="50" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="3 2" />
          <circle cx="17" cy="20" r="4" className="fill-stone-800 dark:fill-zinc-200" />
          <path d="M10 32 L18 26 L24 34 L16 48 M18 35 L28 38" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-800 dark:text-zinc-200" />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#dc2626" strokeWidth="4" />
          <line x1="13" y1="13" x2="51" y2="51" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        </svg>,
        '駆け込み乗車はおやめください',
        ['ドアが閉まる直前に走って乗ると大変危険です。']
      );

    case 'sign-bus-schedule':
      return renderSignFrame(
        'bg-indigo-50 border border-indigo-200 dark:bg-indigo-950/40 dark:border-indigo-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <circle cx="32" cy="20" r="14" className="fill-indigo-700" />
          <text x="32" y="24" textAnchor="middle" className="fill-white text-[10px] font-bold">BUS</text>
          <rect x="29" y="34" width="6" height="22" className="fill-stone-600 dark:fill-zinc-400" />
          <rect x="18" y="38" width="28" height="14" rx="2" className="fill-white stroke-stone-600 dark:fill-zinc-900 dark:stroke-zinc-400" strokeWidth="1.5" />
          <line x1="22" y1="43" x2="42" y2="43" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-300" />
          <line x1="22" y1="48" x2="36" y2="48" stroke="currentColor" strokeWidth="2" className="text-stone-500 dark:text-zinc-400" />
        </svg>,
        '市役所行き バス時刻表',
        ['平日：8:10 / 8:40 / 9:10', '土日祝：運休']
      );

    case 'sign-bicycle-park':
      return renderSignFrame(
        'bg-sky-50 border border-sky-200 dark:bg-sky-950/40 dark:border-sky-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <circle cx="18" cy="42" r="9" fill="none" stroke="currentColor" strokeWidth="3" className="text-sky-700 dark:text-sky-300" />
          <circle cx="46" cy="42" r="9" fill="none" stroke="currentColor" strokeWidth="3" className="text-sky-700 dark:text-sky-300" />
          <polyline points="18,42 29,26 42,26 46,42 31,42 26,22 21,22" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="text-sky-700 dark:text-sky-300" />
          <rect x="38" y="8" width="18" height="12" rx="2" className="fill-amber-400 stroke-stone-800" strokeWidth="1.5" />
          <text x="47" y="17" textAnchor="middle" className="fill-stone-900 text-[8px] font-bold">登録</text>
        </svg>,
        '駐輪場のご案内',
        ['登録シールがない自転車は撤去します。']
      );

    case 'sign-priority-seat':
      return renderSignFrame(
        'bg-blue-50 border border-blue-200 dark:bg-blue-950/40 dark:border-blue-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="6" y="8" width="52" height="48" rx="6" className="fill-blue-700" />
          <circle cx="24" cy="21" r="4" className="fill-white" />
          <path d="M18 32 Q24 26 28 34 L34 34 L34 45 M20 35 L16 46" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="44" cy="21" r="4" className="fill-white" />
          <path d="M40 28 C46 28 48 36 44 40 L44 48" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        </svg>,
        '優先席',
        ['お年寄り・体の不自由な方・妊婦さんにお譲りください。']
      );

    case 'sign-working':
      return renderSignFrame(
        'bg-amber-50 border border-amber-300 dark:bg-amber-950/40 dark:border-amber-700',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <path d="M16 30 C16 18 48 18 48 30 Z" className="fill-amber-400 stroke-stone-900" strokeWidth="2.5" />
          <rect x="12" y="28" width="40" height="5" rx="2" className="fill-amber-500 stroke-stone-900" strokeWidth="2" />
          <rect x="14" y="42" width="36" height="10" rx="2" className="fill-stone-800" />
          <line x1="18" y1="42" x2="24" y2="52" stroke="#facc15" strokeWidth="4" />
          <line x1="30" y1="42" x2="36" y2="52" stroke="#facc15" strokeWidth="4" />
          <line x1="42" y1="42" x2="48" y2="52" stroke="#facc15" strokeWidth="4" />
        </svg>,
        '作業中',
        ['ただいま倉庫内で作業を行っております。']
      );

    case 'sign-keep-cold':
      return renderSignFrame(
        'bg-cyan-50 border border-cyan-200 dark:bg-cyan-950/40 dark:border-cyan-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <rect x="16" y="8" width="32" height="48" rx="4" className="fill-white stroke-cyan-700 dark:fill-zinc-900 dark:stroke-cyan-400" strokeWidth="2.5" />
          <line x1="16" y1="26" x2="48" y2="26" stroke="currentColor" strokeWidth="2" className="text-cyan-700 dark:text-cyan-400" />
          <text x="32" y="44" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[12px] font-bold">10℃↓</text>
          <circle cx="32" cy="17" r="4" className="fill-cyan-500" />
        </svg>,
        '要冷蔵（10℃以下）',
        ['お買い上げ後は冷蔵庫で保存してください。']
      );

    case 'sign-paid-bag':
      return renderSignFrame(
        'bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800',
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <path d="M18 22 L14 54 L50 54 L46 22 Z" className="fill-white stroke-stone-700 dark:fill-zinc-900 dark:stroke-zinc-300" strokeWidth="2.5" />
          <path d="M24 22 C24 12 40 12 40 22" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
          <text x="32" y="42" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 text-[13px] font-bold">¥5</text>
        </svg>,
        'レジ袋有料（1枚5円）',
        ['マイバッグのご持参にご協力ください。']
      );

    // =========================================================================
    // DENAH / FLOOR PLANS / MAPS FOR LISTENING & DIRECTION QUESTIONS
    // =========================================================================
    case 'map-office-manual':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
            <span className="font-semibold text-stone-700 dark:text-zinc-300">見取り図：作業室と休憩室 (Denah Ruangan)</span>
            <span>①〜④の位置を確認して聞いてください</span>
          </div>
          <svg viewBox="0 0 440 170" className="w-full h-auto" role="img" aria-label="Denah meja, rak 3 tingkat, ruang istirahat, dan tempat sampah">
            <rect x="8" y="8" width="280" height="154" rx="6" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" />
            <text x="20" y="26" className="fill-stone-500 dark:fill-zinc-400 text-[11px] font-bold">作業室 (Ruang Kerja)</text>

            {/* Desk & Drawer (1) */}
            <rect x="24" y="92" width="90" height="50" rx="4" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/30 dark:stroke-amber-700" strokeWidth="1.5" />
            <text x="69" y="112" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">机・引き出し</text>
            <circle cx="69" cy="130" r="10" className="fill-indigo-700" />
            <text x="69" y="134" textAnchor="middle" className="fill-white text-[11px] font-bold">1</text>

            {/* 3-Tier Shelf (2) */}
            <rect x="145" y="42" width="70" height="90" rx="4" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-700" strokeWidth="1.5" />
            <line x1="145" y1="72" x2="215" y2="72" stroke="currentColor" strokeWidth="1.5" className="text-sky-400 dark:text-sky-700" />
            <line x1="145" y1="102" x2="215" y2="102" stroke="currentColor" strokeWidth="1.5" className="text-sky-400 dark:text-sky-700" />
            <text x="180" y="60" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[10px]">棚（上）</text>
            <circle cx="204" cy="56" r="10" className="fill-indigo-700" />
            <text x="204" y="60" textAnchor="middle" className="fill-white text-[11px] font-bold">2</text>
            <text x="180" y="90" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px]">棚（中）</text>
            <text x="180" y="120" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[10px]">棚（下）</text>

            {/* Trash Bin (4) */}
            <rect x="234" y="106" width="42" height="40" rx="4" className="fill-stone-200 stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="255" y="122" textAnchor="middle" className="fill-stone-700 dark:fill-zinc-300 text-[10px]">ゴミ箱</text>
            <circle cx="255" cy="136" r="9" className="fill-indigo-700" />
            <text x="255" y="140" textAnchor="middle" className="fill-white text-[10px] font-bold">4</text>

            {/* Break Room (3) */}
            <rect x="298" y="8" width="134" height="154" rx="6" className="fill-emerald-50/50 stroke-stone-300 dark:fill-emerald-950/20 dark:stroke-zinc-700" strokeWidth="2" />
            <text x="365" y="26" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[11px] font-bold">休憩室 (Istirahat)</text>
            <rect x="325" y="65" width="80" height="52" rx="6" className="fill-white stroke-stone-400 dark:fill-zinc-900 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="365" y="86" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px]">テーブル</text>
            <circle cx="365" cy="104" r="10" className="fill-indigo-700" />
            <text x="365" y="108" textAnchor="middle" className="fill-white text-[11px] font-bold">3</text>
          </svg>
        </div>
      );

    case 'map-cityhall-transit':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            ルート図：駅 → 市役所 (Peta Rute ke Balai Kota)
          </div>
          <svg viewBox="0 0 440 130" className="w-full h-auto" role="img" aria-label="Peta rute dari stasiun ke balai kota">
            <rect x="14" y="42" width="76" height="46" rx="6" className="fill-stone-100 stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="2" />
            <text x="52" y="69" textAnchor="middle" className="fill-stone-900 dark:fill-zinc-100 text-[12px] font-bold">駅 (Stasiun)</text>

            <rect x="346" y="42" width="80" height="46" rx="6" className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/40 dark:stroke-indigo-500" strokeWidth="2" />
            <text x="386" y="69" textAnchor="middle" className="fill-indigo-900 dark:fill-indigo-200 text-[12px] font-bold">市役所</text>

            {/* Route lines */}
            <path d="M90 52 C170 20, 270 20, 346 52" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 3" />
            <text x="218" y="24" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-semibold">② バス (Bus) / ③ 自転車</text>

            <line x1="90" y1="65" x2="346" y2="65" stroke="#78716c" strokeWidth="2.5" />
            <text x="218" y="60" textAnchor="middle" className="fill-stone-700 dark:fill-zinc-300 text-[11px]">① 歩き (Jalan kaki)</text>

            <path d="M90 78 C170 112, 270 112, 346 78" fill="none" stroke="#059669" strokeWidth="2.5" />
            <text x="218" y="114" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px]">④ 地下鉄 (Subway)</text>
          </svg>
        </div>
      );

    case 'map-station-platforms':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            駅のホーム案内図 (Denah Peron 1–4番線)
          </div>
          <svg viewBox="0 0 440 155" className="w-full h-auto" role="img" aria-label="Denah peron kereta jalur 1 sampai 4">
            {[1, 2, 3, 4].map((num, idx) => {
              const y = 12 + idx * 35;
              return (
                <g key={num}>
                  <rect x="16" y={y} width="408" height="26" rx="4" className="fill-stone-100 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
                  <rect x="24" y={y + 4} width="64" height="18" rx="3" className="fill-indigo-700" />
                  <text x="56" y={y + 16} textAnchor="middle" className="fill-white text-[11px] font-bold">{num}番線</text>
                  <line x1="102" y1={y + 13} x2="340" y2={y + 13} stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" className="text-stone-400 dark:text-zinc-600" />
                  <text x="382" y={y + 17} textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[11px]">ホーム {num}</text>
                </g>
              );
            })}
          </svg>
        </div>
      );

    case 'map-station-meeting':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            駅構内・周辺マップ (Peta Area Stasiun)
          </div>
          <svg viewBox="0 0 440 160" className="w-full h-auto" role="img" aria-label="Peta area pertemuan stasiun: peron, gerbang tiket, toko buku, dan kafe">
            {/* Inside Station */}
            <rect x="10" y="10" width="270" height="140" rx="6" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" />
            <text x="20" y="28" className="fill-stone-500 dark:fill-zinc-400 text-[11px] font-bold">駅の中 (Dalam Stasiun)</text>

            <rect x="22" y="42" width="84" height="44" rx="4" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-700" strokeWidth="1.5" />
            <text x="64" y="68" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">④ ホーム</text>

            <rect x="122" y="92" width="102" height="44" rx="4" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/30 dark:stroke-amber-700" strokeWidth="1.5" />
            <text x="173" y="118" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">② 本屋 (Toko Buku)</text>

            {/* Ticket Gate */}
            <rect x="254" y="44" width="24" height="72" rx="2" className="fill-indigo-700" />
            <text x="234" y="40" textAnchor="middle" className="fill-indigo-800 dark:fill-indigo-300 text-[11px] font-bold">① 改札</text>

            {/* Outside Station */}
            <rect x="292" y="10" width="138" height="140" rx="6" className="fill-emerald-50/40 stroke-stone-300 dark:fill-emerald-950/20 dark:stroke-zinc-700" strokeWidth="2" />
            <text x="361" y="28" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[11px] font-bold">駅の外 (Luar)</text>
            <rect x="310" y="64" width="102" height="52" rx="6" className="fill-white stroke-stone-400 dark:fill-zinc-900 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="361" y="94" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">③ カフェ (Kafe)</text>
          </svg>
        </div>
      );

    case 'map-living-room':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            部屋の配置図 (Denah Ruang Tamu)
          </div>
          <svg viewBox="0 0 440 160" className="w-full h-auto" role="img" aria-label="Denah ruang tamu dengan TV, meja, tas, dan sofa">
            <rect x="10" y="10" width="420" height="140" rx="6" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" />
            {/* TV */}
            <rect x="30" y="22" width="110" height="36" rx="4" className="fill-stone-800 dark:fill-zinc-700" />
            <text x="85" y="44" textAnchor="middle" className="fill-white text-[11px] font-bold">テレビ (TV)</text>
            <rect x="46" y="62" width="78" height="22" rx="3" className="fill-indigo-50 stroke-indigo-400 dark:fill-indigo-950/40 dark:stroke-indigo-600" strokeWidth="1.5" />
            <text x="85" y="77" textAnchor="middle" className="fill-indigo-800 dark:fill-indigo-200 text-[11px] font-bold">① テレビの前</text>

            {/* Table */}
            <rect x="178" y="48" width="96" height="58" rx="6" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/30 dark:stroke-amber-700" strokeWidth="1.5" />
            <text x="226" y="81" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">② テーブルの上</text>

            {/* Sofa & Bag */}
            <rect x="308" y="28" width="102" height="50" rx="6" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/30 dark:stroke-sky-700" strokeWidth="1.5" />
            <text x="359" y="57" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">④ ソファの下</text>

            <rect x="316" y="92" width="86" height="40" rx="6" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="359" y="116" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">③ カバンの中</text>
          </svg>
        </div>
      );

    case 'map-cityhall-counters':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            市役所 1階 窓口案内図 (Denah Loket Balai Kota Lt. 1)
          </div>
          <svg viewBox="0 0 440 140" className="w-full h-auto" role="img" aria-label="Denah loket nomor 1, 2, 3, dan 5 di balai kota">
            <rect x="10" y="10" width="420" height="120" rx="6" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" />
            {[
              { num: '1番', sub: '保険', x: 26 },
              { num: '2番', sub: '用紙配布', x: 126 },
              { num: '3番', sub: '相談', x: 226 },
              { num: '5番', sub: '住所変更', x: 326 },
            ].map((c) => (
              <g key={c.num}>
                <rect x={c.x} y="24" width="88" height="58" rx="5" className="fill-white stroke-indigo-300 dark:fill-zinc-800 dark:stroke-indigo-700" strokeWidth="1.8" />
                <text x={c.x + 44} y="48" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[13px] font-bold">{c.num}</text>
                <text x={c.x + 44} y="66" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[11px]">窓口</text>
              </g>
            ))}
            <text x="220" y="112" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[11px]">▲ ロビー入口 (Pintu Masuk Lobi 1F)</text>
          </svg>
        </div>
      );

    case 'map-dept-floors':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            さくら電気 フロアガイド (Denah Lantai Toko Elektronik)
          </div>
          <svg viewBox="0 0 420 148" className="w-full h-auto" role="img" aria-label="Denah lantai B1 sampai 3F di toko elektronik">
            {[
              { f: '3階 (3F)', desc: 'ゲーム・カメラ', y: 10 },
              { f: '2階 (2F)', desc: '生活家電売り場', y: 44 },
              { f: '1階 (1F)', desc: 'スマホ・PC売り場', y: 78 },
              { f: '地下1階 (B1F)', desc: '駐車場連絡口', y: 112 },
            ].map((row) => (
              <g key={row.f}>
                <rect x="14" y={row.y} width="392" height="28" rx="4" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
                <rect x="20" y={row.y + 4} width="96" height="20" rx="3" className="fill-indigo-700" />
                <text x="68" y={row.y + 18} textAnchor="middle" className="fill-white text-[11px] font-bold">{row.f}</text>
                <text x="134" y={row.y + 18} className="fill-stone-700 dark:fill-zinc-300 text-[11px]">エスカレーター・各売場案内を聞いてお選びください</text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'map-bus-stop':
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            バス停の路線案内 (Papan Rute Halte Bus)
          </div>
          <svg viewBox="0 0 420 120" className="w-full h-auto" role="img" aria-label="Papan halte bus jalur 10, 12, dan 15">
            {[
              { no: '10番', x: 18 },
              { no: '12番', x: 150 },
              { no: '15番', x: 282 },
            ].map((b) => (
              <g key={b.no}>
                <rect x={b.x} y="16" width="118" height="84" rx="6" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" />
                <circle cx={b.x + 59} cy="44" r="18" className="fill-indigo-700" />
                <text x={b.x + 59} y="49" textAnchor="middle" className="fill-white text-[12px] font-bold">{b.no}</text>
                <text x={b.x + 59} y="82" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[11px]">行き先を確認</text>
              </g>
            ))}
          </svg>
        </div>
      );
  }
};

export const OptionVisual: React.FC<{ visualId: OptionVisualId }> = ({ visualId }) => {
  const icon = (() => {
    switch (visualId) {
      case 'opt-folding-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M10 26 C14 14 42 14 46 26 Z" className="fill-indigo-600" />
            <line x1="28" y1="26" x2="28" y2="44" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
            <rect x="24" y="43" width="8" height="5" rx="2" className="fill-stone-700 dark:fill-zinc-300" />
          </svg>
        );
      case 'opt-heavy-coat':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M18 12 L10 22 L15 26 L18 20 L18 46 L38 46 L38 20 L41 26 L46 22 L38 12 L32 15 L24 15 Z" className="fill-stone-700 dark:fill-zinc-300" />
            <line x1="28" y1="15" x2="28" y2="46" stroke="currentColor" strokeWidth="1.5" className="text-stone-300 dark:text-zinc-700" />
          </svg>
        );
      case 'opt-hat-sunglasses':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <ellipse cx="28" cy="22" rx="18" ry="4" className="fill-amber-400" />
            <path d="M18 22 C18 12 38 12 38 22 Z" className="fill-amber-500" />
            <rect x="14" y="34" width="11" height="7" rx="2" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="31" y="34" width="11" height="7" rx="2" className="fill-stone-800 dark:fill-zinc-200" />
            <line x1="25" y1="36" x2="31" y2="36" stroke="currentColor" strokeWidth="2" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-empty-hands':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <circle cx="28" cy="28" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 3" className="text-stone-400 dark:text-zinc-500" />
            <line x1="17" y1="28" x2="39" y2="28" stroke="currentColor" strokeWidth="2.5" className="text-stone-500 dark:text-zinc-400" />
          </svg>
        );
      case 'opt-long-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M8 24 C14 10 42 10 48 24 Z" className="fill-sky-600" />
            <path d="M28 24 L28 44 C28 48 34 48 34 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-locker-key':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <circle cx="19" cy="28" r="8" fill="none" stroke="#d97706" strokeWidth="3.5" />
            <line x1="27" y1="28" x2="46" y2="28" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="39" y1="28" x2="39" y2="35" stroke="#d97706" strokeWidth="3" />
            <line x1="44" y1="28" x2="44" y2="34" stroke="#d97706" strokeWidth="3" />
          </svg>
        );
      case 'opt-blue-notebook':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="15" y="10" width="26" height="36" rx="3" className="fill-blue-600" />
            <rect x="15" y="10" width="5" height="36" rx="1" className="fill-blue-800" />
            <rect x="24" y="17" width="12" height="6" rx="1" className="fill-white" />
          </svg>
        );
      case 'opt-black-bag':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M21 20 C21 13 35 13 35 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
            <rect x="12" y="20" width="32" height="24" rx="4" className="fill-stone-800 dark:fill-zinc-300" />
            <line x1="12" y1="29" x2="44" y2="29" stroke="currentColor" strokeWidth="1.5" className="text-stone-500 dark:text-zinc-600" />
          </svg>
        );
      case 'opt-cup-table':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <line x1="8" y1="40" x2="48" y2="40" stroke="currentColor" strokeWidth="3" className="text-amber-700" />
            <rect x="20" y="20" width="16" height="18" rx="2" className="fill-sky-200 stroke-sky-700" strokeWidth="2" />
            <circle cx="24" cy="14" r="2" className="fill-sky-500" />
            <circle cx="32" cy="13" r="2" className="fill-sky-500" />
          </svg>
        );
      case 'opt-cup-shelf-bottom':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="10" width="32" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-400" />
            <line x1="12" y1="22" x2="44" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <line x1="12" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <rect x="22" y="36" width="12" height="9" rx="1" className="fill-indigo-600" />
          </svg>
        );
      case 'opt-cup-shelf-top':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="10" width="32" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-400" />
            <line x1="12" y1="22" x2="44" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <line x1="12" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <rect x="22" y="12" width="12" height="9" rx="1" className="fill-indigo-600" />
          </svg>
        );
      case 'opt-cup-fridge':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="16" y="8" width="24" height="40" rx="3" className="fill-cyan-50 stroke-cyan-700 dark:fill-zinc-800 dark:stroke-cyan-400" strokeWidth="2" />
            <line x1="16" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-cyan-700 dark:text-cyan-400" />
            <rect x="23" y="28" width="10" height="12" rx="1" className="fill-sky-500" />
          </svg>
        );
      case 'opt-rain-boots':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M18 12 L28 12 L28 36 L40 36 L40 44 L18 44 Z" className="fill-amber-500 stroke-stone-800" strokeWidth="2" />
          </svg>
        );
      case 'opt-sunglasses':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="10" y="22" width="14" height="10" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="32" y="22" width="14" height="10" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <line x1="24" y1="25" x2="32" y2="25" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-black-wallet':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="11" y="16" width="34" height="24" rx="4" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="32" y="24" width="14" height="8" rx="2" className="fill-stone-600 dark:fill-zinc-500" />
            <circle cx="37" cy="28" r="1.8" className="fill-amber-400" />
          </svg>
        );
      case 'opt-white-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <path d="M10 25 C15 12 41 12 46 25 Z" className="fill-white stroke-stone-500" strokeWidth="2" />
            <path d="M28 25 L28 43 C28 47 34 47 34 43" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-600 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-blue-scarf':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="14" y="16" width="28" height="10" rx="4" className="fill-sky-600" />
            <rect x="26" y="22" width="9" height="24" rx="2" className="fill-sky-500" />
          </svg>
        );
      case 'opt-smartphone':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="18" y="10" width="20" height="36" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="21" y="14" width="14" height="25" className="fill-sky-100 dark:fill-zinc-800" />
            <circle cx="28" cy="42" r="1.5" className="fill-stone-400" />
          </svg>
        );
      case 'opt-check-pencil':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <polyline points="20,28 26,34 36,22" fill="none" stroke="#57534e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'opt-check-blue-ox':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <circle cx="22" cy="28" r="5" fill="none" stroke="#2563eb" strokeWidth="3" />
            <line x1="31" y1="23" x2="39" y2="33" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
            <line x1="39" y1="23" x2="31" y2="33" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'opt-check-red-ox':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <circle cx="22" cy="28" r="5" fill="none" stroke="#dc2626" strokeWidth="3" />
            <line x1="31" y1="23" x2="39" y2="33" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <line x1="39" y1="23" x2="31" y2="33" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'opt-check-blank':
        return (
          <svg viewBox="0 0 56 56" className="h-12 w-12" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        );
    }
  })();

  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-[#FAF9F6] dark:border-zinc-700 dark:bg-[#14171E]">
      {icon}
    </div>
  );
};
