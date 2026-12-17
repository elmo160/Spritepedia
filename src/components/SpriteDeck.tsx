import type { CSSProperties } from 'react';
import { Crown } from 'lucide-react';
import {
  SEASON_VARIANTS,
  TABS,
  type Rarity,
  type SeasonKey,
  type Spirit,
} from '../data/spiritsData';
import {
  doesStatusMatchFilter,
  getSpiritState,
  isVariantActive,
  spiritMatchesTextQuery,
  variantMatchesTextQuery,
  type ProgressMap,
  type StatusFilter,
  type ViewSize,
} from '../utils/trackerLogic';
import { getVariantBadgeClass } from './MatrixTable';
import { SpriteArt } from './SpriteArt';

interface SpriteDeckProps {
  spirits: Spirit[];
  progress: ProgressMap;
  searchQuery: string;
  seasonFilter: 'all' | SeasonKey;
  variantFilter: string;
  rarityFilter: string;
  statusFilter: StatusFilter;
  viewSize?: ViewSize;
  customSelectedKeys?: string[] | null;
  customSpiritIds?: string[] | null;
  readOnly?: boolean;
  onOpenModal: (spirit: Spirit, variantName: string) => void;
  onResetFilters: () => void;
}

const RARITY_DOT_STYLE: Record<Rarity, string> = {
  Rare: 'bg-[#0072FF] border-2 border-[#60A5FA] shadow-[0_0_10px_rgba(0,114,255,0.85)]',
  Epic: 'bg-[#A855F7] border-2 border-[#F3E8FF] shadow-[0_0_10px_rgba(168,85,247,0.85)]',
  Legendary: 'bg-[#F97316] border-2 border-[#FFEDD5] shadow-[0_0_10px_rgba(249,115,22,0.85)]',
  Mythic: 'bg-[#EAB308] border-2 border-[#FEF9C3] shadow-[0_0_10px_rgba(234,179,8,0.85)]',
  Unknown: 'bg-[#64748B] border-2 border-[#CBD5E1] shadow-[0_0_10px_rgba(100,116,139,0.75)]',
};

const SEASON_TAG_STYLE: Record<SeasonKey, string> = {
  CH7S3: 'text-[#FF9E80] bg-[#E07A5F]/22 border border-[#E07A5F]/50',
  CH7S4: 'text-[#E0AAFF] bg-[#9D4EDD]/22 border border-[#9D4EDD]/50',
  CH7S5: 'text-[#FFD700] bg-[#D4AF37]/22 border border-[#D4AF37]/50',
  IS1: 'text-[#C4B5FD] bg-[#7C3AED]/28 border border-[#8B5CF6]/55',
};

const VARIANT_SLOT_COLORS: Record<string, { mid: string; edge: string }> = {
  Normal: { mid: 'rgba(148, 163, 184, 0.34)', edge: 'rgba(51, 65, 85, 0.72)' },
  Gold: { mid: 'rgba(255, 193, 7, 0.44)', edge: 'rgba(113, 63, 18, 0.78)' },
  Quack: { mid: 'rgba(216, 180, 254, 0.44)', edge: 'rgba(88, 28, 135, 0.78)' },
  Gummy: { mid: 'rgba(255, 64, 129, 0.44)', edge: 'rgba(131, 24, 67, 0.78)' },
  Galaxy: { mid: 'rgba(124, 77, 255, 0.48)', edge: 'rgba(49, 16, 118, 0.84)' },
  Cube: { mid: 'rgba(170, 0, 255, 0.46)', edge: 'rgba(74, 20, 140, 0.84)' },
  Gem: { mid: 'rgba(226, 232, 240, 0.42)', edge: 'rgba(71, 85, 105, 0.80)' },
  Holofoil: { mid: 'rgba(0, 230, 118, 0.38)', edge: 'rgba(14, 116, 144, 0.80)' },
  'Cheat Master': { mid: 'rgba(0, 230, 118, 0.42)', edge: 'rgba(20, 83, 45, 0.82)' },
  Hacker: { mid: 'rgba(58, 134, 255, 0.44)', edge: 'rgba(59, 7, 100, 0.82)' },
  'Bounty Hunter': { mid: 'rgba(224, 64, 251, 0.44)', edge: 'rgba(88, 28, 135, 0.82)' },
  'Trick or Treat': { mid: 'rgba(255, 109, 0, 0.44)', edge: 'rgba(124, 45, 18, 0.82)' },
  Fortune: { mid: 'rgba(239, 68, 68, 0.44)', edge: 'rgba(127, 29, 29, 0.82)' },
  Cursed: { mid: 'rgba(16, 185, 129, 0.42)', edge: 'rgba(17, 94, 89, 0.84)' },
  Infinite: { mid: 'rgba(139, 92, 246, 0.48)', edge: 'rgba(76, 29, 149, 0.84)' },
  Frozen: { mid: 'rgba(56, 189, 248, 0.46)', edge: 'rgba(7, 89, 133, 0.88)' },
  'Out of Time (Event)': { mid: 'rgba(14, 165, 233, 0.44)', edge: 'rgba(109, 40, 217, 0.82)' },
};

const DENSITY_CLASSES: Record<
  ViewSize,
  {
    cardGrid: string;
    cardPadding: string;
    innerVariantsGrid: string;
    flatGrid: string;
    tilePadding: string;
    spriteSize: string;
    fallbackSize: 'sm' | 'md' | 'lg';
    titleSize: string;
  }
> = {
  compact: {
    cardGrid: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5',
    cardPadding: 'p-3 gap-2.5',
    innerVariantsGrid: 'grid-cols-3 sm:grid-cols-4 gap-1.5',
    flatGrid: 'grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-2',
    tilePadding: 'p-1',
    spriteSize: 'w-full h-full max-w-full max-h-full',
    fallbackSize: 'md',
    titleSize: 'text-base sm:text-lg',
  },
  normal: {
    cardGrid: 'grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6',
    cardPadding: 'p-4 sm:p-5 gap-3.5 sm:gap-4',
    innerVariantsGrid: 'grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3',
    flatGrid: 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3',
    tilePadding: 'p-1.5',
    spriteSize: 'w-full h-full max-w-full max-h-full',
    fallbackSize: 'md',
    titleSize: 'text-lg sm:text-xl',
  },
  large: {
    cardGrid: 'grid-cols-1 xl:grid-cols-2 gap-6',
    cardPadding: 'p-5 sm:p-6 gap-4',
    innerVariantsGrid: 'grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5',
    flatGrid: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4',
    tilePadding: 'p-2',
    spriteSize: 'w-full h-full max-w-full max-h-full',
    fallbackSize: 'lg',
    titleSize: 'text-xl sm:text-2xl',
  },
};

function getCompactVariantTag(vName: string, viewSize: ViewSize): string {
  if (vName === 'Out of Time (Event)') return viewSize === 'compact' ? 'Out' : 'Out of Time';
  if (vName === 'Cheat Master') return 'Cheat';
  if (vName === 'Bounty Hunter') return 'Bounty';
  if (vName === 'Trick or Treat') return 'Trick';
  return vName;
}

function getSeasonShortTag(season: SeasonKey): string {
  return TABS.find((t) => t.key === season)?.shortLabel ?? season;
}

export function SpriteDeck({
  spirits,
  progress,
  searchQuery,
  seasonFilter,
  variantFilter,
  rarityFilter,
  statusFilter,
  viewSize = 'normal',
  customSelectedKeys = null,
  customSpiritIds = null,
  readOnly = false,
  onOpenModal,
  onResetFilters,
}: SpriteDeckProps) {
  const query = searchQuery.toLowerCase().trim();
  const density = DENSITY_CLASSES[viewSize];

  const matchingEntries = spirits
    .map((spirit) => {
      if (customSpiritIds && !customSpiritIds.includes(spirit.id)) {
        return null;
      }
      if (seasonFilter !== 'all' && spirit.season !== seasonFilter) {
        return null;
      }
      if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
        return null;
      }

      const activeSeasonVariants = SEASON_VARIANTS[spirit.season].filter((vName) =>
        isVariantActive(spirit, vName),
      );

      const matchesSpiritName = spiritMatchesTextQuery(spirit, query);

      const matchingVariants = activeSeasonVariants.filter((vName) => {
        if (customSelectedKeys && !customSelectedKeys.includes(`${spirit.id}_${vName}`)) {
          return false;
        }
        if (variantFilter !== 'all' && vName.toLowerCase() !== variantFilter.toLowerCase()) {
          return false;
        }
        if (query && !matchesSpiritName && !variantMatchesTextQuery(vName, query)) {
          return false;
        }
        const state = getSpiritState(progress, spirit.id, vName);
        return doesStatusMatchFilter(state, statusFilter);
      });

      if (matchingVariants.length === 0) return null;
      return { spirit, matchingVariants };
    })
    .filter((item): item is { spirit: Spirit; matchingVariants: string[] } => item !== null);

  if (matchingEntries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3">
        <p className="text-base font-semibold text-slate-200">
          No spirits found in Sprite Deck for these filters.
        </p>
        {!readOnly && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-1 px-4 py-2 rounded-lg text-xs font-bold bg-[var(--accent-color)] text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  const anySpiritMatchesName = query
    ? spirits.some((s) => spiritMatchesTextQuery(s, query))
    : false;
  const isFlatVariantView =
    variantFilter !== 'all' || (Boolean(query) && !anySpiritMatchesName);

  const renderSlotTile = (
    spirit: Spirit,
    vName: string,
    showSpiritFooter: boolean,
  ) => {
    const state = getSpiritState(progress, spirit.id, vName);
    const isObtained = state === 'owned' || state === 'mastered';
    const isMastered = state === 'mastered';
    const isNormal = vName === 'Normal';
    const seasonTag = getSeasonShortTag(spirit.season);
    const colors = VARIANT_SLOT_COLORS[vName] ?? VARIANT_SLOT_COLORS.Normal;

    const bgClass = isNormal
      ? 'deck-slot-bg-normal'
      : vName === 'Frozen'
        ? 'deck-slot-bg-frozen'
        : vName === 'Out of Time (Event)'
          ? 'deck-slot-bg-out'
          : vName === 'Infinite'
            ? 'deck-slot-bg-infinite'
            : 'deck-slot-bg-variant';
    let borderClass = 'border border-white/15 opacity-40 grayscale cursor-not-allowed';
    if (isMastered) {
      borderClass = 'garden-border-mastered cursor-pointer hover:-translate-y-0.5';
    } else if (isObtained) {
      borderClass = isNormal
        ? 'garden-border-normal-owned cursor-pointer hover:-translate-y-0.5'
        : 'garden-border-rainbow cursor-pointer hover:-translate-y-0.5';
    }

    const tintStyle = {
      '--slot-variant-mid': colors.mid,
      '--slot-variant-edge': colors.edge,
    } as CSSProperties;

    const isOutFull = vName === 'Out of Time (Event)' && viewSize !== 'compact';
    const slotInner = (
      <>
        <div className="flex items-center justify-between gap-1 w-full z-10 shrink-0">
          <span
            className={`px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wide whitespace-nowrap ${
              isOutFull ? 'text-[8.5px] max-w-[74%]' : 'text-[9px] max-w-[68%] truncate'
            } ${getVariantBadgeClass(vName)}`}
          >
            {getCompactVariantTag(vName, viewSize)}
          </span>
          <span
            className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold whitespace-nowrap shrink-0 ${SEASON_TAG_STYLE[spirit.season]}`}
          >
            {seasonTag}
          </span>
        </div>

        <div className="w-full flex-1 min-h-0 flex items-center justify-center">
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
        </div>

        {showSpiritFooter && (
          <div className="w-full flex items-center justify-center gap-1 z-10 shrink-0 pt-0.5 text-center leading-tight">
            <span className="font-display text-[11px] font-bold text-white line-clamp-2">
              <span className="font-mono-tabular text-[10px] font-bold text-slate-300 mr-1">
                {spirit.num}
              </span>
              {spirit.name}
            </span>
          </div>
        )}

        {isMastered && (
          <span
            className="absolute bottom-1.5 right-1.5 z-10 w-5 h-5 rounded-md bg-amber-400 text-slate-950 flex items-center justify-center shadow"
            aria-label="Mastered"
          >
            <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        )}
      </>
    );

    if (isObtained && !readOnly) {
      return (
        <button
          key={`${spirit.id}-${vName}`}
          type="button"
          style={tintStyle}
          onClick={() => onOpenModal(spirit, vName)}
          aria-label={`Inspect ${spirit.name} ${vName} (${isMastered ? 'Mastered' : 'Owned'})`}
          className={`relative aspect-square w-full rounded-2xl ${density.tilePadding} flex flex-col items-center justify-between transition-transform duration-150 overflow-hidden select-none ${bgClass} ${borderClass}`}
        >
          {slotInner}
        </button>
      );
    }

    return (
      <div
        key={`${spirit.id}-${vName}`}
        style={tintStyle}
        aria-label={`${spirit.name} ${vName} (${isObtained ? (isMastered ? 'Mastered' : 'Owned') : 'Missing'})`}
        className={`relative aspect-square w-full rounded-2xl ${density.tilePadding} flex flex-col items-center justify-between overflow-hidden select-none ${bgClass} ${borderClass} ${readOnly ? 'cursor-default' : ''}`}
      >
        {slotInner}
      </div>
    );
  };

  if (isFlatVariantView) {
    const flatTiles = matchingEntries.flatMap(({ spirit, matchingVariants }) =>
      matchingVariants.map((vName) => renderSlotTile(spirit, vName, true)),
    );

    return <div className={`grid ${density.flatGrid}`}>{flatTiles}</div>;
  }

  return (
    <div data-view-size={viewSize} className={`grid ${density.cardGrid}`}>
      {matchingEntries.map(({ spirit, matchingVariants }) => {
        const rarityLower = spirit.rarity.toLowerCase();

        return (
          <article
            key={spirit.id}
            className={`rounded-2xl ${density.cardPadding} flex flex-col garden-card-${rarityLower}`}
          >
            {/* Card Header: Rarity dot + #Num + Spirit Name */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-3.5 h-3.5 rounded-full shrink-0 ${RARITY_DOT_STYLE[spirit.rarity]}`}
                  aria-hidden="true"
                />
                <h3 className={`font-display font-extrabold ${density.titleSize} text-white leading-tight break-words`}>
                  <span className="font-mono-tabular text-sm sm:text-base font-bold text-slate-400 mr-2">
                    {spirit.num}
                  </span>
                  {spirit.name}
                </h3>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider shrink-0 rarity-pill-${rarityLower}`}
              >
                {spirit.rarity}
              </span>
            </div>

            {/* Variants Grid */}
            <div className={`grid ${density.innerVariantsGrid}`}>
              {matchingVariants.map((vName) => renderSlotTile(spirit, vName, false))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
