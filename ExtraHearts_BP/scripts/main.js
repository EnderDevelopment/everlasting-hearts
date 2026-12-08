import { world, system, EntityInventoryComponent, ItemStack } from "@minecraft/server";

const MAX_HEARTS = 10;
const DYNAMIC_ID = "extrahearts:hearts";
const EFFECT_ID = "health_boost";
const REAPPLY_TICKS = 60; // keep the effect refreshed so hearts stay permanent
const ITEM_ID = "extrahearts:heart_item";

function getHearts(player) {
  return Math.min(MAX_HEARTS, Math.max(0, player.getDynamicProperty(DYNAMIC_ID) ?? 0));
}

function applyHearts(player, hearts) {
  player.setDynamicProperty(DYNAMIC_ID, hearts);
  if (hearts > 0) {
    // amplifier hearts-1 adds 2 * hearts max health = hearts extra hearts
    player.addEffect(EFFECT_ID, 200 + REAPPLY_TICKS, { amplifier: hearts - 1, showParticles: false });
  }
}

// Give the item's heart to the player on use, before eating finishes.
world.beforeEvents.itemUse.subscribe((ev) => {
  const item = ev.itemStack;
  if (!item || item.typeId !== ITEM_ID) return;
  system.run(() => {
    const player = ev.source;
    if (getHearts(player) >= MAX_HEARTS) {
      player.sendMessage("§cYou already have the maximum of 10 extra hearts!");
      return;
    }
    const inv = player.getComponent(EntityInventoryComponent.componentId);
    const slot = player.selectedSlotIndex;
    const held = inv.container.getItem(slot);
    if (held && held.typeId === ITEM_ID) {
      if (held.amount > 1) {
        held.amount -= 1;
        inv.container.setItem(slot, held);
      } else {
        inv.container.setItem(slot, undefined);
      }
    }
    const newHearts = getHearts(player) + 1;
    applyHearts(player, newHearts);
    player.sendMessage(`§a+1 extra heart! You now have ${newHearts}/10.`);
  });
});

// On death: remove one heart and drop it as an item at the death spot.
world.afterEvents.entityDie.subscribe((ev) => {
  const dead = ev.deadEntity;
  if (dead.typeId !== "minecraft:player") return;
  const hearts = getHearts(dead);
  if (hearts <= 0) return;
  system.run(() => {
    applyHearts(dead, hearts - 1);
    try {
      dead.dimension.spawnItem(new ItemStack(ITEM_ID, 1), dead.location);
    } catch (e) {
      // could not drop, heart is lost
    }
  });
});

// Reapply the effect so hearts persist, and restore them on login.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    applyHearts(player, getHearts(player));
  }
}, REAPPLY_TICKS);

world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn) return;
  system.run(() => applyHearts(ev.player, getHearts(ev.player)));
});
