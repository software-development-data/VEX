# V61 — selected enemy arrow

Adds a clear gold downward marker above the selected living monster's name/HP bar. It uses the same crisp UI layer and world/camera coordinates as enemy labels, with a gentle vertical bob. Changing target moves the marker; it vanishes when that enemy dies or leaves the rendered view. Auto hunting and a punch's chosen nearby opponent also set the current target. Existing attacker-priority targeting is preserved.

Retains exactly five round abilities and the three square specials unlocked at Lv.25, Lv.35 and Lv.40. No changes to their artwork/layout, warm activation glow or joystick core.

Browser verification extends the combat-map target-cycle check: clicking the target button must produce a matching selected-enemy marker before capturing `v61-selected-target-arrow.png`.
