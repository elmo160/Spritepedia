import { useEffect } from 'react';
import { Crown } from 'lucide-react';
import {
  TABS,
  VARIANT_DESCRIPTIONS,
  type SeasonKey,
  type Spirit,
} from '../data/spiritsData';
import {
  getEffectiveSummonCost,
  type CollectionState,
} from '../utils/trackerLogic';
import { getVariantBadgeClass } from './MatrixTable';
import { SpriteArt } from './SpriteArt';

interface SpiritModalProps {
  spirit: Spirit | null;
  variantName: string | null;
  collectionState: CollectionState;
  onClose: () => void;
}

const SEASON_PILL_STYLE: Record<SeasonKey, string> = {
  CH7S3: 'text-[#FF9E80] bg-[#E07A5F]/20 border border-[#E07A5F]/50',
  CH7S4: 'text-[#E0AAFF] bg-[#9D4EDD]/20 border border-[#9D4EDD]/50',
  CH7S5: 'text-[#FFD700] bg-[#D4AF37]/20 border border-[#D4AF37]/50',
  IS1: 'text-[#C4B5FD] bg-[#7C3AED]/25 border border-[#8B5CF6]/55',
};

export function SpiritModal({
  spirit,
  variantName,
  collectionState,
  onClose,
}: SpiritModalProps) {
  useEffect(() => {
    if (!spirit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [spirit, onClose]);

  if (!spirit || !variantName) return null;

  const isNormal = variantName === 'Normal';
  const isMastered = collectionState === 'mastered';
  const seasonLabel = TABS.find((t) => t.key === spirit.season)?.shortLabel ?? spirit.season;
  const variantEntry = spirit.variants[variantName];
  const rawCost = variantEntry?.cost ?? '-';
  const normalCost = getEffectiveSummonCost(rawCost, false);
  const masteredCost = getEffectiveSummonCost(rawCost, true);
  const hasDustCost = rawCost !== '-' && rawCost !== '0';

  const displayTitle = isNormal ? spirit.name : `${variantName} ${spirit.name}`;
  const variantDesc = VARIANT_DESCRIPTIONS[variantName] ?? 'Standard Sprite.';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spirit-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-6 bg-black/30 backdrop-blur-xl"
    >
      {/* Larger pure black Fortnite-inspired showcase card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter relative w-full max-w-[980px] rounded-2xl bg-[#07070B]/95 border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.92)] px-6 py-8 sm:px-12 sm:py-11 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-7 md:gap-10 items-center"
      >
        {/* Left Column: Larger floating sprite + smaller [ESC] CLOSE */}
        <div className="flex flex-col items-center justify-between gap-6 h-full">
          <div className="relative w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] flex items-center justify-center my-auto">
            <div className="animate-sprite-float relative z-10 w-full h-full flex items-center justify-center">
              <SpriteArt
                spiritId={spirit.id}
                spiritName={spirit.name}
                spiritNum={spirit.num}
                season={spirit.season}
                variantName={variantName}
                rarity={spirit.rarity}
                className="w-[190px] h-[190px] sm:w-[248px] sm:h-[248px]"
                fallbackSize="lg"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="self-center md:self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#52607A]/60 hover:bg-[#52607A]/85 border border-white/15 text-white font-fortnite font-extrabold text-xs tracking-wider uppercase transition-colors cursor-pointer"
          >
            <span className="px-1 py-0.5 rounded bg-white text-slate-950 text-[10px] font-black leading-none not-italic">
              ESC
            </span>
            <span>CLOSE</span>
          </button>
        </div>

        {/* Right Column: Fortnite Condensed Italic Title, Tags, Skill & Larger Variant Box */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3.5 pb-7 md:pb-6">
          <h2
            id="spirit-modal-title"
            className="font-fortnite italic font-black text-4xl sm:text-5xl uppercase tracking-wide text-white leading-none"
          >
            {displayTitle}
          </h2>

          {/* Tags row: #Num · Rarity · Variant (variant-colored!) · Season · Mastered */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-fortnite italic font-black px-2.5 py-0.5 rounded-sm bg-white text-slate-950 text-sm tracking-wide -skew-x-12">
              {spirit.num}
            </span>
            <span
              className={`font-fortnite italic font-black px-2.5 py-0.5 rounded-sm text-sm uppercase tracking-wider -skew-x-12 rarity-pill-${spirit.rarity.toLowerCase()}`}
            >
              {spirit.rarity}
            </span>
            <span
              className={`font-fortnite italic font-black px-2.5 py-0.5 rounded-sm text-sm uppercase tracking-wider -skew-x-12 ${getVariantBadgeClass(variantName)}`}
            >
              {variantName}
            </span>
            <span
              className={`font-fortnite italic font-extrabold px-2.5 py-0.5 rounded-sm text-sm tracking-wide -skew-x-12 ${SEASON_PILL_STYLE[spirit.season]}`}
            >
              {seasonLabel}
            </span>
            {isMastered && (
              <span className="font-fortnite italic font-black inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 text-sm uppercase tracking-wider -skew-x-12 shadow-[0_0_12px_rgba(251,191,36,0.45)]">
                <span>MASTERED</span>
                <Crown className="w-3.5 h-3.5 stroke-[2.5] skew-x-12" />
              </span>
            )}
          </div>

          {/* Desc. Name */}
          {spirit.skill_name && (
            <p className="text-lg sm:text-xl font-bold text-white mt-0.5">
              {spirit.skill_name}
            </p>
          )}

          {/* Desc. Sprite & Desc. Level */}
          <div className="flex flex-col gap-1">
            {spirit.desc_sprite && (
              <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed whitespace-pre-line">
                {spirit.desc_sprite}
              </p>
            )}
            {spirit.desc_level && (
              <p className="text-xs sm:text-sm font-medium text-slate-400 leading-relaxed">
                {spirit.desc_level}
              </p>
            )}
          </div>

          {/* Variant Description Box: larger title & description, img1 pastel rainbow */}
          <div
            className={`w-full rounded-xl px-5 py-4 mt-1 text-left ${isNormal ? 'modal-variant-normal' : 'modal-variant-rainbow'}`}
          >
            <div className="mb-1.5">
              <span
                className={`font-fortnite italic font-black text-lg sm:text-xl uppercase tracking-wider ${
                  isNormal ? 'text-slate-300' : 'rainbow-especial-text'
                }`}
              >
                {variantName}
              </span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-slate-100 leading-snug">
              {variantDesc}
            </p>
          </div>
        </div>

        {/* Bottom-Right Corner: Compact Dust Cost (Normal + Mastered) */}
        {hasDustCost && (
          <div className="absolute bottom-3.5 right-5 sm:bottom-4 sm:right-8 font-mono-tabular text-[11px] font-semibold text-slate-400 flex items-center gap-2.5">
            <span className={!isMastered ? 'text-slate-200' : 'text-slate-400'}>
              Dust: <strong className={!isMastered ? 'text-white' : 'text-slate-300'}>{normalCost}</strong>
            </span>
            <span className="text-white/25">|</span>
            <span className={isMastered ? 'text-amber-300' : 'text-slate-400'}>
              Mastered: <strong className={isMastered ? 'text-amber-200' : 'text-slate-300'}>{masteredCost}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Click outside instruction */}
      <p className="mt-4 text-xs font-medium text-white/65 tracking-wide select-none">
        Click outside the box to close
      </p>
    </div>
  );
}
