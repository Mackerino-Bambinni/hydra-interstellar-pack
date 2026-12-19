// Hydra Interstellar: EvilCraft Vengeance Spirits never appear inside FTB Chunks claimed chunks.
// Runs whenever a spirit tries to enter the world (natural spawns, spirits released by dying mobs, spirits in
// chunks as they load) and cancels it if the chunk is claimed by any team.
const $FTBChunksAPI = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI');
const $ChunkDimPos = Java.loadClass('dev.ftb.mods.ftblibrary.math.ChunkDimPos');

function hydraIsClaimed(entity) {
  const api = $FTBChunksAPI.api();
  if (!api || !api.isManagerLoaded()) return false;
  return api.getManager().getChunk(new $ChunkDimPos(entity)) != null;
}

EntityEvents.spawned('evilcraft:vengeance_spirit', event => {
  const entity = event.entity;
  if (entity.level.isClientSide()) return;
  if (hydraIsClaimed(entity)) event.cancel();
});
