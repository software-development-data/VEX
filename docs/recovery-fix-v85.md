# V85 — Recovery save compatibility

Repair saved quick-item bindings to exactly two valid slots before building the combat HUD. Missing, non-array, null and invalid fruit-level entries fall back to HP/MP slots. Existing valid assignments are preserved.

Recovery use now validates the recipient, supported item key, fruit level 1–9, positive integer stock and finite recovery limit before consuming anything. Missing fruit inventories return false instead of throwing. Full/dead recipients retain their stock, and normal HP/MP/fruit recovery remains unchanged.

Validation: 218 unit tests pass; production bundle builds. Browser checks cover malformed saved bindings and actual HP/MP clicks at 1280×720 and 844×390, plus the skill editor at three viewport sizes. The remote main contains an older independently initialized project history; its files are all present in the current tree. Integration retains the current tested tree and connects both histories with a merge commit, allowing a normal push without force.
