# V102 — quest/NPC interaction, HUD assets and progression

The HUD accepts its current task immediately. Clicking an elder opens a compact set of actions for accepting a task, saving the hub checkpoint, or opening the separate journal. The journal includes the existing 100 tasks, with status filters; this release does not invent additional quest content. Pharmacists open the shop service rather than the disciple screen. Other NPCs expose their specific service through the same contextual interaction.

The status artwork is a rectangular flame frame with source geometry 2042×717. HP, MP, level and EXP use new painted assets; level retains its old outline with a brown inner surface. Currency abbreviations preserve full amounts in accessible labels/tooltips. Attendance is reachable from the HUD. Feature icons return to the matching V93 flame family. Approved attack art, joystick and five-slot configurable combat layout are preserved.

## Balance contract

`progressionBalance102.js` defines continuous, bounded growth over 120 levels. All races start at 50 HP, 50 MP and 5 base attack. Race-specific Lv.120 naked targets are Dragon 12000/10000/420, Slime 10000/14000/390 and Demon 11000/11000/450 (HP/MP/attack). These are growth targets, not global limits. Existing limits remain HP/MP 999999, attack 999, armor 99 and critical chance 9%. Level-up grants three potential points independently of automatic stat growth; each branch permits 99 points. Potential multiplies its corresponding base-plus-equipment stats.

Equipment has six independent slots: weapon, robe, hat, boots and two accessories. Pets remain a separate system. Boots and amulet artwork is added and alpha-normalized with the existing item geometry system. Existing bags, worn identities, enhancement levels and potential allocations are retained. Corrupt or historically inflated `amount` values no longer dictate combat power: item level, rarity, slot and +0…+9 enhancement do. Legacy equipment above the owner's level is retained but contributes at the owner's level; new manual/quick equips enforce the level gate. This rebalance intentionally changes displayed power of old gear.

Normal monsters depend only on intrinsic level/species. Their HP is at least twice naked Dragon HP or the 100+50×(level−1) floor; attack is at least 1.4× naked Dragon attack or 10+3×(level−1). Bosses multiply the corresponding species' HP by 5, attack by 1.8, EXP by 7 and gold by 8. Shared Vex balance migrates to version 6 while preserving encounter identity and remaining HP fraction. Armor mitigates by 100/(100+armor), so it does not erase low-damage hits outright.

Same-level normal kills award approximately 1/6 to 1/12 of that level's EXP requirement before species modifiers; relative level and existing bonuses apply afterward. Hunt completion adds at least twice the target-count equivalent of the strongest same-level species' EXP; boss tasks likewise exceed the boss EXP. Accepted tasks retain their snapshotted reward. Every kill produces collectible gold; ordinary equipment chance is 8%, boss chance 50%, and first-boss bonuses remain one-time. Gear drops use the defeated monster's level.

| Dragon level | Naked HP | Naked attack | Six white items HP | Six white items attack | Wolf HP | Wolf attack | Wolf EXP | Next-level EXP |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 50 | 5 | 101 | 6.33 | 100 | 10 | 14 | 80 |
| 10 | 218.74 | 17.71 | 422.86 | 23.04 | 550 | 37 | 1653 | 10664 |
| 20 | 628.97 | 39.86 | 1099.85 | 52.14 | 1258 | 67 | 6923 | 48168 |
| 60 | 3805.10 | 165.96 | 5794.56 | 217.84 | 7611 | 233 | 64071 | 575015 |
| 120 | 12000 | 420 | 17049 | 551.67 | 24000 | 588 | 248682 | 2984174 |

## Validation

- Production bundle builds; 260 Node tests pass, including all levels/races, old-save slot migration, level gates, bounded equipment formulas and damage/currency limits.
- Browser checks cover HUD aspect ratios and live minimap colors, immediate quest acceptance, elder save/journal, 100 tasks and filtering, attendance and non-overlapping six equipment cells at 1280×720, 844×390, 390×844 and 320×740.
- Direct map pin/list/farm travel, locked destinations and manual edge travel with Auto enabled retain their regression checks.
- Quest text/frame and modal-title bounds checked at the same four viewports.
- Login/registration and prior character flicker/action timing checks are rerun for this release.

This validates specific workflows and rendering assertions, not the absence of every possible bug or a complete redraw of all game artwork. Long-session multiplayer/economy tuning still requires actual play feedback.
