import { useEffect, useMemo, useRef, useState } from 'react';
import { toBlob, toPng } from 'html-to-image';
import { Check, Copy, Crown, Download, X } from 'lucide-react';
import { TABS, type SeasonKey, type Spirit, type TabKey } from '../data/spiritsData';
import {
  calculateProgress,
  doesStatusMatchFilter,
  getActiveVariantsForSpirit,
  getSpiritState,
  type ProgressMap,
  type StatusFilter,
} from '../utils/trackerLogic';
import { MatrixTable } from './MatrixTable';
import { SpriteDeck } from './SpriteDeck';
import { SpriteArt } from './SpriteArt';

export type CaptureScope = StatusFilter | 'custom';
type CaptureLayout = 'compact' | 'table';

interface CaptureModalProps {
  isOpen: boolean;
  currentTab: TabKey;
  spirits: Spirit[];
  progress: ProgressMap;
  initialScope: CaptureScope;
  seasonFilter: 'all' | SeasonKey;
  variantFilter: string;
  rarityFilter: string;
  onChangeScope: (scope: CaptureScope) => void;
  onClose: () => void;
}

const SCOPE_OPTIONS: { id: CaptureScope; label: string }[] = [
  { id: 'all', label: 'All Spirits' },
  { id: 'owned', label: 'Owned' },
  { id: 'none', label: 'Missing' },
  { id: 'mastered', label: 'Mastered' },
  { id: 'not-mastered', label: 'Not Mastered' },
  { id: 'custom', label: 'Custom' },
];

function getAllActiveKeysForSpirits(spirits: Spirit[]): string[] {
  const keys: string[] = [];
  for (const s of spirits) {
    for (const v of getActiveVariantsForSpirit(s)) {
      keys.push(`${s.id}_${v}`);
    }
  }
  return keys;
}

function getShortChipName(vName: string): string {
  if (vName === 'Normal') return 'Base';
  if (vName === 'Out of Time (Event)') return 'Out of Time';
  if (vName === 'Cheat Master') return 'Cheat';
  if (vName === 'Bounty Hunter') return 'Bounty';
  if (vName === 'Trick or Treat') return 'Trick';
  if (vName === 'Holofoil') return 'Holo';
  return vName;
}

function getCompactTileLabel(vName: string): string {
  if (vName === 'Out of Time (Event)') return 'Out';
  return getShortChipName(vName);
}

export function CaptureModal({
  isOpen,
  currentTab,
  spirits,
  progress,
  initialScope,
  seasonFilter,
  variantFilter,
  rarityFilter,
  onChangeScope,
  onClose,
}: CaptureModalProps) {
  const isDeck = currentTab === 'Garden';
  const [scope, setScope] = useState<CaptureScope>(initialScope);
  const [layout, setLayout] = useState<CaptureLayout>('compact');
  const [showSummary, setShowSummary] = useState(true);
  const [customSelectedKeys, setCustomSelectedKeys] = useState<string[]>(() =>
    getAllActiveKeysForSpirits(spirits),
  );
  const [isCapturing, setIsCapturing] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const captureBoardRef = useRef<HTMLDivElement>(null);

  const allTabKeys = useMemo(() => getAllActiveKeysForSpirits(spirits), [spirits]);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    setCustomSelectedKeys(getAllActiveKeysForSpirits(spirits));
    setCopyStatus('idle');
  }, [currentTab, spirits]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const tabMeta = TABS.find((t) => t.key === currentTab);
  const statusForFilter: StatusFilter = scope === 'custom' ? 'all' : scope;
  const customFilterKeys = scope === 'custom' ? customSelectedKeys : null;

  const filteredCompactEntries = useMemo(() => {
    return spirits
      .map((spirit) => {
        if (isDeck && seasonFilter !== 'all' && spirit.season !== seasonFilter) return null;
        if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
          return null;
        }
        const variants = getActiveVariantsForSpirit(spirit).filter((v) => {
          if (customFilterKeys && !customFilterKeys.includes(`${spirit.id}_${v}`)) {
            return false;
          }
          if (variantFilter !== 'all' && v.toLowerCase() !== variantFilter.toLowerCase()) {
            return false;
          }
          return doesStatusMatchFilter(getSpiritState(progress, spirit.id, v), statusForFilter);
        });
        if (variants.length === 0) return null;
        return { spirit, variants };
      })
      .filter((entry): entry is { spirit: Spirit; variants: string[] } => entry !== null);
  }, [spirits, customFilterKeys, isDeck, seasonFilter, rarityFilter, variantFilter, statusForFilter, progress]);

  const stats = useMemo(
    () => calculateProgress(spirits, progress),
    [spirits, progress],
  );

  if (!isOpen) return null;

  const handleSelectScope = (next: CaptureScope) => {
    setScope(next);
    onChangeScope(next);
  };

  const toggleVariantKey = (key: string) => {
    setCustomSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key],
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
    for (const s of spirits) {
      for (const v of getActiveVariantsForSpirit(s)) {
        if (matcher(s.id, v)) {
          next.push(`${s.id}_${v}`);
        }
      }
    }
    setCustomSelectedKeys(next);
  };

  const handleDownloadPng = async () => {
    if (!captureBoardRef.current || isCapturing) return;
    setIsCapturing(true);
    try {
      const dataUrl = await toPng(captureBoardRef.current, {
        pixelRatio: 1.75,
        backgroundColor: getComputedStyle(document.body).backgroundColor || '#0C0A14',
      });
      const link = document.createElement('a');
      link.download = `spritepedia-${currentTab.toLowerCase()}-${scope}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG capture error:', err);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleCopyImage = async () => {
    if (!captureBoardRef.current || isCapturing) return;
    setIsCapturing(true);
    try {
      const blob = await toBlob(captureBoardRef.current, {
        pixelRatio: 1.75,
        backgroundColor: getComputedStyle(document.body).backgroundColor || '#0C0A14',
      });
      if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2200);
      } else {
        setCopyStatus('fallback');
        await handleDownloadPng();
      }
    } catch {
      setCopyStatus('fallback');
      await handleDownloadPng();
    } finally {
      setIsCapturing(false);
    }
  };

  const scopeLabel = SCOPE_OPTIONS.find((s) => s.id === scope)?.label ?? 'All Spirits';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capture-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[var(--panel-bg)] border border-[var(--border-color)] shadow-2xl p-4 sm:p-6 flex flex-col gap-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="capture-modal-title"
              className="font-display font-extrabold text-xl text-white"
            >
              Discord Image Capture
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {tabMeta?.fullTitle} · Copy straight to clipboard (Ctrl+V in Discord) or download PNG
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close capture modal"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {SCOPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectScope(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  scope === opt.id
                    ? 'bg-[var(--accent-color)] text-white border-[var(--accent-color)] shadow'
                    : 'bg-black/30 text-[var(--text-muted)] border-[var(--border-color)] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isDeck && (
              <div className="flex items-center gap-1 p-1 rounded-lg bg-black/35 border border-[var(--border-color)]">
                <button
                  type="button"
                  onClick={() => setLayout('compact')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                    layout === 'compact'
                      ? 'bg-white/15 text-white'
                      : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                >
                  Compact Cards
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('table')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                    layout === 'table'
                      ? 'bg-white/15 text-white'
                      : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                >
                  Table Grid
                </button>
              </div>
            )}

            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showSummary}
                onChange={(e) => setShowSummary(e.target.checked)}
                className="accent-[var(--accent-color)]"
              />
              Summary Header
            </label>
          </div>
        </div>

        {/* Custom Spirit & Per-Variant Selector */}
        {scope === 'custom' && (
          <div className="flex flex-col gap-2.5 rounded-xl bg-black/25 border border-[var(--border-color)] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-200">
                Select Spirits or Specific Variants ({customSelectedKeys.length}/{allTabKeys.length})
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
                  onClick={() => setCustomSelectedKeys(allTabKeys)}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto pr-1">
              {spirits.map((spirit) => {
                const activeVariants = getActiveVariantsForSpirit(spirit);
                const selectedCount = activeVariants.filter((v) =>
                  customSelectedKeys.includes(`${spirit.id}_${v}`),
                ).length;
                const allSelected =
                  selectedCount === activeVariants.length && activeVariants.length > 0;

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

        {/* Capture Preview Canvas */}
        <div className="rounded-xl border border-white/12 bg-black/40 overflow-auto max-h-[46vh] p-2">
          <div
            ref={captureBoardRef}
            className="rounded-xl bg-[var(--bg-color)] border border-[var(--border-color)] p-4 sm:p-5 flex flex-col gap-4"
          >
            {showSummary && (
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-black text-lg text-white">
                    Spritepedia
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[var(--accent-color)]/25 border border-[var(--accent-color)]/50 text-xs font-extrabold text-white">
                    {tabMeta?.label}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-xs font-bold text-slate-200">
                    {scopeLabel}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono-tabular">
                  <span className="text-slate-300">
                    Owned: <strong className="text-white">{stats.owned}/{stats.total}</strong>
                  </span>
                  <span className="text-amber-300 inline-flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5" />
                    <strong>{stats.mastered}/{stats.total}</strong>
                  </span>
                </div>
              </div>
            )}

            {isDeck ? (
              <SpriteDeck
                spirits={spirits}
                progress={progress}
                searchQuery=""
                seasonFilter={seasonFilter}
                variantFilter={variantFilter}
                rarityFilter={rarityFilter}
                statusFilter={statusForFilter}
                customSelectedKeys={customFilterKeys}
                readOnly
                onOpenModal={() => {}}
                onResetFilters={() => {}}
              />
            ) : layout === 'table' ? (
              <MatrixTable
                season={currentTab}
                spirits={spirits}
                progress={progress}
                searchQuery=""
                rarityFilter={rarityFilter}
                statusFilter={statusForFilter}
                customSelectedKeys={customFilterKeys}
                readOnly
                onToggleVariant={() => {}}
                onSetSpiritState={() => {}}
                onSelectHeaderVariant={() => {}}
                onResetFilters={() => {}}
              />
            ) : filteredCompactEntries.length === 0 ? (
              <p className="py-10 text-center text-sm text-[var(--text-muted)]">
                No spirits or variants match this capture filter.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredCompactEntries.map(({ spirit, variants }) => {
                  const rarityLower = spirit.rarity.toLowerCase();

                  return (
                    <div
                      key={spirit.id}
                      data-testid={`compact-card-${spirit.id}`}
                      className={`rounded-xl p-3 flex flex-col gap-2 garden-card-${rarityLower}`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-display font-bold text-xs text-white leading-tight">
                          <span className="font-mono-tabular text-[11px] text-slate-300 mr-1">
                            {spirit.num}
                          </span>
                          {spirit.name}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {variants.map((v) => {
                          const state = getSpiritState(progress, spirit.id, v);
                          const pillStyle =
                            state === 'mastered'
                              ? 'border-[#FFD700] bg-amber-500/20'
                              : state === 'owned'
                                ? 'border-[#4E9F3D] bg-emerald-600/20'
                                : 'border-red-500/40 bg-red-950/30 opacity-60';

                          return (
                            <div
                              key={v}
                              className={`relative w-14 rounded-lg border flex flex-col items-center justify-between p-1 gap-0.5 ${pillStyle}`}
                              title={`${spirit.name} · ${v}`}
                            >
                              <SpriteArt
                                spiritId={spirit.id}
                                spiritName={spirit.name}
                                spiritNum={spirit.num}
                                season={spirit.season}
                                variantName={v}
                                rarity={spirit.rarity}
                                className="w-9 h-9 shrink-0"
                                fallbackSize="sm"
                              />
                              <span className="text-[8px] font-extrabold uppercase tracking-tight leading-none text-white/90 truncate max-w-full">
                                {getCompactTileLabel(v)}
                              </span>
                              {state === 'mastered' && (
                                <Crown className="w-3 h-3 text-amber-300 absolute top-0.5 right-0.5" />
                              )}
                              {state === 'owned' && (
                                <Check className="w-3 h-3 text-emerald-300 absolute top-0.5 right-0.5" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          {copyStatus === 'fallback' && (
            <span className="text-xs text-amber-300 mr-auto">
              Clipboard image blocked in this browser — downloaded PNG instead.
            </span>
          )}
          <button
            type="button"
            disabled={isCapturing}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download .png
          </button>
          <button
            type="button"
            disabled={isCapturing}
            onClick={handleCopyImage}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent-color)] hover:opacity-90 text-white text-xs font-bold transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {copyStatus === 'copied' ? (
              <>
                <Check className="w-4 h-4" />
                Image Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                {isCapturing ? 'Rendering...' : 'Copy Image for Discord'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
