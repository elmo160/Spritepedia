import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SPIRITS_ORDERED,
  SEASON_VARIANTS,
  SPIRITS_BY_SEASON,
  TABS,
} from '../data/spiritsData';
import {
  calculateProgress,
  cycleCollectionState,
  getEffectiveSummonCost,
  isVariantActive,
  migrateProgressMap,
  migrateTabKey,
  migrateViewSize,
  setVariantProgress,
  spiritMatchesTextQuery,
  variantMatchesTextQuery,
} from './trackerLogic';
import {
  DISCORD_GRID_MAX_LINES,
  DISCORD_MAX_LINES,
  generateDiscordText,
} from './discordExport';

test('Spirits database matches exact Sheet order, IDs, variant order, Sprite Deck tab, and #1 numbers without leading zeros', () => {
  assert.equal(SPIRITS_BY_SEASON.CH7S3.length, 25);
  assert.equal(SPIRITS_BY_SEASON.CH7S4.length, 27);
  assert.equal(SPIRITS_BY_SEASON.CH7S5.length, 17);
  assert.equal(SPIRITS_BY_SEASON.IS1.length, 14);
  assert.equal(ALL_SPIRITS_ORDERED.length, 83);

  const deckTab = TABS.find((t) => t.key === 'Garden');
  assert.equal(deckTab?.label, 'Sprite Deck');

  // Verify no leading zeros in num (#1, #56, #83)
  assert.equal(ALL_SPIRITS_ORDERED[0].num, '#1');
  assert.equal(ALL_SPIRITS_ORDERED[82].num, '#83');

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

  // Verify IS1 keeps Normal, Infinite, Frozen, Out of Time (Event) at the end
  assert.deepEqual(SEASON_VARIANTS.IS1, [
    'Normal',
    'Infinite',
    'Frozen',
    'Out of Time (Event)',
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
  assert.equal(wayfinder.num, '#56');
});

test('Unavailable and Unreleased variants are hidden and partial substring search matches variants', () => {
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

  // Substring search matches 'go' -> Gold without waiting for full 'gold'
  assert.equal(variantMatchesTextQuery('Gold', 'go'), true);
  assert.equal(variantMatchesTextQuery('Infinite', 'inf'), true);
  assert.equal(spiritMatchesTextQuery(megaman, '#38'), true);
  assert.equal(spiritMatchesTextQuery(megaman, 'mega'), true);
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
    pepps_Frozen: 'owned',
  });
  assert.equal(migrated['dash_Normal'], 'owned');
  assert.equal(migrated['exmarks_Gold'], 'mastered');
  assert.equal(migrated['sonic_Bounty Hunter'], 'owned');
  assert.equal(migrated['nox_Out of Time (Event)'], 'mastered');
  assert.equal(migrated['pepp_Frozen'], 'owned');

  assert.equal(migrateTabKey('S3'), 'CH7S3');
  assert.equal(migrateTabKey('S4'), 'CH7S4');
  assert.equal(migrateTabKey('S5'), 'CH7S5');
  assert.equal(migrateTabKey('Garden'), 'Garden');
  assert.equal(migrateTabKey('Deck'), 'Garden');

  let progress = setVariantProgress({}, 'nox', 'Normal', 'owned');
  progress = setVariantProgress(progress, 'stitchup', 'Infinite', 'mastered');
  const stats = calculateProgress(SPIRITS_BY_SEASON.IS1, progress);
  assert.equal(stats.total, 43);
  assert.equal(stats.owned, 2);
  assert.equal(stats.mastered, 1);

  assert.equal(getEffectiveSummonCost('2,700', false), '2,700');
  assert.equal(getEffectiveSummonCost('2,700', true), '1,350');
  assert.equal(getEffectiveSummonCost('100', true), '50');
});

test('Discord export omits season in Safe mode, uses inline ``` with 11-line blocks in Grid mode, and filters Custom', () => {
  const progress = {
    nox_Normal: 'owned' as const,
    'nox_Out of Time (Event)': 'owned' as const,
    specks_Normal: 'owned' as const,
    specks_Infinite: 'owned' as const,
    stitchup_Normal: 'owned' as const,
    stitchup_Infinite: 'mastered' as const,
  };

  // Safe mode on full CH7S4 (27 spirits): <=10 lines, NO season header tag, HAVE/NEED
  const s4Safe = generateDiscordText({
    season: 'CH7S4',
    scope: 'all',
    format: 'discord-safe',
    progress,
  });
  assert.ok(s4Safe.totalLines <= DISCORD_MAX_LINES, `Expected <= 10 lines, got ${s4Safe.totalLines}`);
  assert.equal(s4Safe.rawText.includes('[CH7S4]'), false);
  assert.equal(s4Safe.rawText.includes('|'), false);
  assert.ok(s4Safe.rawText.includes('HAVE:'));
  assert.ok(s4Safe.rawText.includes('NEED:'));

  // Grid mode on IS1 (14 spirits -> 2 side-by-side columns: 10 left + 4 right = 11 lines in 1 block)
  const is1Grid = generateDiscordText({
    season: 'IS1',
    scope: 'all',
    format: 'grid',
    progress,
  });
  assert.equal(is1Grid.blocks.length, 1);
  assert.equal(is1Grid.maxLinesPerBlock, DISCORD_GRID_MAX_LINES);
  assert.equal(is1Grid.exceedsLimit, false);
  assert.ok(is1Grid.rawText.startsWith('```BASE | INFINITE | FROZEN | EVENT\n'));
  assert.ok(is1Grid.rawText.endsWith('|```'));
  assert.equal(is1Grid.rawText.includes('➖'), false);
  const is1Lines = is1Grid.rawText.split('\n');
  assert.equal(is1Lines.length, 11);
  assert.ok(is1Lines[1].includes('Nox') && is1Lines[1].includes('Pepp'));
  assert.ok(is1Lines[2].includes('Specks') && is1Lines[2].includes('Chiri'));
  assert.ok(is1Lines[3].includes('Stitchup') && is1Lines[3].includes('Snowbud'));
  assert.ok(is1Lines[4].includes('Fixem') && is1Lines[4].includes('Glitch'));
  assert.ok(is1Lines[10].startsWith('Fin ') && !is1Lines[10].includes('Glitch'));
  assert.ok(is1Grid.rawText.includes('👑'));
  assert.ok(is1Grid.rawText.includes('✅'));

  // Verify CH7S3 (25), CH7S4 (27), and CH7S5 (17) each fit in 1 single 11-line block
  for (const seasonKey of ['CH7S3', 'CH7S4', 'CH7S5'] as const) {
    const grid = generateDiscordText({
      season: seasonKey,
      scope: 'all',
      format: 'grid',
      progress: {},
    });
    assert.equal(grid.blocks.length, 1, `${seasonKey} should fit in 1 block`);
    assert.equal(grid.maxLinesPerBlock, DISCORD_GRID_MAX_LINES);
    assert.equal(grid.exceedsLimit, false);
  }

  // Custom mode filters precisely to selected per-variant keys
  const customGrid = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'grid',
    progress,
    customSelectedIds: ['nox', 'stitchup'],
  });
  assert.equal(customGrid.blocks.length, 1);
  assert.equal(customGrid.spiritCount, 2);
  assert.equal(customGrid.maxLinesPerBlock, 3);

  // Per-variant customSelectedKeys only includes exact chosen variants (e.g., water_Holofoil + fire_Quack)
  const ch7s3Progress = {
    water_Holofoil: 'owned' as const,
    fire_Quack: 'mastered' as const,
    water_Normal: 'owned' as const,
  };
  const perVariantSafe = generateDiscordText({
    season: 'CH7S3',
    scope: 'custom',
    format: 'discord-safe',
    progress: ch7s3Progress,
    customSelectedKeys: ['water_Holofoil', 'fire_Quack'],
  });
  assert.equal(perVariantSafe.spiritCount, 2);
  assert.ok(perVariantSafe.rawText.includes('Water (Holofoil)'));
  assert.ok(perVariantSafe.rawText.includes('Fire (Quack*)'));
  assert.equal(perVariantSafe.rawText.includes('Base'), false);

  const perVariantGrid = generateDiscordText({
    season: 'CH7S3',
    scope: 'custom',
    format: 'grid',
    progress: ch7s3Progress,
    customSelectedKeys: ['water_Holofoil', 'fire_Quack'],
  });
  assert.equal(perVariantGrid.spiritCount, 2);
  assert.equal(perVariantGrid.maxLinesPerBlock, 3);
  assert.ok(perVariantGrid.rawText.includes('QUACK'));
  assert.ok(perVariantGrid.rawText.includes('HOLO'));
  assert.equal(perVariantGrid.rawText.includes('BASE'), false);
});

test('migrateViewSize handles compact, normal, large, and fallback', () => {
  assert.equal(migrateViewSize('compact'), 'compact');
  assert.equal(migrateViewSize('normal'), 'normal');
  assert.equal(migrateViewSize('large'), 'large');
  assert.equal(migrateViewSize(null), 'normal');
  assert.equal(migrateViewSize('invalid'), 'normal');
});

test('Discord Safe export uses smart "The rest" compression and includes "* = Mastered" legend', () => {
  const is1Spirits = SPIRITS_BY_SEASON.IS1;
  const activeIs1Keys = is1Spirits.flatMap((s) =>
    SEASON_VARIANTS.IS1.filter((v) => isVariantActive(s, v)).map((v) => ({
      spiritId: s.id,
      vName: v,
      key: `${s.id}_${v}`,
    })),
  );

  // Own almost everything, missing only Nox (Base) and Durrry (Infinite)
  const majorityOwnedProgress: Record<string, 'owned' | 'mastered'> = {};
  for (const item of activeIs1Keys) {
    if (
      !(item.spiritId === 'nox' && item.vName === 'Normal') &&
      !(item.spiritId === 'durrry' && item.vName === 'Infinite')
    ) {
      majorityOwnedProgress[item.key] = item.spiritId === 'specks' ? 'mastered' : 'owned';
    }
  }

  const majorityOwnedOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: majorityOwnedProgress,
    customSelectedKeys: activeIs1Keys.map((k) => k.key),
  });
  assert.ok(majorityOwnedOut.rawText.includes('HAVE: The rest'));
  assert.ok(majorityOwnedOut.rawText.includes('Nox (Base)'));
  assert.ok(majorityOwnedOut.rawText.includes('Durrry (Infinite)'));
  assert.ok(majorityOwnedOut.rawText.includes('* = Mastered'));
  assert.ok(majorityOwnedOut.totalLines <= DISCORD_MAX_LINES);

  // Own only Nox (Base) and Durrry (Infinite), missing the rest
  const fewOwnedOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: {
      nox_Normal: 'mastered',
      durrry_Infinite: 'owned',
    },
    customSelectedKeys: activeIs1Keys.map((k) => k.key),
  });
  assert.ok(fewOwnedOut.rawText.includes('Nox (Base*)'));
  assert.ok(fewOwnedOut.rawText.includes('Durrry (Infinite)'));
  assert.ok(fewOwnedOut.rawText.includes('NEED: The rest'));
  assert.ok(fewOwnedOut.rawText.includes('* = Mastered'));

  // Missing Only filter when user already owns some spirits -> HAVE: The rest (not HAVE: None)
  const missingOnlyKeys = activeIs1Keys
    .filter((item) => !majorityOwnedProgress[item.key])
    .map((item) => item.key);
  const missingOnlyOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: majorityOwnedProgress,
    customSelectedKeys: missingOnlyKeys,
  });
  assert.ok(missingOnlyOut.rawText.includes('HAVE: The rest'));
  assert.equal(missingOnlyOut.rawText.includes('HAVE: None'), false);

  // Owned Only filter when user still misses some spirits -> NEED: The rest (not NEED: None)
  const ownedOnlyOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: { nox_Normal: 'mastered', durrry_Infinite: 'owned' },
    customSelectedKeys: ['nox_Normal', 'durrry_Infinite'],
  });
  assert.ok(ownedOnlyOut.rawText.includes('NEED: The rest'));
  assert.equal(ownedOnlyOut.rawText.includes('NEED: None'), false);

  // Owning 100% of season -> HAVE: All / NEED: None (without listing every spirit)
  const allOwnedProgress: Record<string, 'owned'> = {};
  for (const item of activeIs1Keys) allOwnedProgress[item.key] = 'owned';
  const allOwnedOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: allOwnedProgress,
    customSelectedKeys: activeIs1Keys.map((k) => k.key),
  });
  assert.ok(allOwnedOut.rawText.includes('HAVE: All'));
  assert.ok(allOwnedOut.rawText.includes('NEED: None'));
  assert.equal(allOwnedOut.rawText.includes('Specks'), false);

  // Missing 100% of season -> HAVE: None / NEED: All (without listing every spirit)
  const noneOwnedOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: {},
    customSelectedKeys: activeIs1Keys.map((k) => k.key),
  });
  assert.ok(noneOwnedOut.rawText.includes('HAVE: None'));
  assert.ok(noneOwnedOut.rawText.includes('NEED: All'));
  assert.equal(noneOwnedOut.rawText.includes('Specks'), false);
});

test('IS1 #80-#83 new spirits, Frozen variant for all IS1 spirits, and Out of Time last ordering are accurate', async () => {
  const { ALL_VARIANTS_ORDER, VARIANT_DESCRIPTIONS } = await import('../data/spiritsData');
  assert.equal(ALL_VARIANTS_ORDER[ALL_VARIANTS_ORDER.length - 1], 'Out of Time (Event)');
  assert.equal(ALL_VARIANTS_ORDER[ALL_VARIANTS_ORDER.length - 2], 'Frozen');
  assert.equal(
    VARIANT_DESCRIPTIONS.Frozen,
    'Low chance of finding very rare loot in each chest opened.',
  );

  for (const spirit of SPIRITS_BY_SEASON.IS1) {
    assert.equal(isVariantActive(spirit, 'Frozen'), true, `${spirit.name} should have Frozen active`);
  }

  const pepp = SPIRITS_BY_SEASON.IS1.find((s) => s.id === 'pepp')!;
  const chiri = SPIRITS_BY_SEASON.IS1.find((s) => s.id === 'chiri')!;
  const snow = SPIRITS_BY_SEASON.IS1.find((s) => s.id === 'snow')!;
  const glitch = SPIRITS_BY_SEASON.IS1.find((s) => s.id === 'glitch')!;

  assert.equal(pepp.num, '#80');
  assert.equal(pepp.name, 'Pepp');
  assert.equal(pepp.skill_name, 'Spicy Strides');
  assert.equal(pepp.rarity, 'Rare');
  assert.equal(pepp.variants.Normal.cost, '1,250');
  assert.equal(pepp.variants.Frozen.cost, '1,500');
  assert.equal(isVariantActive(pepp, 'Normal'), true);
  assert.equal(isVariantActive(pepp, 'Infinite'), true);
  assert.equal(isVariantActive(pepp, 'Frozen'), true);
  assert.equal(isVariantActive(pepp, 'Out of Time (Event)'), false);

  assert.equal(chiri.num, '#81');
  assert.equal(chiri.name, 'Chiri');
  assert.equal(chiri.skill_name, 'Cheer Up');
  assert.equal(chiri.rarity, 'Epic');
  assert.equal(chiri.variants.Normal.cost, '1,500');
  assert.equal(chiri.variants.Frozen.cost, '1,800');
  assert.equal(isVariantActive(chiri, 'Frozen'), true);

  assert.equal(snow.num, '#82');
  assert.equal(snow.name, 'Snowbud');
  assert.equal(snow.skill_name, 'Snowy Surprise');
  assert.equal(snow.rarity, 'Legendary');
  assert.equal(snow.variants.Normal.cost, '1,750');
  assert.equal(snow.variants.Frozen.cost, '2,100');
  assert.equal(isVariantActive(snow, 'Frozen'), true);

  assert.equal(glitch.num, '#83');
  assert.equal(glitch.name, 'Glitch');
  assert.equal(glitch.skill_name, '404 Error');
  assert.equal(glitch.rarity, 'Mythic');
  assert.equal(glitch.variants.Normal.cost, '2,000');
  assert.equal(glitch.variants.Frozen.cost, '2,400');
  assert.equal(glitch.desc_level, '');
  assert.equal(isVariantActive(glitch, 'Frozen'), true);
});

test('Discord Safe export uses Out of Time label and every active spirit variant has a real .webp or .png asset', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { SEASON_ASSET_DIRS, VARIANT_SLUGS } = await import('../data/spiritsData');
  const { getActiveVariantsForSpirit } = await import('./trackerLogic');

  const safeOut = generateDiscordText({
    season: 'IS1',
    scope: 'custom',
    format: 'discord-safe',
    progress: { 'nox_Out of Time (Event)': 'owned' },
    customSelectedKeys: ['nox_Out of Time (Event)'],
  });
  assert.ok(safeOut.rawText.includes('Nox (Out of Time)'));

  const aliasIds: Record<string, string[]> = {
    dash: ['spooky', 'dash'],
    dump: ['dumpster', 'dump'],
  };

  for (const spirit of ALL_SPIRITS_ORDERED) {
    const dirs = SEASON_ASSET_DIRS[spirit.season];
    const fileIds = aliasIds[spirit.id] ?? [spirit.id];
    for (const vName of getActiveVariantsForSpirit(spirit)) {
      const slug = VARIANT_SLUGS[vName];
      const found = fileIds.some((fid) =>
        dirs.some((dir) =>
          ['webp', 'png'].some((ext) =>
            fs.existsSync(path.resolve('public/assets', dir, `${fid}_${slug}.${ext}`)),
          ),
        ),
      );
      assert.ok(found, `Missing .webp/.png asset for ${spirit.season} ${spirit.id} (${vName})`);
    }
  }
});
