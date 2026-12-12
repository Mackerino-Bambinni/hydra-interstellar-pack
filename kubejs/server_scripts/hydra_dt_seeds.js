// priority: -1000
// Hydra Interstellar: Dynamic Trees seeds instead of saplings (owner request 2026-12-09).
// Dynamic Trees replaces these trees, so they drop seeds, not saplings/fungi. Every recipe that
// names one of these saplings as an ingredient now takes the matching DT seed instead (seed only,
// owner decision). Source: hydra-dt-seeds/ in the project folder.
// - Tag ingredients (#minecraft:saplings) are left alone: DT already adds #dynamictrees:seeds to it.
// - Kept on saplings: Nature's Aura tree rituals (they only fire when a vanilla sapling grows into a
//   vanilla tree; players craft seed + Dirt Bucket into a sapling), Farming for Blockheads market
//   (it sells the sapling), Dynamic Trees' own recipes, Titanium's test recipe.
// - Only exact item ingredients are swapped (JSON edit), never results/outputs/icons. KubeJS's
//   replaceInput is not used on purpose: an item match also hits tag ingredients that contain it.
// Runs last (priority -1000) so recipes added by other scripts are covered.

const HYDRA_DT_SEEDS = {
  'minecraft:oak_sapling': 'dynamictrees:oak_seed',
  'minecraft:spruce_sapling': 'dynamictrees:spruce_seed',
  'minecraft:birch_sapling': 'dynamictrees:birch_seed',
  'minecraft:jungle_sapling': 'dynamictrees:jungle_seed',
  'minecraft:acacia_sapling': 'dynamictrees:acacia_seed',
  'minecraft:dark_oak_sapling': 'dynamictrees:dark_oak_seed',
  'minecraft:cherry_sapling': 'dynamictrees:cherry_seed',
  'minecraft:mangrove_propagule': 'dynamictrees:mangrove_seed',
  'minecraft:crimson_fungus': 'dynamictrees:crimson_seed',
  'minecraft:warped_fungus': 'dynamictrees:warped_seed',
  'ars_nouveau:blue_archwood_sapling': 'dtarsnouveau:blue_archwood_seed',
  'ars_nouveau:green_archwood_sapling': 'dtarsnouveau:green_archwood_seed',
  'ars_nouveau:purple_archwood_sapling': 'dtarsnouveau:purple_archwood_seed',
  'ars_nouveau:red_archwood_sapling': 'dtarsnouveau:red_archwood_seed',
  'ars_nouveau:yellow_archwood_sapling': 'dtarsnouveau:yellow_archwood_seed',
  'forbidden_arcanus:aurum_sapling': 'dtforbiddenarcanus:aurum_seed',
  'regions_unexplored:palm_sapling': 'dtru:palm_seed',
  'regions_unexplored:bamboo_sapling': 'dtru:bamboo_seed',
  'regions_unexplored:baobab_sapling': 'dtru:baobab_seed',
  'regions_unexplored:blackwood_sapling': 'dtru:blackwood_seed',
  'regions_unexplored:blue_magnolia_sapling': 'dtru:blue_magnolia_seed',
  'regions_unexplored:brimwood_sapling': 'dtru:brimwood_seed',
  'regions_unexplored:cobalt_sapling': 'dtru:cobalt_seed',
  'regions_unexplored:cypress_sapling': 'dtru:cypress_seed',
  'regions_unexplored:enchanted_birch_sapling': 'dtru:enchanted_birch_seed',
  'regions_unexplored:eucalyptus_sapling': 'dtru:eucalyptus_seed',
  'regions_unexplored:golden_larch_sapling': 'dtru:golden_larch_seed',
  'regions_unexplored:joshua_sapling': 'dtru:joshua_seed',
  'regions_unexplored:kapok_sapling': 'dtru:kapok_seed',
  'regions_unexplored:larch_sapling': 'dtru:larch_seed',
  'regions_unexplored:lavender_wisteria_sapling': 'dtru:mauve_seed',
  'regions_unexplored:magnolia_sapling': 'dtru:magnolia_seed',
  'regions_unexplored:maple_sapling': 'dtru:maple_seed',
  'regions_unexplored:orange_maple_sapling': 'dtru:orange_maple_seed',
  'regions_unexplored:pine_sapling': 'dtru:pine_seed',
  'regions_unexplored:pink_magnolia_sapling': 'dtru:pink_magnolia_seed',
  'regions_unexplored:red_maple_sapling': 'dtru:red_maple_seed',
  'regions_unexplored:redwood_sapling': 'dtru:redwood_seed',
  'regions_unexplored:salmon_wisteria_sapling': 'dtru:salmon_wisteria_seed',
  'regions_unexplored:silver_birch_sapling': 'dtru:silver_birch_seed',
  'regions_unexplored:sky_wisteria_sapling': 'dtru:sky_wisteria_seed',
  'regions_unexplored:socotra_sapling': 'dtru:socotra_seed',
  'regions_unexplored:white_magnolia_sapling': 'dtru:white_magnolia_seed',
  'regions_unexplored:willow_sapling': 'dtru:willow_seed'
}

const HYDRA_DT_KEEP = [
  { mod: 'dynamictrees' }, { mod: 'dynamictreesplus' }, { mod: 'dtarsnouveau' }, { mod: 'dtforbiddenarcanus' },
  { mod: 'dtru' }, { mod: 'dtterralith' }, { mod: 'letsdodynamictrees' },
  { id: /^naturesaura:tree_ritual\// },
  { type: 'farmingforblockheads:market' },
  { type: 'titanium:test_serializer' }
]

// Keys whose subtree is a recipe result, not an ingredient.
const HYDRA_DT_RESULT_KEY = /result|output|icon/i

function hydraDtSwap(node, map) {
  var n = 0
  if (Array.isArray(node)) {
    for (var i = 0; i < node.length; i++) {
      if (typeof node[i] === 'string' && map[node[i]]) { node[i] = map[node[i]]; n++ }
      else if (node[i] !== null && typeof node[i] === 'object') n += hydraDtSwap(node[i], map)
    }
    return n
  }
  for (var k in node) {
    var v = node[k]
    if (HYDRA_DT_RESULT_KEY.test(k)) continue
    if ((k === 'item' || k === 'id' || k === 'ingredient') && typeof v === 'string' && map[v]) { node[k] = map[v]; n++ }
    else if (v !== null && typeof v === 'object') n += hydraDtSwap(v, map)
  }
  return n
}

ServerEvents.recipes(event => {
  var map = {}
  var count = 0
  for (var sap in HYDRA_DT_SEEDS) {
    var seed = HYDRA_DT_SEEDS[sap]
    if (!Item.exists(sap) || !Item.exists(seed)) continue
    map[sap] = seed
    count++
  }
  // No input filter: KubeJS can't see the inputs of recipe types it has no schema for
  // (Roots, Nature's Aura, Productive Bees, Mekanism compound ingredients...), so scan the JSON.
  var found = []
  event.forEachRecipe({ not: HYDRA_DT_KEEP }, r => {
    if (!r.json) return
    var text = '' + r.json
    for (var s in map) {
      if (text.indexOf('"' + s + '"') >= 0) { found.push({ id: '' + r.getId(), text: text, recipe: r }); return }
    }
  })
  var swapped = []
  var failed = []
  for (var i = 0; i < found.length; i++) {
    var f = found[i]
    var json = JSON.parse(f.text)
    if (hydraDtSwap(json, map) === 0) continue
    try {
      event.custom(json).id(f.id)
      f.recipe.remove()
      swapped.push(f.id)
    } catch (e) {
      failed.push(f.id + ' (' + e + ')')
    }
  }
  console.info('[HYDRA-DT-SEEDS] ' + count + ' saplings mapped, ' + swapped.length + ' recipes now take Dynamic Trees seeds: ' + swapped.join(' '))
  if (failed.length) console.warn('[HYDRA-DT-SEEDS] kept on saplings, could not rebuild: ' + failed.join(' '))
})
