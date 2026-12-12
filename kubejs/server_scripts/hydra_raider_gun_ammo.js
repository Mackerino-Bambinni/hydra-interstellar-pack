// Hydra: MineColonies raiders (Minecolonies Armed Raiders) drop ammo for their gun instead of the gun.
// Pillagers/piglins do the same through their own configs (dropChance 0, ammoDropChance).
(function () { // scope: KubeJS scripts share globals
  const IGun = Java.loadClass('com.tacz.guns.api.item.IGun')
  const TimelessAPI = Java.loadClass('com.tacz.guns.api.TimelessAPI')
  const EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
  const AmmoItemBuilder = Java.loadClass('com.tacz.guns.api.item.builder.AmmoItemBuilder')

  // Raider kinds Armed Raiders arms; camp and drowned variants map to the same names.
  const RAIDERS = ['amazon', 'amazonchief', 'amazonspearman', 'archerbarbarian', 'archermummy', 'archerpirate',
    'barbarian', 'chiefbarbarian', 'chiefpirate', 'mummy', 'norsemenarcher', 'norsemenchief', 'pharao',
    'pirate', 'shieldmaiden']
  const AMMO_COUNT = 16

  EntityEvents.drops(event => {
    let id = '' + EntityType.getKey(event.entity.getType())
    if (!id.startsWith('minecolonies:')) return
    if (RAIDERS.indexOf(id.substring(13).replace(/^camp_?/, '').replace(/^drowned/, '')) < 0) return
    event.drops.forEach(drop => {
      let stack = drop.item
      let gun = IGun.getIGunOrNull(stack)
      if (gun == null) return
      let index = TimelessAPI.getCommonGunIndex(gun.getGunId(stack))
      if (!index.isPresent()) return // unknown gun pack: leave the gun
      drop.setItem(AmmoItemBuilder.create().setId(index.get().getGunData().getAmmoId()).setCount(AMMO_COUNT).build())
    })
  })
})()
