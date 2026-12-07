import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { SPIRITS_BY_SEASON, TABS, type SeasonKey } from '../data/spiritsData';
import {
  DISCORD_GRID_MAX_LINES,
  DISCORD_MAX_LINES,
  generateDiscordText,
  type DiscordFormat,
  type DiscordScope,
} from '../utils/discordExport';
import {
  getActiveVariantsForSpirit,
  getSpiritState,
  type ProgressMap,
} from '../utils/trackerLogic';

interface DiscordTextModalProps {
  isOpen: boolean;
  season: SeasonKey;
  progress: ProgressMap;
  onClose: () => void;
}

function getAllActiveKeysForSeason(season: SeasonKey): string[] {
  const keys: string[] = [];
  for (const s of SPIRITS_BY_SEASON[season]) {
    for (const v of getActiveVariantsForSpirit(s)) {
      keys.push(`${s.id}_${v}`);
    }
  }
  return keys;
}

function getShortChipName(vName: string): string {
  if (vName === 'Out of Time (Event)') return 'Out of Time';
  if (vName === 'Cheat Master') return 'Cheat';
  if (vName === 'Bounty Hunter') return 'Bounty';
  if (vName === 'Trick or Treat') return 'Trick';
  return vName;
}

export function DiscordTextModal({
  isOpen,
  season,
  progress,
  onClose,
}: DiscordTextModalProps) {
  const seasonSpirits = SPIRITS_BY_SEASON[season];
  const seasonLabel = TABS.find((t) => t.key === season)?.fullTitle ?? season;

  const [scope, setScope] = useState<DiscordScope>('all');
  const [format, setFormat] = useState<DiscordFormat>('discord-safe');
  const [customSelectedKeys, setCustomSelectedKeys] = useState<string[]>(() =>
    getAllActiveKeysForSeason(season),
  );
  const [copiedIdx, setCopiedIdx] = useState<number | 'all' | null>(null);

  const allSeasonKeys = useMemo(() => getAllActiveKeysForSeason(season), [season]);

  useEffect(() => {
    setCustomSelectedKeys(getAllActiveKeysForSeason(season));
    setCopiedIdx(null);
  }, [season]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const result = useMemo(
    () =>
      generateDiscordText({
        season,
        scope,
        format,
        progress,
        customSelectedKeys,
      }),
    [season, scope, format, progress, customSelectedKeys],
  );

  if (!isOpen) return null;

  const toggleVariantKey = (key: string) => {
    setCustomSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const toggleWholeSpirit = (spiritId: string, activeVariants: string[]) => {
    const spiritKeys = activeVariants.map((v) => `${spiritId}_${v}`);
    const allChecked = spiritKeys.every((k) => customSelectedKeys.includes(k));
    setCustomSelectedKeys((prev) => {
      if (allChecked) {
        return prev.filter((k) => !spiritKeys.includes(k));
      }
      const next = new Set(prev);
      spiritKeys.forEach((k) => next.add(k));
      return Array.from(next);
    });
  };

  const selectByMatcher = (matcher: (spiritId: string, vName: string) => boolean) => {
    const next: string[] = [];
    for (const s of seasonSpirits) {
      for (const v of getActiveVariantsForSpirit(s)) {
        if (matcher(s.id, v)) {
          next.push(`${s.id}_${v}`);
        }
      }
    }
    setCustomSelectedKeys(next);
  };

  const handleCopy = async (text: string, target: number | 'all') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(target);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopiedIdx(target);
      setTimeout(() => setCopiedIdx(null), 1800);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([result.rawText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `spritepedia-${season.toLowerCase()}-${scope}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeLimit = format === 'grid' ? DISCORD_GRID_MAX_LINES : DISCORD_MAX_LINES;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="discord-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--panel-bg)] border border-[var(--border-color)] shadow-2xl p-4 sm:p-6 flex flex-col gap-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="discord-modal-title"
              className="font-display font-extrabold text-xl text-white"
            >
              Discord Text Export
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {seasonLabel} · {format === 'grid' ? `Up to ${DISCORD_GRID_MAX_LINES} lines with inline \`\`\`` : `Max ${DISCORD_MAX_LINES} lines per Discord message`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Discord text modal"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope & Format Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Filter Scope
            </span>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/35 border border-[var(--border-color)]">
              {(
                [
                  { id: 'all', label: 'All Spirits' },
                  { id: 'custom', label: 'Custom' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    scope === tab.id
                      ? 'bg-[var(--accent-color)] text-white shadow'
                      : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Output Format
            </span>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/35 border border-[var(--border-color)]">
              <button
                type="button"
                onClick={() => setFormat('discord-safe')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  format === 'discord-safe'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-[var(--text-muted)] hover:text-white'
                }`}
              >
                HAVE / NEED (Safe)
              </button>
              <button
                type="button"
                onClick={() => setFormat('grid')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  format === 'grid'
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-[var(--text-muted)] hover:text-white'
                }`}
              >
                Checklist Grid
              </button>
            </div>
          </div>
        </div>

        {/* Line budget reminder */}
        <div className="rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>
            {format === 'discord-safe'
              ? 'Discord Safe: short HAVE/NEED summary without season tags or tables, capped at 10 lines.'
              : 'Checklist Grid: inline ``` delimiters fit up to 11 lines per block (auto-split if longer).'}
          </span>
          <span
            className={`font-mono-tabular font-bold ${
              result.maxLinesPerBlock <= activeLimit ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {result.blocks.length > 1
              ? `${result.blocks.length} parts · max ${result.maxLinesPerBlock}/${activeLimit} lines`
              : `${result.maxLinesPerBlock}/${activeLimit} lines`}
          </span>
        </div>

        {/* Custom Spirit & Per-Variant Selector */}
        {scope === 'custom' && (
          <div className="flex flex-col gap-2.5 rounded-xl bg-black/25 border border-[var(--border-color)] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-200">
                Select Spirits or Specific Variants ({customSelectedKeys.length}/{allSeasonKeys.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    selectByMatcher((id, v) => getSpiritState(progress, id, v) === 'none')
                  }
                  className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-[11px] font-bold cursor-pointer"
                >
                  Missing Only
                </button>
                <button
                  type="button"
                  onClick={() =>
                    selectByMatcher((id, v) => getSpiritState(progress, id, v) !== 'none')
                  }
                  className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-[11px] font-bold cursor-pointer"
                >
                  Owned Only
                </button>
                <button
                  type="button"
                  onClick={() =>
                    selectByMatcher((id, v) => getSpiritState(progress, id, v) === 'mastered')
                  }
                  className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-[11px] font-bold cursor-pointer"
                >
                  Mastered
                </button>
                <button
                  type="button"
                  onClick={() =>
                    selectByMatcher((id, v) => getSpiritState(progress, id, v) === 'owned')
                  }
                  className="px-2.5 py-1 rounded bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 text-[11px] font-bold cursor-pointer"
                >
                  Not Mastered
                </button>
                <button
                  type="button"
                  onClick={() => setCustomSelectedKeys(allSeasonKeys)}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setCustomSelectedKeys([])}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] font-bold cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {seasonSpirits.map((spirit) => {
                const activeVariants = getActiveVariantsForSpirit(spirit);
                const selectedCount = activeVariants.filter((v) =>
                  customSelectedKeys.includes(`${spirit.id}_${v}`),
                ).length;
                const allSelected = selectedCount === activeVariants.length && activeVariants.length > 0;

                return (
                  <div
                    key={spirit.id}
                    className={`rounded-xl p-2.5 border transition-colors flex flex-col gap-2 ${
                      selectedCount > 0
                        ? 'bg-[var(--accent-color)]/12 border-[var(--accent-color)]/60'
                        : 'bg-black/25 border-white/10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleWholeSpirit(spirit.id, activeVariants)}
                      className="flex items-center justify-between gap-2 text-left cursor-pointer w-full"
                    >
                      <span className="text-xs font-bold text-white leading-tight">
                        <span className="font-mono-tabular text-[11px] text-slate-400 mr-1">
                          {spirit.num}
                        </span>
                        {spirit.name}
                      </span>
                      <span
                        className={`text-[10px] font-mono-tabular px-1.5 py-0.5 rounded font-bold ${
                          allSelected
                            ? 'bg-[var(--accent-color)] text-white'
                            : selectedCount > 0
                              ? 'bg-white/15 text-white'
                              : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {selectedCount}/{activeVariants.length}
                      </span>
                    </button>
                    <div className="flex flex-wrap gap-1">
                      {activeVariants.map((vName) => {
                        const key = `${spirit.id}_${vName}`;
                        const checked = customSelectedKeys.includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleVariantKey(key)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-white text-slate-950 border-white'
                                : 'bg-black/35 text-slate-400 border-white/10 hover:text-white'
                            }`}
                          >
                            {getShortChipName(vName)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Preview Area */}
        <div className="flex flex-col gap-3">
          {result.blocks.map((block, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#070912] border border-white/12 p-3.5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-[11px] font-bold text-slate-400">
                  {result.blocks.length > 1
                    ? `Part ${idx + 1} of ${result.blocks.length}`
                    : 'Preview'}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(block, idx)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy{result.blocks.length > 1 ? ` Part ${idx + 1}` : ''}
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono-tabular text-xs sm:text-[13px] text-slate-100 whitespace-pre overflow-x-auto leading-relaxed">
                {block}
              </pre>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download .txt
          </button>
          <button
            type="button"
            onClick={() => handleCopy(result.rawText, 'all')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent-color)] hover:opacity-90 text-white text-xs font-bold transition-opacity cursor-pointer"
          >
            {copiedIdx === 'all' ? (
              <>
                <Check className="w-4 h-4" />
                Copied All
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Text
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
