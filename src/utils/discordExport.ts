import {
  SEASON_VARIANTS,
  SPIRITS_BY_SEASON,
  TABS,
  VARIANT_SHORT_HEADERS,
  type SeasonKey,
  type Spirit,
} from '../data/spiritsData';
import {
  getActiveVariantsForSpirit,
  getSpiritState,
  type ProgressMap,
} from './trackerLogic';

export type DiscordScope = 'all' | 'news' | 'custom';
export type DiscordFormat = 'discord-safe' | 'grid';

export const DISCORD_MAX_LINES = 10;

export interface DiscordExportOptions {
  season: SeasonKey;
  scope: DiscordScope;
  format: DiscordFormat;
  progress: ProgressMap;
  customSelectedIds?: string[];
  newSpiritIds?: string[];
}

export interface DiscordExportResult {
  blocks: string[];
  rawText: string;
  totalLines: number;
  maxLinesPerBlock: number;
  exceedsTenLines: boolean;
  spiritCount: number;
  isUnavailableForSeason: boolean;
  unavailableReason?: string;
}

function getSeasonShortTag(season: SeasonKey): string {
  const tab = TABS.find((t) => t.key === season);
  return tab?.shortLabel ?? season;
}

function getShortVariantLabel(vName: string): string {
  if (vName === 'Normal') return 'Base';
  if (vName === 'Out of Time (Event)') return 'Event';
  if (vName === 'Cheat Master') return 'Cheat';
  if (vName === 'Bounty Hunter') return 'Bounty';
  if (vName === 'Trick or Treat') return 'Trick';
  return vName;
}

function packEntriesIntoLineBudget(
  prefix: string,
  entries: string[],
  maxLines: number,
  maxCharsPerLine = 92,
): string[] {
  if (entries.length === 0) return [];
  if (maxLines <= 0) return [];

  // Try 1 item per line first if it fits well inside the remaining budget
  if (entries.length + 1 <= maxLines) {
    return [prefix, ...entries];
  }

  // Otherwise pack multiple comma-separated items per line to respect the 10-line limit
  const packed: string[] = [];
  let currentLine = `${prefix} `;

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const separator = currentLine.endsWith(': ') ? '' : ', ';
    const candidate = `${currentLine}${separator}${entry}`;

    if (candidate.length > maxCharsPerLine && packed.length + 1 < maxLines && !currentLine.endsWith(': ')) {
      packed.push(currentLine);
      currentLine = entry;
    } else {
      currentLine = candidate;
    }
  }
  if (currentLine.trim().length > 0) {
    packed.push(currentLine);
  }

  // Hard cap to maxLines by merging trailing overflow lines if needed
  while (packed.length > maxLines && packed.length >= 2) {
    const tail = packed.pop()!;
    packed[packed.length - 1] = `${packed[packed.length - 1]}, ${tail}`;
  }

  return packed;
}

function formatDiscordSafe(
  season: SeasonKey,
  spirits: Spirit[],
  progress: ProgressMap,
): DiscordExportResult {
  const tag = getSeasonShortTag(season);
  const haveEntries: string[] = [];
  const needEntries: string[] = [];

  for (const spirit of spirits) {
    const activeVariants = getActiveVariantsForSpirit(spirit);
    const ownedLabels: string[] = [];
    const missingLabels: string[] = [];

    for (const vName of activeVariants) {
      const state = getSpiritState(progress, spirit.id, vName);
      const shortV = getShortVariantLabel(vName);
      if (state === 'mastered') {
        ownedLabels.push(`${shortV}*`);
      } else if (state === 'owned') {
        ownedLabels.push(shortV);
      } else {
        missingLabels.push(shortV);
      }
    }

    if (ownedLabels.length > 0) {
      haveEntries.push(`${spirit.name} (${ownedLabels.join('/')})`);
    }
    if (missingLabels.length > 0) {
      needEntries.push(`${spirit.name} (${missingLabels.join('/')})`);
    }
  }

  const header = `[${tag}]`;
  let lines: string[] = [header];

  if (haveEntries.length === 0 && needEntries.length === 0) {
    lines.push('No active spirits selected.');
  } else if (needEntries.length === 0) {
    const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, DISCORD_MAX_LINES - 2);
    lines = [header, ...haveLines, 'NEED: None (Complete)'];
  } else if (haveEntries.length === 0) {
    const needLines = packEntriesIntoLineBudget('NEED:', needEntries, DISCORD_MAX_LINES - 2);
    lines = [header, 'HAVE: None', ...needLines];
  } else {
    const availableLines = DISCORD_MAX_LINES - 1;
    const needBudget = Math.max(2, Math.ceil(availableLines * 0.5));
    const haveBudget = Math.max(2, availableLines - needBudget);

    const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, haveBudget);
    const remainingBudget = Math.max(2, availableLines - haveLines.length);
    const needLines = packEntriesIntoLineBudget('NEED:', needEntries, remainingBudget);

    lines = [header, ...haveLines, ...needLines].slice(0, DISCORD_MAX_LINES);
  }

  const rawText = lines.join('\n');
  return {
    blocks: [rawText],
    rawText,
    totalLines: lines.length,
    maxLinesPerBlock: lines.length,
    exceedsTenLines: lines.length > DISCORD_MAX_LINES,
    spiritCount: spirits.length,
    isUnavailableForSeason: false,
  };
}

function formatGridBlocks(
  season: SeasonKey,
  spirits: Spirit[],
  progress: ProgressMap,
): DiscordExportResult {
  if (spirits.length === 0) {
    return {
      blocks: ['No spirits selected.'],
      rawText: 'No spirits selected.',
      totalLines: 1,
      maxLinesPerBlock: 1,
      exceedsTenLines: false,
      spiritCount: 0,
      isUnavailableForSeason: false,
    };
  }

  const seasonVariants = SEASON_VARIANTS[season];
  // Only include variant columns that exist as active for at least one selected spirit.
  // Order by frequency (shared variants like Normal/Infinite first, rarer variants like Event last)
  // so rows like Specks |✅|✅| and Nox |✅|❌|✅| match reference img1 without filler emojis.
  const presentVariants = seasonVariants
    .filter((vName) => spirits.some((s) => getActiveVariantsForSpirit(s).includes(vName)))
    .sort((a, b) => {
      const countA = spirits.filter((s) => getActiveVariantsForSpirit(s).includes(a)).length;
      const countB = spirits.filter((s) => getActiveVariantsForSpirit(s).includes(b)).length;
      return countB - countA;
    });

  const headerLine = presentVariants
    .map((v) => VARIANT_SHORT_HEADERS[v] ?? v.toUpperCase())
    .join(' | ');

  const maxNameLen = Math.max(
    6,
    ...spirits.map((s) => s.name.length),
  );

  const rows = spirits.map((spirit) => {
    const activeVariants = getActiveVariantsForSpirit(spirit);
    const cells: string[] = [];

    for (const vName of presentVariants) {
      if (!activeVariants.includes(vName)) continue;
      const state = getSpiritState(progress, spirit.id, vName);
      if (state === 'mastered') cells.push('👑');
      else if (state === 'owned') cells.push('✅');
      else cells.push('❌');
    }

    const paddedName = spirit.name.padEnd(maxNameLen, ' ');
    return `${paddedName} |${cells.join('|')}|`;
  });

  // Note: inside a Discord code block ``` ... ```, the ``` lines themselves are delimiters
  // while the visible lines inside are header + up to 9 spirit rows (10 content lines max per message).
  const maxRowsPerChunk = DISCORD_MAX_LINES - 1; // 1 header + up to 9 rows = 10 content lines
  const blocks: string[] = [];

  for (let i = 0; i < rows.length; i += maxRowsPerChunk) {
    const chunkRows = rows.slice(i, i + maxRowsPerChunk);
    const chunkContent = [headerLine, ...chunkRows].join('\n');
    blocks.push(`\`\`\`\n${chunkContent}\n\`\`\``);
  }

  const totalContentLines = 1 + rows.length;
  const maxLinesPerBlock = Math.min(DISCORD_MAX_LINES, totalContentLines);

  return {
    blocks,
    rawText: blocks.join('\n\n'),
    totalLines: totalContentLines,
    maxLinesPerBlock,
    exceedsTenLines: totalContentLines > DISCORD_MAX_LINES,
    spiritCount: spirits.length,
    isUnavailableForSeason: false,
  };
}

export function generateDiscordText(options: DiscordExportOptions): DiscordExportResult {
  const {
    season,
    scope,
    format,
    progress,
    customSelectedIds = [],
    newSpiritIds,
  } = options;

  const seasonSpirits = SPIRITS_BY_SEASON[season];

  if (scope === 'news' && season !== 'IS1') {
    return {
      blocks: [],
      rawText: '',
      totalLines: 0,
      maxLinesPerBlock: 0,
      exceedsTenLines: false,
      spiritCount: 0,
      isUnavailableForSeason: true,
      unavailableReason: `No weekly new spirits in ${getSeasonShortTag(season)} (past season). Switch to All or Custom.`,
    };
  }

  let selectedSpirits: Spirit[] = [];
  if (scope === 'all') {
    selectedSpirits = seasonSpirits;
  } else if (scope === 'news') {
    const activeNewIds = newSpiritIds ?? seasonSpirits.filter((s) => s.isNew).map((s) => s.id);
    selectedSpirits = seasonSpirits.filter((s) => activeNewIds.includes(s.id));
  } else {
    selectedSpirits = seasonSpirits.filter((s) => customSelectedIds.includes(s.id));
  }

  if (format === 'grid') {
    return formatGridBlocks(season, selectedSpirits, progress);
  }

  return formatDiscordSafe(season, selectedSpirits, progress);
}
