# V103 — responsive feature rail, clean panel art and usable farm produce

## Player-facing changes

The main HUD exposes existing controls rather than duplicate buttons. A large desktop shows character/bag, mail, attendance, quests, ranking, farm, shop and settings. Smaller viewports keep four shortcuts, or two in very narrow landscape, with remaining controls returned to their original grouped Menu. Resizing retains handlers and unique IDs. Attack, movement and the five-slot skill layout remain unchanged. Low landscape announcements no longer sit beneath currency.

A newly authored `panel103.webp` replaces the grey bracket artifacts embedded in panel99/inset97 artwork across menu frames, modal insets, fields and secondary buttons. Painted corners use a 300px nine-slice from the 1254px source. Currency and contextual NPC panels use the same frame. NPC popovers now render above the HUD shortcuts, which had intercepted their actions at one landscape size. Referenced active CSS assets all exist; browser checks also reject asset HTTP errors on tested screens.

The gardener NPC opens a dedicated **Người làm vườn** farm tab. Existing unlock requirements remain one manual planting and one devil-tree harvest, with direct links to each action. Once enabled, the worker tills, sows, waters, removes pests, harvests every ready bed and the devil tree, and replants using real seed stock. A selected crop never silently consumes another seed; automatic selection chooses an available known seed. Growth still requires real elapsed time. Harvest-all manually collects only ripe plots/tree fruit and cannot award twice.

A separate opt-in enables feeding farm pets: pastured pets first, then resting owned pets, excluding the active follower and pets at Lv.9. Each pet receives at most one automatic feeding per 30 seconds. This consumes harvested herbs and never buys supplies implicitly. Three produce types can be selected in **Hành trang → Hồi phục** to heal the master or feed a chosen pet:

| Produce | Master recovery | Raw food pet EXP |
|---|---|---:|
| Huyết Nguyệt | 20% maximum HP | 250 |
| Nấm Tím | 20% maximum MP | 400 |
| Hoa Băng | 15% maximum HP and MP | 600 |

Consumption is single-use, bounded by maximum HP/MP, refuses dead/full master and max-level/unknown pets, and updates pet-derived bonuses. Devil fruit retains its existing master recovery behavior. Advanced paid pet care remains distinct from raw produce feeding.

Farm art previously placed the soil mound's bottom at ground height, leaving the plant/root plane above the terrain. All eight atlas stages now share an authored soil-plane pivot at (192,296) in 384px cells. The soil center lies on the ground and the lower mound embeds approximately five world pixels into the grass. No gameplay collision height is changed.

## Validation

- Production bundle builds; 266 Node tests pass, including six-plot automation, selected-seed exhaustion, actual growth time, single-use crop healing, feeding cooldown/ownership/level gates, soil geometry and harvest-all idempotence.
- `featureDock103.cjs` checks 1280×720, 1024×600, 844×390, 640×360, 390×844 and 320×740: shortcuts stay inside viewport, avoid tested HUD/combat controls, return overflow to Menu, retain unique IDs and open the correct panels after resize. No browser errors or missing loaded assets.
- `gardener103.cjs` checks NPC service, seed selection, opt-in feeding, inventory use for master/pet and persistence after reload on desktop and portrait mobile.
- Existing quest/NPC, live radar, quest-frame typography and five readable menu panels retain their browser regression checks, including bag/profile switching.

This release repairs the identified frame family and farm/HUD workflows; it does not claim to redraw every asset or eliminate all possible rendering defects.
