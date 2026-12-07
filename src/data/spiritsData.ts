export type SeasonKey = 'CH7S3' | 'CH7S4' | 'CH7S5' | 'IS1';
export type TabKey = SeasonKey | 'Garden';
export type Rarity = 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
export type VariantStatus = 'Available' | 'Blocked' | 'Unavailable' | 'Unreleased' | 'Not Exist';

export interface VariantEntry {
  id: string;
  name: string;
  status: VariantStatus;
  cost: string;
  rarity: Rarity;
}

export interface Spirit {
  id: string;
  num: string;
  order: number;
  name: string;
  skill_name: string;
  rarity: Rarity;
  desc_sprite: string;
  desc_level: string;
  season: SeasonKey;
  isNew?: boolean;
  variants: Record<string, VariantEntry>;
}

export interface TabDefinition {
  key: TabKey;
  label: string;
  shortLabel: string;
  fullTitle: string;
  badgeLabel: string;
}

export const TABS: TabDefinition[] = [
  { key: 'CH7S3', label: 'CH7 S3', shortLabel: 'CH7S3', fullTitle: 'Chapter 7 Season 3', badgeLabel: 'CH7S3' },
  { key: 'CH7S4', label: 'CH7 S4', shortLabel: 'CH7S4', fullTitle: 'Chapter 7 Season 4', badgeLabel: 'CH7S4' },
  { key: 'CH7S5', label: 'CH7 S5', shortLabel: 'CH7S5', fullTitle: 'Chapter 7 Season 5', badgeLabel: 'CH7S5' },
  { key: 'IS1', label: '∞ S1', shortLabel: '∞ S1', fullTitle: 'Infinite Season 1', badgeLabel: '∞ S1' },
  { key: 'Garden', label: 'Sprite Garden', shortLabel: 'Garden', fullTitle: 'Sprite Garden (All Seasons)', badgeLabel: 'Garden' },
];

export const SEASON_ASSET_DIRS: Record<SeasonKey, string[]> = {
  CH7S3: ['S3', 'CH7S3'],
  CH7S4: ['S4', 'CH7S4'],
  CH7S5: ['S5', 'CH7S5'],
  IS1: ['IS1', 'S1'],
};

export const VARIANT_SLUGS: Record<string, string> = {
  Normal: 'normal',
  Gold: 'gold',
  Quack: 'quack',
  Gummy: 'gummy',
  Galaxy: 'galaxy',
  Cube: 'cube',
  Gem: 'gem',
  Holofoil: 'holo',
  'Cheat Master': 'cheat',
  Hacker: 'hacker',
  'Bounty Hunter': 'bounty',
  'Trick or Treat': 'trick',
  Fortune: 'fortune',
  Cursed: 'cursed',
  'Out of Time (Event)': 'out',
  Infinite: 'infinite',
};

export const VARIANT_SHORT_HEADERS: Record<string, string> = {
  Normal: 'BASE',
  Gold: 'GOLD',
  Quack: 'QUACK',
  Gummy: 'GUMMY',
  Galaxy: 'GALAXY',
  Cube: 'CUBE',
  Gem: 'GEM',
  Holofoil: 'HOLO',
  'Cheat Master': 'CHEAT',
  Hacker: 'HACKER',
  'Bounty Hunter': 'BOUNTY',
  'Trick or Treat': 'TRICK',
  Fortune: 'FORTUNE',
  Cursed: 'CURSED',
  'Out of Time (Event)': 'EVENT',
  Infinite: 'INFINITE',
};

export const SEASON_VARIANTS: Record<SeasonKey, string[]> = {
  CH7S3: ['Normal', 'Gold', 'Quack', 'Gummy', 'Galaxy', 'Cube', 'Gem', 'Holofoil'],
  CH7S4: ['Normal', 'Gold', 'Cheat Master', 'Quack', 'Hacker', 'Bounty Hunter', 'Trick or Treat'],
  CH7S5: ['Normal', 'Fortune', 'Cursed', 'Gold'],
  IS1: ['Normal', 'Out of Time (Event)', 'Infinite'],
};

export const ALL_VARIANTS_ORDER: string[] = [
  'Normal',
  'Gold',
  'Quack',
  'Gummy',
  'Galaxy',
  'Cube',
  'Gem',
  'Holofoil',
  'Cheat Master',
  'Hacker',
  'Bounty Hunter',
  'Trick or Treat',
  'Fortune',
  'Cursed',
  'Out of Time (Event)',
  'Infinite',
];

export const VARIANT_DESCRIPTIONS: Record<string, string> = {
  Normal: 'Standard Sprite Variant.',
  Gold: 'Gain 3x bonus XP from eliminations.',
  Gummy: 'Gain 20% more Sprite Dust upon Extraction.',
  Galaxy: 'Gain 30% more Ammo whenever picked up in the world.',
  Holofoil: '5% chance for your squad to find rare Sprite Variants from looting chests.',
  Gem: 'Take 30% less Fall damage.',
  Cube: 'While in the Storm, gain the Overdrive Effect.',
  Quack: 'Gives 50% Sprite XP to all other Sprites in your inventory.',
  'Cheat Master': 'Button mash! All inputs are correct when entering cheat codes found in the world.',
  Hacker: 'Increases chances of spawning items from your Loot Hacks.',
  'Bounty Hunter': 'Chance to find sprites when eliminating opponents. Only gains sprite XP from eliminations, unless sprite has special XP rules.',
  'Trick or Treat': 'Chance to find candy when opening containers.',
  Fortune: 'Reveals nearby Chests.',
  Cursed: 'Increases chance of rare Sprite variants, water damages you.',
  Infinite: 'While in Infinite POIs, passively gain Sprite Dust every few seconds.',
  'Out of Time (Event)': 'While in Infinite POIs, passively gain Sprite Dust every few seconds.',
};

type VariantTuple = [status: VariantStatus, cost: string];

function buildVariants(
  baseName: string,
  rarity: Rarity,
  order: string[],
  tuples: VariantTuple[],
): Record<string, VariantEntry> {
  const result: Record<string, VariantEntry> = {};
  order.forEach((variantName, idx) => {
    const [status, cost] = tuples[idx] ?? ['Not Exist', '-'];
    const slug = VARIANT_SLUGS[variantName] ?? variantName.toLowerCase().replace(/\s+/g, '_');
    const displayName =
      status === 'Not Exist'
        ? ''
        : variantName === 'Normal'
          ? baseName
          : `${variantName} ${baseName}`;
    result[variantName] = {
      id: slug,
      name: displayName,
      status,
      cost,
      rarity,
    };
  });
  return result;
}

function s3Spirit(
  id: string,
  order: number,
  name: string,
  rarity: Rarity,
  skill_name: string,
  desc_sprite: string,
  desc_level: string,
  tuples: VariantTuple[],
): Spirit {
  return {
    id,
    num: `#${String(order).padStart(3, '0')}`,
    order,
    name,
    skill_name,
    rarity,
    desc_sprite,
    desc_level,
    season: 'CH7S3',
    variants: buildVariants(name, rarity, SEASON_VARIANTS.CH7S3, tuples),
  };
}

function s4Spirit(
  id: string,
  order: number,
  name: string,
  rarity: Rarity,
  skill_name: string,
  desc_sprite: string,
  desc_level: string,
  tuples: VariantTuple[],
): Spirit {
  return {
    id,
    num: `#${String(order).padStart(3, '0')}`,
    order,
    name,
    skill_name,
    rarity,
    desc_sprite,
    desc_level,
    season: 'CH7S4',
    variants: buildVariants(name, rarity, SEASON_VARIANTS.CH7S4, tuples),
  };
}

function s5Spirit(
  id: string,
  order: number,
  name: string,
  rarity: Rarity,
  skill_name: string,
  desc_sprite: string,
  desc_level: string,
  tuples: VariantTuple[],
): Spirit {
  return {
    id,
    num: `#${String(order).padStart(3, '0')}`,
    order,
    name,
    skill_name,
    rarity,
    desc_sprite,
    desc_level,
    season: 'CH7S5',
    variants: buildVariants(name, rarity, SEASON_VARIANTS.CH7S5, tuples),
  };
}

function is1Spirit(
  id: string,
  order: number,
  name: string,
  rarity: Rarity,
  skill_name: string,
  desc_sprite: string,
  desc_level: string,
  tuples: VariantTuple[],
  isNew = false,
): Spirit {
  return {
    id,
    num: `#${String(order).padStart(3, '0')}`,
    order,
    name,
    skill_name,
    rarity,
    desc_sprite,
    desc_level,
    season: 'IS1',
    isNew,
    variants: buildVariants(name, rarity, SEASON_VARIANTS.IS1, tuples),
  };
}

export const SPIRITS_BY_SEASON: Record<SeasonKey, Spirit[]> = {
  // Exact CH7S3 sheet order (#001 - #025) & variant order:
  // [Normal, Gold, Quack, Gummy, Galaxy, Cube, Gem, Holofoil]
  CH7S3: [
    s3Spirit('water', 1, 'Water', 'Rare', 'Hydro Healing',
      'Replenish shield while in water for you and your nearby Squad!',
      'Healing power increases at each Level Up!',
      [['Available', '100'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Available', '2,700'], ['Available', '2,700']]),
    s3Spirit('earth', 2, 'Earth', 'Rare', 'Collector',
      'You have a chance to find additional rare items when opening chests.',
      'Chance increases at each Level Up!',
      [['Available', '100'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Unreleased', '2,700']]),
    s3Spirit('fire', 3, 'Fire', 'Rare', 'Firefly Frenzy',
      'Creates a fiery burst when you deal enough damage to an enemy!',
      'Required damage decreases to trigger at each Level Up!',
      [['Available', '100'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Available', '2,700']]),
    s3Spirit('duck', 4, 'Duck', 'Epic', 'Jam Session',
      'Emoting or Jamming replenishes shields.',
      'Increases in power at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Unavailable', '4,000'], ['Available', '4,000'], ['Unavailable', '4,000']]),
    s3Spirit('ghost', 5, 'Ghost', 'Epic', 'Ghost Reload',
      'Grants cloak for a duration upon reloading.',
      'Increases in duration at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000']]),
    s3Spirit('demon', 6, 'Demon', 'Epic', 'Siphon',
      'Siphon some health and shields when you eliminate an opponent.',
      'Increases healing per elimination at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Unavailable', '4,000'], ['Available', '4,000'], ['Unavailable', '4,000']]),
    s3Spirit('king', 7, 'King', 'Epic', 'Scepter Smash',
      'Your Pickaxe deals more damage.',
      'Increases bonus damage at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Unavailable', '4,000'], ['Unavailable', '4,000'], ['Available', '4,000']]),
    s3Spirit('dream', 8, 'Dream', 'Legendary', 'Loot Pack',
      'Grants a random item at each level, exploding with legendary loot at Max Level.',
      'Loot value increases at each Level Up!',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Unreleased', '6,750'], ['Not Exist', '6,750']]),
    s3Spirit('punk', 9, 'Punk', 'Legendary', 'Possibly Nothing',
      'Gain infinite magazine size while this sprite is max level!',
      'Still consumes ammo.',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Unavailable', '6,750'], ['Unavailable', '6,750']]),
    s3Spirit('peanut', 10, 'Burnt Peanut', 'Mythic', 'Goop',
      'Goop! When eliminating players, you may find more loot. Sometimes mythic!',
      'Chance increases at each Level Up 20% - 30% - 40% - 50% - 60% chance to find more loot. 10% chance to find Mythic at Max Level!',
      [['Available', '6,750'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-']]),
    s3Spirit('zp', 11, 'Zero Point', 'Mythic', 'Super Shield',
      'Spawn a Shield Bubble Jr. when you use a healing item on yourself (excluding splashes and grenades).',
      'Increases in duration at each Level Up!',
      [['Available', '6,750'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000']]),
    s3Spirit('fishy', 12, 'Fishy', 'Rare', 'Inflated',
      'Swim speed greatly increased. Taking damage also briefly increases movement speed.',
      'Increases in power at each Level Up!',
      [['Available', '1,800'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Not Exist', '2,700']]),
    s3Spirit('striker', 13, 'Striker', 'Epic', 'Overdrive Parkour',
      'Gain the Overdrive effect when you Mantle, Hurdle, or Wall Scramble.',
      'Duration of Overdrive increases at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000']]),
    s3Spirit('aura', 14, 'Aura', 'Epic', 'Charged Up',
      'Gain a Shock Rock charge when you deal enough damage to enemies!',
      'Required damage to trigger decreases at each Level Up!',
      [['Available', '2,700'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Available', '4,000'], ['Not Exist', '4,000'], ['Available', '4,000'], ['Not Exist', '4,000']]),
    s3Spirit('boss', 15, 'Boss', 'Legendary', 'Boss Health',
      'Grants an increase to your max HP and Shield.',
      'Increases at each Level Up:',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Unreleased', '6,750'], ['Unreleased', '6,750']]),
    s3Spirit('grim', 16, 'Grim Reaper', 'Mythic', 'Dark Intel',
      'Players who attack you are marked for a duration.',
      'Increases in duration at each Level Up:',
      [['Available', '6,750'], ['Available', '10,000'], ['Not Exist', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Available', '10,000']]),
    s3Spirit('air', 17, 'Air', 'Rare', 'Air Speed',
      'Increases sprinting speed and jump height.\nAlso nullifies fall damage.',
      'Jump height increased with each Level Up!',
      [['Available', '100'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Available', '2,700'], ['Available', '2,700'], ['Not Exist', '2,700'], ['Not Exist', '2,700'], ['Available', '2,700']]),
    s3Spirit('seven', 18, 'Seven', 'Legendary', 'Scout',
      'Enemy player foot trails are visible in the world for your Squad.',
      'Duration increases at each Level Up!',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750']]),
    s3Spirit('batman', 19, 'Batman', 'Mythic', '',
      'Grants the ability to deploy the Bat Cape midair!',
      'Launch height increases at each Level Up!',
      [['Available', '6,750'], ['Available', '10,000'], ['Not Exist', '10,000'], ['Available', '10,000'], ['Available', '10,000'], ['Not Exist', '10,000'], ['Not Exist', '10,000'], ['Available', '10,000']]),
    s3Spirit('pollo', 20, 'Pollo', 'Mythic', '',
      'Upon earning an elimination, slowly replenish shield for you and nearby squad members for a duration.',
      'Duration increases at each Level Up!',
      [['Available', '6,750'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-']]),
    s3Spirit('vini', 21, 'Vini Jr.', 'Mythic', '',
      'Sprinting for a short time makes your slide destructive.\nSlidekicking enemies increases rate of fire and reload speed.',
      'Increases in power at each Level Up!',
      [['Available', '6,750'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-']]),
    s3Spirit('ironmouse', 22, 'Ironmouse', 'Mythic', '',
      'Regenerate health over time when low.\nWhile regenerating, gain Cloak and low gravity!',
      'Health regenerated to increases at each Level Up!',
      [['Available', '6,750'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-']]),
    s3Spirit('john', 23, 'John Wick', 'Mythic', '',
      'Knocking players reveals others nearby.',
      'Mark duration increases at each Level Up!',
      [['Available', '6,750'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-'], ['Not Exist', '-']]),
    s3Spirit('peely', 24, 'Peely', 'Legendary', 'Come at me',
      'Emits a ping for players with rare sprites nearby, but marks you on the map.',
      'Ping radius increases at each Level Up!',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750']]),
    s3Spirit('llama', 25, 'Llama', 'Legendary', 'WeaponSmith',
      'Opening ammo boxes has a chance to grant a weapon upgrade.',
      'Chance increases at each Level Up!',
      [['Available', '4,500'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Available', '6,750'], ['Not Exist', '6,750'], ['Available', '6,750'], ['Not Exist', '6,750']]),
  ],

  // Exact CH7S4 sheet order (#026 - #052) & variant order:
  // [Normal, Gold, Cheat Master, Quack, Hacker, Bounty Hunter, Trick or Treat]
  CH7S4: [
    s4Spirit('sonic', 26, 'Sonic', 'Epic', '',
      'Gotta Go Fast!',
      'Sprint faster with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('tails', 27, 'Tails', 'Epic', '',
      '(Active - Jump In Air) Hover with the help of Tails!',
      'Hover speed increased with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('shadow', 28, 'Shadow', 'Epic', '',
      'Automatically reload unequipped weapons over time. Reloads equipped weapon at max level.',
      'Automatic reload gets faster with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('8bit', 29, '8 Bit', 'Rare', '8-Bit Sprite',
      'Find an 8-Bit Shotgun in your first chest and gain a score multiplier for it.',
      '',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Not Exist', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('jack', 30, 'JackRabbit', 'Legendary', 'Air Hop',
      '(Active - Jump In Air) Double Jump',
      'Cooldown between jumps decreases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('crown', 31, 'Crown', 'Mythic', 'Crown Sprite',
      'Only levels up by winning matches while equipped. Mastery with 1 win.',
      'New variants unlocked after mastering!',
      [['Available', '2,000'], ['Available', '2,400'], ['Available', '2,400'], ['Not Exist', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400']]),
    s4Spirit('killswitch', 32, 'Killswitch', 'Epic', 'Killswitch Sprite',
      '(Active - Aim In Air) Enter Hangtime with improved accuracy',
      'Accuracy increases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('klombo', 33, 'Klombo', 'Mythic', 'Rewarding Meals',
      'Grants random items at each level, only levels up by consuming items.',
      'Item quality increases with each Level Up!',
      [['Available', '2,000'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400']]),
    s4Spirit('jonesy', 34, 'Jonesy', 'Rare', 'Jonesy Sprite',
      'Recover some health or shields after being damaged after a short duration.',
      'Increase amount healed with each Level Up!',
      [['Available', '100'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('adventure', 35, 'Adventure', 'Rare', 'Adventure Sprite',
      "Upgrades a random item in the player's inventory with each Level Up!",
      '',
      [['Available', '100'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('bush', 36, 'Bush', 'Rare', 'Bush Sprite',
      'Grants a bush on you after a duration, gain a bush on elimination at max level.',
      'Time between bush activating decreases with each Level Up!',
      [['Available', '100'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('storm', 37, 'Storm Scout', 'Rare', 'Storm Caller Boon',
      'Applies Overdrive after taking a certain amount of storm damage. Reveals future Storm Circles at max level.',
      'Increased Overdrive duration with each Level Up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Not Exist', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('megaman', 38, 'Megaman', 'Rare', '',
      'Slip and slide around with reduced friction while Sliding.',
      'Slide farther with each Level Up!',
      [['Available', '1,250'], ['Unreleased', '0'], ['Unreleased', '0'], ['Not Exist', '0'], ['Unreleased', '0'], ['Not Exist', '0'], ['Not Exist', '0']]),
    s4Spirit('overshield', 39, 'Overshield', 'Rare', 'Overshield Sprite',
      'Grants overshield, scaling with level.',
      '',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('xray', 40, 'X-Ray', 'Legendary', 'Heightened Senses',
      'Periodically mark enemies in an area around you.',
      'Mark more often with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('onigiri', 41, 'Onigiri', 'Rare', 'Energizing Meal',
      'Applies Overdrive after eating or drinking a Consumable.',
      'Overdrive lasts longer with each Level Up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Not Exist', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('blinky', 42, 'Blinky', 'Legendary', '',
      'Grants cloak for a duration when you take damage.',
      'Cloak duration increases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('birthday', 43, 'Birthday', 'Rare', 'Birthday Sprite',
      'Opening chests has a chance to spawn a piece of cake.',
      'Eliminations can spawn cake at max level. Chance to spawn cake increases with each Level Up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Not Exist', '1,500'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s4Spirit('morgana', 44, 'Morgana', 'Epic', '',
      'Increases the effectiveness of healing items.',
      'Healing effectiveness increases with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('crash', 45, 'Crash Bandicoot', 'Legendary', '',
      '(Active - Jump In Air) Triggers a whirlwind attack, damaging and knocking back nearby enemies.',
      'Damage increases and cooldown decreases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('pond', 46, 'Pond', 'Epic', 'Extra Bouncy',
      '(Active) - Jump shortly after landing to trigger a Super Jump, if charges are present. Gain charges over time.',
      'Super jump strength increases and cooldown decreases with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('dash', 47, 'Spooky Dash', 'Mythic', 'Spooky Dash Sprite',
      '(Active - Jump In Air) Spooky Dash lets you phase through some objects. Gain charges over time.',
      'Charge cooldown decreases with each Level Up!',
      [['Available', '2,000'], ['Available', '2,400'], ['Available', '2,400'], ['Not Exist', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400']]),
    s4Spirit('dump', 48, 'Dumpster Dive', 'Epic', 'Dumpster Dive Sprite',
      'Food provides bonus healing. Find food when jumping out of props, and a small chance when opening containers.',
      'Find better food with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('deer', 49, 'The Deer', 'Legendary', '',
      'Melee attacks deal more damage.',
      'Melee attack damage increases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('vampire', 50, 'Vampire', 'Legendary', '',
      'Recover health when damaging an enemy.',
      'Health recovered percent increases with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Not Exist', '2,100'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s4Spirit('honey', 51, 'Honey', 'Epic', 'Not the Bees!',
      'Chance to spawn bees at the hit location upon dealing damage with a ranged weapon',
      '',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Not Exist', '1,800'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s4Spirit('wish', 52, 'One Wish Willow', 'Mythic', '',
      'Extract other players equipped Sprites when eliminating them. Push everything away when damaged.',
      'Gets upset when removed and marks you on the map.',
      [['Available', '2,000'], ['Available', '2,400'], ['Available', '2,400'], ['Not Exist', '2,400'], ['Available', '2,400'], ['Available', '2,400'], ['Available', '2,400']]),
  ],

  // Exact CH7S5 sheet order (#053 - #069) & variant order:
  // [Normal, Fortune, Cursed, Gold]
  CH7S5: [
    s5Spirit('halfpeel', 53, "Halfpeel'd", 'Rare', 'Marked Graves',
      'Marks eliminations on the map.',
      'Effect radius increases with each level up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s5Spirit('repete', 54, 'Re-Pete', 'Rare', 'Re-Pete',
      'Increases reload speed, with a chance that reloading refunds ammo.',
      'Reload faster and higher chance of ammo refunds with each Level Up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s5Spirit('baarry', 55, "Baarry O'Fish", 'Rare', 'Strong Swimmer',
      'Reduces tactical sprint stamina drain when in water.',
      'Gain Slap at max level!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s5Spirit('wayfinder', 56, 'Wayfinder', 'Rare', '',
      'Reveals Sprites nearby and grants more items when opening Buried Chests.',
      'Sprite detection radius increases with each Level Up!',
      [['Available', '1,250'], ['Available', '1,500'], ['Available', '1,500'], ['Available', '1,500']]),
    s5Spirit('chester', 57, 'Chester', 'Epic', 'Bonus Prize',
      'Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage.',
      'Increased chance of spawning an extra loot item with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s5Spirit('kelper', 58, 'Kelper', 'Epic', 'Kelper',
      'Restores health over time when in water.',
      'Increased amount of health with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s5Spirit('exmarks', 59, 'Exmarks', 'Epic', 'Exmarks',
      'Reveals Treasure Maps and Wanted Posters.',
      'Spawns a Treasure Map at Max Level!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s5Spirit('squibbly', 60, "Lil' Squibbly", 'Epic', 'Sunken Treasure',
      'Fish fishing spots by jumping into them and gain bonus loot.',
      'Earn more and better items as you level up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s5Spirit('snail', 61, 'Transponder Snail', 'Legendary', 'Transponder Snail',
      'Grants extra resources on pickup, with Teammates who also have this Sprite equipped receiving some extra resources as well!',
      'Increased amount of resources received at each Level Up!',
      [['Available', '1,750'], ['Not Exist', '2,100'], ['Not Exist', '2,100'], ['Not Exist', '2,100']]),
    s5Spirit('flacko', 62, "Lil' Flacko", 'Legendary', "Lil' Flacko",
      'Creates a small shockwave on landing knocking back enemies, also nullifies fall damage.',
      'Increased knockback strength with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s5Spirit('uzi', 63, "Lil' Uzi Vert Jr.", 'Legendary', "Lil' Uzi Vert Jr.",
      'Generates a Chug Splash effect when restoring shields.',
      'Decreased cooldown with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s5Spirit('plundarrgh', 64, 'Plundarrgh', 'Mythic', 'Plundarrgh',
      'Opening Chest grants increased pickaxe speed and movement speed.',
      'Increased duration with each Level Up!',
      [['Available', '2,000'], ['Available', '2,500'], ['Available', '2,500'], ['Available', '2,500']]),
    s5Spirit('dreams', 65, 'Sweet Dreams', 'Mythic', 'Loot Pack',
      'Grants a random item at each level, exploding with Mythic loot at Max Level.',
      'Loot value increases at each Level Up!',
      [['Available', '2,000'], ['Not Exist', '2,500'], ['Not Exist', '2,500'], ['Not Exist', '2,500']]),
    s5Spirit('squiplash', 66, 'Squiplash', 'Epic', 'Squiplash',
      'Deploys a Healing Smoke Bomb at low health.',
      'Decreased cooldown and increased duration and healing with each Level Up!',
      [['Available', '1,500'], ['Available', '1,800'], ['Available', '1,800'], ['Available', '1,800']]),
    s5Spirit('oscar', 67, 'Sir Oscar the Second', 'Legendary', 'Sir Oscar the Second',
      'Grants increased Pickaxe damage, also gives a temporary speed boost when your Shield breaks.',
      'Increased Pickaxe damage and speed boost with each Level Up!',
      [['Available', '1,750'], ['Available', '2,100'], ['Available', '2,100'], ['Available', '2,100']]),
    s5Spirit('miku', 68, 'Mini Miku', 'Mythic', 'Mini Miku',
      'Grants a Friendship Bubble when emoting with other players.',
      'Decreased cooldown with each Level Up!',
      [['Available', '2,000'], ['Available', '2,500'], ['Available', '2,500'], ['Available', '2,500']]),
    s5Spirit('zee', 69, 'Zee', 'Mythic', 'Zee',
      'Grants regenerating Zero Point dash charges.',
      'Max charges increase and recharge time decrease with Level Up!',
      [['Available', '2,000'], ['Not Exist', '2,500'], ['Not Exist', '2,500'], ['Not Exist', '2,500']]),
  ],

  // Exact ∞ S1 sheet order (#070 - #079) & variant order:
  // [Normal, Out of Time (Event), Infinite]
  IS1: [
    is1Spirit('nox', 70, 'Nox', 'Legendary', 'Nox Haste',
      'All cooldown and recharge times are reduced!',
      'Reduction increases with each Level Up!',
      [['Available', '100'], ['Available', '2,100'], ['Available', '2,100']], false),
    is1Spirit('specks', 71, 'Specks', 'Rare', 'Shared Wisdom',
      'Sprites in your inventory gain a percentage of the Sprite XP you gain.',
      'Percentage increases with each Level Up!',
      [['Available', '1,250'], ['Not Exist', '1,500'], ['Available', '1,500']], false),
    is1Spirit('stitchup', 72, 'Stitchup', 'Rare', 'First Aid',
      'All healing effects now heal for more!',
      'Bonus increases with each Level Up!',
      [['Available', '1,250'], ['Not Exist', '1,500'], ['Available', '1,500']], false),
    is1Spirit('fixem', 73, 'Fixem', 'Rare', 'Suped Up',
      'Vehicles you ride have extra health and consume fuel more slowly.',
      'Extra health increases with each Level Up!',
      [['Available', '1,250'], ['Not Exist', '1,500'], ['Available', '1,500']], false),
    is1Spirit('burdie', 74, 'Burdie', 'Epic', 'Shared Snacks',
      'Allies near you get a portion of any healing consumable you use.',
      'Shared amount increases with each Level Up!',
      [['Available', '1,250'], ['Not Exist', '1,500'], ['Available', '1,500']], false),
    is1Spirit('maddival', 75, 'Maddival', 'Epic', "Knight's Resolve",
      'When your shield breaks, a shield bubble jr. spawns on top of you!',
      'Bubble duration increases with each Level Up!',
      [['Available', '1,500'], ['Not Exist', '1,800'], ['Available', '1,800']], true),
    is1Spirit('durrry', 76, 'Durrry', 'Epic', 'Hearty Gains',
      'Chance to find food when looting containers and food grants bonus healing!',
      'Chance increases with each Level Up!',
      [['Available', '1,500'], ['Not Exist', '1,800'], ['Available', '1,800']], true),
    is1Spirit('cammo', 77, 'Cammo', 'Legendary', 'Full Armory',
      'Gain ammo with each Level Up!',
      'At max level, each elimination grants ammo!',
      [['Available', '1,750'], ['Not Exist', '2,100'], ['Available', '2,100']], true),
    is1Spirit('dirk', 78, 'Dirk', 'Legendary', 'Silent Infil',
      'Remaining crouched for a few seconds grants cloak for a duration.',
      'Duration increases with each Level Up!',
      [['Available', '1,750'], ['Not Exist', '2,100'], ['Available', '2,100']], true),
    is1Spirit('fin', 79, 'Fin', 'Mythic', '',
      "While you're an Infinite and at max level, you can equip 2 Infinite rarity items.",
      'Eliminating other Infinites levels this sprite up to max.',
      [['Available', '2,000'], ['Not Exist', '2,400'], ['Available', '2,400']], true),
  ],
};

export const ALL_SPIRITS_ORDERED: Spirit[] = [
  ...SPIRITS_BY_SEASON.CH7S3,
  ...SPIRITS_BY_SEASON.CH7S4,
  ...SPIRITS_BY_SEASON.CH7S5,
  ...SPIRITS_BY_SEASON.IS1,
].sort((a, b) => a.order - b.order);
