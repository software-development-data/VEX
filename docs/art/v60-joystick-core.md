# V60 — glossy joystick core and corner utilities

The movement control no longer draws an outer UI ring, outline or axis decorations. A warm CSS sphere supplies the raised, glossy central core and highlight; a soft borderless gold gradient remains behind it and pulses only during drag. The original pointer-capture, movement and release behavior is preserved. Thumb travel is clamped using its visible radius so the larger core remains inside the hit area.

Auto and the painted target selector share a small row above the combat arc. Utility/item buttons shift left to leave that corner clear. Short landscape screens offset that row left of Menu. The five round abilities and three special squares remain as specified previously.

Verified using the interface browser sweep: no joystick frame image, glossy gradient core, pointer drag/release, Auto/target above skills, control activation gradients and 30 dialog/viewport checks. The existing three-race/four-viewport dock check verifies bounds and overlap. CSS cache key advances to version 60.
