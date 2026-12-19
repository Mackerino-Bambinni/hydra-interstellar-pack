// Hydra recipe review (2026-12-15) - replacement recipes for items that lost every recipe.
// All 40 kept by the owner (2026-12-16) for the 2026-12-16 update.
// Each block says why the item had no recipe. All ids are hydra_recipe_review:*.

ServerEvents.recipes(event => {
  const id = n => 'hydra_recipe_review:' + n

  // 1) AE2 Inscriber - Create Applied Kinetics (overwrite_ae2_recipes = true) removes AE2's own
  //    recipe, and nothing replaces it. 22 recipes (Advanced AE, MEGA, ExtendedAE, ATM's Universal
  //    Press) still need an Inscriber. This is AE2's original recipe.
  //    Other choice: set overwrite_ae2_recipes = false in createappliedkinetics-common.toml
  //    (that brings back ALL of AE2's inscriber recipes, which CAK replaces with Create ones).
  event.shaped('ae2:inscriber', ['ABA', 'C A', 'ABA'], {
    A: '#c:ingots/iron', B: 'minecraft:piston', C: '#c:ingots/copper'
  }).id(id('ae2_inscriber'))

  // 2) Gloaming Commerce station blocks - the Gloaming mod's 19 stonecutter recipes use an old
  //    JSON format (result id + separate count) that the game can't read, so they never load.
  //    Best fix is in the Gloaming mod itself; this is a stopgap with the same cost
  //    (1 Iron Block -> 8 on the stonecutter).
  const gloaming = [
    'bulkhead_chamfer',
    'bulkhead_rib',
    'ceiling_panel',
    'conduit_panel',
    'deck_grate',
    'deck_plate',
    'hazard_deck',
    'hull_panel',
    'hull_ring',
    'light_band_amber',
    'light_band_blue',
    'light_band_green',
    'light_band_orange',
    'light_band_white',
    'outer_hull',
    'padded_panel',
    'radiator_panel',
    'solar_panel',
    'space_truss',
  ]
  gloaming.forEach(n => event.stonecutting(Item.of('gloaming_commerce:' + n, 8), 'minecraft:iron_block')
    .id(id('gloaming_' + n)))

  // 3) Arcon - 13 of its recipes use Arcon's own 'arcon:material' ingredient, which KubeJS
  //    can't read, so they are dropped. Same recipes with a plain tag instead:
  event.custom({ type: 'create:compacting',
    ingredients: [{ item: 'arcon:reactive_layer' }, { item: 'arcon:stabilized_reactive_mix' }, { tag: 'c:plates/nickel' }],
    results: [{ id: 'arcon:heavy_reactive_layer', count: 1 }] }).id(id('arcon_heavy_reactive_layer'))

  event.custom({ type: 'create:crushing', ingredients: [{ tag: 'c:raw_materials/tungsten' }], processing_time: 400,
    results: [{ id: 'arcon:crushed_raw_tungsten' }, { id: 'create:experience_nugget', chance: 0.75 }] })
    .id(id('arcon_crushing_raw_tungsten'))
  event.custom({ type: 'create:crushing', ingredients: [{ item: 'arcon:wolframite_ore' }], processing_time: 250,
    results: [{ id: 'arcon:crushed_raw_tungsten' }, { id: 'arcon:crushed_raw_tungsten', chance: 0.75 },
      { id: 'create:experience_nugget', chance: 0.75 }, { id: 'minecraft:cobblestone', chance: 0.125 }] })
    .id(id('arcon_crushing_wolframite_ore'))
  event.custom({ type: 'create:crushing', ingredients: [{ item: 'arcon:deepslate_wolframite_ore' }], processing_time: 350,
    results: [{ id: 'arcon:crushed_raw_tungsten', count: 2 }, { id: 'arcon:crushed_raw_tungsten', chance: 0.25 },
      { id: 'create:experience_nugget', chance: 0.75 }, { id: 'minecraft:cobbled_deepslate', chance: 0.125 }] })
    .id(id('arcon_crushing_deepslate_wolframite_ore'))

  event.custom({ type: 'arcon:industrial_furnace',
    ingredients: [{ tag: 'c:ingots/aluminum' }, { tag: 'c:ingots/aluminum' }, { tag: 'c:ingots/copper' }],
    results: [{ id: 'arcon:aviation_aluminum_ingot', count: 4 }], processing_time: 400, heat_requirement: 'heated' })
    .id(id('arcon_aviation_aluminum'))
  event.custom({ type: 'arcon:industrial_furnace',
    ingredients: [{ tag: 'c:dusts/tungsten' }, { tag: 'c:dusts/tungsten' }, { tag: 'c:dusts/tungsten' }, { tag: 'c:dusts/tungsten' }, { tag: 'c:coal_coke' }],
    results: [{ id: 'arcon:tungsten_carbide_element', count: 4 }], processing_time: 1000, heat_requirement: 'superheated' })
    .id(id('arcon_tungsten_carbide'))
  event.custom({ type: 'arcon:industrial_furnace',
    ingredients: [{ item: 'arcon:tungsten_carbide_element' }, { item: 'arcon:tungsten_carbide_element' },
      { tag: 'c:ingots/nickel' }, { tag: 'c:ingots/nickel' }, { tag: 'c:coal_coke' }],
    results: [{ id: 'arcon:cermet_component', count: 1 }], processing_time: 1200, heat_requirement: 'superheated' })
    .id(id('arcon_cermet_component'))

  // (plain JSON: KubeJS's own deploying helper reads a '#tag' here as a fluid tag)
  const plate = 'arcon:incomplete_nickel_clad_armor_plate'
  event.custom({ type: 'create:sequenced_assembly', ingredient: { item: 'arcon:armor_steel_plate' },
    transitional_item: { id: plate }, loops: 1,
    sequence: [
      { type: 'create:deploying', ingredients: [{ item: plate }, { tag: 'c:plates/nickel' }], results: [{ id: plate }] },
      { type: 'create:pressing', ingredients: [{ item: plate }], results: [{ id: plate }] }
    ],
    results: [{ id: 'arcon:nickel_clad_armor_plate' }] }).id(id('arcon_nickel_clad_armor_plate'))

  // 4) Arcon crushed bauxite - ATM's Aluminum.js removes every recipe whose id contains
  //    'bauxite' (meant for Modern Industrialization), which also took Arcon's crushing recipe.
  //    Without it Arcon's alumina mixing can't be fed. (The id avoids the word on purpose.)
  event.custom({ type: 'create:crushing', ingredients: [{ item: 'arcon:bauxite_ore' }], processing_time: 250,
    results: [{ id: 'arcon:crushed_raw_bauxite' }, { id: 'arcon:crushed_raw_bauxite', chance: 0.75 },
      { id: 'create:experience_nugget', chance: 0.75 }, { id: 'create:crushed_raw_iron', chance: 0.5 },
      { id: 'minecraft:clay_ball', chance: 0.5 }] }).id(id('arcon_crushing_aluminium_ore'))

  // 5) Create Aviation envelope - its recipe makes 2 but the item stacks to 1, so it is rejected.
  event.shapeless('createaviation:envelope', ['minecraft:paper', 'minecraft:paper', 'minecraft:paper'])
    .id(id('createaviation_envelope'))

  // 6) Cataclysm stone blocks - their stonecutter recipes don't load (cause not found in the log).
  event.stonecutting('cataclysm:polished_end_stone', 'minecraft:end_stone').id(id('cataclysm_polished_end_stone'))
  event.stonecutting('2x cataclysm:polished_end_stone_slab', ['minecraft:end_stone', 'cataclysm:polished_end_stone'])
    .id(id('cataclysm_polished_end_stone_slab'))
  event.stonecutting('cataclysm:polished_end_stone_stairs', ['minecraft:end_stone', 'cataclysm:polished_end_stone'])
    .id(id('cataclysm_polished_end_stone_stairs'))
  event.stonecutting('2x cataclysm:stone_tile_slab', ['minecraft:stone', 'cataclysm:stone_tiles']).id(id('cataclysm_stone_tile_slab'))
  event.stonecutting('cataclysm:stone_tile_stairs', ['minecraft:stone', 'cataclysm:stone_tiles']).id(id('cataclysm_stone_tile_stairs'))
  event.stonecutting('cataclysm:stone_tile_wall', ['minecraft:stone', 'cataclysm:stone_tiles']).id(id('cataclysm_stone_tile_wall'))

  // 7) Merrymaking pine mantels - made from Happy Hallows pine wood, which isn't in the pack.
  //    Proposal: the plain mantel from Regions Unexplored pine; the three weathered looks from a
  //    plain mantel + a dye (the same pattern for all four would let only one of them craft).
  event.shaped('merrymaking:pine_mantel', ['SSS', 'P P', 'P P'], {
    S: 'regions_unexplored:pine_slab', P: 'regions_unexplored:pine_planks'
  }).id(id('merrymaking_pine_mantel'))
  ;[['aged_pine_mantel', 'minecraft:brown_dye'], ['exposed_pine_mantel', 'minecraft:light_gray_dye'],
    ['weathered_pine_mantel', 'minecraft:gray_dye']].forEach(p =>
    event.shapeless('merrymaking:' + p[0], ['merrymaking:pine_mantel', p[1]]).id(id('merrymaking_' + p[0])))
})
