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

const SEASON_BACKDROP: Record<SeasonKey, string> = {
  CH7S3: 'modal-backdrop-ch7s3',
  CH7S4: 'modal-backdrop-ch7s4',
  CH7S5: 'modal-backdrop-ch7s5',
  IS1: 'modal-backdrop-is1',
};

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
  const effectiveCost = getEffectiveSummonCost(rawCost, isMastered);

  const displayTitle = isNormal ? spirit.name : `${variantName} ${spirit.name}`;
  const variantDesc = VARIANT_DESCRIPTIONS[variantName] ?? 'Standard Sprite Variant.';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spirit-modal-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-5 backdrop-blur-xl ${SEASON_BACKDROP[spirit.season]}`}
    >
      {/* Main Fortnite-style obsidian showcase container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-[790px] rounded-2xl bg-[#0A0D19]/92 border border-white/14 shadow-[0_28px_80px_rgba(0,0,0,0.85)] px-7 py-8 sm:px-10 sm:py-9 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-7 items-center"
      >
        {/* Left Column: Large floating sprite + [ESC] CLOSE */}
        <div className="flex flex-col items-center justify-between gap-6 h-full">
          <div className="relative w-[200px] h-[200px] sm:w-[225px] sm:h-[225px] flex items-center justify-center my-auto">
            <div
              className="absolute inset-4 rounded-full blur-2xl opacity-55 pointer-events-none"
              style={{
                background: isNormal
                  ? 'radial-gradient(circle, rgba(148,163,184,0.55) 0%, transparent 72%)'
                  : 'radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(56,189,248,0.35) 50%, transparent 75%)',
              }}
              aria-hidden="true"
            />
            <div className="animate-sprite-float relative z-10">
              <SpriteArt
                spiritId={spirit.id}
                spiritName={spirit.name}
                spiritNum={spirit.num}
                season={spirit.season}
                variantName={variantName}
                rarity={spirit.rarity}
                className="w-[185px] h-[185px] sm:w-[210px] sm:h-[210px]"
                fallbackSize="lg"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="self-center md:self-start inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/14 hover:bg-white/22 border border-white/18 text-white text-xs font-extrabold tracking-wider uppercase transition-colors cursor-pointer"
          >
            <span className="px-1.5 py-0.5 rounded bg-white text-slate-950 text-[10px] font-black leading-none">
              ESC
            </span>
            <span>CLOSE</span>
          </button>
        </div>

        {/* Right Column: Title, compact Fortnite tags row, skill name, sprite desc, variant desc */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <h2
            id="spirit-modal-title"
            className="font-display font-black text-3xl sm:text-[2.25rem] uppercase tracking-wide text-white leading-none"
          >
            {displayTitle}
          </h2>

          {/* Tags row: #Num · Rarity · Variant · Season · Mastered (NO Unvaulted, NO Lvl) */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-mono-tabular px-2 py-0.5 rounded bg-slate-100 text-slate-950 text-xs font-black tracking-tight">
              {spirit.num}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider rarity-pill-${spirit.rarity.toLowerCase()}`}
            >
              {spirit.rarity}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider ${getVariantBadgeClass(variantName)}`}
            >
              {variantName}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-extrabold tracking-wide ${SEASON_PILL_STYLE[spirit.season]}`}
            >
              {seasonLabel}
            </span>
            {isMastered && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 text-[11px] font-black uppercase tracking-wider shadow-[0_0_12px_rgba(251,191,36,0.45)]">
                <span>MASTERED</span>
                <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            )}
          </div>

          {/* Desc. Name */}
          {spirit.skill_name && (
            <p className="text-base font-bold text-slate-100 mt-0.5">
              {spirit.skill_name}
            </p>
          )}

          {/* Desc. Sprite & Desc. Level */}
          <div className="flex flex-col gap-1.5">
            {spirit.desc_sprite && (
              <p className="text-sm sm:text-[15px] font-medium text-slate-200 leading-relaxed whitespace-pre-line">
                {spirit.desc_sprite}
              </p>
            )}
            {spirit.desc_level && (
              <p className="text-xs sm:text-[13px] font-medium text-slate-400 leading-relaxed">
                {spirit.desc_level}
              </p>
            )}
          </div>

          {/* Variant Description Box (Gray for Normal, Rainbow for Variants) */}
          <div
            className={`w-full rounded-xl px-4 py-3 mt-1 text-left ${isNormal ? 'modal-variant-normal' : 'modal-variant-rainbow'}`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`text-[11px] font-extrabold uppercase tracking-wider ${
                  isNormal
                    ? 'text-slate-300'
                    : 'bg-gradient-to-r from-rose-300 via-amber-200 to-sky-300 bg-clip-text text-transparent'
                }`}
              >
                {variantName} Variant
              </span>
              {rawCost !== '-' && rawCost !== '0' && (
                <span className="font-mono-tabular text-[11px] font-semibold text-slate-400">
                  Dust Cost: <strong className="text-slate-200">{effectiveCost}</strong>
                  {isMastered && <span className="text-amber-300 ml-1">(50% off)</span>}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-[13px] font-medium text-slate-100 leading-snug">
              {variantDesc}
            </p>
          </div>
        </div>
      </div>

      {/* Explicit dev requirement: Click outside the box to close */}
      <p className="mt-4 text-xs font-medium text-white/60 tracking-wide select-none">
        Click outside the box to close
      </p>
    </div>
  );
}
