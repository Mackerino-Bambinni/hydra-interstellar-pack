// Industrial Warfare staged boss health multipliers.
// Applied once at entity creation. The persistent marker prevents reapplication
// after chunk unloads, saves, or server restarts. This script deliberately
// excludes Cataclysm and Ice and Fire, which use their native configuration.
const IW_BOSS_HEALTH_MULTIPLIERS = {
  'twilightforest:naga': 4,
  'twilightforest:lich': 4,
  'twilightforest:minoshroom': 5,
  'twilightforest:knight_phantom': 3,
  'twilightforest:hydra': 8,
  'twilightforest:ur_ghast': 8,
  'twilightforest:alpha_yeti': 5,
  'twilightforest:snow_queen': 6,
  'aether:slider': 4,
  'aether:valkyrie_queen': 5,
  'aether:sun_spirit': 5,
  'minecraft:wither': 25, // Wither Reincarnated 400 HP x25 = 10,000 (user 2026-12-03)
  'minecraft:ender_dragon': 8
};

EntityEvents.spawned(event => {
  const entity = event.entity;
  const multiplier = IW_BOSS_HEALTH_MULTIPLIERS[String(entity.type)];
  if (!multiplier || entity.level.isClientSide()) return;

  const data = entity.persistentData;
  if (data.getBoolean('industrial_warfare_health_scaled')) return;

  const maxHealth = entity.getAttribute('minecraft:generic.max_health');
  if (!maxHealth) return;

  const scaledMaxHealth = maxHealth.baseValue * multiplier;
  maxHealth.baseValue = scaledMaxHealth;
  entity.health = scaledMaxHealth;
  data.putBoolean('industrial_warfare_health_scaled', true);
});
