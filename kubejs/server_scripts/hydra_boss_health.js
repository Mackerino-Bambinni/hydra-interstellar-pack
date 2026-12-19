// Hydra boss balance: absolute max HP per boss (replaces industrial_warfare_boss_health.js).
// Runs once per entity (persistent marker hydra_boss_hp = 1). Bosses saved by the old script
// (marker industrial_warfare_health_scaled) are rescaled to the target keeping their health percent.
// Not in the table (set by configs): ender dragon (Bosslike recomputes it), sea serpent (Ice and Fire recomputes it).
// Captain Cornelia and the Chaos Guardian get their HP from their mods' configs at spawn, but a boss saved earlier keeps
// its old base value, so they are listed too (a fresh one is already at the target and only gets the marker).
var HYDRA_BOSS_HP_VERSION = 1;
var HYDRA_BOSS_HP = {
  'cataclysm:netherite_monstrosity': 6000,
  'cataclysm:ancient_remnant': 7000,
  'cataclysm:ignis': 8000,
  'cataclysm:the_harbinger': 9000,
  'cataclysm:ender_guardian': 10000,
  'cataclysm:maledictus': 12000,
  'cataclysm:scylla': 25000,
  'cataclysm:the_leviathan': 36000,

  'twilightforest:naga': 2000,
  'twilightforest:lich': 2000,
  'undergarden:forgotten_guardian': 2000,
  'alexsmobs:void_worm': 2000,
  'deeperdarker:stalker': 2000,
  'neovitae:daemonium_doloris': 2000,
  'cataclysm:ender_golem': 2000,
  'cataclysm:ignited_revenant': 2000,
  'cataclysm:the_prowler': 2000,
  'cataclysm:amethyst_crab': 2000,
  'cataclysm:kobolediator': 2000,
  'cataclysm:wadjet': 2000,
  'cataclysm:aptrgangr': 2000,
  'cataclysm:coralssus': 2000,

  'twilightforest:minoshroom': 5000,
  'twilightforest:hydra': 5000,
  'twilightforest:ur_ghast': 5000,
  'twilightforest:alpha_yeti': 5000,
  'twilightforest:snow_queen': 5000,
  'aether:slider': 5000,
  'aether:valkyrie_queen': 5000,
  'aether:sun_spirit': 5000,
  'ars_nouveau:wilden_boss': 5000,
  'minecraft:warden': 5000,
  'iceandfire:cyclops': 5000,
  'iceandfire:gorgon': 5000,
  'iceandfire:hydra': 5000,

  'twilightforest:knight_phantom': 850,
  'minecraft:wither': 10000,

  'aquamirae:captain_cornelia': 2000,
  'draconicevolution:draconic_guardian': 10000
};

// In-game max HP before this change (design "Before" column) of the bosses whose HP Cataclysm sets from its config.
// Cataclysm adds that as a transient modifier (not saved), so a boss saved before the update loads with the new max but
// its old absolute health; it is rescaled to the same percent of the new max (Review Focus 1).
var HYDRA_BOSS_OLD_MAX = {
  'cataclysm:ignis': 5400,
  'cataclysm:netherite_monstrosity': 4800,
  'cataclysm:ender_guardian': 2664,
  'cataclysm:the_harbinger': 3900,
  'cataclysm:the_leviathan': 6000,
  'cataclysm:ancient_remnant': 4500,
  'cataclysm:maledictus': 5040,
  'cataclysm:scylla': 4680,
  'cataclysm:ender_golem': 750,
  'cataclysm:ignited_revenant': 640,
  'cataclysm:the_prowler': 640,
  'cataclysm:amethyst_crab': 1200,
  'cataclysm:kobolediator': 540,
  'cataclysm:wadjet': 450,
  'cataclysm:aptrgangr': 480
};

EntityEvents.spawned(function (event) {
  var entity = event.entity;
  var id = '' + entity.type;
  var target = HYDRA_BOSS_HP[id];
  if (!target || entity.level.isClientSide()) return;

  var data = entity.persistentData;
  if (data.getInt('hydra_boss_hp') >= 1) return;

  var attr = entity.getAttribute('minecraft:generic.max_health');
  if (!attr) return;

  var oldMax = entity.maxHealth;
  if (!(oldMax > 0)) return;

  if (Math.abs(oldMax - target) > 1) {
    var ratio = entity.health / oldMax;
    attr.baseValue = attr.baseValue * target / oldMax;
    var newMax = entity.maxHealth;
    if (Math.abs(newMax - target) > 1) {
      attr.baseValue = attr.baseValue + (target - newMax);
      newMax = entity.maxHealth;
    }
    entity.health = ratio * newMax;
    console.log('[HYDRA-BOSS-HP] ' + id + ' ' + oldMax + ' -> ' + newMax);
  } else {
    // already at the target through Cataclysm's config: an unmarked boss whose health is at or under the old max was
    // saved before the update (a fresh one joins at the new max), so scale its health to the same percent
    var before = HYDRA_BOSS_OLD_MAX[id];
    var hp = entity.health;
    if (before && hp < oldMax - 1 && hp <= before + 1) {
      entity.health = Math.min(oldMax, hp * oldMax / before);
      console.log('[HYDRA-BOSS-HP] ' + id + ' health ' + hp + ' of old ' + before + ' -> ' + entity.health + ' of ' + oldMax);
    }
  }
  data.putInt('hydra_boss_hp', HYDRA_BOSS_HP_VERSION);
});
