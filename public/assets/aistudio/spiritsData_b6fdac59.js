// Fortnite Spirits Data Config (S3, S4, S5 & IS1)

const VARIANT_IDS = {
  "Normal": "normal",
  "Gold": "gold",
  "Gummy": "gummy",
  "Galaxy": "galaxy",
  "Holofoil": "holo",
  "Gem": "gem",
  "Cube": "cube",
  "Quack": "quack",
  "Cheat Master": "cheat",
  "Hacker": "hacker",
  "Bounty Hunt": "bounty",
  "Trick or Treat": "trick",
  "Fortune": "fortune",
  "Cursed": "cursed",
  "Infinite": "infinite",
  "Out of Time (Event)": "out"
};

const S3_VARIANTS = ["Normal", "Gold", "Gummy", "Galaxy", "Holofoil", "Gem", "Cube", "Quack"];
const S4_VARIANTS = ["Normal", "Gold", "Cheat Master", "Hacker", "Bounty Hunt", "Trick or Treat", "Quack"];
const S5_VARIANTS = ["Normal", "Fortune", "Cursed", "Gold"];
const IS1_VARIANTS = ["Normal", "Infinite", "Unvaulted", "Out of Time (Event)"];

const IS1_VARIANT_DESCRIPTIONS = {
  "Infinite": "Gain Sprite Dust every few seconds while in Infinite POIs.",
  "Unvaulted": "Gain Sprite XP slightly faster while a returning Sprite is equipped."
};

const SPIRITS_DATA = {
  "S3": [
    {
      "id": "water",
      "num": "#001",
      "name": "Water",
      "skill_name": "Hydro Healing",
      "rarity": "Rare",
      "desc_sprite": "Replenish shields while standing in water!",
      "desc_level": "Increases in power at each Level Up per tick:",
      "variants": {
        "Normal": { "id": "normal", "name": "Water", "status": "Available S3", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gummy": { "id": "gummy", "name": "Gummy Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Holofoil": { "id": "holo", "name": "Holofoil Water", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Gem": { "id": "gem", "name": "Gem Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Cube": { "id": "cube", "name": "Cube Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Water", "status": "Available S3", "cost": "2700", "rarity": "Rare" }
      }
    },
    {
      "id": "earth",
      "num": "#002",
      "name": "Earth",
      "skill_name": "Collector",
      "rarity": "Rare",
      "desc_sprite": "You have a chance to find additional rare items when opening chests.",
      "desc_level": "Chance increases at each Level Up to find additional rare loot:",
      "variants": {
        "Normal": { "id": "normal", "name": "Earth", "status": "Available S3", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gummy": { "id": "gummy", "name": "Gummy Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Holofoil": { "id": "holo", "name": "Holofoil Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gem": { "id": "gem", "name": "Gem Earth", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Cube": { "id": "cube", "name": "Cube Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Earth", "status": "Available S3", "cost": "2700", "rarity": "Rare" }
      }
    },
    {
      "id": "fire",
      "num": "#003",
      "name": "Fire",
      "skill_name": "Firefly Frenzy",
      "rarity": "Rare",
      "desc_sprite": "Creates a fiery burst when you deal enough damage to an enemy!",
      "desc_level": "Required damage decreases to trigger at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Fire", "status": "Available S3", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gummy": { "id": "gummy", "name": "Gummy Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Holofoil": { "id": "holo", "name": "Holofoil Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gem": { "id": "gem", "name": "Gem Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Cube": { "id": "cube", "name": "Cube Fire", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Fire", "status": "Available S3", "cost": "2700", "rarity": "Rare" }
      }
    },
    {
      "id": "duck",
      "num": "#004",
      "name": "Duck",
      "skill_name": "Jam Session",
      "rarity": "Epic",
      "desc_sprite": "Emoting or Jamming replenishes shields.",
      "desc_level": "Increases in power at each Level Up per tick:",
      "variants": {
        "Normal": { "id": "normal", "name": "Duck", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Duck", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy Duck", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Duck", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Duck", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem Duck", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube Duck", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Duck", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "ghost",
      "num": "#005",
      "name": "Ghost",
      "skill_name": "Ghost Reload",
      "rarity": "Epic",
      "desc_sprite": "Grants cloak for a duration upon reloading.",
      "desc_level": "Increases in duration at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Ghost", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Ghost", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy Ghost", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Ghost", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Ghost", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem Ghost", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube Ghost", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Ghost", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "dream",
      "num": "#008",
      "name": "Dream",
      "skill_name": "Loot Pack",
      "rarity": "Legendary",
      "desc_sprite": "Grants a random item at each level, exploding with legendary loot at Max Level.",
      "desc_level": "Loot value increases at each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Dream", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Dream", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Dream", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Dream", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Dream", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Dream", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Dream", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Dream", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "demon",
      "num": "#006",
      "name": "Demon",
      "skill_name": "Siphon",
      "rarity": "Epic",
      "desc_sprite": "Siphon some health and shields when you eliminate an opponent.",
      "desc_level": "Increases healing per elimination at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Demon", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Demon", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy Demon", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Demon", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Demon", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem Demon", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube Demon", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Demon", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "punk",
      "num": "#009",
      "name": "Punk",
      "skill_name": "Possibly Nothing",
      "rarity": "Legendary",
      "desc_sprite": "Possibly nothing... or infinitely something",
      "desc_level": "Infinite ammo or not",
      "variants": {
        "Normal": { "id": "normal", "name": "Punk", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Punk", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Punk", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Punk", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Punk", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Punk", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Punk", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Punk", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "king",
      "num": "#007",
      "name": "King",
      "skill_name": "Scepter Smash",
      "rarity": "Epic",
      "desc_sprite": "Your Pickaxe deals more damage.",
      "desc_level": "Increases bonus damage at each Level Up",
      "variants": {
        "Normal": { "id": "normal", "name": "King", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold King", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy King", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy King", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil King", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem King", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube King", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack King", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "peanut",
      "num": "#010",
      "name": "Burnt Peanut",
      "skill_name": "Goop",
      "rarity": "Mythic",
      "desc_sprite": "Goop! When eliminating players, you may find more loot. Sometimes mythic!",
      "desc_level": "Chance increases at each Level Up chance to find more loot. 10% chance to find Mythic at Max Level!",
      "variants": {
        "Normal": { "id": "normal", "name": "Burnt Peanut", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gummy": { "id": "gummy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Galaxy": { "id": "galaxy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Holofoil": { "id": "holo", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gem": { "id": "gem", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Cube": { "id": "cube", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Quack": { "id": "quack", "name": "", "status": "Not Exist", "cost": "", "rarity": "" }
      }
    },
    {
      "id": "zp",
      "num": "#011",
      "name": "Zero Point",
      "skill_name": "Super Shield",
      "rarity": "Mythic",
      "desc_sprite": "Spawn a Shield Bubble Jr. when you use a healing item on yourself (excluding splashes and grenades).",
      "desc_level": "Increases in duration at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Zero Point", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gummy": { "id": "gummy", "name": "Gummy Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gem": { "id": "gem", "name": "Gem Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Cube": { "id": "cube", "name": "Cube Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Zero Point", "status": "Available S3", "cost": "10000", "rarity": "Mythic" }
      }
    },
    {
      "id": "fishy",
      "num": "#012",
      "name": "Fishy",
      "skill_name": "Inflated",
      "rarity": "Rare",
      "desc_sprite": "Swim speed greatly increased. Taking damage also briefly increases movement speed.",
      "desc_level": "Increases in power at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Fishy", "status": "Available S3", "cost": "1800", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Fishy", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gummy": { "id": "gummy", "name": "Gummy Fishy", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Fishy", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Holofoil": { "id": "holo", "name": "Holofoil Fishy", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gem": { "id": "gem", "name": "Gem Fishy", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Cube": { "id": "cube", "name": "Cube Fishy", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Fishy", "status": "Not Exist", "cost": "2700", "rarity": "Rare" }
      }
    },
    {
      "id": "striker",
      "num": "#013",
      "name": "Striker",
      "skill_name": "Overdrive Parkour",
      "rarity": "Epic",
      "desc_sprite": "Gain the Overdrive effect when you Mantle, Hurdle, or Wall Scramble.",
      "desc_level": "Duration of Overdrive increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Striker", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Striker", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy Striker", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Striker", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Striker", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem Striker", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube Striker", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Striker", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "aura",
      "num": "#014",
      "name": "Aura",
      "skill_name": "Charged Up",
      "rarity": "Epic",
      "desc_sprite": "Gain a Shock Rock charge when you deal enough damage to enemies!",
      "desc_level": "Required damage to trigger decreases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Aura", "status": "Available S3", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Aura", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Gummy": { "id": "gummy", "name": "Gummy Aura", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Aura", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Aura", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Gem": { "id": "gem", "name": "Gem Aura", "status": "Not Exist", "cost": "4000", "rarity": "Epic" },
        "Cube": { "id": "cube", "name": "Cube Aura", "status": "Available S3", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Aura", "status": "Not Exist", "cost": "4000", "rarity": "Epic" }
      }
    },
    {
      "id": "boss",
      "num": "#015",
      "name": "Boss",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Grants an increase to your max HP and Shield.",
      "desc_level": "Increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Boss", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Boss", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Boss", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Boss", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Boss", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Boss", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Boss", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Boss", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "grim",
      "num": "#016",
      "name": "Grim Reaper",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Players who attack you are marked for a duration.",
      "desc_level": "Increases in duration at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Grim Reaper", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gummy": { "id": "gummy", "name": "Gummy Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gem": { "id": "gem", "name": "Gem Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Cube": { "id": "cube", "name": "Cube Grim Reaper", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Grim Reaper", "status": "Not Exist", "cost": "10000", "rarity": "Mythic" }
      }
    },
    {
      "id": "air",
      "num": "#017",
      "name": "Air",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Increases sprinting speed and jump height.\nAlso nullifies fall damage.",
      "desc_level": "Jump height increased with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Air", "status": "Available S3", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Air", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Gummy": { "id": "gummy", "name": "Gummy Air", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Air", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Holofoil": { "id": "holo", "name": "Holofoil Air", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Gem": { "id": "gem", "name": "Gem Air", "status": "Available S3", "cost": "2700", "rarity": "Rare" },
        "Cube": { "id": "cube", "name": "Cube Air", "status": "Not Exist", "cost": "2700", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Air", "status": "Not Exist", "cost": "2700", "rarity": "Rare" }
      }
    },
    {
      "id": "seven",
      "num": "#018",
      "name": "Seven",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Enemy player foot trails are visible in the world for your Squad.",
      "desc_level": "Duration of foot trails increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Seven", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Seven", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Seven", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Seven", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Seven", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Seven", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Seven", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Seven", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "batman",
      "num": "#019",
      "name": "Batman",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Grants the ability to launch in the air and deploy the Bat Cape!",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Batman", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Batman", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gummy": { "id": "gummy", "name": "Gummy Batman", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Batman", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Batman", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Gem": { "id": "gem", "name": "Gem Batman", "status": "Available S3", "cost": "10000", "rarity": "Mythic" },
        "Cube": { "id": "cube", "name": "Cube Batman", "status": "Not Exist", "cost": "10000", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Batman", "status": "Not Exist", "cost": "10000", "rarity": "Mythic" }
      }
    },
    {
      "id": "vini",
      "num": "#021",
      "name": "Vini Jr.",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Vini Jr.", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gummy": { "id": "gummy", "name": "Gummy Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gem": { "id": "gem", "name": "Gem Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Cube": { "id": "cube", "name": "Cube Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Vini Jr.", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    },
    {
      "id": "pollo",
      "num": "#020",
      "name": "Pollo",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Pollo", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gummy": { "id": "gummy", "name": "Gummy Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Holofoil": { "id": "holo", "name": "Holofoil Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gem": { "id": "gem", "name": "Gem Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Cube": { "id": "cube", "name": "Cube Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Pollo", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    },
    {
      "id": "peely",
      "num": "#024",
      "name": "Peely",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Emits a ping for players with rare sprites nearby, but marks you on the map.",
      "desc_level": "Ping radius increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Peely", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Peely", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Peely", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Peely", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Peely", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Peely", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Peely", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Peely", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "llama",
      "num": "#025",
      "name": "Llama",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Opening ammo boxes has a chance to grant a weapon upgrade.",
      "desc_level": "Chance increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Llama", "status": "Available S3", "cost": "4500", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Llama", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Gummy": { "id": "gummy", "name": "Gummy Llama", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Galaxy": { "id": "galaxy", "name": "Galaxy Llama", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Holofoil": { "id": "holo", "name": "Holofoil Llama", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Gem": { "id": "gem", "name": "Gem Llama", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" },
        "Cube": { "id": "cube", "name": "Cube Llama", "status": "Available S3", "cost": "6750", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Llama", "status": "Not Exist", "cost": "6750", "rarity": "Legendary" }
      }
    },
    {
      "id": "john",
      "num": "#023",
      "name": "John Wick",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Knocking players reveals others nearby.",
      "desc_level": "Mark duration increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "John Wick", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gummy": { "id": "gummy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Galaxy": { "id": "galaxy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Holofoil": { "id": "holo", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gem": { "id": "gem", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Cube": { "id": "cube", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Quack": { "id": "quack", "name": "", "status": "Not Exist", "cost": "", "rarity": "" }
      }
    },
    {
      "id": "ironmouse",
      "num": "#022",
      "name": "Ironmouse",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Regenerate health over time when low.\nWhile regenerating, gain Cloak and low gravity!",
      "desc_level": "Health regenerated to increases at each Level Up:",
      "variants": {
        "Normal": { "id": "normal", "name": "Ironmouse", "status": "Available S3", "cost": "6750", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gummy": { "id": "gummy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Galaxy": { "id": "galaxy", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Holofoil": { "id": "holo", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Gem": { "id": "gem", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Cube": { "id": "cube", "name": "", "status": "Not Exist", "cost": "", "rarity": "" },
        "Quack": { "id": "quack", "name": "", "status": "Not Exist", "cost": "", "rarity": "" }
      }
    }
  ],
  "S4": [
    {
      "id": "bush",
      "num": "#036",
      "name": "Bush",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Grants a bush on you after a duration, gain a bush on elimination at max level.",
      "desc_level": "Time between bush activating decreases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Bush", "status": "Available S4", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Bush", "status": "Available S4", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "adventure",
      "num": "#035",
      "name": "Adventure",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Upgrades a random item in the player's inventory with each Level Up!",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Adventure", "status": "Available S4", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Adventure", "status": "Available S4", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "jonesy",
      "num": "#034",
      "name": "Jonesy",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Recover some health or shields after being damaged after a short duration.",
      "desc_level": "Increase amount healed with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Jonesy", "status": "Available S4", "cost": "100", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Jonesy", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Jonesy", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Jonesy", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Jonesy", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Jonesy", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Jonesy", "status": "Available S4", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "8bit",
      "num": "#029",
      "name": "8 Bit",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Find an 8-Bit Shotgun in your first chest and gain a score multiplier for it.",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "8 Bit", "status": "Available S4", "cost": "1250", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold 8 Bit", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master 8 Bit", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker 8 Bit", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt 8 Bit", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat 8 Bit", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack 8 Bit", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "killswitch",
      "num": "#032",
      "name": "Killswitch",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Enter Hangtime with improved accuracy when aiming while jumping and falling.",
      "desc_level": "Accuracy increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Killswitch", "status": "Available S4", "cost": "1250", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Killswitch", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Killswitch", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Killswitch", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Killswitch", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Killswitch", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Killswitch", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "sonic",
      "num": "#026",
      "name": "Sonic",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Gotta Go Fast!",
      "desc_level": "Sprint faster with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Sonic", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Sonic", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Sonic", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Sonic", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Sonic", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Sonic", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Sonic", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "tails",
      "num": "#027",
      "name": "Tails",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Grants the ability to hover with the Help of Tails!",
      "desc_level": "Hover speed increased with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Tails", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Tails", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Tails", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Tails", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Tails", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Tails", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Tails", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "shadow",
      "num": "#028",
      "name": "Shadow",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Automatically reload unequipped weapons over time. Reloads equipped weapon at max level.",
      "desc_level": "Automatic reload gets faster with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Shadow", "status": "Available S4", "cost": "2700", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Shadow", "status": "Available S4", "cost": "4000", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Shadow", "status": "Available S4", "cost": "4000", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Shadow", "status": "Available S4", "cost": "4000", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Shadow", "status": "Available S4", "cost": "4000", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Shadow", "status": "Available S4", "cost": "4000", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Shadow", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "jack",
      "num": "#030",
      "name": "JackRabbit",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Grants the ability to perform another jump while mid-air!",
      "desc_level": "Cooldown between jumps decreases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "JackRabbit", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold JackRabbit", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master JackRabbit", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker JackRabbit", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt JackRabbit", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat JackRabbit", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack JackRabbit", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "crown",
      "num": "#031",
      "name": "Crown",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Only levels up by winning matches. Level up faster with Crown Wins.",
      "desc_level": "New variants unlocked after mastering!",
      "variants": {
        "Normal": { "id": "normal", "name": "Crown", "status": "Available S4", "cost": "2000", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Crown", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Crown", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Hacker": { "id": "hacker", "name": "Hacker Crown", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Crown", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Crown", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Crown", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    },
    {
      "id": "klombo",
      "num": "#033",
      "name": "Klombo",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Grants random items at each level, only levels up by consuming items.",
      "desc_level": "Item quality increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Klombo", "status": "Available S4", "cost": "2000", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Hacker": { "id": "hacker", "name": "Hacker Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Klombo", "status": "Available S4", "cost": "2400", "rarity": "Mythic" }
      }
    },
    {
      "id": "storm",
      "num": "#037",
      "name": "Storm Scout",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Applies Overdrive after taking a certain amount of storm damage. Reveals future Storm Circles at max level.",
      "desc_level": "Reduces damage to trigger overdrive with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Storm Scout", "status": "Available S4", "cost": "1250", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Storm Scout", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Storm Scout", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Storm Scout", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Storm Scout", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Storm Scout", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Storm Scout", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "onigiri",
      "num": "#041",
      "name": "Onigiri",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Applies Overdrive after eating or drinking a Consumable.",
      "desc_level": "Overdrive lasts longer with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Onigiri", "status": "Available S4", "cost": "1250", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Onigiri", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Onigiri", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Onigiri", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Onigiri", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Onigiri", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Onigiri", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "overshield",
      "num": "#039",
      "name": "Overshield",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Grants overshield, scaling with level.",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Overshield", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Overshield", "status": "Available S4", "cost": "1800", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Overshield", "status": "Available S4", "cost": "1800", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Overshield", "status": "Available S4", "cost": "1800", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Overshield", "status": "Available S4", "cost": "1800", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Overshield", "status": "Available S4", "cost": "1800", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Overshield", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "xray",
      "num": "#040",
      "name": "X-Ray",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Periodically mark enemies in an area around you.",
      "desc_level": "Mark more often and in a larger radius with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "X-Ray", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold X-Ray", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master X-Ray", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker X-Ray", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt X-Ray", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat X-Ray", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack X-Ray", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "megaman",
      "num": "#038",
      "name": "Megaman",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Slip and slide around with reduced friction while Sliding.",
      "desc_level": "Slide farther with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Megaman", "status": "Available S4", "cost": "1750", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Megaman", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Megaman", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Megaman", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Megaman", "status": "Not Exist", "cost": "1750", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Megaman", "status": "Not Exist", "cost": "1750", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Megaman", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "birthday",
      "num": "#043",
      "name": "Birthday",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Opening chests has a chance to spawn a piece of cake.",
      "desc_level": "Eliminations can spawn cake at max level. Chance to spawn cake increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Birthday", "status": "Available S4", "cost": "1250", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Birthday", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Birthday", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Hacker": { "id": "hacker", "name": "Hacker Birthday", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Birthday", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Birthday", "status": "Available S4", "cost": "1500", "rarity": "Rare" },
        "Quack": { "id": "quack", "name": "Quack Birthday", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "pond",
      "num": "#046",
      "name": "Pond",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "(Active) - Jump shortly after landing to trigger a Super Jump, if charges are present. Gain charges over time.",
      "desc_level": "Super jump strength increases and cooldown decreases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Pond", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Pond", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Pond", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Pond", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Pond", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Pond", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Pond", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "morgana",
      "num": "#044",
      "name": "Morgana",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Increases the effectiveness of healing items.",
      "desc_level": "Healing effectiveness increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Morgana", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Morgana", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Morgana", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Morgana", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Morgana", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Morgana", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Morgana", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "blinky",
      "num": "#042",
      "name": "Blinky",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Grants cloak for a duration when you take damage.",
      "desc_level": "Cloak duration increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Blinky", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Blinky", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Blinky", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker Blinky", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Blinky", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Blinky", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Blinky", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "crash",
      "num": "#045",
      "name": "Crash Bandicoot",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "(Active - Jump In Air) Triggers a whirlwind attack, damaging and knocking back nearby enemies.",
      "desc_level": "Damage increases and cooldown decreases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Crash Bandicoot", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Crash Bandicoot", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Crash Bandicoot", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker Crash Bandicoot", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Crash Bandicoot", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Crash Bandicoot", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Crash Bandicoot", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "dumpster",
      "num": "#048",
      "name": "Dumpster Dive",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Food provides bonus healing. Find food when jumping out of hiding props, and a small chance when opening containers.",
      "desc_level": "Find better food with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Dumpster Dive", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Dumpster Dive", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Dumpster Dive", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Dumpster Dive", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Dumpster Dive", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Dumpster Dive", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Dumpster Dive", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "vampire",
      "num": "#050",
      "name": "Vampire",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Recover health when damaging an enemy.",
      "desc_level": "Health recovered percent increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Vampire", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Vampire", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Vampire", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker Vampire", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Vampire", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Vampire", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack Vampire", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "deer",
      "num": "#049",
      "name": "The Deer",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Melee attacks deal more damage.",
      "desc_level": "Melee attack damage increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "The Deer", "status": "Available S4", "cost": "1750", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold The Deer", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master The Deer", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Hacker": { "id": "hacker", "name": "Hacker The Deer", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt The Deer", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat The Deer", "status": "Available S4", "cost": "2100", "rarity": "Legendary" },
        "Quack": { "id": "quack", "name": "Quack The Deer", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "spooky",
      "num": "#047",
      "name": "Spooky Dash",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "(Active - Jump In Air) Spooky Dash lets you phase through some objects. Gain charges over time.",
      "desc_level": "Charge cooldown decreases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Spooky Dash", "status": "Available S4", "cost": "2000", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Hacker": { "id": "hacker", "name": "Hacker Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack Spooky Dash", "status": "Available S4", "cost": "2400", "rarity": "Mythic" }
      }
    },
    {
      "id": "honey",
      "num": "#051",
      "name": "Honey",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Chance to spawn bees at the hit location upon dealing damage with a ranged weapon",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "Honey", "status": "Available S4", "cost": "1500", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Honey", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master Honey", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Hacker": { "id": "hacker", "name": "Hacker Honey", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt Honey", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat Honey", "status": "Available S4", "cost": "1800", "rarity": "Epic" },
        "Quack": { "id": "quack", "name": "Quack Honey", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "wish",
      "num": "#052",
      "name": "One Wish Willow",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Extract other players equipped Sprites when eliminating them. Push everything away when damaged. Gets upset when removed and marks you on the map",
      "desc_level": "",
      "variants": {
        "Normal": { "id": "normal", "name": "One Wish Willow", "status": "Available S4", "cost": "2000", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold One Wish Willow", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Cheat Master": { "id": "cheat", "name": "Cheat Master One Wish Willow", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Hacker": { "id": "hacker", "name": "Hacker One Wish Willow", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Bounty Hunt": { "id": "bounty", "name": "Bounty Hunt One Wish Willow", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Trick or Treat": { "id": "trick", "name": "Trick or Treat One Wish Willow", "status": "Available S4", "cost": "2400", "rarity": "Mythic" },
        "Quack": { "id": "quack", "name": "Quack One Wish Willow", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    }
  ],
  "S5": [
    {
      "id": "baarry",
      "num": "#055",
      "name": "Baarry O'Fish",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Reduces tactical sprint stamina drain when in water.",
      "desc_level": "Gain Slap at max level!",
      "variants": {
        "Normal": { "id": "normal", "name": "Baarry O'Fish", "status": "Available S5", "cost": "100", "rarity": "Rare" },
        "Fortune": { "id": "fortune", "name": "Fortune Baarry O'Fish", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Cursed": { "id": "cursed", "name": "Cursed Baarry O'Fish", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Baarry O'Fish", "status": "Available S5", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "compass",
      "num": "#056",
      "name": "Wayfinder",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Reveals Sprites nearby and grants more items when opening Buried Chests. ",
      "desc_level": "Sprite detection radius increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Compass", "status": "Available S5", "cost": "100", "rarity": "Rare" },
        "Fortune": { "id": "fortune", "name": "Fortune Compass", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Cursed": { "id": "cursed", "name": "Cursed Compass", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Compass", "status": "Available S5", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "repete",
      "num": "#054",
      "name": "Re-Pete",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Increases reload speed, with a chance that reloading refunds ammo.",
      "desc_level": "Reload faster and higher chance of ammo refunds with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Re-Pete", "status": "Available S5", "cost": "100", "rarity": "Rare" },
        "Fortune": { "id": "fortune", "name": "Fortune Re-Pete", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Cursed": { "id": "cursed", "name": "Cursed Re-Pete", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Re-Pete", "status": "Available S5", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "halfpeel",
      "num": "#053",
      "name": "Halfpeel'd",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Marks eliminations on the map.",
      "desc_level": "Effect radius increases with each level up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Halfpeel'd", "status": "Available S5", "cost": "1250", "rarity": "Rare" },
        "Fortune": { "id": "fortune", "name": "Fortune Halfpeel'd", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Cursed": { "id": "cursed", "name": "Cursed Halfpeel'd", "status": "Available S5", "cost": "1500", "rarity": "Rare" },
        "Gold": { "id": "gold", "name": "Gold Halfpeel'd", "status": "Available S5", "cost": "1500", "rarity": "Rare" }
      }
    },
    {
      "id": "chester",
      "num": "#057",
      "name": "Chester",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage.",
      "desc_level": "Increased chance of spawning an extra loot item with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Chester", "status": "Available S5", "cost": "1500", "rarity": "Epic" },
        "Fortune": { "id": "fortune", "name": "Fortune Chester", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Cursed": { "id": "cursed", "name": "Cursed Chester", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Chester", "status": "Available S5", "cost": "1800", "rarity": "Epic" }
      }
    },
    {
      "id": "map",
      "num": "#059",
      "name": "Exmarks",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Reveals Treasure Maps and Wanted Posters.",
      "desc_level": "Spawns a Treasure Map at Max Level!",
      "variants": {
        "Normal": { "id": "normal", "name": "Treasure Map", "status": "Available S5", "cost": "1500", "rarity": "Epic" },
        "Fortune": { "id": "fortune", "name": "Fortune Treasure Map", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Cursed": { "id": "cursed", "name": "Cursed Treasure Map", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Treasure Map", "status": "Available S5", "cost": "1800", "rarity": "Epic" }
      }
    },
    {
      "id": "kelper",
      "num": "#058",
      "name": "Kelper",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Restores health over time when in water.",
      "desc_level": "Increased amount of health with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Kelper", "status": "Available S5", "cost": "1500", "rarity": "Epic" },
        "Fortune": { "id": "fortune", "name": "Fortune Kelper", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Cursed": { "id": "cursed", "name": "Cursed Kelper", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Kelper", "status": "Available S5", "cost": "1800", "rarity": "Epic" }
      }
    },
    {
      "id": "squibbly",
      "num": "#060",
      "name": "Lil' Squibbly",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Fish fishing spots by jumping into them and gain bonus loot.",
      "desc_level": "Earn more and better items as you level up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Lil' Squibbly", "status": "Available S5", "cost": "1500", "rarity": "Epic" },
        "Fortune": { "id": "fortune", "name": "Fortune Lil' Squibbly", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Cursed": { "id": "cursed", "name": "Cursed Lil' Squibbly", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Lil' Squibbly", "status": "Available S5", "cost": "1800", "rarity": "Epic" }
      }
    },
    {
      "id": "flacko",
      "num": "#062",
      "name": "Lil' Flacko",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Creates a small shockwave on landing, knocking back enemies, also nullifies fall damage.",
      "desc_level": "Increased knockback strength with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Lil' Flacko", "status": "Available S5", "cost": "1750", "rarity": "Legendary" },
        "Fortune": { "id": "fortune", "name": "Fortune Lil' Flacko", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Cursed": { "id": "cursed", "name": "Cursed Lil' Flacko", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Lil' Flacko", "status": "Available S5", "cost": "2100", "rarity": "Legendary" }
      }
    },
    {
      "id": "uzi",
      "num": "#063",
      "name": "Lil' Uzi Vert Jr.",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Generates a Chug Splash effect when restoring shields.",
      "desc_level": "Decreased cooldown with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Lil' Uzi Vert Jr.", "status": "Available S5", "cost": "1750", "rarity": "Legendary" },
        "Fortune": { "id": "fortune", "name": "Fortune Lil' Uzi Vert Jr.", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Cursed": { "id": "cursed", "name": "Cursed Lil' Uzi Vert Jr.", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Lil' Uzi Vert Jr.", "status": "Available S5", "cost": "2100", "rarity": "Legendary" }
      }
    },
    {
      "id": "snail",
      "num": "#061",
      "name": "Transponder Snail",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Grants extra resources on pickup, with Teammates who also have this Sprite equipped receiving some extra resources as well!",
      "desc_level": "Increased amount of resources received at each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Transponder Snail", "status": "Available S5", "cost": "1750", "rarity": "Legendary" },
        "Fortune": { "id": "fortune", "name": "Fortune Transponder Snail", "status": "Not Exist", "cost": "-", "rarity": "Legendary" },
        "Cursed": { "id": "cursed", "name": "Cursed Transponder Snail", "status": "Not Exist", "cost": "-", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Transponder Snail", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "plundarrgh",
      "num": "#064",
      "name": "Plundarrgh",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Opening Chest grants increased pickaxe speed and movement speed.",
      "desc_level": "Increased duration with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Plundarrgh", "status": "Available S5", "cost": "2000", "rarity": "Mythic" },
        "Fortune": { "id": "fortune", "name": "Fortune Plundarrgh", "status": "Available S5", "cost": "2500", "rarity": "Mythic" },
        "Cursed": { "id": "cursed", "name": "Cursed Plundarrgh", "status": "Available S5", "cost": "2500", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Plundarrgh", "status": "Available S5", "cost": "2500", "rarity": "Mythic" }
      }
    },
    {
      "id": "dreams",
      "num": "#065",
      "name": "Sweet Dreams",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Grants a random item at each level, exploding with Mythic loot at Max Level.",
      "desc_level": "Loot value increases at each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Sweet Dreams", "status": "Available S5", "cost": "2000", "rarity": "Mythic" },
        "Fortune": { "id": "fortune", "name": "Fortune Sweet Dreams", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Cursed": { "id": "cursed", "name": "Cursed Sweet Dreams", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Sweet Dreams", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    },
    {
      "id": "squiplash",
      "num": "#066",
      "name": "Squiplash",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Deploys a Healing Smoke Bomb at low health.",
      "desc_level": "Decreased cooldown and increased duration and healing with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Squiplash", "status": "Available S5", "cost": "1500", "rarity": "Epic" },
        "Fortune": { "id": "fortune", "name": "Fortune Squiplash", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Cursed": { "id": "cursed", "name": "Cursed Squiplash", "status": "Available S5", "cost": "1800", "rarity": "Epic" },
        "Gold": { "id": "gold", "name": "Gold Squiplash", "status": "Available S5", "cost": "1800", "rarity": "Epic" }
      }
    },
    {
      "id": "oscar",
      "num": "#067",
      "name": "Sir Oscar the Second",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Grants increased Pickaxe damage, also gives a temporary speed boost when your Shield breaks.",
      "desc_level": "Increased Pickaxe damage and speed boost with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Sir Oscar the Second", "status": "Available S5", "cost": "1750", "rarity": "Legendary" },
        "Fortune": { "id": "fortune", "name": "Fortune Sir Oscar the Second", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Cursed": { "id": "cursed", "name": "Cursed Sir Oscar the Second", "status": "Available S5", "cost": "2100", "rarity": "Legendary" },
        "Gold": { "id": "gold", "name": "Gold Sir Oscar the Second", "status": "Available S5", "cost": "2100", "rarity": "Legendary" }
      }
    },
    {
      "id": "miku",
      "num": "#068",
      "name": "Mini Miku",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Grants a Friendship Bubble when emoting with other players.",
      "desc_level": "Decreased cooldown with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Mini Miku", "status": "Available S5", "cost": "2000", "rarity": "Mythic" },
        "Fortune": { "id": "fortune", "name": "Fortune Mini Miku", "status": "Available S5", "cost": "2500", "rarity": "Mythic" },
        "Cursed": { "id": "cursed", "name": "Cursed Mini Miku", "status": "Available S5", "cost": "2500", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Mini Miku", "status": "Available S5", "cost": "2500", "rarity": "Mythic" }
      }
    },
    {
      "id": "zee",
      "num": "#069",
      "name": "Zee",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "Grants regenerating Zero Point dash charges.",
      "desc_level": "Max charges increase and recharge time decrease with Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Zee", "status": "Available S5", "cost": "2000", "rarity": "Mythic" },
        "Fortune": { "id": "fortune", "name": "Fortune Zee", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Cursed": { "id": "cursed", "name": "Cursed Zee", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Gold": { "id": "gold", "name": "Gold Zee", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    }
  ],
  "IS1": [
    {
      "id": "stitchup",
      "num": "#072",
      "name": "Stitchup",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "All healing effects now heal for more!",
      "desc_level": "Bonus increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Stitchup", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Infinite": { "id": "infinite", "name": "Infinite Stitchup", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "specks",
      "num": "#071",
      "name": "Specks",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Sprites in your inventory gain a percentage of the Sprite XP you gain.",
      "desc_level": "Percentage increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Specks", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Infinite": { "id": "infinite", "name": "Infinite Specks", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "fixem",
      "num": "#073",
      "name": "Fixem",
      "skill_name": "",
      "rarity": "Rare",
      "desc_sprite": "Vehicles you ride have extra health and consume fuel more slowly.",
      "desc_level": "Extra health increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Fixem", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Infinite": { "id": "infinite", "name": "Infinite Fixem", "status": "Available IS1", "cost": "-", "rarity": "Rare" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Rare" }
      }
    },
    {
      "id": "maddival",
      "num": "#075",
      "name": "Maddival",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "When your shield breaks, a shield bubble jr. spawns on top of you!",
      "desc_level": "Bubble duration increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Maddival", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Infinite": { "id": "infinite", "name": "Infinite Maddival", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "durrry",
      "num": "#076",
      "name": "Durrry",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Chance to find food when looting containers and food grants bonus healing!",
      "desc_level": "Chance increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Durrry", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Infinite": { "id": "infinite", "name": "Infinite Durrry", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "burdie",
      "num": "#074",
      "name": "Burdie",
      "skill_name": "",
      "rarity": "Epic",
      "desc_sprite": "Allies near you get a portion of any healing consumable you use.",
      "desc_level": "Shared amount increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Burdie", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Infinite": { "id": "infinite", "name": "Infinite Burdie", "status": "Available IS1", "cost": "-", "rarity": "Epic" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Epic" }
      }
    },
    {
      "id": "cammo",
      "num": "#077",
      "name": "Cammo",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Gain ammo with each Level Up!",
      "desc_level": "At max level, each elimination grants ammo!",
      "variants": {
        "Normal": { "id": "normal", "name": "Cammo", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Infinite": { "id": "infinite", "name": "Infinite Cammo", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "dirk",
      "num": "#078",
      "name": "Dirk",
      "skill_name": "",
      "rarity": "Legendary",
      "desc_sprite": "Remaining crouched for a few seconds grants cloak for a duration.",
      "desc_level": "Duration increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Dirk", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Infinite": { "id": "infinite", "name": "Infinite Dirk", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "nox",
      "num": "#070",
      "name": "Nox",
      "skill_name": "Nox Haste",
      "rarity": "Legendary",
      "desc_sprite": "All cooldown and recharge times are reduced!",
      "desc_level": "Reduction increases with each Level Up!",
      "variants": {
        "Normal": { "id": "normal", "name": "Nox", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Infinite": { "id": "infinite", "name": "Infinite Nox", "status": "Available IS1", "cost": "-", "rarity": "Legendary" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Legendary" }
      }
    },
    {
      "id": "fin",
      "num": "#079",
      "name": "Fin",
      "skill_name": "",
      "rarity": "Mythic",
      "desc_sprite": "While you're an infinite and at max level, you can equip 2 infinite rarity items.",
      "desc_level": "Eliminating other infinites levels this sprite up to max.",
      "variants": {
        "Normal": { "id": "normal", "name": "Fin", "status": "Available IS1", "cost": "-", "rarity": "Mythic" },
        "Infinite": { "id": "infinite", "name": "Infinite Fin", "status": "Available IS1", "cost": "-", "rarity": "Mythic" },
        "Unvaulted": { "id": "unvaulted", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Mythic" },
        "Out of Time (Event)": { "id": "out", "name": "", "status": "Not Exist", "cost": "-", "rarity": "Mythic" }
      }
    }
  ]
};