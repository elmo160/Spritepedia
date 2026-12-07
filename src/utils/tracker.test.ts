import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SPIRITS_ORDERED,
  SEASON_VARIANTS,
  SPIRITS_BY_SEASON,
} from '../data/spiritsData';
import {
  calculateProgress,
  cycleCollectionState,
  getEffectiveSummonCost,
  isVariantActive,
  migrateProgressMap,
  migrateTabKey,
  setVariantProgress,
} from './trackerLogic';
import {
  DISCORD_MAX_LINES,
  generateDiscordText,
} from './discordExport';

test('Spirits database matches exact Sheet order, IDs, and variant order', () => {
  assert.equal(SPIRITS_BY_SEASON.CH7S3.length, 25);
  assert.equal(SPIRITS_BY_SEASON.CH7S4.length, 27);
  assert.equal(SPIRITS_BY_SEASON.CH7S5.length, 17);
  assert.equal(SPIRITS_BY_SEASON.IS1.length, 10);
  assert.equal(ALL_SPIRITS_ORDERED.length, 79);

  // Verify exact CH7S3 variant order from Sheet
  assert.deepEqual(SEASON_VARIANTS.CH7S3, [
    'Normal',
    'Gold',
    'Quack',
    'Gummy',
    'Galaxy',
    'Cube',
    'Gem',
    'Holofoil',
  ]);

  // Verify exact CH7S4 variant order from Sheet including Bounty Hunter
  assert.deepEqual(SEASON_VARIANTS.CH7S4, [
    'Normal',
    'Gold',
    'Cheat Master',
    'Quack',
    'Hacker',
    'Bounty Hunter',
    'Trick or Treat',
  ]);

  // Verify IS1 does NOT contain Unvaulted and keeps Sheet order
  assert.deepEqual(SEASON_VARIANTS.IS1, [
    'Normal',
    'Out of Time (Event)',
    'Infinite',
  ]);

  // Verify IDs fixed to match Sheet (dash, dump, wayfinder, exmarks, ironmouse)
  const dash = SPIRITS_BY_SEASON.CH7S4.find((s) => s.id === 'dash');
  assert.ok(dash);
  assert.equal(dash.name, 'Spooky Dash');
  assert.equal(dash.rarity, 'Mythic');

  const ironmouse = SPIRITS_BY_SEASON.CH7S3.find((s) => s.id === 'ironmouse');
  assert.ok(ironmouse);
  assert.equal(ironmouse.name, 'Ironmouse');

  const wayfinder = SPIRITS_BY_SEASON.CH7S5.find((s) => s.id === 'wayfinder');
  assert.ok(wayfinder);
  assert.equal(wayfinder.num, '#056');

  // Garden numeric order #001 -> #079
  assert.equal(ALL_SPIRITS_ORDERED[0].order, 1);
  assert.equal(ALL_SPIRITS_ORDERED[78].order, 79);
});

test('Unavailable and Unreleased variants are hidden just like Not Exist', () => {
  const earth = SPIRITS_BY_SEASON.CH7S3.find((s) => s.id === 'earth')!;
  assert.equal(isVariantActive(earth, 'Holofoil'), false); // Unreleased
  assert.equal(isVariantActive(earth, 'Normal'), true);

  const duck = SPIRITS_BY_SEASON.CH7S3.find((s) => s.id === 'duck')!;
  assert.equal(isVariantActive(duck, 'Cube'), false); // Unavailable
  assert.equal(isVariantActive(duck, 'Holofoil'), false); // Unavailable
  assert.equal(isVariantActive(duck, 'Gem'), true); // Available

  const megaman = SPIRITS_BY_SEASON.CH7S4.find((s) => s.id === 'megaman')!;
  assert.equal(isVariantActive(megaman, 'Normal'), true);
  assert.equal(isVariantActive(megaman, 'Gold'), false); // Unreleased
  assert.equal(isVariantActive(megaman, 'Quack'), false); // Not Exist
});

test('State cycling, progress calculation, half cost on mastery, and migration work accurately', () => {
  assert.equal(cycleCollectionState('none'), 'owned');
  assert.equal(cycleCollectionState('owned'), 'mastered');
  assert.equal(cycleCollectionState('mastered'), 'none');

  const migrated = migrateProgressMap({
    spooky_Normal: 'collected',
    dumpster_Bounty_Hunt: 'collected',
    'map_Gold': 'mastered',
    'sonic_Bounty Hunt': 'collected',
    'nox_Out of Time': 'mastered',
  });
  assert.equal(migrated['dash_Normal'], 'owned');
  assert.equal(migrated['exmarks_Gold'], 'mastered');
  assert.equal(migrated['sonic_Bounty Hunter'], 'owned');
  assert.equal(migrated['nox_Out of Time (Event)'], 'mastered');

  assert.equal(migrateTabKey('S3'), 'CH7S3');
  assert.equal(migrateTabKey('S4'), 'CH7S4');
  assert.equal(migrateTabKey('S5'), 'CH7S5');
  assert.equal(migrateTabKey('Garden'), 'Garden');

  let progress = setVariantProgress({}, 'nox', 'Normal', 'owned');
  progress = setVariantProgress(progress, 'stitchup', 'Infinite', 'mastered');
  const stats = calculateProgress(SPIRITS_BY_SEASON.IS1, progress);
  // IS1 active variants: Nox (3) + 9 others (2 each = 18) = 21 total
  assert.equal(stats.total, 21);
  assert.equal(stats.owned, 2);
  assert.equal(stats.mastered, 1);

  assert.equal(getEffectiveSummonCost('2,700', false), '2,700');
  assert.equal(getEffectiveSummonCost('2,700', true), '1,350');
  assert.equal(getEffectiveSummonCost('100', true), '50');
});

test('Discord export obeys 10-line cap, News season restriction, and formats HAVE/NEED & Grid', () => {
  const progress = {
    nox_Normal: 'owned' as const,
    'nox_Out of Time (Event)': 'owned' as const,
    specks_Normal: 'owned' as const,
    specks_Infinite: 'owned' as const,
    stitchup_Normal: 'owned' as const,
    stitchup_Infinite: 'mastered' as const,
  };

  // News on past season must report unavailable
  const oldSeasonNews = generateDiscordText({
    season: 'CH7S3',
    scope: 'news',
    format: 'discord-safe',
    progress,
  });
  assert.equal(oldSeasonNews.isUnavailableForSeason, true);

  // Discord Safe mode on full CH7S4 (27 spirits) must NEVER exceed 10 lines
  const s4Safe = generateDiscordText({
    season: 'CH7S4',
    scope: 'all',
    format: 'discord-safe',
    progress,
  });
  assert.equal(s4Safe.isUnavailableForSeason, false);
  assert.ok(s4Safe.totalLines <= DISCORD_MAX_LINES, `Expected <= 10 lines, got ${s4Safe.totalLines}`);
  assert.equal(s4Safe.rawText.includes('|'), false);
  assert.ok(s4Safe.rawText.includes('HAVE:'));
  assert.ok(s4Safe.rawText.includes('NEED:'));

  // Grid mode (img1 style) on IS1 auto-splits into <=10 content-line chunks
  const is1Grid = generateDiscordText({
    season: 'IS1',
    scope: 'all',
    format: 'grid',
    progress,
  });
  assert.equal(is1Grid.blocks.length, 2); // 10 spirits + header => 9 rows + header in block 1, 1 row + header in block 2
  assert.ok(is1Grid.rawText.startsWith('```\nBASE | INFINITE | EVENT\n'));
  assert.equal(is1Grid.rawText.includes('➖'), false);
  assert.ok(is1Grid.rawText.includes('Nox'));
  assert.ok(is1Grid.rawText.includes('👑'));
  assert.ok(is1Grid.rawText.includes('✅'));

  // Custom mode filters precisely to selected spirits
  const customSafe = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'grid',
    progress,
    customSelectedIds: ['nox', 'stitchup'],
  });
  assert.equal(customSafe.blocks.length, 1);
  assert.equal(customSafe.spiritCount, 2);
  assert.equal(customSafe.exceedsTenLines, false);
});
