# Everlasting Hearts

Everlasting Hearts is a Minecraft Bedrock Edition add-on that lets players permanently increase their maximum health with extra hearts, up to 10 additional hearts above the vanilla total. Players craft an Extra Heart item, use it to gain one permanent extra heart, and when they die one extra heart is removed from their maximum health and drops as an item at the death spot, so it can be picked up and reused later to restore the lost heart.

## Install

1. Download the add-on as a `.mcaddon` file.
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import both packs automatically.
   - Alternatively, import `ExtraHearts_BP` (behavior pack) and `ExtraHearts_RP` (resource pack) manually by copying their folders into the `development_behavior_packs` and `development_resource_packs` directories.
3. Create or edit a world and activate both the behavior pack and the resource pack in the world settings.
4. Enable the "Beta APIs" experimental toggle if your game version requires it for scripted add-ons.

## Use

1. Craft an **Extra Heart** item at a crafting table using:
   - 4 gold ingots (corners)
   - 4 gold nuggets (edges)
   - 1 apple (center)
2. Hold the Extra Heart and use it (right-click on PC, long-press on mobile/console) to consume it and gain one permanent extra heart.
3. Repeat up to a maximum of 10 extra hearts. A message tells you how many extra hearts you have.
4. When you die, one extra heart is removed from your maximum health and an Extra Heart item drops at the place where you died. Return and pick it up, then use it again to re-apply the heart.
5. Extra hearts are kept across sessions: the health boost effect is refreshed automatically and restored on login.

## Note

The heart item texture must be added by hand at `ExtraHearts_RP/textures/items/heart.png` (a 16x16 heart image). Without it the item appears as a missing-texture placeholder.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/4f04d2f9-45c6-4093-9e16-5a3a9040148f?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=4f04d2f9-45c6-4093-9e16-5a3a9040148f
