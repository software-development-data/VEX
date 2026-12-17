# V84 — Skill loadout usability

The five-slot editor now previews the actual race-specific painted skill icons. Each slot displays its shortcut and unlock state. Selecting a skill already in another slot exchanges the positions, preserving five distinct skills. Unassigned skills remain available through their custom shortcuts.

The editor validates keys as they are entered, marks unsaved changes and supports restoring defaults as a draft. Closing without saving leaves the character unchanged. Reopening starts at the top of the panel. Advanced skill previews use circular masks with the existing painted frame. Existing attack, joystick and live combat slot geometry are unchanged.

Moved gameplay arrow/Space suppression after the modal guard so native selects and text fields retain keyboard navigation. Fixed the shared painted primary/active-tab background shorthand: an older higher-specificity gradient rule reset image sizing, exposing only a corner of the large asset.

Validation: 215 unit tests pass, production bundle builds, and browser checks cover 1280×720, 844×390 and 390×844. Checks exercise automatic slot exchange, unlock labels, invalid/duplicate key protection, native navigation, unsaved reset, saved reset and reload persistence. The V83 UI regression covers HP/MP use, loadout casting and inventory/skills/mail/rank/attendance windows at two landscape sizes.

The production service uses the Cloud preview launcher on port 3000 and is configured to restart when this environment wakes. Its response was verified on the machine's non-loopback address.
