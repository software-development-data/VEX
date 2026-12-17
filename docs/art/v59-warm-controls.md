# V59 — round painted controls, warm cooldowns and target artwork

The five circular abilities now use a separately painted amber-gold/brown round button base rather than a teal CSS disk with a portrait ring. Existing race-specific transparent skill symbols remain fully contained inside the circle. The three special skills retain their approved square forms and the punch retains its approved image.

All skill activation pulses share the same CSS gold radial gradient as Auto. Maintained abilities keep pulsing while active. Cooldown overlays are warm brown/gold, including punch cooldown; removed the blue layer that covered the punch on activation. Tap/focus feedback uses gold. UI panel fills, menu cards and dialogs switch from teal to warm brown/charcoal while retaining live HP/MP colors and natural scenery/skill colors.

The target button now uses its own painted image. Final user correction: use the originally selected design and remove only the arrow. The simplified/recentered alternative is not installed. Final source and reference are recorded in `v59-controls.json`. The image URL is cache-busted after this edit.

Verified with 164 logic/API checks, three-race/four-viewport combat bounds checks and the 30-dialog interface sweep. Browser assertions check that the round painted base is applied, punch and Auto use the same CSS glow, the punch cooldown is brown, the target image loads and clicks cycle living monsters. The final arrow-only image edit was visually inspected and decoded before installation.
