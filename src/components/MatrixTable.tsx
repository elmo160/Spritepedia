import { Check, Crown, X } from 'lucide-react';
import {
  SEASON_VARIANTS,
  type SeasonKey,
  type Spirit,
} from '../data/spiritsData';
import {
  doesStatusMatchFilter,
  getSpiritState,
  isVariantActive,
  spiritMatchesTextQuery,
  variantMatchesTextQuery,
  type CollectionState,
  type ProgressMap,
  type StatusFilter,
  type ViewSize,
} from '../utils/trackerLogic';
import { SpriteArt } from './SpriteArt';

interface MatrixTableProps {
  season: SeasonKey;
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
  onSetSpiritState: (spiritId: string, targetState: CollectionState) => void;
  onSelectHeaderVariant: (variantName: string) => void;
  onResetFilters: () => void;
}

export function getVariantBadgeClass(vName: string): string {
  const map: Record<string, string> = {
    Normal: 'badge-normal',
    Gold: 'badge-gold',
    Quack: 'badge-quack',
    Gummy: 'badge-gummy',
    Galaxy: 'badge-galaxy',
    Cube: 'badge-cube',
    Gem: 'badge-gem',
    Holofoil: 'badge-holo',
    'Cheat Master': 'badge-cheat',
    Hacker: 'badge-hacker',
    'Bounty Hunter': 'badge-bounty',
    'Trick or Treat': 'badge-trick',
    Fortune: 'badge-fortune',
    Cursed: 'badge-cursed',
    'Out of Time (Event)': 'badge-out',
    Infinite: 'badge-infinite',
  };
  return map[vName] ?? 'badge-normal';
}

const TABLE_DENSITY: Record<
  ViewSize,
  {
    nameColWidth: string;
    slotMinWidth: string;
    slotHeight: string;
    spriteSize: string;
    fallbackSize: 'sm' | 'md' | 'lg';
  }
> = {
  compact: {
    nameColWidth: 'minmax(160px, 200px)',
    slotMinWidth: '72px',
    slotHeight: 'h-[76px] sm:h-[86px]',
    spriteSize: 'w-12 h-12 sm:w-14 sm:h-14 shrink-0',
    fallbackSize: 'sm',
  },
  normal: {
    nameColWidth: 'minmax(185px, 230px)',
    slotMinWidth: '88px',
    slotHeight: 'h-[92px] sm:h-[110px]',
    spriteSize: 'w-[62px] h-[62px] sm:w-[74px] sm:h-[74px] shrink-0',
    fallbackSize: 'sm',
  },
  large: {
    nameColWidth: 'minmax(205px, 255px)',
    slotMinWidth: '112px',
    slotHeight: 'h-[118px] sm:h-[136px]',
    spriteSize: 'w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] shrink-0',
    fallbackSize: 'md',
  },
};

export function MatrixTable({
  season,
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
  onSetSpiritState,
  onSelectHeaderVariant,
  onResetFilters,
}: MatrixTableProps) {
  const seasonVariants = SEASON_VARIANTS[season];
  const query = searchQuery.toLowerCase().trim();
  const density = TABLE_DENSITY[viewSize];

  const matchingVariantCols = query
    ? seasonVariants.filter((vName) => variantMatchesTextQuery(vName, query))
    : [];
  const anySpiritMatchesByName = query
    ? spirits.some((spirit) => spiritMatchesTextQuery(spirit, query))
    : false;
  const restrictColumnsByQuery =
    Boolean(query) && !anySpiritMatchesByName && matchingVariantCols.length > 0;

  const baseVariants = restrictColumnsByQuery ? matchingVariantCols : seasonVariants;

  const isSlotIncluded = (spirit: Spirit, vName: string) => {
    if (!isVariantActive(spirit, vName)) return false;
    if (customSelectedKeys && !customSelectedKeys.includes(`${spirit.id}_${vName}`)) {
      return false;
    }
    return doesStatusMatchFilter(getSpiritState(progress, spirit.id, vName), statusFilter);
  };

  const filteredSpirits = spirits.filter((spirit) => {
    if (customSpiritIds && !customSpiritIds.includes(spirit.id)) {
      return false;
    }
    if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
      return false;
    }

    if (query) {
      const spiritMatch = spiritMatchesTextQuery(spirit, query);
      const variantMatch = seasonVariants.some(
        (vName) => isVariantActive(spirit, vName) && variantMatchesTextQuery(vName, query),
      );
      if (!spiritMatch && !variantMatch) return false;
    }

    if (statusFilter !== 'all' || customSelectedKeys !== null) {
      return baseVariants.some((vName) => isSlotIncluded(spirit, vName));
    }

    return true;
  });

  const visibleVariants =
    statusFilter === 'all' && customSelectedKeys === null
      ? baseVariants
      : baseVariants.filter((vName) =>
          filteredSpirits.some((spirit) => isSlotIncluded(spirit, vName)),
        );

  if (filteredSpirits.length === 0 || visibleVariants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3">
        <p className="text-base font-semibold text-slate-200">
          No spirits match the current search or status filters.
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          Try clearing your filters or switching to another season tab.
        </p>
        {!readOnly && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 px-4 py-2 rounded-lg text-xs font-bold bg-[var(--accent-color)] text-white hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="grid gap-2.5 sm:gap-3 items-center min-w-max"
      style={{
        gridTemplateColumns: `${density.nameColWidth} repeat(${visibleVariants.length}, minmax(${density.slotMinWidth}, 1fr))`,
      }}
    >
      {/* Header Row */}
      <div className="pl-2 sm:pl-3 py-2 text-xs font-extrabold tracking-widest uppercase text-[var(--text-muted)]">
        Sprite
      </div>
      {visibleVariants.map((vName) => (
        <div key={vName} className="flex items-center justify-center py-1">
          <button
            type="button"
            disabled={readOnly}
            onClick={() => onSelectHeaderVariant(vName)}
            title={`View all ${vName} variants`}
            className={`w-full py-1.5 px-2 rounded-md text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-center shadow-sm hover:-translate-y-0.5 hover:brightness-110 transition-all cursor-pointer disabled:cursor-default disabled:hover:translate-y-0 whitespace-nowrap truncate ${getVariantBadgeClass(vName)}`}
          >
            {vName}
          </button>
        </div>
      ))}

      {/* Spirit Rows */}
      {filteredSpirits.map((spirit) => (
        <div key={spirit.id} className="contents">
          {/* Spirit Info Column */}
          <div className="flex flex-col gap-1.5 py-2 px-2">
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-display font-bold text-sm sm:text-[15px] text-white leading-tight truncate">
                <span className="font-mono-tabular text-xs font-bold text-[var(--text-muted)] mr-1.5">
                  {spirit.num}
                </span>
                {spirit.name}
              </span>
              {!readOnly && (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    title={`Mark all active variants of ${spirit.name} as Owned`}
                    aria-label={`Mark all ${spirit.name} as Owned`}
                    onClick={() => onSetSpiritState(spirit.id, 'owned')}
                    className="w-6 h-6 rounded-md bg-emerald-700/80 hover:bg-emerald-600 text-white flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </button>
                  <button
                    type="button"
                    title={`Mark all active variants of ${spirit.name} as Mastered`}
                    aria-label={`Mark all ${spirit.name} as Mastered`}
                    onClick={() => onSetSpiritState(spirit.id, 'mastered')}
                    className="w-6 h-6 rounded-md bg-amber-600/85 hover:bg-amber-500 text-slate-950 flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                  <button
                    type="button"
                    title={`Clear all variants of ${spirit.name} to Missing`}
                    aria-label={`Clear all ${spirit.name} to Missing`}
                    onClick={() => onSetSpiritState(spirit.id, 'none')}
                    className="w-6 h-6 rounded-md bg-rose-800/85 hover:bg-rose-700 text-white flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2.75]" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wide">
              <span
                className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider rarity-pill-${spirit.rarity.toLowerCase()}`}
              >
                {spirit.rarity}
              </span>
            </div>
          </div>

          {/* Variant Slots */}
          {visibleVariants.map((vName) => {
            const active = isVariantActive(spirit, vName);

            if (!active) {
              return (
                <div
                  key={`${spirit.id}-${vName}`}
                  aria-hidden="true"
                  className={`${density.slotHeight} rounded-xl bg-black/20 border border-dashed border-white/10 opacity-40`}
                />
              );
            }

            const matches = isSlotIncluded(spirit, vName);

            if (!matches) {
              return (
                <div
                  key={`${spirit.id}-${vName}`}
                  aria-hidden="true"
                  className={`${density.slotHeight} rounded-xl bg-transparent`}
                />
              );
            }

            const state = getSpiritState(progress, spirit.id, vName);
            const stateStyles =
              state === 'mastered'
                ? 'bg-amber-500/20 border-2 border-[#FFD700] shadow-[0_0_16px_rgba(255,215,0,0.38)]'
                : state === 'owned'
                  ? 'bg-emerald-600/22 border-2 border-[#4E9F3D] shadow-[0_0_12px_rgba(78,159,61,0.3)]'
                  : 'bg-red-900/15 border border-red-500/35 hover:border-red-400';

            const stateLabel =
              state === 'mastered' ? 'Mastered' : state === 'owned' ? 'Owned' : 'Missing';

            return (
              <button
                key={`${spirit.id}-${vName}`}
                type="button"
                disabled={readOnly}
                onClick={() => onToggleVariant(spirit.id, vName)}
                aria-label={`${spirit.name} ${vName} (${stateLabel}) — click to cycle status`}
                title={`${spirit.name} · ${vName} (${stateLabel})`}
                className={`relative ${density.slotHeight} rounded-xl flex flex-col items-center justify-center p-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer disabled:cursor-default disabled:hover:translate-y-0 select-none overflow-hidden ${stateStyles}`}
              >
                {state === 'mastered' && (
                  <span
                    className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-md bg-amber-400 text-slate-950 flex items-center justify-center shadow"
                    aria-hidden="true"
                  >
                    <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                )}
                {state === 'owned' && (
                  <span
                    className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-md bg-emerald-500 text-slate-950 flex items-center justify-center shadow"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
                <SpriteArt
                  spiritId={spirit.id}
                  spiritName={spirit.name}
                  spiritNum={spirit.num}
                  season={spirit.season}
                  variantName={vName}
                  rarity={spirit.rarity}
                  className={density.spriteSize}
                  fallbackSize={density.fallbackSize}
                />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
