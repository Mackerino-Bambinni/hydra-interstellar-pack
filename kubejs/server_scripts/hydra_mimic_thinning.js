// Hydra Interstellar: no Artifacts mimics (owner 2026-12-14; was 2/3 thinning since 2026-12-01).
// Artifacts' own mimicChance config is locked (Reliquified Artifacts cancels Artifacts' config loading),
// so campsites keep a 30% mimic chance. Every mimic is refused when it enters the world: new campsites,
// spawn eggs/commands, and existing mimics (also the ones the old thinning kept) as their chunks load.
// A refused mimic is not saved back, so it is gone for good; it drops nothing.
let hydraMimicsRemoved = 0;

EntityEvents.spawned('artifacts:mimic', event => {
  if (event.entity.level.isClientSide()) return;
  hydraMimicsRemoved++;
  if (hydraMimicsRemoved === 1 || hydraMimicsRemoved % 50 === 0) {
    console.info('[HYDRA-MIMICS] removed ' + hydraMimicsRemoved + ' mimics since start');
  }
  event.cancel(); // KubeJS ends the handler here: keep it last
});
