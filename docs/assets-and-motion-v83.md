# V83 — Painted UI, direct tree interaction and hero transitions

Added 14 painted UI assets with measured geometry: currency and utility icons, buttons, fields, tabs and reward rows. Integrated the set into the HUD/menu and inventory, skill editor, mail, ranking and attendance windows. The sound icon is available in the icon registry; this change does not add an audio system. Existing V82 map and quest frames, five configurable skill slots, custom shortcuts and offline automatic payout remain in place. Attack and movement controls retain their approved artwork.

Clicking the world Devil Tree now immediately harvests a ripe crop and opens an inline upgrade panel. Upgrades respect harvest XP, blueprint costs, level limits and cooldowns; saved inventory receives the fruit once. Keyboard interaction and the farm tree image use the same direct harvest behavior.

Added 18 authored transition drawings across Dragon, Slime and Demon: run preparation/push, punch preparation/recovery and landing impact/recovery. Grounded transitions use a shared foot baseline and per-race upright reference height. Removed translucent adjacent-frame running blends for Slime and Demon. Existing contact frames and flight mechanics are preserved; no punch magic effect was added.

Validation: 213 unit tests pass; production bundle builds; browser checks cover both 1280×720 and 844×390 UI layouts, five-slot assignment/hotkeys/persistence, HP/MP use, modal image loading and overflow, direct tree harvesting/upgrading/cooldown/save, all 18 transition drawings, opaque running frames and hold/release flight for all three races. Source provenance is recorded under docs/art/v83-*.json.
