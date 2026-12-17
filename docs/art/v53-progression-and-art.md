# V53 — boss gates, village quests, tree growth and boss art

- New combat destinations require defeating the current map's own boss. Vex/recruit bosses do not count. Safe hubs, farm, respawn and previously visited return routes remain accessible. Victories persist in clearedBossMaps. Edge shows the boss requirement.
- Hub checkpoint NPCs are village chiefs with accept/turn-in controls. Unaccepted quests cannot pay rewards. Six sequential guides cover exploration, hunting, boss defeat, farm harvest, fruit recovery and equipping loot. Each pays listed gold/XP and two HP/two MP consumables, once.
- Nine separately generated empty tree PNGs, measured root anchors and increasing visible height 72–152 world pixels. Fruit uses its own PNG overlay, 1–9 visible/harvested fruits by level, removed on harvest and restored after 30s. Harvest XP remains one per harvest, blueprint only unlocks cap. Art registration metadata preserves full padded images.
- 24 individually redrawn Vex/Super Vex motion frames, referenced approved Dragon human hero linework. Human and monster remain separate. Frame-specific root/scale metadata maps authored footprints to existing world dimensions. Attack effects retain full image width; no frame cropping. Source paths recorded in vex-frame-geometry.js.
- Ordinary creature size varies by species: butterfly/bat/frog/wisp smaller than wolves; buffalo larger. Bosses retain larger scale.
- Farm tree/chest/pasture panels no longer rebuild every second. Tree timer updates independently. Environment-image refreshes debounce 120ms to avoid repeated scene-cache construction while assets download.

Validation: 145 logic/API tests; farm-economy-v51 browser workflow; village-quests-v53 actual NPC acceptance/claim and persisted consumables; art-registration-v53 runtime drawing of nine ripe/empty levels and both boss forms. Headless 1280×720 safe-map sample (180 frames): mean 16.67ms, p95 16.7ms, zero frames over 50ms. This is not a crowd-combat performance guarantee. Screenshots in /workspace/artifacts/v53-*.

Remaining broader art work: existing race skill designs/other companions and map artwork were not regenerated in this batch. Existing approved Dragon skill art is preserved. No public GitHub deployment was performed.
