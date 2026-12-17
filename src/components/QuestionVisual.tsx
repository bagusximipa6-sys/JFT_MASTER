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

    case 'hotel-washoku-layout':
      return (
        <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="font-jp mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            【実技資料】和食（一汁三菜）の配膳配置図
          </div>
          <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Diagram posisi penyajian Washoku Ichiju-Sansai berlabel A, B, C, D">
            <rect x="16" y="12" width="328" height="176" rx="10" className="fill-amber-50/70 stroke-stone-400 dark:fill-zinc-900 dark:stroke-zinc-600" strokeWidth="2" />
            {/* C: 左奥, D: 右奥 */}
            <rect x="44" y="26" width="118" height="54" rx="8" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth="1.8" />
            <text x="103" y="50" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[15px] font-bold">C</text>
            <text x="103" y="68" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10px]">左奥（ひだりおく）</text>

            <rect x="198" y="26" width="118" height="54" rx="8" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth="1.8" />
            <text x="257" y="50" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[15px] font-bold">D</text>
            <text x="257" y="68" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10px]">右奥（みぎおく）</text>

            {/* A: 左手前, B: 右手前 */}
            <circle cx="103" cy="122" r="32" className="fill-white stroke-stone-500 dark:fill-zinc-800 dark:stroke-zinc-400" strokeWidth="2" />
            <text x="103" y="120" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[15px] font-bold">A</text>
            <text x="103" y="135" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">左手前</text>

            <circle cx="257" cy="122" r="32" className="fill-white stroke-stone-500 dark:fill-zinc-800 dark:stroke-zinc-400" strokeWidth="2" />
            <text x="257" y="120" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[15px] font-bold">B</text>
            <text x="257" y="135" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">右手前</text>

            {/* 小鉢 */}
            <circle cx="180" cy="74" r="18" className="fill-white stroke-stone-300 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="180" y="78" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[9px]">小鉢</text>

            {/* 箸 */}
            <line x1="95" y1="168" x2="265" y2="168" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-amber-800 dark:text-amber-400" />
            <text x="180" y="182" textAnchor="middle" className="fill-stone-700 dark:fill-zinc-300 text-[10px] font-semibold">▲ お客様側（手前）</text>
          </svg>
        </div>
      );

    case 'hotel-youshoku-cutlery':
      return (
        <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="font-jp mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            【実技資料】洋食プレートとカトラリーの置き方
          </div>
          <svg viewBox="0 0 360 150" className="w-full h-auto" role="img" aria-label="Tiga pola posisi pisau dan garpu di atas piring Youshoku">
            {/* Panel 1: ハの字 */}
            <g transform="translate(12,12)">
              <rect x="0" y="0" width="104" height="126" rx="8" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
              <text x="52" y="18" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">図①</text>
              <circle cx="52" cy="68" r="34" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth="1.8" />
              <line x1="36" y1="82" x2="47" y2="52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <line x1="68" y1="82" x2="57" y2="52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <text x="52" y="118" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10px]">「ハ」の字</text>
            </g>
            {/* Panel 2: 右下に揃える */}
            <g transform="translate(128,12)">
              <rect x="0" y="0" width="104" height="126" rx="8" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
              <text x="52" y="18" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">図②</text>
              <circle cx="52" cy="68" r="34" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth="1.8" />
              <line x1="56" y1="90" x2="72" y2="62" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <line x1="64" y1="94" x2="80" y2="66" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <text x="52" y="118" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10px]">揃えて右下</text>
            </g>
            {/* Panel 3: テーブルの上に直接 */}
            <g transform="translate(244,12)">
              <rect x="0" y="0" width="104" height="126" rx="8" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
              <text x="52" y="18" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">図③</text>
              <circle cx="52" cy="68" r="28" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth="1.8" />
              <line x1="14" y1="44" x2="14" y2="92" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <line x1="90" y1="44" x2="90" y2="92" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-700 dark:text-zinc-200" />
              <text x="52" y="118" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[10px]">皿の左右に直置き</text>
            </g>
          </svg>
        </div>
      );

    case 'hotel-ojigi-angles':
      return (
        <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="font-jp mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            【実技資料】おじぎの角度図（約15°・約30°・約45°）
          </div>
          <svg viewBox="0 0 360 140" className="w-full h-auto" role="img" aria-label="Diagram sudut membungkuk ojigi 15 derajat, 30 derajat, dan 45 derajat">
            {[
              { label: 'A', angle: '約 15°', x: 16, headX: 54, headY: 38, torsoX: 46, torsoY: 74 },
              { label: 'B', angle: '約 30°', x: 132, headX: 64, headY: 46, torsoX: 46, torsoY: 74 },
              { label: 'C', angle: '約 45°', x: 248, headX: 74, headY: 58, torsoX: 44, torsoY: 76 },
            ].map((item) => (
              <g key={item.label} transform={`translate(${item.x},10)`}>
                <rect x="0" y="0" width="96" height="120" rx="8" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.5" />
                <text x="16" y="20" className="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-bold">{item.label}</text>
                <text x="84" y="20" textAnchor="end" className="fill-stone-600 dark:fill-zinc-400 text-[10px] font-semibold">{item.angle}</text>
                {/* Vertical reference line */}
                <line x1="46" y1="28" x2="46" y2="108" stroke="#9ca3af" strokeWidth="1.2" strokeDasharray="3 2" />
                {/* Legs */}
                <line x1="46" y1="76" x2="46" y2="106" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-stone-800 dark:text-zinc-200" />
                {/* Tilted torso */}
                <line x1="46" y1="76" x2={item.headX} y2={item.headY} stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-stone-800 dark:text-zinc-200" />
                {/* Head */}
                <circle cx={item.headX} cy={item.headY - 4} r="7" className="fill-indigo-700 dark:fill-indigo-400" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'hotel-emergency-evac':
      return (
        <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="font-jp mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            【実技資料】5階客室フロア見取り図（緊急時対応）
          </div>
          <svg viewBox="0 0 380 150" className="w-full h-auto" role="img" aria-label="Denah lantai 5 hotel dengan dua tangga darurat dan lift di tengah">
            <rect x="10" y="10" width="360" height="130" rx="8" className="fill-stone-50 stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.8" />
            {/* Left Emergency Stairs */}
            <rect x="20" y="24" width="76" height="102" rx="6" className="fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.8" />
            <text x="58" y="64" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">非常階段 A</text>
            <text x="58" y="82" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[9px]">（左方向避難）</text>

            {/* Center Hallway + EV */}
            <rect x="108" y="24" width="164" height="44" rx="5" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950/40 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="190" y="44" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[11px] font-bold">EV（エレベーター）</text>
            <text x="190" y="59" textAnchor="middle" className="fill-red-700 dark:fill-red-300 text-[9px] font-semibold">地震・火災発生中</text>

            <rect x="108" y="78" width="164" height="48" rx="5" className="fill-white stroke-stone-300 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="1.5" />
            <text x="190" y="100" textAnchor="middle" className="fill-stone-800 dark:fill-zinc-200 text-[11px] font-semibold">廊下・お客様現在地</text>
            <text x="190" y="116" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[9px]">← 誘導方向を確認 →</text>

            {/* Right Emergency Stairs */}
            <rect x="284" y="24" width="76" height="102" rx="6" className="fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.8" />
            <text x="322" y="64" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">非常階段 B</text>
            <text x="322" y="82" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[9px]">（右方向避難）</text>
          </svg>
        </div>
      );

    case 'hotel-allergen-halal':
      return (
        <div className="mx-auto max-w-md rounded-xl border-2 border-stone-700 bg-white p-4 dark:border-zinc-500 dark:bg-[#10131A]">
          <div className="font-jp border-b border-stone-200 pb-2 text-xs font-bold text-stone-900 dark:border-zinc-700 dark:text-zinc-100">
            【実技資料】レストラン注文確認メモ（原材料・お客様要望）
          </div>
          <div className="font-jp mt-3 space-y-1.5 text-xs text-stone-800 dark:text-zinc-200">
            <div className="flex justify-between rounded bg-stone-50 px-2.5 py-1.5 dark:bg-zinc-900">
              <span className="font-semibold">メニュー名</span>
              <span>特製天ぷらうどん（小鉢・みそ汁付）</span>
            </div>
            <div className="flex justify-between rounded bg-stone-50 px-2.5 py-1.5 dark:bg-zinc-900">
              <span className="font-semibold">使用原材料</span>
              <span>小麦・えび・しょう油・みりん（アルコール）</span>
            </div>
            <div className="flex justify-between rounded bg-amber-50 px-2.5 py-1.5 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <span className="font-semibold">お客様申告</span>
              <span>メニュー名だけでは成分が分からない</span>
            </div>
          </div>
        </div>
      );

    case 'hotel-checkin-passport':
      return (
        <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#10131A]">
          <div className="font-jp mb-2 text-xs font-semibold text-stone-700 dark:text-zinc-300">
            【実技資料】フロントチェックイン手続き書類一式
          </div>
          <svg viewBox="0 0 360 120" className="w-full h-auto" role="img" aria-label="Dokumen check-in di resepsionis: Kartu Registrasi Tamu, Paspor WNA, dan Kunci Kamar">
            <rect x="12" y="14" width="104" height="92" rx="7" className="fill-indigo-50 stroke-indigo-400 dark:fill-indigo-950/30 dark:stroke-indigo-700" strokeWidth="1.8" />
            <text x="64" y="46" textAnchor="middle" className="fill-indigo-900 dark:fill-indigo-200 text-[11px] font-bold">宿帳（名簿）</text>
            <text x="64" y="66" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">氏名・住所・連絡先</text>
            <text x="64" y="82" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">職業・宿泊日数</text>

            <rect x="128" y="14" width="104" height="92" rx="7" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/30 dark:stroke-emerald-700" strokeWidth="1.8" />
            <text x="180" y="46" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">パスポート</text>
            <text x="180" y="66" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">外国人のお客様</text>
            <text x="180" y="82" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">提示・保管確認</text>

            <rect x="244" y="14" width="104" height="92" rx="7" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/30 dark:stroke-amber-700" strokeWidth="1.8" />
            <text x="296" y="46" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">ルームキー</text>
            <text x="296" y="66" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">お渡し方法</text>
            <text x="296" y="82" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[9px]">館内・非常口案内</text>
          </svg>
        </div>
      );
  }
};

function renderClockSvg(hour: number, minute: number, periodLabel: string) {
  const minuteAngle = (minute / 60) * 360;
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const hx = 28 + 10 * Math.sin((hourAngle * Math.PI) / 180);
  const hy = 28 - 10 * Math.cos((hourAngle * Math.PI) / 180);
  const mx = 28 + 15 * Math.sin((minuteAngle * Math.PI) / 180);
  const my = 28 - 15 * Math.cos((minuteAngle * Math.PI) / 180);
  const timeStr = `${hour}:${String(minute).padStart(2, '0')}`;

  return (
    <svg viewBox="0 0 112 64" className="h-20 w-full max-w-[160px]" aria-hidden="true">
      <circle cx="28" cy="32" r="22" className="fill-white stroke-stone-700 dark:fill-zinc-900 dark:stroke-zinc-300" strokeWidth="2.5" />
      <text x="28" y="17" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[7px] font-bold">12</text>
      <text x="44" y="34.5" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[7px] font-bold">3</text>
      <text x="28" y="50" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[7px] font-bold">6</text>
      <text x="12" y="34.5" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-400 text-[7px] font-bold">9</text>
      <g transform="translate(0,4)">
        <line x1="28" y1="28" x2={hx} y2={hy} stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-stone-900 dark:text-white" />
        <line x1="28" y1="28" x2={mx} y2={my} stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" />
        <circle cx="28" cy="28" r="2.2" className="fill-indigo-600" />
      </g>
      <rect x="58" y="16" width="48" height="32" rx="5" className="fill-stone-100 stroke-stone-300 dark:fill-zinc-800 dark:stroke-zinc-700" strokeWidth="1.2" />
      <text x="82" y="30" textAnchor="middle" className="fill-stone-500 dark:fill-zinc-400 text-[8px] font-medium">{periodLabel}</text>
      <text x="82" y="43" textAnchor="middle" className="fill-stone-900 dark:fill-white text-[13px] font-bold">{timeStr}</text>
    </svg>
  );
}

export const OptionVisual: React.FC<{ visualId: OptionVisualId; compact?: boolean }> = ({
  visualId,
  compact = false,
}) => {
  const icon = (() => {
    switch (visualId) {
      case 'opt-clock-100':
        return renderClockSvg(1, 0, 'PM · 午後');
      case 'opt-clock-200':
        return renderClockSvg(2, 0, 'PM · 午後');
      case 'opt-clock-300':
        return renderClockSvg(3, 0, 'PM · 午後');
      case 'opt-clock-400':
        return renderClockSvg(4, 0, 'PM · 午後');
      case 'opt-clock-430':
        return renderClockSvg(4, 30, 'PM · 午後');
      case 'opt-clock-500':
        return renderClockSvg(5, 0, 'PM · 午後');
      case 'opt-clock-530':
        return renderClockSvg(5, 30, 'PM · 午後');
      case 'opt-clock-600':
        return renderClockSvg(6, 0, 'PM · 午後');
      case 'opt-clock-630':
        return renderClockSvg(6, 30, 'PM · 午後');
      case 'opt-clock-700':
        return renderClockSvg(7, 0, 'PM · 午後');

      case 'opt-pay-cash':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="10" y="14" width="46" height="28" rx="3" className="fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="33" y="33" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[13px] font-bold">¥1000</text>
            <circle cx="67" cy="34" r="10" className="fill-amber-300 stroke-amber-700" strokeWidth="1.8" />
            <text x="67" y="38" textAnchor="middle" className="fill-amber-950 text-[10px] font-bold">¥</text>
          </svg>
        );
      case 'opt-pay-points':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="18" y="12" width="52" height="32" rx="4" className="fill-amber-400 stroke-amber-700" strokeWidth="2" />
            <circle cx="34" cy="28" r="9" className="fill-white" />
            <text x="34" y="32" textAnchor="middle" className="fill-amber-700 text-[11px] font-extrabold">P</text>
            <text x="56" y="31" textAnchor="middle" className="fill-amber-950 text-[8px] font-bold">POINT</text>
          </svg>
        );
      case 'opt-pay-card':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="16" y="12" width="56" height="32" rx="4" className="fill-indigo-700 stroke-indigo-900" strokeWidth="1.8" />
            <rect x="16" y="18" width="56" height="6" className="fill-zinc-900" />
            <rect x="23" y="29" width="10" height="7" rx="1" className="fill-amber-300" />
            <text x="54" y="36" textAnchor="middle" className="fill-indigo-100 text-[7px] font-bold">CREDIT</text>
          </svg>
        );
      case 'opt-pay-bank':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <polygon points="44,8 68,20 20,20" className="fill-sky-700" />
            <rect x="24" y="20" width="6" height="20" className="fill-sky-600" />
            <rect x="41" y="20" width="6" height="20" className="fill-sky-600" />
            <rect x="58" y="20" width="6" height="20" className="fill-sky-600" />
            <rect x="18" y="40" width="52" height="5" rx="1" className="fill-sky-800" />
          </svg>
        );

      case 'opt-trans-walk':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <circle cx="44" cy="14" r="5" className="fill-stone-800 dark:fill-zinc-200" />
            <path d="M44 20 L42 33 L33 48 M42 33 L52 48 M34 28 L44 22 L54 29" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="text-stone-800 dark:text-zinc-200" />
          </svg>
        );
      case 'opt-trans-subway':
      case 'opt-trans-train':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="24" y="9" width="40" height="34" rx="6" className="fill-sky-600 stroke-sky-800" strokeWidth="2" />
            <rect x="29" y="15" width="13" height="10" rx="2" className="fill-sky-100" />
            <rect x="46" y="15" width="13" height="10" rx="2" className="fill-sky-100" />
            <circle cx="31" cy="35" r="2.5" className="fill-amber-300" />
            <circle cx="57" cy="35" r="2.5" className="fill-amber-300" />
            <line x1="26" y1="49" x2="36" y2="43" stroke="currentColor" strokeWidth="2.5" className="text-stone-600 dark:text-zinc-400" />
            <line x1="62" y1="49" x2="52" y2="43" stroke="currentColor" strokeWidth="2.5" className="text-stone-600 dark:text-zinc-400" />
          </svg>
        );
      case 'opt-trans-bike':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <circle cx="24" cy="37" r="10" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-700 dark:text-emerald-400" />
            <circle cx="62" cy="37" r="10" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-700 dark:text-emerald-400" />
            <polyline points="24,37 38,21 54,21 62,37 42,37 35,17 29,17" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-700 dark:text-emerald-400" />
          </svg>
        );
      case 'opt-trans-bus':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="14" y="13" width="60" height="28" rx="4" className="fill-indigo-600 stroke-indigo-800" strokeWidth="2" />
            <rect x="19" y="18" width="14" height="10" rx="1.5" className="fill-sky-100" />
            <rect x="37" y="18" width="14" height="10" rx="1.5" className="fill-sky-100" />
            <rect x="55" y="18" width="14" height="10" rx="1.5" className="fill-sky-100" />
            <circle cx="27" cy="43" r="5" className="fill-stone-800 dark:fill-zinc-300" />
            <circle cx="61" cy="43" r="5" className="fill-stone-800 dark:fill-zinc-300" />
          </svg>
        );

      case 'opt-food-curry':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <ellipse cx="44" cy="34" rx="28" ry="13" className="fill-white stroke-stone-400 dark:fill-zinc-800 dark:stroke-zinc-600" strokeWidth="2" />
            <path d="M22 33 C22 24 44 24 44 33 Z" className="fill-amber-700" />
            <path d="M42 33 C42 25 66 25 66 33 Z" className="fill-stone-100 stroke-stone-300" strokeWidth="1" />
            <circle cx="30" cy="30" r="2.5" className="fill-orange-400" />
            <circle cx="37" cy="29" r="2" className="fill-amber-300" />
          </svg>
        );
      case 'opt-food-udon':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M20 26 C20 44 68 44 68 26 Z" className="fill-stone-800 dark:fill-zinc-700" />
            <ellipse cx="44" cy="26" rx="24" ry="5" className="fill-amber-200 stroke-stone-700" strokeWidth="1.5" />
            <path d="M28 26 Q36 22 44 26 Q52 22 60 26" fill="none" stroke="#fffbeb" strokeWidth="3" strokeLinecap="round" />
            <path d="M34 15 Q32 10 35 6 M44 14 Q42 9 45 5 M54 15 Q52 10 55 6" fill="none" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'opt-food-bento':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="18" y="13" width="52" height="32" rx="4" className="fill-rose-900 stroke-stone-900" strokeWidth="2" />
            <rect x="22" y="17" width="20" height="24" rx="2" className="fill-white" />
            <circle cx="32" cy="29" r="3" className="fill-red-500" />
            <rect x="46" y="17" width="20" height="11" rx="2" className="fill-amber-400" />
            <rect x="46" y="30" width="20" height="11" rx="2" className="fill-emerald-400" />
          </svg>
        );
      case 'opt-food-ramen':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M20 26 C20 44 68 44 68 26 Z" className="fill-red-700" />
            <ellipse cx="44" cy="26" rx="24" ry="5" className="fill-amber-300" />
            <circle cx="35" cy="24" r="4" className="fill-white" />
            <circle cx="35" cy="24" r="2" className="fill-amber-400" />
            <rect x="46" y="21" width="12" height="5" rx="2" className="fill-amber-800" />
            <line x1="56" y1="11" x2="72" y2="22" stroke="currentColor" strokeWidth="2.2" className="text-stone-700 dark:text-zinc-300" />
            <line x1="59" y1="8" x2="75" y2="19" stroke="currentColor" strokeWidth="2.2" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );

      case 'opt-lunch-small-icedtea':
        return (
          <svg viewBox="0 0 100 56" className="h-16 w-full max-w-[155px]" aria-hidden="true">
            {/* Set meal tray + small rice + iced tea */}
            <rect x="10" y="18" width="44" height="28" rx="3" className="fill-amber-100 stroke-amber-700 dark:fill-zinc-800 dark:stroke-amber-500" strokeWidth="1.5" />
            <path d="M16 32 C16 40 32 40 32 32 Z" className="fill-indigo-700" />
            <path d="M18 32 C20 28 28 28 30 32 Z" className="fill-white" />
            <rect x="35" y="23" width="14" height="14" rx="2" className="fill-amber-500" />
            {/* Iced tea with ice cubes & straw */}
            <rect x="64" y="16" width="18" height="30" rx="2" className="fill-amber-600/80 stroke-stone-600" strokeWidth="1.5" />
            <rect x="68" y="20" width="5" height="5" className="fill-sky-100" />
            <rect x="74" y="24" width="5" height="5" className="fill-sky-100" />
            <line x1="76" y1="8" x2="72" y2="28" stroke="#ef4444" strokeWidth="2" />
          </svg>
        );
      case 'opt-lunch-reg-coffee':
        return (
          <svg viewBox="0 0 100 56" className="h-16 w-full max-w-[155px]" aria-hidden="true">
            <rect x="10" y="18" width="44" height="28" rx="3" className="fill-amber-100 stroke-amber-700 dark:fill-zinc-800 dark:stroke-amber-500" strokeWidth="1.5" />
            <path d="M15 32 C15 41 34 41 34 32 Z" className="fill-indigo-700" />
            <path d="M16 32 C18 22 31 22 33 32 Z" className="fill-white" />
            <rect x="36" y="23" width="14" height="14" rx="2" className="fill-amber-500" />
            <rect x="64" y="24" width="18" height="20" rx="3" className="fill-stone-800 stroke-stone-500" strokeWidth="1.5" />
            <path d="M82 28 C87 28 87 38 82 38" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-300" />
            <path d="M69 18 Q71 13 69 10 M76 18 Q78 13 76 10" fill="none" stroke="#9ca3af" strokeWidth="1.5" />
          </svg>
        );
      case 'opt-lunch-small-hotcoffee':
        return (
          <svg viewBox="0 0 100 56" className="h-16 w-full max-w-[155px]" aria-hidden="true">
            <rect x="10" y="18" width="44" height="28" rx="3" className="fill-amber-100 stroke-amber-700 dark:fill-zinc-800 dark:stroke-amber-500" strokeWidth="1.5" />
            <path d="M16 32 C16 40 32 40 32 32 Z" className="fill-indigo-700" />
            <path d="M18 32 C20 28 28 28 30 32 Z" className="fill-white" />
            <rect x="35" y="23" width="14" height="14" rx="2" className="fill-amber-500" />
            <rect x="64" y="24" width="18" height="20" rx="3" className="fill-amber-950 stroke-stone-500" strokeWidth="1.5" />
            <path d="M82 28 C87 28 87 38 82 38" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-300" />
            <path d="M69 18 Q71 13 69 10 M76 18 Q78 13 76 10" fill="none" stroke="#ef4444" strokeWidth="1.8" />
          </svg>
        );
      case 'opt-lunch-curry-icedtea':
        return (
          <svg viewBox="0 0 100 56" className="h-16 w-full max-w-[155px]" aria-hidden="true">
            <ellipse cx="32" cy="34" rx="22" ry="11" className="fill-white stroke-stone-400" strokeWidth="1.5" />
            <path d="M15 33 C15 26 32 26 32 33 Z" className="fill-amber-700" />
            <path d="M31 33 C31 27 48 27 48 33 Z" className="fill-stone-100" />
            <rect x="64" y="16" width="18" height="30" rx="2" className="fill-amber-600/80 stroke-stone-600" strokeWidth="1.5" />
            <rect x="68" y="20" width="5" height="5" className="fill-sky-100" />
            <line x1="76" y1="8" x2="72" y2="28" stroke="#ef4444" strokeWidth="2" />
          </svg>
        );

      case 'opt-cloth-shoes':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M16 36 L26 20 L38 22 L46 31 L68 33 L68 41 L16 41 Z" className="fill-sky-600 stroke-stone-800" strokeWidth="2" />
            <rect x="16" y="38" width="52" height="4" rx="1" className="fill-white" />
          </svg>
        );
      case 'opt-cloth-shirt-pants':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M22 10 L14 18 L20 22 L23 18 L23 30 L41 30 L41 18 L44 22 L50 18 L42 10 Z" className="fill-white stroke-stone-600" strokeWidth="1.8" />
            <path d="M52 16 L68 16 L71 46 L63 46 L60 28 L57 46 L49 46 Z" className="fill-indigo-800" />
          </svg>
        );
      case 'opt-cloth-coat':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M32 9 L20 20 L26 25 L31 18 L31 47 L57 47 L57 18 L62 25 L68 20 L56 9 L48 13 L40 13 Z" className="fill-zinc-800 stroke-zinc-500" strokeWidth="1.5" />
          </svg>
        );
      case 'opt-cloth-blue-dress':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M35 10 L30 22 L22 46 L66 46 L58 22 L53 10 L48 14 L40 14 Z" className="fill-sky-600 stroke-sky-800" strokeWidth="1.8" />
            <line x1="31" y1="24" x2="57" y2="24" stroke="#bae6fd" strokeWidth="2" />
          </svg>
        );

      case 'opt-act-gloves-cardboard':
        return (
          <svg viewBox="0 0 92 56" className="h-16 w-full max-w-[150px]" aria-hidden="true">
            {/* Work glove */}
            <path d="M16 32 L16 20 C16 17 20 17 20 20 L20 25 L22 15 C22 12 26 12 26 15 L26 25 L28 16 C28 13 32 13 32 16 L32 36 L18 36 Z" className="fill-amber-300 stroke-stone-700" strokeWidth="1.8" />
            {/* Cardboard box + outward arrow */}
            <rect x="44" y="18" width="28" height="24" rx="2" className="fill-amber-700/80 stroke-amber-950" strokeWidth="1.8" />
            <line x1="44" y1="26" x2="72" y2="26" stroke="#fef3c7" strokeWidth="1.5" />
            <path d="M74 28 L84 28 M80 24 L84 28 L80 32" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'opt-act-box-stairs':
        return (
          <svg viewBox="0 0 92 56" className="h-16 w-full max-w-[150px]" aria-hidden="true">
            <polyline points="20,46 36,46 36,36 52,36 52,26 68,26 68,16" fill="none" stroke="currentColor" strokeWidth="3" className="text-stone-600 dark:text-zinc-300" />
            <rect x="26" y="16" width="20" height="16" rx="2" className="fill-amber-600 stroke-amber-900" strokeWidth="1.5" />
            <text x="64" y="46" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">2F↑</text>
          </svg>
        );
      case 'opt-act-sweep-room':
        return (
          <svg viewBox="0 0 92 56" className="h-16 w-full max-w-[150px]" aria-hidden="true">
            <line x1="48" y1="10" x2="36" y2="36" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
            <polygon points="28,36 44,36 48,48 24,48" className="fill-amber-400 stroke-stone-700" strokeWidth="1.5" />
            <text x="66" y="34" textAnchor="middle" className="fill-stone-600 dark:fill-zinc-300 text-[10px] font-bold">2F</text>
          </svg>
        );
      case 'opt-act-order-box':
        return (
          <svg viewBox="0 0 92 56" className="h-16 w-full max-w-[150px]" aria-hidden="true">
            <rect x="20" y="12" width="26" height="34" rx="2" className="fill-white stroke-stone-600 dark:fill-zinc-900 dark:stroke-zinc-400" strokeWidth="1.8" />
            <line x1="25" y1="20" x2="41" y2="20" stroke="currentColor" strokeWidth="2" className="text-stone-500" />
            <line x1="25" y1="27" x2="38" y2="27" stroke="currentColor" strokeWidth="2" className="text-stone-500" />
            <rect x="52" y="24" width="22" height="18" rx="2" className="fill-amber-500 stroke-amber-800" strokeWidth="1.5" />
            <text x="63" y="36" textAnchor="middle" className="fill-white text-[9px] font-bold">+NEW</text>
          </svg>
        );

      case 'opt-prob-leak':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <path d="M18 20 L48 20 L48 28" fill="none" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
            <path d="M48 33 C43 40 43 46 48 46 C53 46 53 40 48 33 Z" className="fill-sky-500" />
            <path d="M36 37 C32 42 32 47 36 47 C40 47 40 42 36 37 Z" className="fill-sky-400" />
          </svg>
        );
      case 'opt-prob-noise':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="18" y="18" width="26" height="26" rx="2" className="fill-stone-200 stroke-stone-600 dark:fill-zinc-800" strokeWidth="1.5" />
            <path d="M52 22 C58 26 58 34 52 38 M58 16 C67 24 67 36 58 44" fill="none" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        );
      case 'opt-prob-key':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <circle cx="28" cy="28" r="9" fill="none" stroke="#d97706" strokeWidth="3.5" />
            <line x1="37" y1="28" x2="62" y2="28" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="53" y1="28" x2="53" y2="36" stroke="#d97706" strokeWidth="3" />
            <text x="66" y="20" className="fill-red-600 text-[14px] font-bold">?</text>
          </svg>
        );
      case 'opt-prob-ac':
        return (
          <svg viewBox="0 0 88 56" className="h-16 w-full max-w-[140px]" aria-hidden="true">
            <rect x="16" y="10" width="56" height="20" rx="3" className="fill-white stroke-stone-700 dark:fill-zinc-800 dark:stroke-zinc-300" strokeWidth="2" />
            <line x1="22" y1="24" x2="66" y2="24" stroke="currentColor" strokeWidth="2" className="text-stone-400" />
            <line x1="30" y1="34" x2="58" y2="48" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <line x1="58" y1="34" x2="30" y2="48" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case 'opt-folding-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M10 26 C14 14 42 14 46 26 Z" className="fill-indigo-600" />
            <line x1="28" y1="26" x2="28" y2="44" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
            <rect x="24" y="43" width="8" height="5" rx="2" className="fill-stone-700 dark:fill-zinc-300" />
          </svg>
        );
      case 'opt-heavy-coat':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M18 12 L10 22 L15 26 L18 20 L18 46 L38 46 L38 20 L41 26 L46 22 L38 12 L32 15 L24 15 Z" className="fill-stone-700 dark:fill-zinc-300" />
            <line x1="28" y1="15" x2="28" y2="46" stroke="currentColor" strokeWidth="1.5" className="text-stone-300 dark:text-zinc-700" />
          </svg>
        );
      case 'opt-hat-sunglasses':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <ellipse cx="28" cy="22" rx="18" ry="4" className="fill-amber-400" />
            <path d="M18 22 C18 12 38 12 38 22 Z" className="fill-amber-500" />
            <rect x="14" y="34" width="11" height="7" rx="2" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="31" y="34" width="11" height="7" rx="2" className="fill-stone-800 dark:fill-zinc-200" />
            <line x1="25" y1="36" x2="31" y2="36" stroke="currentColor" strokeWidth="2" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-empty-hands':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <circle cx="28" cy="28" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 3" className="text-stone-400 dark:text-zinc-500" />
            <line x1="17" y1="28" x2="39" y2="28" stroke="currentColor" strokeWidth="2.5" className="text-stone-500 dark:text-zinc-400" />
          </svg>
        );
      case 'opt-long-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M8 24 C14 10 42 10 48 24 Z" className="fill-sky-600" />
            <path d="M28 24 L28 44 C28 48 34 48 34 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-locker-key':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <circle cx="19" cy="28" r="8" fill="none" stroke="#d97706" strokeWidth="3.5" />
            <line x1="27" y1="28" x2="46" y2="28" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="39" y1="28" x2="39" y2="35" stroke="#d97706" strokeWidth="3" />
            <line x1="44" y1="28" x2="44" y2="34" stroke="#d97706" strokeWidth="3" />
          </svg>
        );
      case 'opt-blue-notebook':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="15" y="10" width="26" height="36" rx="3" className="fill-blue-600" />
            <rect x="15" y="10" width="5" height="36" rx="1" className="fill-blue-800" />
            <rect x="24" y="17" width="12" height="6" rx="1" className="fill-white" />
          </svg>
        );
      case 'opt-black-bag':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M21 20 C21 13 35 13 35 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
            <rect x="12" y="20" width="32" height="24" rx="4" className="fill-stone-800 dark:fill-zinc-300" />
            <line x1="12" y1="29" x2="44" y2="29" stroke="currentColor" strokeWidth="1.5" className="text-stone-500 dark:text-zinc-600" />
          </svg>
        );
      case 'opt-cup-table':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <line x1="8" y1="40" x2="48" y2="40" stroke="currentColor" strokeWidth="3" className="text-amber-700" />
            <rect x="20" y="20" width="16" height="18" rx="2" className="fill-sky-200 stroke-sky-700" strokeWidth="2" />
            <circle cx="24" cy="14" r="2" className="fill-sky-500" />
            <circle cx="32" cy="13" r="2" className="fill-sky-500" />
          </svg>
        );
      case 'opt-cup-shelf-bottom':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="10" width="32" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-400" />
            <line x1="12" y1="22" x2="44" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <line x1="12" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <rect x="22" y="36" width="12" height="9" rx="1" className="fill-indigo-600" />
          </svg>
        );
      case 'opt-cup-shelf-top':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="10" width="32" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone-600 dark:text-zinc-400" />
            <line x1="12" y1="22" x2="44" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <line x1="12" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="1.5" className="text-stone-400" />
            <rect x="22" y="12" width="12" height="9" rx="1" className="fill-indigo-600" />
          </svg>
        );
      case 'opt-cup-fridge':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="16" y="8" width="24" height="40" rx="3" className="fill-cyan-50 stroke-cyan-700 dark:fill-zinc-800 dark:stroke-cyan-400" strokeWidth="2" />
            <line x1="16" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="1.5" className="text-cyan-700 dark:text-cyan-400" />
            <rect x="23" y="28" width="10" height="12" rx="1" className="fill-sky-500" />
          </svg>
        );
      case 'opt-rain-boots':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M18 12 L28 12 L28 36 L40 36 L40 44 L18 44 Z" className="fill-amber-500 stroke-stone-800" strokeWidth="2" />
          </svg>
        );
      case 'opt-sunglasses':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="10" y="22" width="14" height="10" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="32" y="22" width="14" height="10" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <line x1="24" y1="25" x2="32" y2="25" stroke="currentColor" strokeWidth="2.5" className="text-stone-700 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-black-wallet':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="11" y="16" width="34" height="24" rx="4" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="32" y="24" width="14" height="8" rx="2" className="fill-stone-600 dark:fill-zinc-500" />
            <circle cx="37" cy="28" r="1.8" className="fill-amber-400" />
          </svg>
        );
      case 'opt-white-umbrella':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <path d="M10 25 C15 12 41 12 46 25 Z" className="fill-white stroke-stone-500" strokeWidth="2" />
            <path d="M28 25 L28 43 C28 47 34 47 34 43" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-stone-600 dark:text-zinc-300" />
          </svg>
        );
      case 'opt-blue-scarf':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="14" y="16" width="28" height="10" rx="4" className="fill-sky-600" />
            <rect x="26" y="22" width="9" height="24" rx="2" className="fill-sky-500" />
          </svg>
        );
      case 'opt-smartphone':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="18" y="10" width="20" height="36" rx="3" className="fill-stone-800 dark:fill-zinc-200" />
            <rect x="21" y="14" width="14" height="25" className="fill-sky-100 dark:fill-zinc-800" />
            <circle cx="28" cy="42" r="1.5" className="fill-stone-400" />
          </svg>
        );
      case 'opt-check-pencil':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <polyline points="20,28 26,34 36,22" fill="none" stroke="#57534e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'opt-check-blue-ox':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <circle cx="22" cy="28" r="5" fill="none" stroke="#2563eb" strokeWidth="3" />
            <line x1="31" y1="23" x2="39" y2="33" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
            <line x1="39" y1="23" x2="31" y2="33" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'opt-check-red-ox':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-400 dark:fill-zinc-900" strokeWidth="2" />
            <circle cx="22" cy="28" r="5" fill="none" stroke="#dc2626" strokeWidth="3" />
            <line x1="31" y1="23" x2="39" y2="33" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <line x1="39" y1="23" x2="31" y2="33" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'opt-check-blank':
        return (
          <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
            <rect x="12" y="12" width="32" height="32" rx="3" className="fill-white stroke-stone-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        );
    }
  })();

  if (compact) {
    return (
      <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-[#FAF9F6] px-2 dark:border-zinc-700 dark:bg-[#14171E]">
        {icon}
      </div>
    );
  }

  return (
    <div className="flex h-24 w-full items-center justify-center rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 dark:border-zinc-700 dark:bg-[#14171E]">
      {icon}
    </div>
  );
};
