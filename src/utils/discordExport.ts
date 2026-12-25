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
  customSelectedKeys?: string[];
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

interface SelectedSpiritVariants {
  spirit: Spirit;
  variants: string[];
}

function getShortVariantLabel(vName: string): string {
  if (vName === 'Normal') return 'Base';
  if (vName === 'Out of Time (Event)') return 'Out of Time';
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

interface SeasonTotals {
  ownedCount: number;
  missingCount: number;
  totalCount: number;
}

function formatDiscordSafe(
  entries: SelectedSpiritVariants[],
  progress: ProgressMap,
  seasonTotals: SeasonTotals,
): DiscordExportResult {
  const haveEntries: string[] = [];
  const needEntries: string[] = [];
  let haveVariantCount = 0;
  let needVariantCount = 0;

  for (const { spirit, variants } of entries) {
    const ownedLabels: string[] = [];
    const missingLabels: string[] = [];

    for (const vName of variants) {
      const state = getSpiritState(progress, spirit.id, vName);
      const shortV = getShortVariantLabel(vName);
      if (state === 'mastered') {
        ownedLabels.push(`${shortV}*`);
        haveVariantCount++;
      } else if (state === 'owned') {
        ownedLabels.push(shortV);
        haveVariantCount++;
      } else {
        missingLabels.push(shortV);
        needVariantCount++;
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
  const legendLine = '* = Mastered';
  const contentMaxLines = DISCORD_MAX_LINES - 1;

  if (haveEntries.length === 0 && needEntries.length === 0) {
    lines = ['No variants selected.'];
  } else if (needEntries.length === 0) {
    if (seasonTotals.missingCount === 0 && haveVariantCount === seasonTotals.totalCount) {
      lines = ['HAVE: All', 'NEED: None', legendLine];
    } else {
      const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, contentMaxLines - 1);
      const needFallback =
        seasonTotals.missingCount > 0 ? 'NEED: The rest' : 'NEED: None';
      lines = [...haveLines, needFallback, legendLine];
    }
  } else if (haveEntries.length === 0) {
    if (seasonTotals.ownedCount === 0 && needVariantCount === seasonTotals.totalCount) {
      lines = ['HAVE: None', 'NEED: All', legendLine];
    } else {
      const needLines = packEntriesIntoLineBudget('NEED:', needEntries, contentMaxLines - 1);
      const haveFallback =
        seasonTotals.ownedCount > 0 ? 'HAVE: The rest' : 'HAVE: None';
      lines = [haveFallback, ...needLines, legendLine];
    }
  } else {
    const maxVariants = Math.max(haveVariantCount, needVariantCount);
    const minVariants = Math.min(haveVariantCount, needVariantCount);
    const useTheRest =
      maxVariants >= 6 || (maxVariants >= 4 && maxVariants >= minVariants * 2);

    if (useTheRest) {
      if (haveVariantCount > needVariantCount) {
        const needLines = packEntriesIntoLineBudget('NEED:', needEntries, contentMaxLines - 1);
        lines = ['HAVE: The rest', ...needLines, legendLine];
      } else {
        const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, contentMaxLines - 1);
        lines = [...haveLines, 'NEED: The rest', legendLine];
      }
    } else {
      const needBudget = Math.max(2, Math.ceil(contentMaxLines * 0.5));
      const haveBudget = Math.max(2, contentMaxLines - needBudget);

      const haveLines = packEntriesIntoLineBudget('HAVE:', haveEntries, haveBudget);
      const remainingBudget = Math.max(2, contentMaxLines - haveLines.length);
      const needLines = packEntriesIntoLineBudget('NEED:', needEntries, remainingBudget);

      lines = [...haveLines, ...needLines].slice(0, contentMaxLines);
      lines.push(legendLine);
    }
  }

  lines = lines.slice(0, DISCORD_MAX_LINES);
  const rawText = lines.join('\n');
  return {
    blocks: [rawText],
    rawText,
    totalLines: lines.length,
    maxLinesPerBlock: lines.length,
    lineLimit: DISCORD_MAX_LINES,
    exceedsLimit: lines.length > DISCORD_MAX_LINES,
    spiritCount: entries.length,
  };
}

export const DISCORD_GRID_MAX_COLS_PER_BLOCK = 3;

interface RenderedGridRow {
  text: string;
  cellCount: number;
}

function formatGridBlocks(
  season: SeasonKey,
  entries: SelectedSpiritVariants[],
  progress: ProgressMap,
): DiscordExportResult {
  if (entries.length === 0) {
    return {
      blocks: ['No variants selected.'],
      rawText: 'No variants selected.',
      totalLines: 1,
      maxLinesPerBlock: 1,
      lineLimit: DISCORD_GRID_MAX_LINES,
      exceedsLimit: false,
      spiritCount: 0,
    };
  }

  const seasonVariants = SEASON_VARIANTS[season];
  // Order columns by prevalence so common variants sit left and rarer ones right
  const presentVariants = seasonVariants
    .filter((vName) => entries.some((e) => e.variants.includes(vName)))
    .sort((a, b) => {
      const countA = entries.filter((e) => e.variants.includes(a)).length;
      const countB = entries.filter((e) => e.variants.includes(b)).length;
      return countB - countA;
    });

  const headerLine = presentVariants
    .map((v) => VARIANT_SHORT_HEADERS[v] ?? v.toUpperCase())
    .join(' | ');

  const rows: RenderedGridRow[] = entries.map(({ spirit, variants }) => {
    const lastPresentIdx = presentVariants.reduce(
      (lastIdx, vName, idx) => (variants.includes(vName) ? idx : lastIdx),
      -1,
    );

    const cells: string[] = [];
    for (let idx = 0; idx <= lastPresentIdx; idx++) {
      const vName = presentVariants[idx];
      if (!variants.includes(vName)) {
        cells.push('➖');
        continue;
      }
      const state = getSpiritState(progress, spirit.id, vName);
      if (state === 'mastered') cells.push('👑');
      else if (state === 'owned') cells.push('✅');
      else cells.push('❌');
    }

    return {
      text: `|${cells.join('|')}|`,
      cellCount: cells.length,
    };
  });

  const maxRowsPerCol = DISCORD_GRID_MAX_LINES - 1;
  const maxEntriesPerBlock = maxRowsPerCol * DISCORD_GRID_MAX_COLS_PER_BLOCK;
  const colGap = '    ';
  const blocks: string[] = [];
  let maxLinesPerBlock = 1;

  for (let blockStart = 0; blockStart < entries.length; blockStart += maxEntriesPerBlock) {
    const blockEnd = Math.min(entries.length, blockStart + maxEntriesPerBlock);
    const blockEntries = entries.slice(blockStart, blockEnd);
    const blockRows = rows.slice(blockStart, blockEnd);

    // Split into vertical columns of up to 10 rows each (left column fills first)
    const columns: {
      entries: SelectedSpiritVariants[];
      rows: RenderedGridRow[];
      maxNameLen: number;
      maxCellCount: number;
    }[] = [];

    for (let colStart = 0; colStart < blockEntries.length; colStart += maxRowsPerCol) {
      const colEntries = blockEntries.slice(colStart, colStart + maxRowsPerCol);
      const colRows = blockRows.slice(colStart, colStart + maxRowsPerCol);
      columns.push({
        entries: colEntries,
        rows: colRows,
        maxNameLen: Math.max(4, ...colEntries.map((e) => e.spirit.name.length)),
        maxCellCount: Math.max(0, ...colRows.map((r) => r.cellCount)),
      });
    }

    const rowCount = Math.min(maxRowsPerCol, blockEntries.length);
    const chunkLines: string[] = [`\`\`\`${headerLine}`];

    for (let r = 0; r < rowCount; r++) {
      const parts: string[] = [];
      for (let c = 0; c < columns.length; c++) {
        const col = columns[c];
        if (r >= col.entries.length) break;

        const name = col.entries[r].spirit.name.padEnd(col.maxNameLen, ' ');
        const cellText = col.rows[r].text;
        const isLastOnLine =
          c === columns.length - 1 || r >= columns[c + 1].entries.length;

        if (isLastOnLine) {
          parts.push(`${name} ${cellText}`);
        } else {
          // Each missing "|emoji" slot occupies ~3 monospace columns (1 pipe + 2-wide emoji)
          const missingPad = '   '.repeat(col.maxCellCount - col.rows[r].cellCount);
          parts.push(`${name} ${cellText}${missingPad}`);
        }
      }
      chunkLines.push(parts.join(colGap));
    }

    chunkLines[chunkLines.length - 1] = `${chunkLines[chunkLines.length - 1]}\`\`\``;
    maxLinesPerBlock = Math.max(maxLinesPerBlock, chunkLines.length);
    blocks.push(chunkLines.join('\n'));
  }

  const totalLines = blocks.reduce((sum, b) => sum + b.split('\n').length, 0);

  return {
    blocks,
    rawText: blocks.join('\n\n'),
    totalLines,
    maxLinesPerBlock,
    lineLimit: DISCORD_GRID_MAX_LINES,
    exceedsLimit: maxLinesPerBlock > DISCORD_GRID_MAX_LINES,
    spiritCount: entries.length,
  };
}

export function generateDiscordText(options: DiscordExportOptions): DiscordExportResult {
  const {
    season,
    scope,
    format,
    progress,
    customSelectedKeys,
    customSelectedIds,
  } = options;

  const seasonSpirits = SPIRITS_BY_SEASON[season];
  const selectedEntries: SelectedSpiritVariants[] = [];
  let ownedCount = 0;
  let missingCount = 0;

  for (const spirit of seasonSpirits) {
    const active = getActiveVariantsForSpirit(spirit);
    for (const vName of active) {
      const state = getSpiritState(progress, spirit.id, vName);
      if (state === 'none') missingCount++;
      else ownedCount++;
    }

    if (scope === 'all') {
      if (active.length > 0) selectedEntries.push({ spirit, variants: active });
      continue;
    }

    if (customSelectedKeys !== undefined) {
      const picked = active.filter((vName) =>
        customSelectedKeys.includes(`${spirit.id}_${vName}`),
      );
      if (picked.length > 0) {
        selectedEntries.push({ spirit, variants: picked });
      }
    } else if (customSelectedIds !== undefined) {
      if (customSelectedIds.includes(spirit.id) && active.length > 0) {
        selectedEntries.push({ spirit, variants: active });
      }
    }
  }

  if (format === 'grid') {
    return formatGridBlocks(season, selectedEntries, progress);
  }

  return formatDiscordSafe(selectedEntries, progress, {
    ownedCount,
    missingCount,
    totalCount: ownedCount + missingCount,
  });
}
