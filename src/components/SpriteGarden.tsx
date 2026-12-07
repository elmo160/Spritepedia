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
  type ProgressMap,
  type StatusFilter,
} from '../utils/trackerLogic';
import { getVariantBadgeClass } from './MatrixTable';
import { SpriteArt } from './SpriteArt';

interface SpriteGardenProps {
  spirits: Spirit[];
  progress: ProgressMap;
  searchQuery: string;
  variantFilter: string;
  rarityFilter: string;
  statusFilter: StatusFilter;
  onOpenModal: (spirit: Spirit, variantName: string) => void;
  onResetFilters: () => void;
}

const RARITY_DOT_STYLE: Record<Rarity, string> = {
  Rare: 'bg-[#0072FF] border-2 border-[#60A5FA] shadow-[0_0_10px_rgba(0,114,255,0.85)]',
  Epic: 'bg-[#A855F7] border-2 border-[#F3E8FF] shadow-[0_0_10px_rgba(168,85,247,0.85)]',
  Legendary: 'bg-[#F97316] border-2 border-[#FFEDD5] shadow-[0_0_10px_rgba(249,115,22,0.85)]',
  Mythic: 'bg-[#EAB308] border-2 border-[#FEF9C3] shadow-[0_0_10px_rgba(234,179,8,0.85)]',
};

const SEASON_TAG_STYLE: Record<SeasonKey, string> = {
  CH7S3: 'text-[#FF9E80] bg-[#E07A5F]/20 border border-[#E07A5F]/45',
  CH7S4: 'text-[#E0AAFF] bg-[#9D4EDD]/20 border border-[#9D4EDD]/45',
  CH7S5: 'text-[#FFD700] bg-[#D4AF37]/20 border border-[#D4AF37]/45',
  IS1: 'text-[#C4B5FD] bg-[#7C3AED]/25 border border-[#8B5CF6]/55',
};

const VARIANT_TINT_RGBA: Record<string, string> = {
  Normal: 'rgba(148, 163, 184, 0.24)',
  Gold: 'rgba(255, 179, 0, 0.28)',
  Quack: 'rgba(192, 132, 252, 0.28)',
  Gummy: 'rgba(255, 64, 129, 0.28)',
  Galaxy: 'rgba(124, 77, 255, 0.30)',
  Cube: 'rgba(170, 0, 255, 0.30)',
  Gem: 'rgba(226, 232, 240, 0.28)',
  Holofoil: 'rgba(0, 230, 118, 0.26)',
  'Cheat Master': 'rgba(0, 230, 118, 0.26)',
  Hacker: 'rgba(58, 134, 255, 0.28)',
  'Bounty Hunter': 'rgba(224, 64, 251, 0.28)',
  'Trick or Treat': 'rgba(255, 109, 0, 0.28)',
  Fortune: 'rgba(239, 68, 68, 0.30)',
  Cursed: 'rgba(5, 150, 105, 0.30)',
  'Out of Time (Event)': 'rgba(14, 165, 233, 0.30)',
  Infinite: 'rgba(139, 92, 246, 0.32)',
};

function getSeasonShortTag(season: SeasonKey): string {
  return TABS.find((t) => t.key === season)?.shortLabel ?? season;
}

export function SpriteGarden({
  spirits,
  progress,
  searchQuery,
  variantFilter,
  rarityFilter,
  statusFilter,
  onOpenModal,
  onResetFilters,
}: SpriteGardenProps) {
  const query = searchQuery.toLowerCase().trim();

  const visibleCards = spirits
    .map((spirit) => {
      const fullLabel = `${spirit.num} ${spirit.name}`.toLowerCase();
      if (rarityFilter !== 'all' && spirit.rarity.toLowerCase() !== rarityFilter.toLowerCase()) {
        return null;
      }

      // Requirement 1 & dev: ignore Not Exist, Unavailable, and Unreleased; follow Sheet variant order
      const activeSeasonVariants = SEASON_VARIANTS[spirit.season].filter((vName) =>
        isVariantActive(spirit, vName),
      );

      const matchesName =
        !query || fullLabel.includes(query) || spirit.id.toLowerCase().includes(query);

      const matchingVariants = activeSeasonVariants.filter((vName) => {
        if (variantFilter !== 'all' && vName.toLowerCase() !== variantFilter.toLowerCase()) {
          return false;
        }
        if (query && !matchesName && !vName.toLowerCase().includes(query)) {
          return false;
        }
        const state = getSpiritState(progress, spirit.id, vName);
        return doesStatusMatchFilter(state, statusFilter);
      });

      if (matchingVariants.length === 0) return null;
      return { spirit, matchingVariants };
    })
    .filter((item): item is { spirit: Spirit; matchingVariants: string[] } => item !== null);

  if (visibleCards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3">
        <p className="text-base font-semibold text-slate-200">
          No spirits found in Sprite Garden for these filters.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-1 px-4 py-2 rounded-lg text-xs font-bold bg-[var(--accent-color)] text-slate-950 hover:opacity-90 transition-opacity cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {visibleCards.map(({ spirit, matchingVariants }) => {
        const rarityLower = spirit.rarity.toLowerCase();
        const seasonTag = getSeasonShortTag(spirit.season);

        return (
          <article
            key={spirit.id}
            className={`rounded-2xl p-5 flex flex-col gap-4 garden-card-${rarityLower}`}
          >
            {/* Card Header: Rarity circle dot + #Num + Spirit Name */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-3.5 h-3.5 rounded-full shrink-0 ${RARITY_DOT_STYLE[spirit.rarity]}`}
                  aria-hidden="true"
                />
                <h3 className="font-display font-extrabold text-xl text-white truncate">
                  <span className="font-mono-tabular text-base font-bold text-slate-400 mr-2">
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
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {matchingVariants.map((vName) => {
                const state = getSpiritState(progress, spirit.id, vName);
                const isObtained = state === 'owned' || state === 'mastered';
                const isMastered = state === 'mastered';
                const isNormal = vName === 'Normal';

                // 3rd Background rule from dev:
                // Gray for Normal, Rainbow for all non-Normal variants;
                // Border: Gray (Normal Owned), Rainbow (Variant Owned), Bright Gold (Mastered)
                const bgClass = isNormal ? 'garden-slot-bg-normal' : 'garden-slot-bg-variant';
                let borderClass = 'border border-white/15 opacity-35 grayscale cursor-not-allowed';
                if (isMastered) {
                  borderClass = 'garden-border-mastered cursor-pointer hover:-translate-y-0.5';
                } else if (isObtained) {
                  borderClass = isNormal
                    ? 'garden-border-normal-owned cursor-pointer hover:-translate-y-0.5'
                    : 'garden-border-rainbow cursor-pointer hover:-translate-y-0.5';
                }

                const tintStyle = {
                  '--slot-variant-tint': VARIANT_TINT_RGBA[vName] ?? 'rgba(148,163,184,0.22)',
                } as CSSProperties;

                const slotContent = (
                  <>
                    <div className="flex items-center justify-between gap-1 w-full z-10">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide truncate ${getVariantBadgeClass(vName)}`}
                      >
                        {vName === 'Out of Time (Event)' ? 'Event' : vName}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0 ${SEASON_TAG_STYLE[spirit.season]}`}
                      >
                        {seasonTag}
                      </span>
                    </div>

                    <div className="my-auto flex items-center justify-center">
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
                    </div>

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

                if (isObtained) {
                  return (
                    <button
                      key={`${spirit.id}-${vName}`}
                      type="button"
                      style={tintStyle}
                      onClick={() => onOpenModal(spirit, vName)}
                      aria-label={`Inspect ${spirit.name} ${vName} (${isMastered ? 'Mastered' : 'Owned'})`}
                      className={`relative aspect-square rounded-2xl p-2 flex flex-col items-center justify-between transition-transform duration-150 overflow-hidden select-none ${bgClass} ${borderClass}`}
                    >
                      {slotContent}
                    </button>
                  );
                }

                return (
                  <div
                    key={`${spirit.id}-${vName}`}
                    style={tintStyle}
                    aria-label={`${spirit.name} ${vName} (Missing)`}
                    className={`relative aspect-square rounded-2xl p-2 flex flex-col items-center justify-between overflow-hidden select-none ${bgClass} ${borderClass}`}
                  >
                    {slotContent}
                  </div>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
