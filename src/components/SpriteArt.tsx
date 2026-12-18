import { useEffect, useState } from 'react';
import {
  SEASON_ASSET_DIRS,
  VARIANT_SLUGS,
  type Rarity,
  type SeasonKey,
} from '../data/spiritsData';

interface SpriteArtProps {
  spiritId: string;
  spiritName: string;
  spiritNum: string;
  season: SeasonKey;
  variantName: string;
  rarity: Rarity;
  className?: string;
  fallbackSize?: 'sm' | 'md' | 'lg';
}

const VARIANT_HEX: Record<string, string> = {
  normal: '#94A3B8',
  gold: '#FFB300',
  quack: '#C084FC',
  gummy: '#FF4081',
  galaxy: '#7C4DFF',
  cube: '#AA00FF',
  gem: '#E2E8F0',
  holo: '#00E676',
  cheat: '#00E676',
  hacker: '#3A86FF',
  bounty: '#E040FB',
  trick: '#FF6D00',
  fortune: '#EF4444',
  cursed: '#059669',
  infinite: '#8B5CF6',
  frozen: '#38BDF8',
  out: '#0EA5E9',
};

const RARITY_HEX: Record<Rarity, string> = {
  Rare: '#3B82F6',
  Epic: '#A855F7',
  Legendary: '#F97316',
  Mythic: '#EAB308',
  Unknown: '#64748B',
};

const ASSET_ID_ALIASES: Record<string, string[]> = {
  dash: ['spooky', 'dash'],
  dump: ['dumpster', 'dump'],
};

const PNG_FIRST_IS1_IDS = new Set(['pepp', 'chiri', 'snow', 'glitch']);

export function SpriteArt({
  spiritId,
  spiritName,
  spiritNum,
  season,
  variantName,
  rarity,
  className = 'w-16 h-16',
  fallbackSize = 'md',
}: SpriteArtProps) {
  const variantSlug = VARIANT_SLUGS[variantName] ?? variantName.toLowerCase();
  const dirs = SEASON_ASSET_DIRS[season];
  const fileIds = ASSET_ID_ALIASES[spiritId] ?? [spiritId];
  const preferPng =
    season === 'IS1' && (variantSlug === 'frozen' || PNG_FIRST_IS1_IDS.has(spiritId));
  const extensions = preferPng ? ['png', 'webp'] : ['webp', 'png'];

  const candidatePaths = fileIds.flatMap((fid) =>
    dirs.flatMap((dir) =>
      extensions.map((ext) => `assets/${dir}/${fid}_${variantSlug}.${ext}`),
    ),
  );

  const [attemptIdx, setAttemptIdx] = useState(0);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    setAttemptIdx(0);
    setShowFallback(false);
  }, [spiritId, season, variantName]);

  const handleImgError = () => {
    if (attemptIdx + 1 < candidatePaths.length) {
      setAttemptIdx((prev) => prev + 1);
    } else {
      setShowFallback(true);
    }
  };

  if (!showFallback) {
    return (
      <img
        src={candidatePaths[attemptIdx]}
        alt={`${variantName === 'Normal' ? spiritName : `${variantName} ${spiritName}`}`}
        referrerPolicy="no-referrer"
        onError={handleImgError}
        className={`${className} object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] select-none`}
        draggable={false}
      />
    );
  }

  const vColor = VARIANT_HEX[variantSlug] ?? '#94A3B8';
  const rColor = RARITY_HEX[rarity];
  const initials = spiritName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  const sizeClass =
    fallbackSize === 'lg'
      ? 'text-xl'
      : fallbackSize === 'sm'
        ? 'text-[11px]'
        : 'text-sm';

  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center rounded-2xl select-none`}
      aria-label={`${spiritName} (${variantName})`}
    >
      <svg
        viewBox="0 0 80 80"
        className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`sg-${spiritId}-${variantSlug}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={vColor} stopOpacity="0.95" />
            <stop offset="65%" stopColor={rColor} stopOpacity="0.72" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
          </radialGradient>
        </defs>
        {/* Cute Fortnite-inspired Sprite silhouette */}
        <path
          d="M20 26 C18 14, 24 10, 31 20 C37 18, 43 18, 49 20 C56 10, 62 14, 60 26 C66 34, 66 54, 58 63 C51 70, 29 70, 22 63 C14 54, 14 34, 20 26 Z"
          fill={`url(#sg-${spiritId}-${variantSlug})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
        />
        {/* Eyes */}
        <circle cx="31" cy="40" r="3.4" fill="#F8FAFC" />
        <circle cx="49" cy="40" r="3.4" fill="#F8FAFC" />
        <circle cx="31.8" cy="39.5" r="1.5" fill="#0F172A" />
        <circle cx="49.8" cy="39.5" r="1.5" fill="#0F172A" />
      </svg>
      <span
        className={`absolute bottom-1.5 font-display font-extrabold tracking-tight text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] ${sizeClass}`}
      >
        {initials}
      </span>
    </div>
  );
}
