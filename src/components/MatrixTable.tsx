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
  type CollectionState,
  type ProgressMap,
  type StatusFilter,
} from '../utils/trackerLogic';
import { SpriteArt } from './SpriteArt';

interface MatrixTableProps {
  season: SeasonKey;
  spirits: Spirit[];
  progress: ProgressMap;
  searchQuery: string;
  rarityFilter: string;
  statusFilter: StatusFilter;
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

export function MatrixTable({
  season,
  spirits,
  progress,
  searchQuery,
  rarityFilter,
  statusFilter,
  onToggleVariant,
  onSetSpiritState,
  onSelectHeaderVariant,
  onResetFilters,
}: MatrixTableProps) {
  const seasonVariants = SEASON_VARIANTS[season];
  const query = searchQuery.toLowerCase().trim();

  const visibleVariants =
    statusFilter === 'all'
      ? seasonVariants
      : seasonVariants.filter((vName) =>
          spirits.some((spirit) => {
            if (!isVariantActive(spirit, vName)) return false;
            const state = getSpiritState(progress, spirit.id, vName);
            return doesStatusMatchFilter(state, statusFilter);
          }),
        );

  const filteredSpirits = spirits.filter((spirit) => {
    const fullLabel = `${spirit.num} ${spirit.name}`.toLowerCase();
    if (query && !fullLabel.includes(query) && !spirit.id.toLowerCase().includes(query)) {
      return false;
    }
    if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
      return false;
    }
    if (statusFilter !== 'all') {
      const hasMatch = visibleVariants.some((vName) => {
        if (!isVariantActive(spirit, vName)) return false;
        return doesStatusMatchFilter(getSpiritState(progress, spirit.id, vName), statusFilter);
      });
      if (!hasMatch) return false;
    }
    return true;
  });

  if (filteredSpirits.length === 0 || visibleVariants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3">
        <p className="text-base font-semibold text-slate-200">
          No spirits match the current search or status filters.
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          Try clearing your filters or switching to another season tab.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-2 px-4 py-2 rounded-lg text-xs font-bold bg-[var(--accent-color)] text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div
      className="grid gap-3 items-center"
      style={{
        gridTemplateColumns: `230px repeat(${visibleVariants.length}, minmax(108px, 1fr))`,
      }}
    >
      {/* Header Row */}
      <div className="pl-3 py-2 text-xs font-extrabold tracking-widest uppercase text-[var(--text-muted)]">
        Sprite
      </div>
      {visibleVariants.map((vName) => (
        <div key={vName} className="flex items-center justify-center py-1">
          <button
            type="button"
            onClick={() => onSelectHeaderVariant(vName)}
            title={`View all ${vName} variants`}
            className={`w-full py-1.5 px-2.5 rounded-md text-[11px] font-extrabold uppercase tracking-wider text-center shadow-sm hover:-translate-y-0.5 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap truncate ${getVariantBadgeClass(vName)}`}
          >
            {vName}
          </button>
        </div>
      ))}

      {/* Spirit Rows */}
      {filteredSpirits.map((spirit) => (
        <div key={spirit.id} className="contents">
          {/* Spirit Info Column */}
          <div className="flex flex-col gap-1.5 py-2 px-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-[15px] text-white leading-tight truncate">
                <span className="font-mono-tabular text-xs font-bold text-[var(--text-muted)] mr-1.5">
                  {spirit.num}
                </span>
                {spirit.name}
              </span>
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

            // Requirement 1: Unavailable / Unreleased / Not Exist are hidden like N/A
            if (!active) {
              return (
                <div
                  key={`${spirit.id}-${vName}`}
                  aria-hidden="true"
                  className="h-[112px] rounded-xl bg-black/20 border border-dashed border-white/10 opacity-40"
                />
              );
            }

            const state = getSpiritState(progress, spirit.id, vName);
            const matches = doesStatusMatchFilter(state, statusFilter);

            if (!matches) {
              return (
                <div
                  key={`${spirit.id}-${vName}`}
                  aria-hidden="true"
                  className="h-[112px] rounded-xl bg-transparent"
                />
              );
            }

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
                onClick={() => onToggleVariant(spirit.id, vName)}
                aria-label={`${spirit.name} ${vName} (${stateLabel}) — click to cycle status`}
                title={`${spirit.name} · ${vName} (${stateLabel})`}
                className={`relative h-[112px] rounded-xl flex flex-col items-center justify-center p-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer select-none overflow-hidden ${stateStyles}`}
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
                  className="w-[74px] h-[74px]"
                  fallbackSize="sm"
                />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
