// Hydra Interstellar: villagers, wandering traders and other merchants never trade Create Big Cannons
// (and its add-ons) or Mianbao's NewModernWarfare items. Offers that sell or ask for one of those items are
// removed just before a player opens the trade screen, so trades added by any mod are covered.
const HYDRA_NO_TRADE_NS = /^(createbigcannons|cbc[a-z0-9_]*|mianbaos_modernwarfare)$/;

function hydraIsWeaponStack(stack) {
  if (!stack || stack.isEmpty()) return false;
  const id = '' + stack.getId();
  return HYDRA_NO_TRADE_NS.test(id.split(':')[0]);
}

// returns how many offers were removed, or -1 if the entity is not a merchant
function hydraStripWeaponTrades(target) {
  let offers, o, i;
  try { offers = target.getOffers(); } catch (e) { return -1; }
  if (!offers) return -1;
  let removed = 0;
  for (i = offers.size() - 1; i >= 0; i--) {
    o = offers.get(i);
    if (hydraIsWeaponStack(o.getResult()) || hydraIsWeaponStack(o.getCostA()) || hydraIsWeaponStack(o.getCostB())) { offers.remove(i); removed++; }
  }
  return removed;
}

ItemEvents.entityInteracted(event => {
  const target = event.target;
  if (!target || target.level.isClientSide()) return;
  hydraStripWeaponTrades(target);
});
