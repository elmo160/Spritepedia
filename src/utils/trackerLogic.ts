import {
  ALL_SPIRITS_ORDERED,
  SEASON_VARIANTS,
  SPIRITS_BY_SEASON,
  type SeasonKey,
  type Spirit,
  type TabKey,
} from '../data/spiritsData';

export type CollectionState = 'none' | 'owned' | 'mastered';
export type StatusFilter = 'all' | 'owned' | 'mastered' | 'none' | 'not-mastered';
export type ViewSize = 'compact' | 'normal' | 'large';
export type ProgressMap = Record<string, Exclude<CollectionState, 'none'>>;

export function migrateViewSize(raw: string | null): ViewSize {
  if (raw === 'compact' || raw === 'normal' || raw === 'large') {
    return raw;
  }
  return 'normal';
}

const LEGACY_ID_MAP: Record<string, string> = {
  spooky: 'dash',
  dumpster: 'dump',
  compass: 'wayfinder',
  map: 'exmarks',
  pepps: 'pepp',
};

const LEGACY_VARIANT_MAP: Record<string, string> = {
  'Bounty Hunt': 'Bounty Hunter',
  'Out of Time': 'Out of Time (Event)',
};

const LEGACY_TAB_MAP: Record<string, TabKey> = {
  S3: 'CH7S3',
  S4: 'CH7S4',
  S5: 'CH7S5',
  IS1: 'IS1',
  Garden: 'Garden',
  Deck: 'Garden',
};

export function migrateTabKey(raw: string | null): TabKey {
  if (!raw) return 'CH7S3';
  if (raw in LEGACY_TAB_MAP) return LEGACY_TAB_MAP[raw];
  if (raw === 'CH7S3' || raw === 'CH7S4' || raw === 'CH7S5' || raw === 'IS1' || raw === 'Garden') {
    return raw;
  }
  return 'CH7S3';
}

export function migrateVariantFilter(raw: string | null): string {
  if (!raw) return 'all';
  return LEGACY_VARIANT_MAP[raw] ?? raw;
}

export function migrateProgressMap(raw: unknown): ProgressMap {
  if (!raw || typeof raw !== 'object') return {};
  const migrated: ProgressMap = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    const underscoreIdx = key.indexOf('_');
    if (underscoreIdx <= 0) continue;
    const rawId = key.slice(0, underscoreIdx);
    const rawVariant = key.slice(underscoreIdx + 1);
    const newId = LEGACY_ID_MAP[rawId] ?? rawId;
    const newVariant = LEGACY_VARIANT_MAP[rawVariant] ?? rawVariant;
    if (val === 'collected' || val === 'owned') {
      migrated[`${newId}_${newVariant}`] = 'owned';
    } else if (val === 'mastered') {
      migrated[`${newId}_${newVariant}`] = 'mastered';
    }
  }
  return migrated;
}

export function isVariantActive(spirit: Spirit, variantName: string): boolean {
  const entry = spirit.variants?.[variantName];
  if (!entry) return false;
  return entry.status === 'Available' || entry.status === 'Blocked';
}

export function getActiveVariantsForSpirit(spirit: Spirit): string[] {
  return SEASON_VARIANTS[spirit.season].filter((vName) => isVariantActive(spirit, vName));
}

export function spiritMatchesTextQuery(spirit: Spirit, rawQuery: string): boolean {
  const query = rawQuery.toLowerCase().trim();
  if (!query) return true;
  const fullLabel = `${spirit.num} ${spirit.name}`.toLowerCase();
  return (
    fullLabel.includes(query) ||
    spirit.id.toLowerCase().includes(query) ||
    String(spirit.order) === query
  );
}

export function variantMatchesTextQuery(variantName: string, rawQuery: string): boolean {
  const query = rawQuery.toLowerCase().trim();
  if (!query) return false;
  return variantName.toLowerCase().includes(query);
}

export function getSpiritState(
  progress: ProgressMap,
  spiritId: string,
  variantName: string,
): CollectionState {
  return progress[`${spiritId}_${variantName}`] ?? 'none';
}

export function cycleCollectionState(current: CollectionState): CollectionState {
  if (current === 'none') return 'owned';
  if (current === 'owned') return 'mastered';
  return 'none';
}

export function setVariantProgress(
  progress: ProgressMap,
  spiritId: string,
  variantName: string,
  nextState: CollectionState,
): ProgressMap {
  const key = `${spiritId}_${variantName}`;
  const updated = { ...progress };
  if (nextState === 'none') {
    delete updated[key];
  } else {
    updated[key] = nextState;
  }
  return updated;
}

export function doesStatusMatchFilter(
  state: CollectionState,
  filter: StatusFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'owned') return state === 'owned' || state === 'mastered';
  if (filter === 'mastered') return state === 'mastered';
  if (filter === 'none') return state === 'none';
  if (filter === 'not-mastered') return state === 'owned';
  return true;
}

export function getSpiritsForTab(tab: TabKey): Spirit[] {
  if (tab === 'Garden') {
    return ALL_SPIRITS_ORDERED;
  }
  return SPIRITS_BY_SEASON[tab];
}

export interface ProgressStats {
  total: number;
  owned: number;
  mastered: number;
  ownedPct: number;
  masteredPct: number;
}

export function calculateProgress(
  spirits: Spirit[],
  progress: ProgressMap,
): ProgressStats {
  let total = 0;
  let owned = 0;
  let mastered = 0;

  for (const spirit of spirits) {
    const activeVariants = getActiveVariantsForSpirit(spirit);
    for (const vName of activeVariants) {
      total++;
      const state = getSpiritState(progress, spirit.id, vName);
      if (state === 'owned' || state === 'mastered') owned++;
      if (state === 'mastered') mastered++;
    }
  }

  return {
    total,
    owned,
    mastered,
    ownedPct: total > 0 ? Math.round((owned / total) * 100) : 0,
    masteredPct: total > 0 ? Math.round((mastered / total) * 100) : 0,
  };
}

export function getEffectiveSummonCost(rawCost: string, isMastered: boolean): string {
  const numeric = Number(rawCost.replace(/,/g, '').trim());
  if (!Number.isFinite(numeric) || numeric <= 0) return rawCost || '-';
  const finalValue = isMastered ? Math.floor(numeric / 2) : numeric;
  return finalValue.toLocaleString('en-US');
}

