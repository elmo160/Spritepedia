import { ArrowLeft, Check, Crown } from 'lucide-react';
import { type Spirit } from '../data/spiritsData';
import {
  doesStatusMatchFilter,
  getSpiritState,
  isVariantActive,
  type ProgressMap,
  type StatusFilter,
  type ViewSize,
} from '../utils/trackerLogic';
import { getVariantBadgeClass } from './MatrixTable';
import { SpriteArt } from './SpriteArt';

interface HorizontalVariantViewProps {
  variantName: string;
  spirits: Spirit[];
  progress: ProgressMap;
  searchQuery: string;
  rarityFilter: string;
  statusFilter: StatusFilter;
  viewSize?: ViewSize;
  customSelectedKeys?: string[] | null;
  customSpiritIds?: string[] | null;
  readOnly?: boolean;
  onToggleVariant: (spiritId: string, variantName: string) => void;
  onClearVariantFilter: () => void;
}

const HORIZONTAL_DENSITY: Record<
  ViewSize,
  {
    grid: string;
    spriteSize: string;
    fallbackSize: 'sm' | 'md' | 'lg';
  }
> = {
  compact: {
    grid: 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5',
    spriteSize: 'w-14 h-14 sm:w-16 sm:h-16 shrink-0',
    fallbackSize: 'sm',
  },
  normal: {
    grid: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5',
    spriteSize: 'w-[78px] h-[78px] sm:w-[92px] sm:h-[92px] shrink-0',
    fallbackSize: 'md',
  },
  large: {
    grid: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4',
    spriteSize: 'w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] shrink-0',
    fallbackSize: 'lg',
  },
};

export function HorizontalVariantView({
  variantName,
  spirits,
  progress,
  searchQuery,
  rarityFilter,
  statusFilter,
  viewSize = 'normal',
  customSelectedKeys = null,
  customSpiritIds = null,
  readOnly = false,
  onToggleVariant,
  onClearVariantFilter,
}: HorizontalVariantViewProps) {
  const query = searchQuery.toLowerCase().trim();
  const density = HORIZONTAL_DENSITY[viewSize];

  const matchingSpirits = spirits.filter((spirit) => {
    if (customSpiritIds && !customSpiritIds.includes(spirit.id)) return false;
    if (customSelectedKeys && !customSelectedKeys.includes(`${spirit.id}_${variantName}`)) {
      return false;
    }
    if (!isVariantActive(spirit, variantName)) return false;

    const fullLabel = `${spirit.num} ${spirit.name}`.toLowerCase();
    const matchesName =
      !query ||
      fullLabel.includes(query) ||
      spirit.id.toLowerCase().includes(query) ||
      variantName.toLowerCase().includes(query);

    if (!matchesName) return false;
    if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
      return false;
    }

    const state = getSpiritState(progress, spirit.id, variantName);
    return doesStatusMatchFilter(state, statusFilter);
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[var(--text-muted)]">Variant:</span>
          <button
            type="button"
            disabled={readOnly}
            onClick={onClearVariantFilter}
            className={`px-3 py-1 rounded-md text-xs font-extrabold uppercase tracking-wider cursor-pointer disabled:cursor-default hover:brightness-110 transition-all ${getVariantBadgeClass(variantName)}`}
            title="Click to return to full table"
          >
            {variantName} {!readOnly && '✕'}
          </button>
          <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
            {matchingSpirits.length} spirits
          </span>
        </div>

        {!readOnly && (
          <button
            type="button"
            onClick={onClearVariantFilter}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Full Table
          </button>
        )}
      </div>

      {matchingSpirits.length === 0 ? (
        <div className="py-12 text-center text-sm text-[var(--text-muted)]">
          No active spirits available for <strong className="text-white">{variantName}</strong> with current filters.
        </div>
      ) : (
        <div className={`grid ${density.grid} py-2`}>
          {matchingSpirits.map((spirit) => {
            const state = getSpiritState(progress, spirit.id, variantName);
            const stateStyles =
              state === 'mastered'
                ? 'bg-amber-500/20 border-2 border-[#FFD700] shadow-[0_0_18px_rgba(255,215,0,0.4)]'
                : state === 'owned'
                  ? 'bg-emerald-600/20 border-2 border-[#4E9F3D] shadow-[0_0_14px_rgba(78,159,61,0.32)]'
                  : 'bg-red-900/15 border border-red-500/35 hover:border-red-400';

            const stateLabel =
              state === 'mastered' ? 'Mastered' : state === 'owned' ? 'Owned' : 'Missing';

            return (
              <button
                key={spirit.id}
                type="button"
                disabled={readOnly}
                onClick={() => onToggleVariant(spirit.id, variantName)}
                aria-label={`${spirit.name} ${variantName} (${stateLabel})`}
                className={`relative aspect-[3/4] rounded-2xl p-3 flex flex-col items-center justify-between transition-transform duration-150 hover:-translate-y-1 cursor-pointer disabled:cursor-default disabled:hover:translate-y-0 select-none ${stateStyles}`}
              >
                {state === 'mastered' && (
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-md bg-amber-400 text-slate-950 flex items-center justify-center shadow">
                    <Crown className="w-4 h-4 stroke-[2.5]" />
                  </span>
                )}
                {state === 'owned' && (
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-md bg-emerald-500 text-slate-950 flex items-center justify-center shadow">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}

                <div className="flex flex-col items-center gap-1 w-full">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider truncate max-w-full ${getVariantBadgeClass(variantName)}`}
                  >
                    {variantName}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider rarity-pill-${spirit.rarity.toLowerCase()}`}
                  >
                    {spirit.rarity}
                  </span>
                </div>

                <div className="w-full flex-1 min-h-0 flex items-center justify-center p-1">
                  <SpriteArt
                    spiritId={spirit.id}
                    spiritName={spirit.name}
                    spiritNum={spirit.num}
                    season={spirit.season}
                    variantName={variantName}
                    rarity={spirit.rarity}
                    className={density.spriteSize}
                    fallbackSize={density.fallbackSize}
                  />
                </div>

                <span className="w-full text-center font-display font-bold text-xs sm:text-sm text-white leading-tight line-clamp-2">
                  <span className="font-mono-tabular text-[11px] text-[var(--text-muted)] mr-1">
                    {spirit.num}
                  </span>
                  {spirit.name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
