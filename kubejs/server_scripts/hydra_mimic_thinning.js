// Hydra Interstellar: fewer Artifacts mimics.
// Artifacts' own mimicChance config is locked (Reliquified Artifacts cancels Artifacts' config loading),
// so campsites keep a 30% mimic chance. This removes each mimic with MIMIC_REMOVE_CHANCE the first time
// it enters the world (new campsites and existing mimics as their chunks load). Survivors are marked
// so they are never re-rolled after chunk unloads, saves or restarts.
const MIMIC_REMOVE_CHANCE = 2 / 3;
const MIMIC_CHECKED_TAG = 'hydra_mimic_checked';

EntityEvents.spawned('artifacts:mimic', event => {
  const entity = event.entity;
  if (entity.level.isClientSide()) return;

  const data = entity.persistentData;
  if (data.getBoolean(MIMIC_CHECKED_TAG)) return;

  if (Math.random() < MIMIC_REMOVE_CHANCE) {
    event.cancel();
    return;
  }
  data.putBoolean(MIMIC_CHECKED_TAG, true);
});
