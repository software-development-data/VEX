# V55 — progression, combat, community and separately painted UI

Implemented on 2026-12-13. Keeps the approved Dragon skill illustrations and the existing three race kits. Each hero has eight unlockable skills plus the shared punch; the ranged palm occupies the first unlockable slot. Runtime artwork sources: `v55-generated-sources.json`.

## Progression and combat

- Lv.1 starts at 50 HP, 50 MP, physical/spell attack 1. Dragon HP grows 7%, MP 5%, attack 13% per level; Slime 5%/8%/10%; Demon 6%/6%/12%. Growth compounds. Every level grants three potential points. Each allocation caps at 201; VIT contributes 1% HP per point, based on the current level's racial base.
- Old potential allocations are refunded to the new pool once. Equipment, acquired companions and inventory persist. Global limits: 999,999 HP/MP, 99,999 attack and per-hit damage; crit/dodge and EXP/speed bonuses cap at 99%.
- First-map boss is 50 HP, 50 MP and attack 1. Regular enemies and higher-map bosses use separate level curves, and every spawned enemy carries a level displayed in its label. Smaller insect/bat artwork remains smaller than wolves and bosses.
- A hero more than five levels above a boss cannot damage it, including through a companion. Vex uses its own displayed level (30–99), not the destination map's lower bound. Old overlevelled maps do not permanently trap progression.
- Boss currency stacks are twice regular currency stacks. First boss victory gives a 1.5× chance multiplier once, tracked separately for map bosses and Vex stages. Subsequent victories use the normal rates. Normal/boss gear chances are 0.4%/2%; diamond chances 0.05%/0.1%, before the first-victory multiplier. No rare item is guaranteed.
- Kill EXP scales with the enemy/player level difference, bounded to 2%–200%. Hero kills do not level companions. Companion kills award that companion its own EXP and the master 30%; equipped pet/EXP-scroll bonuses apply to the attacking companion too.
- All successfully used skills, including punch, transformations and companion support skills, train to Lv.9. Each mastery level adds 8% power to damaging skills and reduces cooldown 4%, to a maximum 32% reduction. Higher-tier techniques have longer base cooldowns. No duplicate training from echoes or extra targets.
- Punch contact sparks appear on the struck enemy rather than firing a skill image from the fist. Existing hand registration anchors remain in use for skill release.

## Flight, targets and recovery

- Hold W/up/fly to ascend; release falls. MP exhaustion forces descent and prevents another lift until landing. This supersedes the previous persistent-hover behavior.
- Clicking the quest tracker travels to the chief in the current/saved main hub, walks to the NPC and accepts the quest. Accepted completed quests claim automatically once.
- Auto cycles Off → normal monsters → normal monsters + map/Vex/Super Vex bosses. A new target button cycles living targets. The most recent attacker takes targeting priority when eligible.
- Death returns to the saved one of Hà Nội, Đà Nẵng, Hồ Chí Minh or Quảng Trị. Auto waits three seconds at home before returning to the previous hunting map/location/type.
- Enemies recover 5% max HP/second after 60 seconds without combat. Living heroes/companions regenerate 1% HP and 2% MP/second after ten quiet seconds; flight and maintained hero auras prevent passive MP recovery. Companions can die, stop fighting and revive after 30 seconds with half HP.
- Vex/Super Vex expire after 30 idle minutes and return on a random eligible map after 15 minutes. Combat touches extend the idle deadline. They wait in place before player aggression, threaten players only nearby, and pursue after being struck.
- Removed unconditional character level auras. A current Top-50 weekly rank can legitimately supply its earned, expiring aura. Demon maintained aura uses its dark blood-field artwork, without the former eye surrounding the character; Dragon fear shakes affected enemies and marks them above their heads.

## Farm, items and UI

- Four acquired companions have independent child idle/run1/run2/punch images at Lv.1–5, normalized to the ground. Adult drawings start at Lv.6. Young companions only punch; ranged skills and ranged exchange start at Lv.6.
- Gardener unlocks after manually planting once and harvesting the devil tree once. While the game runs, enabled gardening plants/waters/tends/harvests using available seeds and places harvested items directly in the main inventory. Tree level still depends on harvest XP and purchased cap; blueprints do not grant XP.
- Inventory and chest use painted icons for potions, seeds, herbs, fruit, EXP scrolls and equipment. An item menu offers Use/Equip, discard one, and assignment to two quick slots. Recovery items can heal living companions. Desktop drag/drop supports equipment onto character previews, recovery items onto hero/companion previews and assignment into quick slots.
- A dedicated item shop is available from the menu and merchant NPC, with icon tiles and descriptions on hover/focus. It sells recovery items, EXP scrolls, crafting stones, seeds and sequential tree-cap blueprints. Player trading remains separately available. Mounts remain temporarily locked.
- 35 generated assets this version: 16 individual child poses; attack, joystick base/thumb, mail, rank, attendance, seeds, herbs and EXP-scroll art; ten separate Auto/skill/general/login/register/inventory/chest/attendance/mail/ranking frames. Transparent padding is preserved. UI text stays live HTML for readable labels and inputs.
- Active fighter/monster/terrain/backdrop/magic/farm rendering uses authored images instead of switching to code/pixel art when images are loading. This does not claim a fresh redraw of every existing map painting. Health bars, labels and interaction layout remain normal UI primitives.

## Server features

- Offline rewards are mailed, capped at 12 hours. Idempotent mail claims persist reward application and claimed status together; retries do not duplicate gifts.
- Seven-day attendance grid; a qualified day currently requires 20 active minutes and five kills. Seven claimed days within the week award an S pet, 20 diamonds and three EXP scrolls by mail. These activity thresholds were chosen as a concrete implementation of “chăm chỉ”.
- Newbie and 7/30/365-day activity titles send milestone gifts. Titles have their own page/tab and menu entry, separate from mail.
- Weekly boards cover character level, highest owned companion level and gold. Show Top 50 and own rank only; unowned companions are excluded. Top-1–50 rewards are mailed at the next weekly settlement. Rank titles/auras expire at the next Monday 00:00 Vietnam reset.
- Existing account identity remains one character per account. Login/registration are separate; no new free pet, mount or companion is granted by these changes.

## Verification

164 Node tests cover progression/caps, drops, cooldown mastery, recovery, offline cap, weekly rollover, idempotent mail, companion growth and Vex behavior. Browser tests cover all three races' held flight, skill dock at four viewport sizes, quest navigation/automatic reward, farm/chest/pet fusion persistence, community panels, item shop, child/adult poses and login/register artwork. Latest measured quiet Hà Nội sample: median 60 FPS, p95 ~16.7 ms, no frames above 50 ms over 179 measured intervals. This sample is not a guarantee for every device or crowded fight.

Private Cloud preview remains the supported running build. Public GitHub publication has not been performed.
