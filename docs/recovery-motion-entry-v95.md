# V95 — independent recovery, registered motion and entry UI

## Automatic recovery

Settings has separate opt-in HP, MP and auto-purchase switches. HP/MP thresholds reuse the existing bounded 10–90% fields. Recovery runs without a disciple. It first honors a suitable stocked quick slot, then the matching potion, then a fruit sufficient for the missing resource when available. Fruit healing both resources avoids an unnecessary second use. Successful fallback updates the quick-slot key, art, stock and accessible label.

Auto-purchase buys exactly one required potion for 80 game gold and uses it immediately, only when the corresponding automatic recovery switch and auto-buy are enabled, there is no suitable recovery stock and gold is sufficient. It never revives a dead hero, buys for full resources, or spends below the item price. Each resource has an 800ms use guard with wall-time catch-up under slow rendering, without catch-up loops. Rewards/settings/results persist; automatic use batches saving once per frame. Floating-point recovery results are normalized so a 31HP result does not display as32.

## Motion and effects

`register-run95.py` measures source artwork and writes metadata without editing the approved sprites. It registers 24 Dragon run frames, eight Slime and eight Demon run frames; the two latter atlases had large horizontal position differences between frames. It also stabilizes sixteen Slime/Demon attack/cast poses within their clips while preserving action height/lean. Projectile hand origins follow the same action pivots. Ground/air combat pose behavior remains upright and physics unchanged.

Ordinary inked spells now render source-over; the old screen blend washed out their outlines. Auras retain a subtle separate blend. Compact effects merges rapid numeric hits by target without dropping damage, reduces secondary glow/beam thickness, culls offscreen visuals and caps cosmetic FX only. Gameplay projectiles, damage and drop logic are not capped. The compact display preference can be disabled.

## Entry screens

Login, registration and reset share one painted gold/brown frame with responsive fields and controls. Registration confirms the password before submitting. Login exposes the previously inaccessible recovery form. Character creation uses the approved frame family, contains its preview/caption and has painted race/name/start controls. Core character art becomes visible before optional assets finish loading; entry buttons accurately show preparation state. Hidden authentication previews no longer render each frame; idle previews use12Hz.

## Validation

247 unit tests; browser HP/MP fruit fallback and updated artwork, auto-purchase, no-disciple use and reload persistence; auth/reset/registration/password mismatch/login and creation layout at1280/390/320/844 widths; actual new-character entry; forty run-pose ground/head bounds and inked projectile pixel comparison; ninety ground/air combat/hand-origin comparisons; quest/title safe bounds at four sizes; inventory/skills/mail/rank/attendance regression. One isolated browser run measured16.7ms median frame interval and2.9ms95th-percentile draw time; this is a diagnostic for that environment, not a frame-rate guarantee on every device.
