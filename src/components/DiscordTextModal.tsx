import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Sparkles, X } from 'lucide-react';
import { SPIRITS_BY_SEASON, TABS, type SeasonKey } from '../data/spiritsData';
import {
  DISCORD_MAX_LINES,
  generateDiscordText,
  type DiscordFormat,
  type DiscordScope,
} from '../utils/discordExport';
import {
  getActiveVariantsForSpirit,
  getDefaultNewSpiritIds,
  getSpiritState,
  type ProgressMap,
} from '../utils/trackerLogic';

interface DiscordTextModalProps {
  isOpen: boolean;
  season: SeasonKey;
  progress: ProgressMap;
  onClose: () => void;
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
  const [customSelectedIds, setCustomSelectedIds] = useState<string[]>(() =>
    seasonSpirits.slice(0, 9).map((s) => s.id),
  );
  const [newSpiritIds, setNewSpiritIds] = useState<string[]>(() =>
    getDefaultNewSpiritIds('IS1'),
  );
  const [editingNewList, setEditingNewList] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | 'all' | null>(null);

  useEffect(() => {
    setCustomSelectedIds(seasonSpirits.slice(0, 9).map((s) => s.id));
    setEditingNewList(false);
    setCopiedIdx(null);
  }, [season, seasonSpirits]);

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
        customSelectedIds,
        newSpiritIds: season === 'IS1' ? newSpiritIds : [],
      }),
    [season, scope, format, progress, customSelectedIds, newSpiritIds],
  );

  if (!isOpen) return null;

  const toggleCustomId = (id: string) => {
    setCustomSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleNewId = (id: string) => {
    setNewSpiritIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectMissingOnly = () => {
    const missingIds = seasonSpirits
      .filter((s) =>
        getActiveVariantsForSpirit(s).some(
          (v) => getSpiritState(progress, s.id, v) === 'none',
        ),
      )
      .map((s) => s.id);
    setCustomSelectedIds(missingIds);
  };

  const selectOwnedOnly = () => {
    const ownedIds = seasonSpirits
      .filter((s) =>
        getActiveVariantsForSpirit(s).some(
          (v) => getSpiritState(progress, s.id, v) !== 'none',
        ),
      )
      .map((s) => s.id);
    setCustomSelectedIds(ownedIds);
  };

  const handleCopy = async (text: string, target: number | 'all') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(target);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Fallback textarea copy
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="discord-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--panel-bg)] border border-[var(--border-color)] shadow-2xl p-6 flex flex-col gap-5"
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
              {seasonLabel} · Max {DISCORD_MAX_LINES} lines per Discord message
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
          {/* 3 Scope Filters: All / News / Custom */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Filter Scope
            </span>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/35 border border-[var(--border-color)]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'news', label: 'News' },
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

          {/* 2 Formats: Discord Safe (HAVE/NEED) vs Checklist Grid (Img 1) */}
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

        {/* Rule reminder for Checklist Grid vs Discord Safe */}
        <div className="rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>
            {format === 'discord-safe'
              ? 'Discord Safe: short HAVE/NEED summary, no tables or excessive emoji, capped at 10 lines.'
              : 'Checklist Grid: codeblock table (auto-split into 10-line parts if needed to respect Discord line limit).'}
          </span>
          {!result.isUnavailableForSeason && (
            <span
              className={`font-mono-tabular font-bold ${
                result.maxLinesPerBlock <= DISCORD_MAX_LINES
                  ? 'text-emerald-400'
                  : 'text-amber-400'
              }`}
            >
              {result.blocks.length > 1
                ? `${result.blocks.length} parts · max ${result.maxLinesPerBlock}/10 lines`
                : `${result.maxLinesPerBlock}/10 lines`}
            </span>
          )}
        </div>

        {/* Custom Spirit Selector */}
        {scope === 'custom' && (
          <div className="flex flex-col gap-2.5 rounded-xl bg-black/25 border border-[var(--border-color)] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-200">
                Select Spirits ({customSelectedIds.length}/{seasonSpirits.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={selectMissingOnly}
                  className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-[11px] font-bold cursor-pointer"
                >
                  Missing Only
                </button>
                <button
                  type="button"
                  onClick={selectOwnedOnly}
                  className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-[11px] font-bold cursor-pointer"
                >
                  Owned Only
                </button>
                <button
                  type="button"
                  onClick={() => setCustomSelectedIds(seasonSpirits.map((s) => s.id))}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setCustomSelectedIds([])}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] font-bold cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-40 overflow-y-auto pr-1">
              {seasonSpirits.map((spirit) => {
                const checked = customSelectedIds.includes(spirit.id);
                return (
                  <label
                    key={spirit.id}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                      checked
                        ? 'bg-[var(--accent-color)]/20 border-[var(--accent-color)] text-white'
                        : 'bg-black/25 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCustomId(spirit.id)}
                      className="accent-[var(--accent-color)]"
                    />
                    <span className="truncate">{spirit.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* News Helper for IS1 */}
        {scope === 'news' && season === 'IS1' && (
          <div className="flex flex-col gap-2 rounded-xl bg-black/25 border border-[var(--border-color)] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                Current Weekly News Spirits ({newSpiritIds.length} selected)
              </span>
              <button
                type="button"
                onClick={() => setEditingNewList((v) => !v)}
                className="text-xs font-bold text-violet-300 hover:text-white underline cursor-pointer"
              >
                {editingNewList ? 'Done' : 'Adjust New List'}
              </button>
            </div>
            {editingNewList && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1">
                {seasonSpirits.map((spirit) => {
                  const checked = newSpiritIds.includes(spirit.id);
                  return (
                    <label
                      key={spirit.id}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold cursor-pointer border ${
                        checked
                          ? 'bg-violet-600/25 border-violet-400 text-white'
                          : 'bg-black/20 border-white/10 text-slate-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleNewId(spirit.id)}
                      />
                      <span className="truncate">{spirit.name}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Preview Area */}
        {result.isUnavailableForSeason ? (
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-6 text-center text-sm font-medium text-amber-200">
            {result.unavailableReason}
          </div>
        ) : (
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
        )}

        {/* Footer Actions */}
        {!result.isUnavailableForSeason && (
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
        )}
      </div>
    </div>
  );
}
