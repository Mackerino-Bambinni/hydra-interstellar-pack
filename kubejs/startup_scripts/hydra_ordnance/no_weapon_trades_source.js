// Hydra Interstellar: remove Create Big Cannons (+ add-ons) and Mianbao's NewModernWarfare trades where they are
// registered, so no villager, wandering trader or trader block (Easy Villagers) ever rolls one. Runs last (LOWEST)
// so trades other mods add are already in the lists. Villagers that rolled a weapon trade before this script still
// get it stripped by server_scripts/hydra_ordnance/no_weapon_trades.js when a player opens them.
const HYDRA_NO_TRADE_NS = /^(createbigcannons|cbc[a-z0-9_]*|mianbaos_modernwarfare)$/;
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority');
const $RandomSource = Java.loadClass('net.minecraft.util.RandomSource');

function hydraIsWeaponStack(stack) {
  return !!stack && !stack.isEmpty() && HYDRA_NO_TRADE_NS.test(('' + stack.getId()).split(':')[0]);
}

// A listing is a recipe for an offer; build one sample offer to see what it trades. Listings that need a real
// villager (null trader) throw and are kept: they are vanilla-style trades, not weapon ones.
function hydraIsWeaponListing(listing) {
  var offer;
  try { offer = listing.getOffer(null, $RandomSource.create()); } catch (e) { return false; }
  return !!offer && (hydraIsWeaponStack(offer.getResult()) || hydraIsWeaponStack(offer.getCostA()) || hydraIsWeaponStack(offer.getCostB()));
}

function hydraStripListings(list) {
  var removed = 0, it = list.iterator();
  while (it.hasNext()) if (hydraIsWeaponListing(it.next())) { it.remove(); removed++; }
  return removed;
}

NativeEvents.onEvent($EventPriority.LOWEST, 'net.neoforged.neoforge.event.village.VillagerTradesEvent', event => {
  var removed = 0;
  event.getTrades().values().forEach(list => { removed += hydraStripListings(list); });
  if (removed) console.info('[hydra] removed ' + removed + ' weapon trades from ' + event.getType());
});

NativeEvents.onEvent($EventPriority.LOWEST, 'net.neoforged.neoforge.event.village.WandererTradesEvent', event => {
  var removed = hydraStripListings(event.getGenericTrades()) + hydraStripListings(event.getRareTrades());
  if (removed) console.info('[hydra] removed ' + removed + ' weapon trades from the wandering trader');
});
