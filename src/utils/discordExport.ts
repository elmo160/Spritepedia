import {
  SEASON_VARIANTS,
  SPIRITS_BY_SEASON,
  VARIANT_SHORT_HEADERS,
  type SeasonKey,
  type Spirit,
} from '../data/spiritsData';
import {
  getActiveVariantsForSpirit,
  getSpiritState,
  type ProgressMap,
} from './trackerLogic';

export type DiscordScope = 'all' | 'custom';
export type DiscordFormat = 'discord-safe' | 'grid';

export const DISCORD_MAX_LINES = 10;
export const DISCORD_GRID_MAX_LINES = 11;

export interface DiscordExportOptions {
  season: SeasonKey;
  scope: DiscordScope;
  format: DiscordFormat;
  progress: ProgressMap;
  customSelectedIds?: string[];
}

export interface DiscordExportResult {
  blocks: string[];
  rawText: string;
  totalLines: number;
  maxLinesPerBlock: number;
  lineLimit: number;
  exceedsLimit: boolean;
  spiritCount: number;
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

  if (entries.length + 1 <= maxLines) {
    return [prefix, ...entries];
  }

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

  while (packed.length > maxLines && packed.length >= 2) {
    const tail = packed.pop()!;
    packed[packed.length - 1] = `${packed[packed.length - 1]}, ${tail}`;
  }

  return packed;
}

function formatDiscordSafe(
  spirits: Spirit[],
  progress: ProgressMap,
): DiscordExportResult {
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

  let lines: string[] = [];

  if (haveEntries.length === 0 && needEntries.length === 0) {
    lines = ['No spirits selected.'];
  } else if (needEntries.length === 0) {
    const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, DISCORD_MAX_LINES - 1);
    lines = [...haveLines, 'NEED: None (Complete)'];
  } else if (haveEntries.length === 0) {
    const needLines = packEntriesIntoLineBudget('NEED:', needEntries, DISCORD_MAX_LINES - 1);
    lines = ['HAVE: None', ...needLines];
  } else {
    const needBudget = Math.max(2, Math.ceil(DISCORD_MAX_LINES * 0.5));
    const haveBudget = Math.max(2, DISCORD_MAX_LINES - needBudget);

    const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, haveBudget);
    const remainingBudget = Math.max(2, DISCORD_MAX_LINES - haveLines.length);
    const needLines = packEntriesIntoLineBudget('NEED:', needEntries, remainingBudget);

    lines = [...haveLines, ...needLines].slice(0, DISCORD_MAX_LINES);
  }

  const rawText = lines.join('\n');
  return {
    blocks: [rawText],
    rawText,
    totalLines: lines.length,
    maxLinesPerBlock: lines.length,
    lineLimit: DISCORD_MAX_LINES,
    exceedsLimit: lines.length > DISCORD_MAX_LINES,
    spiritCount: spirits.length,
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
      lineLimit: DISCORD_GRID_MAX_LINES,
      exceedsLimit: false,
      spiritCount: 0,
    };
  }

  const seasonVariants = SEASON_VARIANTS[season];
  // Order columns by prevalence so common variants sit left and rarer ones (Event) right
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

  // Inline ``` delimiters on line 1 (```BASE...) and last row (...|```) save 2 lines,
  // letting 1 header + up to 10 spirit rows = 11 lines fit in a single Discord message.
  const maxRowsPerChunk = DISCORD_GRID_MAX_LINES - 1; // 10 rows + 1 header = 11 lines
  const blocks: string[] = [];

  for (let i = 0; i < rows.length; i += maxRowsPerChunk) {
    const chunkRows = rows.slice(i, i + maxRowsPerChunk);
    const chunkLines = [`\`\`\`${headerLine}`, ...chunkRows];
    chunkLines[chunkLines.length - 1] = `${chunkLines[chunkLines.length - 1]}\`\`\``;
    blocks.push(chunkLines.join('\n'));
  }

  const totalLines = 1 + rows.length;
  const maxLinesPerBlock = Math.min(DISCORD_GRID_MAX_LINES, totalLines);

  return {
    blocks,
    rawText: blocks.join('\n\n'),
    totalLines,
    maxLinesPerBlock,
    lineLimit: DISCORD_GRID_MAX_LINES,
    exceedsLimit: totalLines > DISCORD_GRID_MAX_LINES,
    spiritCount: spirits.length,
  };
}

export function generateDiscordText(options: DiscordExportOptions): DiscordExportResult {
  const {
    season,
    scope,
    format,
    progress,
    customSelectedIds = [],
  } = options;

  const seasonSpirits = SPIRITS_BY_SEASON[season];
  const selectedSpirits =
    scope === 'custom'
      ? seasonSpirits.filter((s) => customSelectedIds.includes(s.id))
      : seasonSpirits;

  if (format === 'grid') {
    return formatGridBlocks(season, selectedSpirits, progress);
  }

  return formatDiscordSafe(selectedSpirits, progress);
}
