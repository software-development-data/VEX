# V54 — persistent flight, distinct racial techniques and ripe trees

Flight now persists after releasing lift: neutral input holds height and consumes MP; down moves lower without cancelling flight; exhaustion drops the player and blocks relift until landing. Any positive MP allows takeoff. Auto combat respects exhaustion and can descend to targets. Airborne attacks/casts use the same combat poses and hand origins as grounded actions rather than travelling flight poses.

Racial techniques in the existing V slot (Lv18): Dragon Long Bao Chan does a 145-radius burst (2.4 × spell power after 1.5 technique multiplier), pushes ordinary foes48/world bosses12; Demon Huyet Lien hits at most three nearest targets within220 (2 × spell power after1.1 technique multiplier), heals30% of actual damage, capped by max HP; Slime retains two 5.5second echoes. Eight abilities plus common punch/palm structure and final transformations remain. Three Lv12 toggled auras retain fear/lifesteal/corrosion behavior.

Ten newly generated separate PNGs: icon and world VFX for three auras and Dragon/Demon V techniques. Existing approved Dragon spells outside these changed slots are preserved. Custom effect geometry measures transparent bounds; no runtime per-pixel work.

Nine separately authored ripe tree sprites replace runtime fruit compositing. Each level has its own empty and ripe file, measured root anchor and matching height. Reviewed fruit counts1–9; levels6,8,9 corrected through image editing to add missing fruit. Farm panel switches the tree image when ready without rebuilding its DOM.

Validation:147 logic/API tests, hover-flight-v54 browser checks all three races (hover, airborne punch, down control, MP exhaustion/landing, correct racial UI), combat-dock-v47 viewport/race sweep, farm-economy-v51 persistence workflow, art-registration-v53 draw test plus visual inspection. Bundle/CSS cache version changed from v51 to hover-racial-54. Broader map/other companion artwork is still existing art, not redrawn by this change.
